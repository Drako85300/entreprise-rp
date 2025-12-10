// Gestion de la base de données avec LocalStorage
// Chaque entreprise a sa propre comptabilité séparée

class Database {
    constructor() {
        this.initializeDatabase();
    }

    // Initialiser la base de données avec des données par défaut
    initializeDatabase() {
        if (!localStorage.getItem('entreprises')) {
            const defaultEntreprises = [
                {
                    id: 1,
                    name: 'Mecano Auto',
                    type: 'Garage',
                    password: 'mecano123',
                    balance: 50000,
                    createdAt: new Date().toISOString()
                },
                {
                    id: 2,
                    name: 'Restaurant Le Gourmet',
                    type: 'Restaurant',
                    password: 'resto123',
                    balance: 75000,
                    createdAt: new Date().toISOString()
                },
                {
                    id: 3,
                    name: 'Concessionnaire Premium',
                    type: 'Concessionnaire',
                    password: 'conces123',
                    balance: 150000,
                    createdAt: new Date().toISOString()
                },
                {
                    id: 4,
                    name: 'Supermarché 24/7',
                    type: 'Commerce',
                    password: 'super123',
                    balance: 100000,
                    createdAt: new Date().toISOString()
                },
                {
                    id: 5,
                    name: 'Nightclub VIP',
                    type: 'Divertissement',
                    password: 'club123',
                    balance: 200000,
                    createdAt: new Date().toISOString()
                }
            ];
            localStorage.setItem('entreprises', JSON.stringify(defaultEntreprises));
        }

        // Initialiser les catégories de services par défaut selon le type d'entreprise
        this.initializeDefaultServiceCategories();
    }

