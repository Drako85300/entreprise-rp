const db = require('../config/database');
require('dotenv').config();

async function initDatabase() {
    try {
        console.log('🔧 Initialisation de la base de données...\n');

        // Créer la table entreprises
        await db.query(`
            CREATE TABLE IF NOT EXISTS entreprises (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                type ENUM('Police', 'Medical', 'Gouvernement', 'Transport', 'Garage', 'Commerce', 'Restaurant', 'Ressources', 'Divertissement', 'Concessionnaire', 'Criminel', 'Autre') NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                balance DECIMAL(15, 2) DEFAULT 0.00,
                refresh_token TEXT,
                last_login DATETIME,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                INDEX idx_type (type),
                INDEX idx_name (name)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `);
        console.log('✅ Table "entreprises" créée');

        // Créer la table transactions
        await db.query(`
            CREATE TABLE IF NOT EXISTS transactions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                entreprise_id INT NOT NULL,
                type ENUM('income', 'expense') NOT NULL,
                amount DECIMAL(15, 2) NOT NULL,
                category VARCHAR(100) NOT NULL,
                description TEXT,
                date DATE NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (entreprise_id) REFERENCES entreprises(id) ON DELETE CASCADE,
                INDEX idx_entreprise (entreprise_id),
                INDEX idx_type (type),
                INDEX idx_date (date),
                INDEX idx_category (category)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `);
        console.log('✅ Table "transactions" créée');

        // Créer la table employees
        await db.query(`
            CREATE TABLE IF NOT EXISTS employees (
                id INT AUTO_INCREMENT PRIMARY KEY,
                entreprise_id INT NOT NULL,
                firstname VARCHAR(100) NOT NULL,
                lastname VARCHAR(100) NOT NULL,
                phone VARCHAR(20),
                salary DECIMAL(10, 2) DEFAULT 0.00,
                has_license BOOLEAN DEFAULT FALSE,
                quota_target INT DEFAULT 0,
                quota_current INT DEFAULT 0,
                bonus_amount DECIMAL(10, 2) DEFAULT 0.00,
                hire_date DATE,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (entreprise_id) REFERENCES entreprises(id) ON DELETE CASCADE,
                INDEX idx_entreprise (entreprise_id),
                INDEX idx_name (lastname, firstname)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `);
        console.log('✅ Table "employees" créée');

        // Créer la table services
        await db.query(`
            CREATE TABLE IF NOT EXISTS services (
                id INT AUTO_INCREMENT PRIMARY KEY,
                entreprise_id INT NOT NULL,
                employee_id INT NOT NULL,
                date DATE NOT NULL,
                categories JSON,
                price_predefined DECIMAL(10, 2) DEFAULT 0.00,
                price_custom DECIMAL(10, 2) DEFAULT 0.00,
                price_total DECIMAL(10, 2) NOT NULL,
                description TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (entreprise_id) REFERENCES entreprises(id) ON DELETE CASCADE,
                FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
                INDEX idx_entreprise (entreprise_id),
                INDEX idx_employee (employee_id),
                INDEX idx_date (date)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `);
        console.log('✅ Table "services" créée');

        // Créer la table categories
        await db.query(`
            CREATE TABLE IF NOT EXISTS categories (
                id INT AUTO_INCREMENT PRIMARY KEY,
                entreprise_id INT NOT NULL,
                type ENUM('income', 'expense', 'service') NOT NULL,
                name VARCHAR(100) NOT NULL,
                price DECIMAL(10, 2) DEFAULT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (entreprise_id) REFERENCES entreprises(id) ON DELETE CASCADE,
                INDEX idx_entreprise_type (entreprise_id, type),
                UNIQUE KEY unique_category (entreprise_id, type, name)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `);
        console.log('✅ Table "categories" créée');

        // Créer la table payments
        await db.query(`
            CREATE TABLE IF NOT EXISTS payments (
                id INT AUTO_INCREMENT PRIMARY KEY,
                entreprise_id INT NOT NULL,
                employee_id INT NOT NULL,
                amount DECIMAL(10, 2) NOT NULL,
                payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                payment_type ENUM('salary', 'bonus', 'other') DEFAULT 'salary',
                notes TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (entreprise_id) REFERENCES entreprises(id) ON DELETE CASCADE,
                FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
                INDEX idx_entreprise (entreprise_id),
                INDEX idx_employee (employee_id),
                INDEX idx_date (payment_date)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `);
        console.log('✅ Table "payments" créée');

        // Créer la table theme_settings
        await db.query(`
            CREATE TABLE IF NOT EXISTS theme_settings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                entreprise_id INT NOT NULL UNIQUE,
                settings JSON NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (entreprise_id) REFERENCES entreprises(id) ON DELETE CASCADE
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `);
        console.log('✅ Table "theme_settings" créée');

        console.log('\n✨ Base de données initialisée avec succès !');
        console.log('\n📝 Prochaines étapes :');
        console.log('   1. Copiez .env.example vers .env');
        console.log('   2. Configurez vos identifiants MySQL dans .env');
        console.log('   3. Lancez: npm install');
        console.log('   4. Démarrez le serveur: npm run dev\n');

        process.exit(0);

    } catch (error) {
        console.error('❌ Erreur lors de l\'initialisation:', error);
        process.exit(1);
    }
}

initDatabase();
