const mysql = require('mysql2/promise');
require('dotenv').config();

// Configuration pour PlanetScale (production) ou MySQL local (dev)
const config = process.env.DATABASE_URL ? {
    // PlanetScale via Render (connexion URI)
    uri: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: true }
} : {
    // MySQL local
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'entreprise_rp',
    port: process.env.DB_PORT || 3306
};

// Configuration de la pool de connexions
const pool = mysql.createPool({
    ...config,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

// Test de connexion
pool.getConnection()
    .then(connection => {
        console.log('✅ Connexion MySQL établie avec succès');
        connection.release();
    })
    .catch(err => {
        console.error('❌ Erreur de connexion MySQL:', err.message);
    });

module.exports = pool;