    // Initialiser les catégories de services par défaut
    initializeDefaultServiceCategories() {
        const servicesByType = {
            'Police': [
                { name: 'Policier / Officier LSPD', price: 0 },
                { name: 'Shérif / Deputy', price: 0 },
                { name: 'Agent du SWAT', price: 0 },
                { name: 'Agent FIB', price: 0 },
                { name: 'Agent de sécurité privée', price: 0 },
                { name: 'Gardien de prison', price: 0 }
            ],
            'Medical': [
                { name: 'EMS (ambulancier)', price: 0 },
                { name: 'Médecin urgentiste', price: 0 },
                { name: 'Infirmier', price: 0 },
                { name: 'Psychologue', price: 0 },
                { name: 'Thérapeute', price: 0 },
                { name: 'Pompier', price: 0 },
                { name: 'Secouriste volontaire', price: 0 }
            ],
            'Gouvernement': [
                { name: 'Maire', price: 0 },
                { name: 'Juge', price: 0 },
                { name: 'Procureur', price: 0 },
                { name: 'Avocat', price: 0 },
                { name: 'Greffier', price: 0 },
                { name: 'Agent administratif', price: 0 }
            ],
            'Transport': [
                { name: 'Chauffeur taxi', price: 0 },
                { name: 'Chauffeur privé (VTC)', price: 0 },
                { name: 'Conducteur de bus', price: 0 },
                { name: 'Chauffeur poids-lourd', price: 0 },
                { name: 'Dépanneur / Mécano remorquage', price: 0 }
            ],
            'Garage': [
                { name: 'Mécanicien', price: 0 },
                { name: 'Garagiste', price: 0 },
                { name: 'Électricien', price: 0 },
                { name: 'Plombier', price: 0 },
                { name: 'Constructeur / Ouvrier BTP', price: 0 },
                { name: 'Technicien télécom', price: 0 }
            ],
            'Commerce': [
                { name: 'Caissier', price: 0 },
                { name: 'Serveur / Serveuse', price: 0 },
                { name: 'Barman', price: 0 },
                { name: 'Barista', price: 0 },
                { name: 'Coiffeur', price: 0 },
                { name: 'Agent immobilier', price: 0 },
                { name: 'Banquier', price: 0 },
                { name: 'Employé de fast-food', price: 0 }
            ],
            'Ressources': [
                { name: 'Fermier', price: 0 },
                { name: 'Pêcheur', price: 0 },
                { name: 'Mineur', price: 0 },
                { name: 'Bûcheron', price: 0 },
                { name: 'Chasseur', price: 0 }
            ],
            'Divertissement': [
                { name: 'Streamer RP', price: 0 },
                { name: 'Reporter / Journaliste', price: 0 },
                { name: 'Cameraman', price: 0 },
                { name: 'Acteur / Animateur radio', price: 0 },
                { name: 'DJ', price: 0 },
                { name: 'Gérant de boîte de nuit', price: 0 }
            ],
            'Criminel': [
                { name: 'Dealer', price: 0 },
                { name: 'Livreur illégal', price: 0 },
                { name: 'Trafiquant de véhicules', price: 0 },
                { name: 'Pickpocket', price: 0 },
                { name: 'Braqueur', price: 0 },
                { name: 'Hacker', price: 0 },
                { name: 'Cuisinier de drogues', price: 0 },
                { name: 'Fabricant d\'armes', price: 0 },
                { name: 'Contrefacteur', price: 0 },
                { name: 'Membre de gang', price: 0 },
                { name: 'Chef de gang', price: 0 },
                { name: 'Cartel', price: 0 },
                { name: 'Mafia', price: 0 },
                { name: 'Motorcycle Club (MC)', price: 0 },
                { name: 'Mercenaire', price: 0 },
                { name: 'Blanchisseur', price: 0 },
                { name: 'Tueur à gages', price: 0 },
                { name: 'Kidnappeur', price: 0 },
                { name: 'Trafiquant humain', price: 0 },
                { name: 'Contrebandier', price: 0 }
            ],
            'Autre': [
                { name: 'Influenceur', price: 0 },
                { name: 'Chanteur', price: 0 },
                { name: 'Youtuber RP', price: 0 },
                { name: 'Chasseur de primes', price: 0 },
                { name: 'Enquêteur privé', price: 0 },
                { name: 'Gérant de casino', price: 0 },
                { name: 'Dresseur d\'animaux', price: 0 },
                { name: 'Guide touristique', price: 0 },
                { name: 'Scientifique', price: 0 },
                { name: 'Hacker white hat', price: 0 }
            ]
        };
        
        // Sauvegarder les catégories par défaut
        if (!localStorage.getItem('defaultServiceCategories')) {
            localStorage.setItem('defaultServiceCategories', JSON.stringify(servicesByType));
        }
    }

    // Récupérer toutes les entreprises
    getAllEntreprises() {
        return JSON.parse(localStorage.getItem('entreprises')) || [];
    }

    // Récupérer une entreprise par ID
    getEntrepriseById(id) {
        const entreprises = this.getAllEntreprises();
        return entreprises.find(e => e.id === parseInt(id));
    }

    // Authentifier une entreprise
    authenticateEntreprise(id, password) {
        const entreprise = this.getEntrepriseById(id);
        if (entreprise && entreprise.password === password) {
            return entreprise;
        }
        return null;
    }

    // Récupérer les transactions d'une entreprise
    getTransactions(entrepriseId) {
        const key = `transactions_${entrepriseId}`;
        return JSON.parse(localStorage.getItem(key)) || [];
    }

    // Ajouter une transaction
    addTransaction(entrepriseId, transaction) {
        const key = `transactions_${entrepriseId}`;
        const transactions = this.getTransactions(entrepriseId);
        
        transaction.id = Date.now();
        transaction.createdAt = new Date().toISOString();
        
        transactions.push(transaction);
        localStorage.setItem(key, JSON.stringify(transactions));

        // Mettre à jour le solde de l'entreprise
        this.updateBalance(entrepriseId, transaction.amount, transaction.type);
        
        return transaction;
    }

