const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(authenticateToken);

// GET /api/transactions - Récupérer toutes les transactions
router.get('/', async (req, res) => {
    try {
        const entrepriseId = req.user.entrepriseId;
        const { type, startDate, endDate } = req.query;

        let query = 'SELECT * FROM transactions WHERE entreprise_id = ?';
        let params = [entrepriseId];

        if (type && type !== 'all') {
            query += ' AND type = ?';
            params.push(type);
        }

        if (startDate) {
            query += ' AND date >= ?';
            params.push(startDate);
        }

        if (endDate) {
            query += ' AND date <= ?';
            params.push(endDate);
        }

        query += ' ORDER BY date DESC, created_at DESC';

        const [transactions] = await db.query(query, params);

        res.json({
            success: true,
            data: transactions
        });

    } catch (error) {
        console.error('Erreur récupération transactions:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// GET /api/transactions/:id - Récupérer une transaction
router.get('/:id', async (req, res) => {
    try {
        const entrepriseId = req.user.entrepriseId;
        const { id } = req.params;

        const [transactions] = await db.query(
            'SELECT * FROM transactions WHERE id = ? AND entreprise_id = ?',
            [id, entrepriseId]
        );

        if (transactions.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: 'Transaction introuvable' 
            });
        }

        res.json({
            success: true,
            data: transactions[0]
        });

    } catch (error) {
        console.error('Erreur récupération transaction:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// POST /api/transactions - Créer une transaction
router.post('/', [
    body('type').isIn(['income', 'expense']).withMessage('Type invalide'),
    body('amount').isFloat({ min: 0.01 }).withMessage('Montant invalide'),
    body('category').notEmpty().withMessage('Catégorie requise'),
    body('description').trim().notEmpty().withMessage('Description requise'),
    body('date').isISO8601().withMessage('Date invalide')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false, 
                errors: errors.array() 
            });
        }

        const entrepriseId = req.user.entrepriseId;
        const { type, amount, category, description, date } = req.body;

        // Insérer la transaction
        const [result] = await db.query(
            'INSERT INTO transactions (entreprise_id, type, amount, category, description, date, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())',
            [entrepriseId, type, amount, category, description, date]
        );

        // Mettre à jour le solde de l'entreprise
        const balanceChange = type === 'income' ? amount : -amount;
        await db.query(
            'UPDATE entreprises SET balance = balance + ? WHERE id = ?',
            [balanceChange, entrepriseId]
        );

        res.status(201).json({
            success: true,
            message: 'Transaction créée avec succès',
            data: {
                id: result.insertId,
                type,
                amount,
                category,
                description,
                date
            }
        });

    } catch (error) {
        console.error('Erreur création transaction:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// PUT /api/transactions/:id - Modifier une transaction
router.put('/:id', [
    body('type').optional().isIn(['income', 'expense']),
    body('amount').optional().isFloat({ min: 0.01 }),
    body('category').optional().trim().notEmpty(),
    body('description').optional().trim().notEmpty(),
    body('date').optional().isISO8601()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false, 
                errors: errors.array() 
            });
        }

        const entrepriseId = req.user.entrepriseId;
        const { id } = req.params;

        // Récupérer l'ancienne transaction
        const [oldTransactions] = await db.query(
            'SELECT * FROM transactions WHERE id = ? AND entreprise_id = ?',
            [id, entrepriseId]
        );

        if (oldTransactions.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: 'Transaction introuvable' 
            });
        }

        const oldTransaction = oldTransactions[0];
        const updates = req.body;

        // Construire la requête de mise à jour
        const fields = [];
        const values = [];

        for (const [key, value] of Object.entries(updates)) {
            fields.push(`${key} = ?`);
            values.push(value);
        }

        if (fields.length === 0) {
            return res.status(400).json({ 
                success: false, 
                message: 'Aucune modification fournie' 
            });
        }

        values.push(id, entrepriseId);

        await db.query(
            `UPDATE transactions SET ${fields.join(', ')} WHERE id = ? AND entreprise_id = ?`,
            values
        );

        // Recalculer le solde si montant ou type changé
        if (updates.amount !== undefined || updates.type !== undefined) {
            const oldBalance = oldTransaction.type === 'income' ? oldTransaction.amount : -oldTransaction.amount;
            const newType = updates.type || oldTransaction.type;
            const newAmount = updates.amount || oldTransaction.amount;
            const newBalance = newType === 'income' ? newAmount : -newAmount;
            const difference = newBalance - oldBalance;

            await db.query(
                'UPDATE entreprises SET balance = balance + ? WHERE id = ?',
                [difference, entrepriseId]
            );
        }

        res.json({
            success: true,
            message: 'Transaction modifiée avec succès'
        });

    } catch (error) {
        console.error('Erreur modification transaction:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// DELETE /api/transactions/:id - Supprimer une transaction
router.delete('/:id', async (req, res) => {
    try {
        const entrepriseId = req.user.entrepriseId;
        const { id } = req.params;

        // Récupérer la transaction
        const [transactions] = await db.query(
            'SELECT * FROM transactions WHERE id = ? AND entreprise_id = ?',
            [id, entrepriseId]
        );

        if (transactions.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: 'Transaction introuvable' 
            });
        }

        const transaction = transactions[0];

        // Supprimer la transaction
        await db.query(
            'DELETE FROM transactions WHERE id = ? AND entreprise_id = ?',
            [id, entrepriseId]
        );

        // Mettre à jour le solde
        const balanceChange = transaction.type === 'income' ? -transaction.amount : transaction.amount;
        await db.query(
            'UPDATE entreprises SET balance = balance + ? WHERE id = ?',
            [balanceChange, entrepriseId]
        );

        res.json({
            success: true,
            message: 'Transaction supprimée avec succès'
        });

    } catch (error) {
        console.error('Erreur suppression transaction:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

// GET /api/transactions/stats/period - Statistiques par période
router.get('/stats/period', async (req, res) => {
    try {
        const entrepriseId = req.user.entrepriseId;
        const { days = 30 } = req.query;

        const [stats] = await db.query(
            `SELECT 
                SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as total_income,
                SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as total_expense,
                SUM(CASE WHEN type = 'income' THEN amount ELSE -amount END) as balance
            FROM transactions 
            WHERE entreprise_id = ? 
            AND date >= DATE_SUB(NOW(), INTERVAL ? DAY)`,
            [entrepriseId, days]
        );

        res.json({
            success: true,
            data: stats[0]
        });

    } catch (error) {
        console.error('Erreur stats transactions:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Erreur serveur' 
        });
    }
});

module.exports = router;
