// Gestionnaire de base de données avec API Backend
// Remplace localStorage par des appels API sécurisés

const db = {
    // ==================== TRANSACTIONS ====================
    
    async getTransactions(entrepriseId, filters = {}) {
        try {
            const response = await apiClient.getTransactions(filters);
            if (response.success) {
                return response.data;
            }
            return [];
        } catch (error) {
            console.error('Erreur récupération transactions:', error);
            return [];
        }
    },

    async addTransaction(entrepriseId, transaction) {
        try {
            const response = await apiClient.createTransaction(transaction);
            return response.success;
        } catch (error) {
            console.error('Erreur ajout transaction:', error);
            return false;
        }
    },

    async deleteTransaction(entrepriseId, transactionId) {
        try {
            const response = await apiClient.deleteTransaction(transactionId);
            return response.success;
        } catch (error) {
            console.error('Erreur suppression transaction:', error);
            return false;
        }
    },

    // Calculer les statistiques pour une période
    async getStats(entrepriseId, days = 30) {
        try {
            const response = await apiClient.getTransactionStats(days);
            if (response.success) {
                return response.data;
            }
            return { total_income: 0, total_expense: 0, balance: 0 };
        } catch (error) {
            console.error('Erreur récupération stats:', error);
            return { total_income: 0, total_expense: 0, balance: 0 };
        }
    },

    // Récupérer les données pour une période spécifique (pour le graphique)
    async getDataForPeriod(entrepriseId, days) {
        try {
            const filters = {};
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - days);
            filters.startDate = startDate.toISOString().split('T')[0];
            
            const response = await apiClient.getTransactions(filters);
            if (!response.success) {
                return [];
            }

            const transactions = response.data;
            const now = new Date();
            
            if (days === 1) {
                // Grouper par heures
                const data = [];
                for (let i = 0; i < 24; i++) {
                    const hourStart = new Date(now);
                    hourStart.setHours(i, 0, 0, 0);
                    const hourEnd = new Date(now);
                    hourEnd.setHours(i, 59, 59, 999);
                    
                    const income = transactions
                        .filter(t => t.type === 'income' && new Date(t.date) >= hourStart && new Date(t.date) <= hourEnd)
                        .reduce((sum, t) => sum + parseFloat(t.amount), 0);
                    const expense = transactions
                        .filter(t => t.type === 'expense' && new Date(t.date) >= hourStart && new Date(t.date) <= hourEnd)
                        .reduce((sum, t) => sum + parseFloat(t.amount), 0);
                    
                    data.push({
                        month: `${i}h`,
                        income: income,
                        expense: expense,
                        balance: income - expense
                    });
                }
                return data;
            } else {
                // Grouper par jours
                const data = [];
                for (let i = days - 1; i >= 0; i--) {
                    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
                    const dateStr = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
                    
                    const dayStart = new Date(date);
                    dayStart.setHours(0, 0, 0, 0);
                    const dayEnd = new Date(date);
                    dayEnd.setHours(23, 59, 59, 999);
                    
                    const income = transactions
                        .filter(t => t.type === 'income' && new Date(t.date) >= dayStart && new Date(t.date) <= dayEnd)
                        .reduce((sum, t) => sum + parseFloat(t.amount), 0);
                    const expense = transactions
                        .filter(t => t.type === 'expense' && new Date(t.date) >= dayStart && new Date(t.date) <= dayEnd)
                        .reduce((sum, t) => sum + parseFloat(t.amount), 0);
                    
                    data.push({
                        month: dateStr,
                        income: income,
                        expense: expense,
                        balance: income - expense
                    });
                }
                return data;
            }
        } catch (error) {
            console.error('Erreur getDataForPeriod:', error);
            return [];
        }
    },

    // Récupérer les données des 12 derniers mois
    async getLast12MonthsData(entrepriseId) {
        try {
            const filters = {};
            const startDate = new Date();
            startDate.setMonth(startDate.getMonth() - 12);
            filters.startDate = startDate.toISOString().split('T')[0];
            
            const response = await apiClient.getTransactions(filters);
            if (!response.success) {
                return [];
            }

            const transactions = response.data;
            const data = [];
            const now = new Date();
            
            for (let i = 11; i >= 0; i--) {
                const date = new Date(now);
                date.setMonth(date.getMonth() - i);
                const monthStr = date.toLocaleDateString('fr-FR', { month: 'short' });
                
                const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
                const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59);
                
                const income = transactions
                    .filter(t => t.type === 'income' && new Date(t.date) >= monthStart && new Date(t.date) <= monthEnd)
                    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
                const expense = transactions
                    .filter(t => t.type === 'expense' && new Date(t.date) >= monthStart && new Date(t.date) <= monthEnd)
                    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
                
                data.push({
                    month: monthStr,
                    income: income,
                    expense: expense,
                    balance: income - expense
                });
            }
            return data;
        } catch (error) {
            console.error('Erreur getLast12MonthsData:', error);
            return [];
        }
    },

    // ==================== CATÉGORIES ====================
    // Note: Pour l'instant, on garde les catégories en localStorage
    // À migrer vers l'API plus tard
    
    getCategories(entrepriseId, type = null) {
        const allCategories = JSON.parse(localStorage.getItem('categories') || '{}');
        const entrepriseCategories = allCategories[entrepriseId] || this.getDefaultCategories();
        
        if (type) {
            return entrepriseCategories.filter(cat => cat.type === type);
        }
        return entrepriseCategories;
    },

    saveCategories(entrepriseId, categories) {
        const allCategories = JSON.parse(localStorage.getItem('categories') || '{}');
        allCategories[entrepriseId] = categories;
        localStorage.setItem('categories', JSON.stringify(allCategories));
    },

    getDefaultCategories() {
        return [
            // Revenus
            { type: 'income', name: 'Vente', color: '#10b981' },
            { type: 'income', name: 'Service', color: '#3b82f6' },
            { type: 'income', name: 'Subvention', color: '#8b5cf6' },
            // Dépenses
            { type: 'expense', name: 'Salaire', color: '#ef4444' },
            { type: 'expense', name: 'Fourniture', color: '#f59e0b' },
            { type: 'expense', name: 'Maintenance', color: '#ec4899' }
        ];
    },

    // ==================== EMPLOYÉS ====================
    // Note: Pour l'instant, on garde les employés en localStorage
    // À migrer vers l'API plus tard
    
    getEmployees(entrepriseId) {
        const allEmployees = JSON.parse(localStorage.getItem('employees') || '{}');
        return allEmployees[entrepriseId] || [];
    },

    saveEmployees(entrepriseId, employees) {
        const allEmployees = JSON.parse(localStorage.getItem('employees') || '{}');
        allEmployees[entrepriseId] = employees;
        localStorage.setItem('employees', JSON.stringify(allEmployees));
    },

    addEmployee(entrepriseId, employee) {
        const employees = this.getEmployees(entrepriseId);
        employee.id = Date.now();
        employees.push(employee);
        this.saveEmployees(entrepriseId, employees);
        return employee;
    },

    deleteEmployee(entrepriseId, employeeId) {
        const employees = this.getEmployees(entrepriseId);
        const filtered = employees.filter(e => e.id !== employeeId);
        this.saveEmployees(entrepriseId, filtered);
    },

    // ==================== SERVICES ====================
    // Note: Pour l'instant, on garde les services en localStorage
    // À migrer vers l'API plus tard
    
    getServices(entrepriseId) {
        const allServices = JSON.parse(localStorage.getItem('services') || '{}');
        return allServices[entrepriseId] || [];
    },

    saveServices(entrepriseId, services) {
        const allServices = JSON.parse(localStorage.getItem('services') || '{}');
        allServices[entrepriseId] = services;
        localStorage.setItem('services', JSON.stringify(allServices));
    },

    addService(entrepriseId, service) {
        const services = this.getServices(entrepriseId);
        service.id = Date.now();
        services.push(service);
        this.saveServices(entrepriseId, services);
        return service;
    }
};