    // Supprimer une transaction
    deleteTransaction(entrepriseId, transactionId) {
        const key = `transactions_${entrepriseId}`;
        let transactions = this.getTransactions(entrepriseId);
        
        const transaction = transactions.find(t => t.id === transactionId);
        if (transaction) {
            // Inverser l'effet sur le solde
            const invertedAmount = -transaction.amount;
            this.updateBalance(entrepriseId, invertedAmount, transaction.type);
            
            transactions = transactions.filter(t => t.id !== transactionId);
            localStorage.setItem(key, JSON.stringify(transactions));
            return true;
        }
        return false;
    }

    // Mettre à jour le solde de l'entreprise
    updateBalance(entrepriseId, amount, type) {
        const entreprises = this.getAllEntreprises();
        const entreprise = entreprises.find(e => e.id === parseInt(entrepriseId));
        
        if (entreprise) {
            if (type === 'income') {
                entreprise.balance += parseFloat(amount);
            } else if (type === 'expense') {
                entreprise.balance -= parseFloat(amount);
            }
            localStorage.setItem('entreprises', JSON.stringify(entreprises));
        }
    }

    // Récupérer le solde actuel
    getBalance(entrepriseId) {
        const entreprise = this.getEntrepriseById(entrepriseId);
        return entreprise ? entreprise.balance : 0;
    }

    // Calculer les statistiques mensuelles
    getMonthlyStats(entrepriseId, year, month) {
        const transactions = this.getTransactions(entrepriseId);
        const services = this.getServices(entrepriseId);
        
        // Filtrer les transactions du mois
        const filteredTransactions = transactions.filter(t => {
            const date = new Date(t.date);
            return date.getFullYear() === year && date.getMonth() === month;
        });

        // Filtrer les services du mois
        const filteredServices = services.filter(s => {
            const date = new Date(s.date);
            return date.getFullYear() === year && date.getMonth() === month;
        });

        // Calculer les revenus (transactions income + services)
        const transactionIncome = filteredTransactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + parseFloat(t.amount), 0);
        
        const serviceIncome = filteredServices
            .reduce((sum, s) => sum + parseFloat(s.price), 0);
        
        const totalIncome = transactionIncome + serviceIncome;

