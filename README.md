# Gestionnaire de Comptabilité GTA RP

Système de gestion comptable complet pour serveur GTA RP avec comptabilité séparée pour chaque entreprise.

## 🎯 Fonctionnalités

### Authentification
- **Connexion sécurisée** par entreprise avec code d'accès
- **Comptabilité séparée** : chaque entreprise a ses propres données
- Session persistante pendant la navigation

### Gestion des Transactions
- ✅ Ajout de revenus et dépenses
- 📊 Catégorisation personnalisable
- 🗑️ Suppression de transactions
- 🔍 Filtres par type et période
- 📅 Historique complet

### Tableau de bord
- **Solde en temps réel** de l'entreprise
- **Statistiques mensuelles** : revenus, dépenses, bilan
- **Graphique d'évolution** sur 12 mois
- **Transactions récentes**

### Rapports
- 📊 Rapports mensuels
- 📈 Rapports trimestriels
- 📉 Rapports annuels
- 🗓️ Rapports personnalisés
- 💼 Analyse par catégorie
- 📥 Export des données (JSON)

### Paramètres
- Informations de l'entreprise
- Gestion des catégories personnalisées
- Export/sauvegarde des données

## 🚀 Installation

1. **Télécharger les fichiers** dans un dossier
2. **Ouvrir `index.html`** dans un navigateur web moderne
3. **C'est tout !** Aucune installation requise

## 🏢 Entreprises pré-configurées

| Entreprise | Type | Code d'accès | Solde initial |
|-----------|------|--------------|---------------|
| Mecano Auto | Garage | `mecano123` | 50 000 € |
| Restaurant Le Gourmet | Restaurant | `resto123` | 75 000 € |
| Concessionnaire Premium | Concessionnaire | `conces123` | 150 000 € |
| Supermarché 24/7 | Commerce | `super123` | 100 000 € |
| Nightclub VIP | Divertissement | `club123` | 200 000 € |

## 📱 Utilisation

### 1. Connexion
1. Sélectionnez votre entreprise dans la liste
2. Entrez le code d'accès
3. Cliquez sur "Se connecter"

### 2. Ajouter une transaction
1. Cliquez sur "Nouvelle transaction"
2. Sélectionnez le type (Revenu/Dépense)
3. Entrez le montant et choisissez une catégorie
4. Ajoutez une description
5. Sélectionnez la date
6. Cliquez sur "Enregistrer"

### 3. Consulter les rapports
1. Allez dans l'onglet "Rapports"
2. Choisissez le type de rapport
3. Sélectionnez la période
4. Cliquez sur "Générer"

### 4. Exporter les données
1. Allez dans "Paramètres"
2. Cliquez sur "Exporter les données"
3. Un fichier JSON sera téléchargé

## 🛠️ Technologies utilisées

- **HTML5** : Structure
- **CSS3** : Design moderne et responsive
- **JavaScript vanilla** : Logique applicative
- **LocalStorage** : Stockage des données (persistent)
- **SessionStorage** : Gestion des sessions

## 📊 Structure des données

Les données sont stockées localement dans le navigateur :
- **entreprises** : Liste de toutes les entreprises
- **transactions_{id}** : Transactions de chaque entreprise séparément
- **customCategories_{id}** : Catégories personnalisées par entreprise

## 🎨 Catégories par défaut

### Revenus
- Vente de produits
- Prestation de services
- Location
- Subvention
- Autres revenus

### Dépenses
- Salaires
- Fournitures
- Loyer
- Électricité/Eau
- Entretien
- Marketing
- Assurances
- Taxes
- Autres dépenses

## 🔒 Sécurité

⚠️ **Important** : Ce système utilise LocalStorage pour le stockage. Les données restent sur le navigateur de l'utilisateur. Pour un usage en production sur un serveur GTA RP :

1. Utilisez une vraie base de données (MySQL, MongoDB)
2. Implémentez un système d'authentification sécurisé
3. Ajoutez un backend (Node.js, PHP, etc.)
4. Chiffrez les données sensibles

## 📱 Responsive Design

L'interface s'adapte automatiquement à tous les écrans :
- 💻 Desktop
- 📱 Tablette
- 📲 Mobile

## 🔄 Mises à jour futures possibles

- [ ] Intégration base de données réelle
- [ ] Multi-utilisateurs avec rôles
- [ ] Notifications en temps réel
- [ ] Export PDF des rapports
- [ ] Graphiques avancés
- [ ] Dashboard administrateur global
- [ ] API REST pour intégration serveur
- [ ] Système de factures
- [ ] Gestion des employés et salaires
- [ ] Historique d'audit

## 📞 Support

Pour toute question ou problème :
1. Vérifiez que JavaScript est activé
2. Utilisez un navigateur récent (Chrome, Firefox, Edge)
3. Consultez la console du navigateur (F12) pour les erreurs

## 📝 Licence

Projet libre d'utilisation pour serveurs GTA RP.

---

**Développé pour la communauté GTA RP** 🎮
