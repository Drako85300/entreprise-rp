const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Route publique pour récupérer toutes les entreprises (pour la page de login)
router.get('/', async (req, res) => {
    try {
        const [entreprises] = await db.query(
            'SELECT id, name, type, balance, created_at FROM entreprises ORDER BY name'
        );

        res.json({
            success: true,
            data: entreprises
        });

    } catch (error) {
        console.error('Erreur récupération entreprises:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// Routes authentifiées
router.use(authenticateToken);

// GET /api/entreprises/:id - Récupérer une entreprise
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // Vérifier que l'utilisateur accède à sa propre entreprise
        if (parseInt(id) !== req.user.entrepriseId) {
            return res.status(403).json({ 
                success: false, 
                message: 'Accès non autorisé' 
            });
        }

        const [entreprises] = await db.query(
            'SELECT id, name, type, balance, created_at, updated_at FROM entreprises WHERE id = ?',
            [id]
        );

        if (entreprises.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: 'Entreprise introuvable' 
            });
        }

        res.json({
            success: true,
            data: entreprises[0]
        });

    } catch (error) {
        console.error('Erreur récupération entreprise:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// PUT /api/entreprises/:id - Mettre à jour une entreprise
router.put('/:id', [
    body('name').optional().trim().notEmpty(),
    body('type').optional().notEmpty(),
    body('balance').optional().isFloat()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false, 
                errors: errors.array() 
            });
        }

        const { id } = req.params;

        // Vérifier que l'utilisateur modifie sa propre entreprise
        if (parseInt(id) !== req.user.entrepriseId) {
            return res.status(403).json({ 
                success: false, 
                message: 'Accès non autorisé' 
            });
        }

        const updates = req.body;
        const fields = [];
        const values = [];

        for (const [key, value] of Object.entries(updates)) {
            if (['name', 'type', 'balance'].includes(key)) {
                fields.push(`${key} = ?`);
                values.push(value);
            }
        }

        if (fields.length === 0) {
            return res.status(400).json({ 
                success: false, 
                message: 'Aucune modification fournie' 
            });
        }

        values.push(id);

        await db.query(
            `UPDATE entreprises SET ${fields.join(', ')} WHERE id = ?`,
            values
        );

        res.json({
            success: true,
            message: 'Entreprise modifiée avec succès'
        });

    } catch (error) {
        console.error('Erreur modification entreprise:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

module.exports = router;
