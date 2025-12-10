// Gestion de l'authentification

class AuthManager {
    constructor() {
        this.currentEntreprise = null;
        this.loadSession();
    }

    // Charger la session depuis sessionStorage
    loadSession() {
        const sessionData = sessionStorage.getItem('currentEntreprise');
        if (sessionData) {
            this.currentEntreprise = JSON.parse(sessionData);
        }
    }

    // Sauvegarder la session
    saveSession() {
        if (this.currentEntreprise) {
            sessionStorage.setItem('currentEntreprise', JSON.stringify(this.currentEntreprise));
        }
    }

    // Se connecter
    login(entrepriseId, password) {
        const entreprise = db.authenticateEntreprise(entrepriseId, password);
        if (entreprise) {
            this.currentEntreprise = entreprise;
            this.saveSession();
            return true;
        }
        return false;
    }

    // Se déconnecter
    logout() {
        this.currentEntreprise = null;
        sessionStorage.removeItem('currentEntreprise');
    }

    // Vérifier si l'utilisateur est connecté
    isAuthenticated() {
        return this.currentEntreprise !== null;
    }

    // Récupérer l'entreprise actuelle
    getCurrentEntreprise() {
        return this.currentEntreprise;
    }

    // Récupérer l'ID de l'entreprise actuelle
    getCurrentEntrepriseId() {
        return this.currentEntreprise ? this.currentEntreprise.id : null;
    }

    // Mettre à jour les informations de l'entreprise courante
    refreshCurrentEntreprise() {
        if (this.currentEntreprise) {
            const updated = db.getEntrepriseById(this.currentEntreprise.id);
            if (updated) {
                this.currentEntreprise = updated;
                this.saveSession();
            }
        }
    }
}

// Instance globale du gestionnaire d'authentification
const authManager = new AuthManager();
