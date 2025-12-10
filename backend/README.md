# 🚀 Gestionnaire de Comptabilité GTA RP - Architecture Backend Sécurisée

## ✨ Nouveautés v2.0

Cette version apporte une refonte complète avec :
- ✅ Backend Node.js/Express sécurisé
- ✅ Base de données MySQL
- ✅ Authentification JWT (Access + Refresh tokens)
- ✅ Chiffrement des données sensibles (bcrypt + crypto)
- ✅ API REST complète
- ✅ Abandon de localStorage pour une vraie BDD

---

## 📋 Prérequis

1. **Node.js** v16 ou supérieur ([Télécharger](https://nodejs.org/))
2. **MySQL** 5.7+ ou **MariaDB** 10.3+ ([Télécharger](https://dev.mysql.com/downloads/))
3. **npm** ou **yarn**

---

## 🔧 Installation

### Étape 1 : Installer MySQL

#### Sous Windows :
```powershell
# Télécharger MySQL depuis https://dev.mysql.com/downloads/installer/
# Ou installer via Chocolatey
choco install mysql

# Démarrer MySQL
net start mysql
```

#### Sous Linux :
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
```

### Étape 2 : Créer la base de données

```sql
-- Se connecter à MySQL
mysql -u root -p

-- Créer la base de données
CREATE DATABASE entreprise_rp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Créer un utilisateur (recommandé)
CREATE USER 'entreprise_user'@'localhost' IDENTIFIED BY 'votre_mot_de_passe_securise';
GRANT ALL PRIVILEGES ON entreprise_rp.* TO 'entreprise_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Étape 3 : Configurer le backend

```powershell
# Aller dans le dossier backend
cd "e:\entreprise rp\backend"

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env
```

### Étape 4 : Configurer .env

Éditez le fichier `.env` avec vos paramètres :

```env
# Base de données
DB_HOST=localhost
DB_USER=entreprise_user
DB_PASSWORD=votre_mot_de_passe_securise
DB_NAME=entreprise_rp
DB_PORT=3306

# JWT - CHANGEZ CES SECRETS !
JWT_SECRET=changez_ce_secret_jwt_avec_une_chaine_aleatoire_longue_et_securisee
JWT_REFRESH_SECRET=changez_ce_refresh_secret_avec_une_autre_chaine_aleatoire_longue
JWT_EXPIRE=1h
JWT_REFRESH_EXPIRE=7d

# Serveur
PORT=3000
NODE_ENV=development

# Chiffrement - CHANGEZ CETTE CLÉ !
ENCRYPTION_KEY=changez_cette_cle_minimum_32_caracteres_aleatoires_securises

# CORS
CORS_ORIGIN=http://localhost:8000
```

**⚠️ IMPORTANT : Changez tous les secrets avant la mise en production !**

### Étape 5 : Initialiser la base de données

```powershell
# Créer toutes les tables
npm run init-db
```

Cela va créer les tables suivantes :
- `entreprises` - Entreprises avec mots de passe chiffrés
- `transactions` - Transactions financières
- `employees` - Employés
- `services` - Services rendus
- `categories` - Catégories personnalisées
- `payments` - Historique des paiements
- `theme_settings` - Paramètres de thème

---

## 🚀 Démarrage

### 1. Démarrer le backend

```powershell
cd "e:\entreprise rp\backend"

# Mode développement (avec auto-reload)
npm run dev

# OU mode production
npm start
```

Vous devriez voir :
```
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🚀 Serveur Backend Entreprise RP démarré          ║
║                                                       ║
║   📡 Port: 3000                                      
║   🌍 Environnement: development
║   🔒 JWT activé                                      ║
║   🗄️  Base de données: MySQL                         ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
```

### 2. Démarrer le frontend

Dans un autre terminal :

```powershell
cd "e:\entreprise rp"
python -m http.server 8000
```

### 3. Accéder à l'application

Ouvrez votre navigateur : [http://localhost:8000/Index.html](http://localhost:8000/Index.html)

---

## 🔒 Sécurité

### Ce qui a été implémenté :

✅ **Authentification JWT**
- Access tokens courts (1h)
- Refresh tokens longs (7j)
- Rotation automatique des tokens

✅ **Chiffrement**
- Mots de passe hashés avec bcrypt (10 rounds)
- Données sensibles chiffrées avec AES-256
- Clés stockées dans variables d'environnement

✅ **Protection API**
- Rate limiting (100 req/15min par IP)
- Helmet.js pour headers sécurisés
- CORS configuré
- Validation des entrées (express-validator)

✅ **Base de données**
- Requêtes préparées (protection SQL injection)
- Foreign keys et cascade
- Index pour performances

### Recommandations supplémentaires :

🔐 **En production :**
1. Utilisez HTTPS (certificat SSL)
2. Changez TOUS les secrets dans .env
3. Configurez un firewall
4. Activez les logs d'audit MySQL
5. Mettez à jour régulièrement les dépendances
6. Sauvegardez la base de données régulièrement

---

## 📡 API REST

### Authentification

**POST** `/api/auth/login`
```json
{
  "entrepriseId": 1,
  "password": "monmotdepasse"
}
```

**POST** `/api/auth/logout`
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**POST** `/api/auth/refresh`
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**POST** `/api/auth/create-entreprise`
```json
{
  "name": "Police LSPD",
  "type": "Police",
  "password": "code1234",
  "balance": 50000
}
```

**PUT** `/api/auth/change-password`
```json
{
  "entrepriseId": 1,
  "newPassword": "nouveaucode"
}
```

### Transactions (🔒 Authentifié)

**GET** `/api/transactions?type=income&startDate=2024-01-01`

**POST** `/api/transactions`
```json
{
  "type": "income",
  "amount": 1500,
  "category": "Amendes",
  "description": "Amende vitesse excessive",
  "date": "2024-12-10"
}
```

**PUT** `/api/transactions/:id`

**DELETE** `/api/transactions/:id`

**GET** `/api/transactions/stats/period?days=30`

---

## 🗄️ Structure du projet

```
e:\entreprise rp\
├── backend/
│   ├── config/
│   │   └── database.js          # Configuration MySQL
│   ├── middleware/
│   │   └── auth.js              # Middleware JWT
│   ├── routes/
│   │   ├── auth.js              # Routes authentification
│   │   └── transactions.js      # Routes transactions
│   ├── scripts/
│   │   └── initDatabase.js      # Initialisation BDD
│   ├── utils/
│   │   └── encryption.js        # Chiffrement AES
│   ├── .env                     # Variables d'environnement (à créer)
│   ├── .env.example             # Template .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Serveur Express
├── js/
│   ├── api-client.js            # Client API (remplace localStorage)
│   ├── app.js                   # Application frontend
│   ├── auth.js                  # (à migrer vers API)
│   ├── database.js              # (à supprimer - remplacé par API)
│   └── ...
├── Index.html
└── README.md
```

---

## 🔄 Migration depuis localStorage

Le fichier `js/api-client.js` remplace toutes les opérations localStorage :

### Avant (localStorage) :
```javascript
const entreprises = JSON.parse(localStorage.getItem('entreprises') || '[]');
```

### Après (API) :
```javascript
const response = await apiClient.getAllEntreprises();
const entreprises = response.data;
```

### Intégration dans le frontend :

Ajoutez dans `Index.html` :
```html
<script src="js/api-client.js"></script>
<script src="js/app.js"></script>
```

---

## 🧪 Test de l'API

```powershell
# Health check
curl http://localhost:3000/api/health

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"entrepriseId":1,"password":"test1234"}'

# Transactions (avec token)
curl http://localhost:3000/api/transactions \
  -H "Authorization: Bearer VOTRE_TOKEN"
```

---

## 🐛 Dépannage

### Erreur de connexion MySQL
```
❌ Erreur de connexion MySQL: ER_ACCESS_DENIED_ERROR
```
→ Vérifiez DB_USER et DB_PASSWORD dans .env

### Port déjà utilisé
```
Error: listen EADDRINUSE: address already in use :::3000
```
→ Changez PORT dans .env ou arrêtez l'autre processus

### CORS error
```
Access to fetch has been blocked by CORS policy
```
→ Vérifiez CORS_ORIGIN dans .env correspond à votre frontend

---

## 📚 Technologies utilisées

- **Backend:** Node.js v18+, Express v4
- **Base de données:** MySQL 8.0
- **Authentification:** JWT (jsonwebtoken)
- **Sécurité:** bcryptjs, helmet, express-rate-limit
- **Chiffrement:** crypto-js (AES-256)
- **Validation:** express-validator

---

## 📝 TODO / Améliorations futures

- [ ] Routes pour employees, services, categories
- [ ] Websockets pour notifications temps réel
- [ ] Export PDF des rapports
- [ ] Dashboard analytics avancé
- [ ] Tests unitaires (Jest)
- [ ] Documentation API (Swagger)
- [ ] Docker containerisation

---

## 📄 Licence

MIT License - Libre d'utilisation

---

## 👤 Support

Pour toute question ou problème, créez une issue sur GitHub.

**Bon développement ! 🚀**
