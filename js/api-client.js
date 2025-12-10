// Client API pour communiquer avec le backend
// Remplace localStorage par des appels API REST sécurisés

class APIClient {
    constructor() {
        // Détection automatique environnement
        const isProduction = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';
        this.baseURL = isProduction 
            ? window.location.origin.replace(/:\d+/, '') + '/api' // Production: même domaine
            : 'http://localhost:3000/api'; // Développement local
        
        this.accessToken = localStorage.getItem('accessToken');
        this.refreshToken = localStorage.getItem('refreshToken');
    }

    // Configurer les headers avec authentification
    getHeaders(includeAuth = true) {
        const headers = {
            'Content-Type': 'application/json'
        };

        if (includeAuth && this.accessToken) {
            headers['Authorization'] = `Bearer ${this.accessToken}`;
        }

        return headers;
    }

    // Sauvegarder les tokens
    setTokens(accessToken, refreshToken) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        localStorage.setItem('accessToken', accessToken);
        if (refreshToken) {
            localStorage.setItem('refreshToken', refreshToken);
        }
    }

    // Supprimer les tokens
    clearTokens() {
        this.accessToken = null;
        this.refreshToken = null;
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('currentEntrepriseId');
    }

    // Rafraîchir le token d'accès
    async refreshAccessToken() {
        try {
            const response = await fetch(`${this.baseURL}/auth/refresh`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refreshToken: this.refreshToken })
            });

            const data = await response.json();

            if (data.success) {
                this.setTokens(data.data.accessToken, this.refreshToken);
                return true;
            } else {
                this.clearTokens();
                return false;
            }
        } catch (error) {
            console.error('Erreur refresh token:', error);
            this.clearTokens();
            return false;
        }
    }

    // Requête générique avec gestion automatique du refresh token
    async request(endpoint, options = {}) {
        try {
            let response = await fetch(`${this.baseURL}${endpoint}`, {
                ...options,
                headers: this.getHeaders(options.auth !== false)
            });

            // Si le token est expiré, essayer de le rafraîchir
            if (response.status === 403 && this.refreshToken) {
                const refreshed = await this.refreshAccessToken();
                if (refreshed) {
                    // Réessayer la requête avec le nouveau token
                    response = await fetch(`${this.baseURL}${endpoint}`, {
                        ...options,
                        headers: this.getHeaders(options.auth !== false)
                    });
                } else {
                    // Rediriger vers la page de connexion
                    window.location.href = '/Index.html';
                    throw new Error('Session expirée');
                }
            }

            const data = await response.json();
            return data;

        } catch (error) {
            console.error(`Erreur API ${endpoint}:`, error);
            throw error;
        }
    }

    // ==================== AUTHENTIFICATION ====================

    async login(entrepriseId, password) {
        const data = await this.request('/auth/login', {
            method: 'POST',
            auth: false,
            body: JSON.stringify({ entrepriseId, password })
        });

        if (data.success) {
            this.setTokens(data.data.accessToken, data.data.refreshToken);
            localStorage.setItem('currentEntrepriseId', data.data.entreprise.id);
        }

        return data;
    }

    async logout() {
        const data = await this.request('/auth/logout', {
            method: 'POST',
            body: JSON.stringify({ refreshToken: this.refreshToken })
        });

        this.clearTokens();
        return data;
    }

    async createEntreprise(name, type, password, balance = 0) {
        return await this.request('/auth/create-entreprise', {
            method: 'POST',
            auth: false,
            body: JSON.stringify({ name, type, password, balance })
        });
    }

    async changePassword(entrepriseId, newPassword) {
        return await this.request('/auth/change-password', {
            method: 'PUT',
            auth: false,
            body: JSON.stringify({ entrepriseId, newPassword })
        });
    }

    // ==================== TRANSACTIONS ====================

    async getTransactions(filters = {}) {
        const params = new URLSearchParams(filters);
        return await this.request(`/transactions?${params}`);
    }

    async getTransaction(id) {
        return await this.request(`/transactions/${id}`);
    }

    async createTransaction(transaction) {
        return await this.request('/transactions', {
            method: 'POST',
            body: JSON.stringify(transaction)
        });
    }

    async updateTransaction(id, updates) {
        return await this.request(`/transactions/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    }

    async deleteTransaction(id) {
        return await this.request(`/transactions/${id}`, {
            method: 'DELETE'
        });
    }

    async getTransactionStats(days = 30) {
        return await this.request(`/transactions/stats/period?days=${days}`);
    }

    // ==================== ENTREPRISES ====================

    async getEntreprise(id) {
        return await this.request(`/entreprises/${id}`);
    }

    async updateEntreprise(id, updates) {
        return await this.request(`/entreprises/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    }

    async getAllEntreprises() {
        return await this.request('/entreprises', {
            auth: false
        });
    }

    // ==================== EMPLOYEES ====================

    async getEmployees() {
        return await this.request('/employees');
    }

    async createEmployee(employee) {
        return await this.request('/employees', {
            method: 'POST',
            body: JSON.stringify(employee)
        });
    }

    async updateEmployee(id, updates) {
        return await this.request(`/employees/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    }

    async deleteEmployee(id) {
        return await this.request(`/employees/${id}`, {
            method: 'DELETE'
        });
    }

    // ==================== SERVICES ====================

    async getServices(filters = {}) {
        const params = new URLSearchParams(filters);
        return await this.request(`/services?${params}`);
    }

    async createService(service) {
        return await this.request('/services', {
            method: 'POST',
            body: JSON.stringify(service)
        });
    }

    async updateService(id, updates) {
        return await this.request(`/services/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    }

    async deleteService(id) {
        return await this.request(`/services/${id}`, {
            method: 'DELETE'
        });
    }

    // ==================== CATEGORIES ====================

    async getCategories(type = null) {
        const params = type ? `?type=${type}` : '';
        return await this.request(`/categories${params}`);
    }

    async createCategory(category) {
        return await this.request('/categories', {
            method: 'POST',
            body: JSON.stringify(category)
        });
    }

    async updateCategory(id, updates) {
        return await this.request(`/categories/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    }

    async deleteCategory(id) {
        return await this.request(`/categories/${id}`, {
            method: 'DELETE'
        });
    }

    // ==================== PAYMENTS ====================

    async getPayments() {
        return await this.request('/payments');
    }

    async createPayment(payment) {
        return await this.request('/payments', {
            method: 'POST',
            body: JSON.stringify(payment)
        });
    }

    // ==================== THEME SETTINGS ====================

    async getThemeSettings() {
        return await this.request('/theme-settings');
    }

    async saveThemeSettings(settings) {
        return await this.request('/theme-settings', {
            method: 'POST',
            body: JSON.stringify(settings)
        });
    }

    // ==================== HEALTH CHECK ====================

    async healthCheck() {
        return await this.request('/health', { auth: false });
    }
}

// Instance globale
const apiClient = new ApiClient();
