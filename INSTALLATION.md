# 🚀 Guide d'Installation Rapide - Backend Sécurisé

## ⚡ Installation en 5 minutes

### 1️⃣ Installer MySQL

**Windows (avec Chocolatey) :**
```powershell
choco install mysql
net start mysql
```

**Ou téléchargez :** https://dev.mysql.com/downloads/installer/

### 2️⃣ Créer la base de données

```sql
mysql -u root -p
CREATE DATABASE entreprise_rp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### 3️⃣ Configurer le backend

```powershell
cd "e:\entreprise rp\backend"
npm install
cp .env.example .env
```

**Éditez `.env` :**
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe_mysql
DB_NAME=entreprise_rp
JWT_SECRET=changez_moi_secret_long_et_aleatoire_32_caracteres
JWT_REFRESH_SECRET=changez_moi_aussi_autre_secret_long_32_caracteres
ENCRYPTION_KEY=cle_chiffrement_minimum_32_caracteres_aleatoires
```

### 4️⃣ Initialiser la base de données

```powershell
npm run init-db
```

### 5️⃣ Démarrer !

**Terminal 1 - Backend :**
```powershell
cd "e:\entreprise rp\backend"
npm run dev
```

**Terminal 2 - Frontend :**
```powershell
cd "e:\entreprise rp"
python -m http.server 8000
```

**Navigateur :** http://localhost:8000/Index.html

---

## ✅ Vérifier que ça fonctionne

```powershell
# Test de santé de l'API
curl http://localhost:3000/api/health

# Devrait retourner :
# {"success":true,"message":"Serveur opérationnel","timestamp":"..."}
```

---

## 🔐 Première utilisation

1. **Créer une entreprise :**
   - Ouvrez l'interface web
   - Cliquez sur "Administration"
   - Créez votre première entreprise

2. **Se connecter :**
   - Sélectionnez l'entreprise
   - Entrez le code d'accès
   - Vous êtes connecté avec JWT !

---

## 📊 Différences avec l'ancienne version

| Fonctionnalité | Avant (localStorage) | Maintenant (Backend API) |
|----------------|----------------------|--------------------------|
| Stockage | Navigateur local | Base de données MySQL |
| Sécurité | Aucune | JWT + bcrypt + AES |
| Multi-device | ❌ Non | ✅ Oui |
| Backup | ❌ Perte de données | ✅ Sauvegarde BDD |
| Authentification | Code simple | Tokens sécurisés |
| Performance | Limitée | Optimisée avec index |

---

## 🆘 Problèmes courants

**❌ Erreur : Can't connect to MySQL server**
```powershell
# Vérifier que MySQL est démarré
net start mysql
```

**❌ Erreur : ER_ACCESS_DENIED_ERROR**
→ Vérifiez `DB_USER` et `DB_PASSWORD` dans `.env`

**❌ Erreur : Port 3000 déjà utilisé**
→ Changez `PORT=3001` dans `.env`

**❌ CORS error dans le navigateur**
→ Vérifiez que `CORS_ORIGIN=http://localhost:8000` dans `.env`

---

## 📝 Prochaines étapes

1. ✅ Les couleurs de personnalisation sont corrigées
2. ✅ Le backend sécurisé est prêt
3. 🔜 Migrez le frontend pour utiliser l'API (remplacer `js/database.js`)
4. 🔜 Testez la connexion, les transactions, etc.

---

**C'est prêt ! 🎉**