        // Calculer les dépenses
        const expense = filteredTransactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        return {
            income: totalIncome,
            expense,
            balance: totalIncome - expense
        };
    }

    // Récupérer les catégories
    getCategories() {
        return JSON.parse(localStorage.getItem('defaultCategories'));
    }

    // Ajouter une catégorie personnalisée pour une entreprise
    addCategory(entrepriseId, type, categoryName, price = 0) {
        const key = `customCategories_${entrepriseId}`;
        let customCategories = JSON.parse(localStorage.getItem(key)) || { income: [], expense: [], service: [] };
        
        console.log('addCategory - key:', key);
        console.log('addCategory - avant:', JSON.stringify(customCategories));
        
        if (!customCategories[type]) {
            customCategories[type] = [];
        }
        
        // Vérifier si la catégorie existe déjà (par nom)
        const exists = customCategories[type].some(cat => {
            const catName = typeof cat === 'string' ? cat : cat.name;
            return catName === categoryName;
        });
        
        if (!exists) {
            // Ajouter comme objet avec nom et prix
            const newCategory = { name: categoryName, price: parseFloat(price) || 0 };
            customCategories[type].push(newCategory);
            localStorage.setItem(key, JSON.stringify(customCategories));
            console.log('✅ Catégorie ajoutée:', newCategory);
            console.log('addCategory - après:', JSON.stringify(customCategories));
            console.log('addCategory - sauvegardé dans localStorage avec clé:', key);
            console.log('Vérification localStorage:', localStorage.getItem(key));
        } else {
            console.log('⚠️ addCategory - catégorie déjà existante');
        }
    }

    // Récupérer toutes les catégories (défaut + personnalisées)
    getAllCategories(entrepriseId) {
        const entreprise = this.getEntrepriseById(entrepriseId);
        const entrepriseType = entreprise ? entreprise.type : 'Autre';
        
        // Récupérer les catégories de services par défaut selon le type
        const defaultServiceCategories = JSON.parse(localStorage.getItem('defaultServiceCategories')) || {};
        const typeServices = defaultServiceCategories[entrepriseType] || defaultServiceCategories['Autre'] || [];
        
        const key = `customCategories_${entrepriseId}`;
        const customCategories = JSON.parse(localStorage.getItem(key)) || { income: [], expense: [], service: [] };

        // Normaliser les catégories (convertir strings en objets si nécessaire)
        const normalizeCategories = (cats) => {
            return cats.map(cat => {
                if (typeof cat === 'string') {
                    return { name: cat, price: 0 };
                }
                return cat;
            });
        };

        return {
            income: [...normalizeCategories(customCategories.income || [])],
            expense: [...normalizeCategories(customCategories.expense || [])],
            service: [...normalizeCategories(typeServices), ...normalizeCategories(customCategories.service || [])]
        };
    }

    // Mettre à jour le prix d'une catégorie
    updateCategoryPrice(entrepriseId, type, categoryName, newPrice) {
        const key = `customCategories_${entrepriseId}`;
        let customCategories = JSON.parse(localStorage.getItem(key)) || { income: [], expense: [], service: [] };
        
        if (customCategories[type]) {
            const categoryIndex = customCategories[type].findIndex(cat => {
                const catName = typeof cat === 'string' ? cat : cat.name;
                return catName === categoryName;
            });
            
            if (categoryIndex !== -1) {
                const cat = customCategories[type][categoryIndex];
                if (typeof cat === 'string') {
                    customCategories[type][categoryIndex] = { name: cat, price: parseFloat(newPrice) || 0 };
                } else {
                    customCategories[type][categoryIndex].price = parseFloat(newPrice) || 0;
                }
                localStorage.setItem(key, JSON.stringify(customCategories));
                return true;
            }
        }
        return false;
    }

    // Obtenir les données pour les 12 derniers mois
    getLast12MonthsData(entrepriseId) {
        const transactions = this.getTransactions(entrepriseId);
        const now = new Date();
        const data = [];

        for (let i = 11; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const year = date.getFullYear();
            const month = date.getMonth();
            const monthName = date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });

            const stats = this.getMonthlyStats(entrepriseId, year, month);
            
            data.push({
                month: monthName,
                income: stats.income,
                expense: stats.expense,
                balance: stats.balance
            });
        }

        return data;
    }

    // Obtenir les données pour une période spécifique (en jours)
    getDataForPeriod(entrepriseId, days) {
        const transactions = this.getTransactions(entrepriseId);
        const now = new Date();
        const data = [];

        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            
            const dayTransactions = transactions.filter(t => 
                t.date.startsWith(dateStr)
            );
            
            const income = dayTransactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const expense = dayTransactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const label = days === 1 
                ? date.toLocaleDateString('fr-FR', { hour: '2-digit', minute: '2-digit' })
                : date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
            
            data.push({
                month: label,
                income: income,
                expense: expense,
                balance: income - expense
            });
        }

        return data;
    }

    // Exporter les données d'une entreprise
    exportData(entrepriseId) {
        const entreprise = this.getEntrepriseById(entrepriseId);
        const transactions = this.getTransactions(entrepriseId);

        return {
            entreprise,
            transactions,
            exportDate: new Date().toISOString()
        };
    }

    // Ajouter une nouvelle entreprise
    addEntreprise(name, type, password, initialBalance = 0) {
        const entreprises = this.getAllEntreprises();
        const newId = Math.max(...entreprises.map(e => e.id), 0) + 1;

        const newEntreprise = {
            id: newId,
            name,
            type,
            password,
            balance: initialBalance,
            createdAt: new Date().toISOString()
        };

        entreprises.push(newEntreprise);
        localStorage.setItem('entreprises', JSON.stringify(entreprises));
        
        return newEntreprise;
    }

    // === GESTION DES EMPLOYÉS ===
    
    // Récupérer les employés d'une entreprise
    getEmployees(entrepriseId) {
        const key = `employees_${entrepriseId}`;
        return JSON.parse(localStorage.getItem(key)) || [];
    }

    // Ajouter un employé
    addEmployee(entrepriseId, employee) {
        const key = `employees_${entrepriseId}`;
        const employees = this.getEmployees(entrepriseId);
        
        employee.id = Date.now();
        employee.token = this.generateEmployeeToken();
        employee.createdAt = new Date().toISOString();
        employee.registered = false;
        employee.totalRevenue = 0; // Revenue total de l'employé
        employee.salary = employee.salary || 0; // Salaire à payer
        employee.weeklyQuota = employee.weeklyQuota || 0; // Quota hebdomadaire en €
        employee.personalBonus = employee.personalBonus || 0; // Prime personnelle en %
        employee.companyBonus = employee.companyBonus || 0; // Prime entreprise en %
        employee.lastSalaryAmount = 0; // Dernier salaire payé
        employee.lastSalaryDate = null; // Date du dernier paiement
        employee.lastBonusPaymentDate = null; // Date du dernier paiement de primes
        
        employees.push(employee);
        localStorage.setItem(key, JSON.stringify(employees));
        
        return employee;
    }

    // Générer un token unique pour l'employé
    generateEmployeeToken() {
        return 'EMP_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Récupérer un employé par token
    getEmployeeByToken(token) {
        const entreprises = this.getAllEntreprises();
        
        for (const entreprise of entreprises) {
            const employees = this.getEmployees(entreprise.id);
            const employee = employees.find(e => e.token === token);
            
            if (employee) {
                return {
                    employee,
                    entreprise
                };
            }
        }
        
        return null;
    }

    // Enregistrer le mot de passe d'un employé
    registerEmployee(token, password) {
        const result = this.getEmployeeByToken(token);
        
        if (result) {
            const { employee, entreprise } = result;
            const employees = this.getEmployees(entreprise.id);
            const index = employees.findIndex(e => e.token === token);
            
            if (index !== -1) {
                employees[index].password = password;
                employees[index].registered = true;
                employees[index].registeredAt = new Date().toISOString();
                
                const key = `employees_${entreprise.id}`;
                localStorage.setItem(key, JSON.stringify(employees));
                
                return true;
            }
        }
        
        return false;
    }

    // Supprimer un employé
    deleteEmployee(entrepriseId, employeeId) {
        const key = `employees_${entrepriseId}`;
        let employees = this.getEmployees(entrepriseId);
        
        employees = employees.filter(e => e.id !== employeeId);
        localStorage.setItem(key, JSON.stringify(employees));
    }

    // Mettre à jour les quotas et primes d'un employé
    updateEmployeeQuotas(entrepriseId, employeeId, weeklyQuota, personalBonus, companyBonus) {
        const key = `employees_${entrepriseId}`;
        let employees = this.getEmployees(entrepriseId);
        
        const employee = employees.find(e => e.id === employeeId);
        if (employee) {
            employee.weeklyQuota = parseFloat(weeklyQuota) || 0;
            employee.personalBonus = parseFloat(personalBonus) || 0;
            employee.companyBonus = parseFloat(companyBonus) || 0;
            localStorage.setItem(key, JSON.stringify(employees));
        }
    }

    // === GESTION DES SERVICES ===
    
    // Récupérer les services d'une entreprise
    getServices(entrepriseId) {
        const key = `services_${entrepriseId}`;
        return JSON.parse(localStorage.getItem(key)) || [];
    }

    // Ajouter un service
    addService(entrepriseId, service) {
        const key = `services_${entrepriseId}`;
        const services = this.getServices(entrepriseId);
        
        service.id = Date.now();
        service.createdAt = new Date().toISOString();
        
        services.push(service);
        localStorage.setItem(key, JSON.stringify(services));

        // Ajouter automatiquement au revenu de l'entreprise
        this.updateBalance(entrepriseId, service.price, 'income');
        
        // Ajouter au revenue de l'employé si employeeId est fourni
        if (service.employeeId) {
            this.addEmployeeRevenue(entrepriseId, service.employeeId, service.price);
        }
        
        return service;
    }

    // Ajouter un service pour un employé (sans affecter la comptabilité de l'entreprise)
    addEmployeeServiceLog(entrepriseId, employeeId, service) {
        const key = `employeeServiceLogs_${entrepriseId}`;
        let logs = JSON.parse(localStorage.getItem(key) || '[]');
        
        service.id = Date.now();
        service.employeeId = employeeId;
        service.createdAt = new Date().toISOString();
        
        logs.push(service);
        localStorage.setItem(key, JSON.stringify(logs));
        
        return service;
    }

    // Obtenir les services d'un employé spécifique
    getEmployeeServiceLogs(entrepriseId, employeeId) {
        const key = `employeeServiceLogs_${entrepriseId}`;
        const logs = JSON.parse(localStorage.getItem(key) || '[]');
        return logs.filter(log => log.employeeId === employeeId);
    }

    // Obtenir tous les logs de services des employés
    getAllEmployeeServiceLogs(entrepriseId) {
        const key = `employeeServiceLogs_${entrepriseId}`;
        return JSON.parse(localStorage.getItem(key) || '[]');
    }

    // Supprimer un service
    deleteService(entrepriseId, serviceId) {
        const key = `services_${entrepriseId}`;
        let services = this.getServices(entrepriseId);
        
        const service = services.find(s => s.id === serviceId);
        if (service) {
            // Retirer du revenu
            this.updateBalance(entrepriseId, -service.price, 'income');
            
            services = services.filter(s => s.id !== serviceId);
            localStorage.setItem(key, JSON.stringify(services));
            return true;
        }
        return false;
    }

    // Ajouter au revenue d'un employé
    addEmployeeRevenue(entrepriseId, employeeId, amount) {
        const key = `employees_${entrepriseId}`;
        const employees = this.getEmployees(entrepriseId);
        const employee = employees.find(e => e.id === employeeId);
        
        if (employee) {
            employee.totalRevenue = (employee.totalRevenue || 0) + parseFloat(amount);
            localStorage.setItem(key, JSON.stringify(employees));
        }
    }

    // Payer les salaires des employés
    payEmployeeSalaries(entrepriseId, employeeIds) {
        const key = `employees_${entrepriseId}`;
        const employees = this.getEmployees(entrepriseId);
        let totalPaid = 0;
        const paymentDate = new Date().toISOString();
        
        employeeIds.forEach(empId => {
            const employee = employees.find(e => e.id === empId);
            if (employee) {
                // Calculer les primes
                const bonuses = this.calculateEmployeeBonuses(entrepriseId, empId);
                const salaryAmount = employee.salary || 0;
                const totalAmount = salaryAmount + bonuses.total;
                
                if (totalAmount > 0) {
                    // Enregistrer le paiement comme transaction expense (salaire + primes)
                    const transaction = {
                        type: 'expense',
                        amount: totalAmount,
                        category: 'Salaire',
                        description: `Salaire de ${employee.firstname} ${employee.lastname} (${salaryAmount.toFixed(2)}€) + Primes (${bonuses.total.toFixed(2)}€)`,
                        date: paymentDate.split('T')[0]
                    };
                    this.addTransaction(entrepriseId, transaction);
                    
                    // Sauvegarder le dernier paiement
                    employee.lastSalaryAmount = totalAmount;
                    employee.lastSalaryDate = paymentDate;
                    employee.lastBonusPaymentDate = paymentDate;
                    
                    // Réinitialiser le revenue de l'employé
                    employee.totalRevenue = 0;
                    
                    totalPaid += totalAmount;
                }
            }
        });
        
        localStorage.setItem(key, JSON.stringify(employees));
        return totalPaid;
    }

    // Obtenir les statistiques filtrées par période
    getFilteredStats(entrepriseId, days) {
        const transactions = this.getTransactions(entrepriseId);
        const services = this.getServices(entrepriseId);
        const now = new Date();
        const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
        
        // Filtrer les transactions
        const filteredTransactions = transactions.filter(t => {
            const date = new Date(t.date);
            return date >= startDate;
        });
        
        // Filtrer les services
        const filteredServices = services.filter(s => {
            const date = new Date(s.date);
            return date >= startDate;
        });
        
        // Calculer les revenus
        const transactionIncome = filteredTransactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + parseFloat(t.amount), 0);
        
        const serviceIncome = filteredServices
            .reduce((sum, s) => sum + parseFloat(s.price), 0);
        
        const totalIncome = transactionIncome + serviceIncome;
        
        // Calculer les dépenses
        const expense = filteredTransactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + parseFloat(t.amount), 0);
        
        return {
            income: totalIncome,
            expense,
            balance: totalIncome - expense
        };
    }

    // Calculer le CA hebdomadaire de l'entreprise
    getWeeklyCompanyCA(entrepriseId) {
        return this.getFilteredStats(entrepriseId, 7).income;
    }

    // Calculer le CA hebdomadaire d'un employé
    getWeeklyEmployeeCA(entrepriseId, employeeId) {
        const services = this.getServices(entrepriseId);
        const employees = this.getEmployees(entrepriseId);
        const employee = employees.find(e => e.id === employeeId);
        const now = new Date();
        const startDate = new Date(now.getTime() - (7 * 24 * 60 * 60 * 1000));
        
        // Date du dernier paiement de primes
        const lastPayment = employee && employee.lastBonusPaymentDate ? new Date(employee.lastBonusPaymentDate) : null;
        
        const weeklyServices = services.filter(s => {
            const date = new Date(s.date);
            const isInWeek = date >= startDate && s.employeeId === employeeId;
            
            // Exclure les services déjà payés
            if (lastPayment && date <= lastPayment) {
                return false;
            }
            
            return isInWeek;
        });
        
        return weeklyServices.reduce((sum, s) => sum + parseFloat(s.price), 0);
    }

    // Calculer les primes d'un employé
    calculateEmployeeBonuses(entrepriseId, employeeId) {
        const employee = this.getEmployees(entrepriseId).find(e => e.id === employeeId);
        if (!employee) return { personalBonus: 0, companyBonus: 0, total: 0, quotaExceeded: false, weeklyCA: 0 };
        
        const weeklyEmployeeCA = this.getWeeklyEmployeeCA(entrepriseId, employeeId);
        const weeklyCompanyCA = this.getWeeklyCompanyCA(entrepriseId);
        const weeklyQuota = employee.weeklyQuota || 0;
        
        // Primes activées uniquement si le quota est dépassé
        const quotaExceeded = weeklyEmployeeCA >= weeklyQuota;
        
        let personalBonus = 0;
        let companyBonus = 0;
        
        if (quotaExceeded && weeklyQuota > 0) {
            personalBonus = weeklyEmployeeCA * (employee.personalBonus / 100);
            companyBonus = weeklyCompanyCA * (employee.companyBonus / 100);
        }
        
        return {
            personalBonus,
            companyBonus,
            total: personalBonus + companyBonus,
            quotaExceeded,
            weeklyCA: weeklyEmployeeCA
        };
    }
}

// Instance globale de la base de données
const db = new Database();
