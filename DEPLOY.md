# 🚀 Guide de Déploiement - Entreprise RP

## 📋 Vue d'ensemble

Ce guide vous explique comment déployer votre application **gratuitement** en ligne avec :
- **Backend** : Render.com (API Node.js)
- **Base de données** : PlanetScale (MySQL 5GB gratuit)
- **Frontend** : Vercel (interface web)

⏱️ **Temps estimé** : 30-45 minutes

---

## 🗄️ Étape 1 : Base de données PlanetScale

### 1.1 Créer un compte
1. Aller sur [planetscale.com](https://planetscale.com)
2. S'inscrire avec GitHub (recommandé)
3. Confirmer l'email

### 1.2 Créer la base de données
1. Cliquer **"Create a database"**
2. Nom : `entreprise-rp`
3. Région : **EU West (Frankfurt)** (plus proche de l'Europe)
4. Plan : **Hobby (Free)** - 5GB gratuit
5. Cliquer **"Create database"**

### 1.3 Initialiser le schéma
1. Dans votre base, aller à **"Console"**
2. Sélectionner la branche `main`
3. Copier-coller le contenu de `backend/scripts/initDatabase.sql` (créez ce fichier avec le schéma)
4. Cliquer **"Execute"**

### 1.4 Récupérer l'URL de connexion
1. Aller à **"Connect"** → **"Node.js"**
2. Copier l'URL complète (format : `mysql://user:pass@host/database?ssl={"rejectUnauthorized":true}`)
3. **IMPORTANT** : Garder cette URL secrète ! ⚠️

---

## 🖥️ Étape 2 : Backend sur Render.com

### 2.1 Préparer le code
1. Créer un compte GitHub (si pas déjà fait)
2. Créer un nouveau repository **public** : `entreprise-rp`
3. Pousser votre code :
```bash
cd "e:\entreprise rp"
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/VOTRE_USERNAME/entreprise-rp.git
git push -u origin main
```

### 2.2 Créer compte Render
1. Aller sur [render.com](https://render.com)
2. S'inscrire avec GitHub
3. Autoriser l'accès à vos repositories

### 2.3 Déployer le backend
1. Cliquer **"New +"** → **"Web Service"**
2. Connecter votre repository `entreprise-rp`
3. Configuration :
   - **Name** : `entreprise-rp-backend`
   - **Region** : Frankfurt (EU Central)
   - **Branch** : `main`
   - **Root Directory** : `backend`
   - **Runtime** : Node
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - **Plan** : **Free** ⚠️ Se met en veille après 15min (solution incluse)

### 2.4 Variables d'environnement
Dans **"Environment"**, ajouter :

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=mysql://user:pass@host/database?ssl={"rejectUnauthorized":true}
JWT_SECRET=VOTRE_SECRET_64_CARACTERES
JWT_REFRESH_SECRET=VOTRE_REFRESH_SECRET_64_CARACTERES
ENCRYPTION_KEY=VOTRE_ENCRYPTION_KEY_64_CARACTERES
CORS_ORIGIN=https://votre-app.vercel.app
```

**Générer les secrets** (PowerShell) :
```powershell
# JWT_SECRET
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 64 | ForEach-Object {[char]$_})

# JWT_REFRESH_SECRET
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 64 | ForEach-Object {[char]$_})

# ENCRYPTION_KEY
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 64 | ForEach-Object {[char]$_})
```

### 2.5 Déployer
1. Cliquer **"Create Web Service"**
2. Attendre 3-5 minutes
3. Une fois déployé, noter l'URL : `https://entreprise-rp-backend.onrender.com`

### 2.6 Tester l'API
Dans votre navigateur :
```
https://entreprise-rp-backend.onrender.com/api/health
```
Devrait retourner : `{"status":"OK","timestamp":"..."}`

---

## 🌐 Étape 3 : Frontend sur Vercel

### 3.1 Préparer la configuration
Créer `vercel.json` à la racine :
```json
{
  "buildCommand": null,
  "outputDirectory": ".",
  "framework": null,
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://entreprise-rp-backend.onrender.com/api/:path*"
    }
  ]
}
```

### 3.2 Mettre à jour api-client.js
Le code détecte déjà automatiquement production vs développement ✅

### 3.3 Déployer sur Vercel
1. Aller sur [vercel.com](https://vercel.com)
2. S'inscrire avec GitHub
3. Cliquer **"Add New Project"**
4. Sélectionner `entreprise-rp`
5. Configuration :
   - **Framework Preset** : Other
   - **Root Directory** : `./` (racine)
   - **Build Command** : (laisser vide)
   - **Output Directory** : (laisser vide)
6. **Environment Variables** :
   ```
   NEXT_PUBLIC_API_URL=https://entreprise-rp-backend.onrender.com
   ```
7. Cliquer **"Deploy"**

### 3.4 Configurer le domaine
Une fois déployé, Vercel vous donne : `https://entreprise-rp-xxxxx.vercel.app`

**Mettre à jour CORS_ORIGIN** :
1. Retourner sur Render.com
2. Aller dans votre service backend → **"Environment"**
3. Modifier `CORS_ORIGIN` : `https://entreprise-rp-xxxxx.vercel.app`
4. Sauvegarder (redéploiement automatique)

---

## ✅ Étape 4 : Vérification

### 4.1 Tester l'authentification
1. Ouvrir `https://votre-app.vercel.app`
2. Créer une entreprise de test
3. Se connecter
4. Ajouter une transaction

### 4.2 Vérifier la base de données
1. Retourner sur PlanetScale
2. **"Console"** → Exécuter :
```sql
SELECT * FROM entreprises;
SELECT * FROM transactions;
```
Vous devriez voir vos données ! 🎉

---

## 🔧 Résolution des problèmes

### ❌ Problème : "Failed to fetch"
**Solution** : Vérifier `CORS_ORIGIN` sur Render correspond à l'URL Vercel

### ❌ Problème : "Database connection failed"
**Solution** : 
1. Vérifier `DATABASE_URL` sur Render
2. S'assurer que PlanetScale accepte les connexions SSL

### ❌ Problème : Backend en veille après 15min
**Solution** : Le système `keep-alive.js` est déjà inclus ! Il ping automatiquement toutes les 14 minutes.

---

## 🎯 Prochaines étapes

### Domaine personnalisé (optionnel)
1. Acheter un domaine (ex: Namecheap, Google Domains)
2. Dans Vercel → **"Settings"** → **"Domains"**
3. Ajouter votre domaine et configurer DNS

### Monitoring
- **Render** : Logs en temps réel dans l'interface
- **Vercel** : Analytics gratuit
- **PlanetScale** : Insights sur les requêtes

### Sauvegardes
PlanetScale fait des backups automatiques (1 par jour, conservés 7 jours)

---

## 💰 Limites gratuites

| Service | Limite Gratuite | Après limite |
|---------|-----------------|--------------|
| **Render** | 750h/mois (1 service 24/7) | Service arrêté |
| **PlanetScale** | 5GB stockage, 1 milliard de lectures | Upgrade requis |
| **Vercel** | 100GB bande passante, builds illimités | Ralentissement |

**Ces limites sont largement suffisantes** pour des dizaines d'utilisateurs ! 🚀

---

## 📞 Support

En cas de problème :
1. Vérifier les logs sur Render.com
2. Tester l'API directement : `https://votre-backend.onrender.com/api/health`
3. Vérifier la console du navigateur (F12)

---

**Félicitations ! Votre application est en ligne ! 🎉**

Partagez le lien : `https://votre-app.vercel.app`
