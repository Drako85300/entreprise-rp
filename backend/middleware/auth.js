const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

// Middleware de vérification du token JWT
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: 'Accès refusé. Token manquant.' 
        });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ 
                success: false, 
                message: 'Token invalide ou expiré.' 
            });
        }
        req.user = user;
        next();
    });
};

// Générer un access token
const generateAccessToken = (user) => {
    return jwt.sign(
        { 
            userId: user.id, 
            entrepriseId: user.entreprise_id,
            role: user.role || 'user'
        },
        JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '1h' }
    );
};

// Générer un refresh token
const generateRefreshToken = (user) => {
    return jwt.sign(
        { 
            userId: user.id, 
            entrepriseId: user.entreprise_id 
        },
        JWT_REFRESH_SECRET,
        { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' }
    );
};

// Vérifier un refresh token
const verifyRefreshToken = (token) => {
    try {
        return jwt.verify(token, JWT_REFRESH_SECRET);
    } catch (error) {
        return null;
    }
};

module.exports = {
    authenticateToken,
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken
};
