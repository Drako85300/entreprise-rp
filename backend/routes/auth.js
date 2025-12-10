const express = require('express');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/login - Connexion
router.post('/login', [
    body('entrepriseId').isInt().withMessage('ID entreprise invalide'),
    body('password').notEmpty().withMessage('Mot de passe requis')
], async (req, res) => {
    try {
        // Validation
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false, 
                errors: errors.array() 
            });
        }

        const { entrepriseId, password } = req.body;

        // Récupérer l'entreprise
        const [entreprises] = await db.query(
            'SELECT * FROM entreprises WHERE id = ?',
            [entrepriseId]
        );

        if (entreprises.length === 0) {
            return res.status(401).json({ 
                success: false, 
                message: 'Entreprise introuvable' 
            });
        }

        const entreprise = entreprises[0];

        // Vérifier le mot de passe
        const isValidPassword = await bcrypt.compare(password, entreprise.password_hash);
        
        if (!isValidPassword) {
            return res.status(401).json({ 
                success: false, 
                message: 'Mot de passe incorrect' 
            });
        }

        // Générer les tokens
        const accessToken = generateAccessToken({ 
            id: entreprise.id, 
            entreprise_id: entreprise.id,
            role: 'patron' 
        });
        const refreshToken = generateRefreshToken({ 
            id: entreprise.id, 
            entreprise_id: entreprise.id 
        });

        // Sauvegarder le refresh token en base
        await db.query(
            'UPDATE entreprises SET refresh_token = ?, last_login = NOW() WHERE id = ?',
            [refreshToken, entreprise.id]
        );

        // Retourner les données (sans le mot de passe)
        const { password_hash, refresh_token, ...entrepriseData } = entreprise;

        res.json({
            success: true,
            message: 'Connexion réussie',
            data: {
                entreprise: entrepriseData,
                accessToken,
                refreshToken
            }
        });

    } catch (error) {
        console.error('Erreur login:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// POST /api/auth/refresh - Rafraîchir le token
router.post('/refresh', async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({ 
                success: false, 
                message: 'Refresh token manquant' 
            });
        }

        // Vérifier le refresh token
        const decoded = verifyRefreshToken(refreshToken);
        
        if (!decoded) {
            return res.status(403).json({ 
                success: false, 
                message: 'Refresh token invalide' 
            });
        }

        // Vérifier que le token existe en base
        const [entreprises] = await db.query(
            'SELECT * FROM entreprises WHERE id = ? AND refresh_token = ?',
            [decoded.entrepriseId, refreshToken]
        );

        if (entreprises.length === 0) {
            return res.status(403).json({ 
                success: false, 
                message: 'Refresh token invalide' 
            });
        }

        const entreprise = entreprises[0];

        // Générer un nouveau access token
        const newAccessToken = generateAccessToken({ 
            id: entreprise.id, 
            entreprise_id: entreprise.id,
            role: 'patron' 
        });

        res.json({
            success: true,
            data: {
                accessToken: newAccessToken
            }
        });

    } catch (error) {
        console.error('Erreur refresh:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// POST /api/auth/logout - Déconnexion
router.post('/logout', async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (refreshToken) {
            // Supprimer le refresh token de la base
            await db.query(
                'UPDATE entreprises SET refresh_token = NULL WHERE refresh_token = ?',
                [refreshToken]
            );
        }

        res.json({
            success: true,
            message: 'Déconnexion réussie'
        });

    } catch (error) {
        console.error('Erreur logout:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// POST /api/auth/create-entreprise - Créer une entreprise (admin)
router.post('/create-entreprise', [
    body('name').trim().notEmpty().withMessage('Nom requis'),
    body('type').notEmpty().withMessage('Type requis'),
    body('password').isLength({ min: 4 }).withMessage('Mot de passe minimum 4 caractères'),
    body('balance').optional().isFloat().withMessage('Solde invalide')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false, 
                errors: errors.array() 
            });
        }

        const { name, type, password, balance = 0 } = req.body;

        // Hasher le mot de passe
        const passwordHash = await bcrypt.hash(password, 10);

        // Insérer l'entreprise
        const [result] = await db.query(
            'INSERT INTO entreprises (name, type, password_hash, balance, created_at) VALUES (?, ?, ?, ?, NOW())',
            [name, type, passwordHash, balance]
        );

        res.status(201).json({
            success: true,
            message: 'Entreprise créée avec succès',
            data: {
                id: result.insertId,
                name,
                type,
                balance
            }
        });

    } catch (error) {
        console.error('Erreur création entreprise:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// PUT /api/auth/change-password - Changer le mot de passe
router.put('/change-password', [
    body('entrepriseId').isInt().withMessage('ID entreprise invalide'),
    body('newPassword').isLength({ min: 4 }).withMessage('Mot de passe minimum 4 caractères')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false, 
                errors: errors.array() 
            });
        }

        const { entrepriseId, newPassword } = req.body;

        // Hasher le nouveau mot de passe
        const passwordHash = await bcrypt.hash(newPassword, 10);

        // Mettre à jour
        await db.query(
            'UPDATE entreprises SET password_hash = ?, refresh_token = NULL WHERE id = ?',
            [passwordHash, entrepriseId]
        );

        res.json({
            success: true,
            message: 'Mot de passe modifié avec succès'
        });

    } catch (error) {
        console.error('Erreur changement mot de passe:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

module.exports = router;
