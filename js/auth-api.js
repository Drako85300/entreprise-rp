// Gestionnaire d'authentification avec API Backend
// Remplace localStorage par des appels API sécurisés

const authManager = {
    // Vérifier si l'utilisateur est authentifié
    isAuthenticated() {
        const token = localStorage.getItem('accessToken');
        const entrepriseId = localStorage.getItem('currentEntrepriseId');
        return token && entrepriseId;
    },

    // Récupérer l'ID de l'entreprise courante
    getCurrentEntrepriseId() {
        return localStorage.getItem('currentEntrepriseId');
    },

    // Récupérer l'entreprise courante
    getCurrentEntreprise() {
        const entrepriseId = this.getCurrentEntrepriseId();
        if (!entrepriseId) return null;
        
        // Les données de l'entreprise sont stockées lors du login
        const entrepriseData = localStorage.getItem('currentEntreprise');
        return entrepriseData ? JSON.parse(entrepriseData) : null;
    },

    // Connexion
    async login(entrepriseId, password) {
        try {
            const response = await apiClient.login(entrepriseId, password);
            
            if (response.success) {
                // Stocker les données de l'entreprise
                localStorage.setItem('currentEntreprise', JSON.stringify(response.data.entreprise));
                return true;
            } else {
                return false;
            }
        } catch (error) {
            console.error('Erreur de connexion:', error);
            return false;
        }
    },

    // Déconnexion
    async logout() {
        try {
            await apiClient.logout();
        } catch (error) {
            console.error('Erreur de déconnexion:', error);
        }
        
        // Nettoyer les données locales
        localStorage.removeItem('currentEntreprise');
    },

    // Récupérer toutes les entreprises (pour la page de login)
    async getAllEntreprises() {
        try {
            const response = await apiClient.getAllEntreprises();
            if (response.success) {
                return response.data;
            }
            return [];
        } catch (error) {
            console.error('Erreur récupération entreprises:', error);
            return [];
        }
    },

    // Créer une nouvelle entreprise
    async createEntreprise(name, type, password, balance = 0) {
        try {
            const response = await apiClient.createEntreprise(name, type, password, balance);
            return response;
        } catch (error) {
            console.error('Erreur création entreprise:', error);
            return { success: false, message: error.message };
        }
    },

    // Changer le mot de passe
    async changePassword(entrepriseId, newPassword) {
        try {
            const response = await apiClient.changePassword(entrepriseId, newPassword);
            return response;
        } catch (error) {
            console.error('Erreur changement mot de passe:', error);
            return { success: false, message: error.message };
        }
    }
};
