// Gestion des configurations personnalisées des services par entreprise

class ServiceConfigManager {
    constructor() {
        this.initializeConfigs();
    }

    // Initialiser les configurations par défaut
    initializeConfigs() {
        // Les configs sont stockées par entreprise: serviceConfig_${entrepriseId}
    }

    // Obtenir la configuration d'une entreprise
    getConfig(entrepriseId) {
        const key = `serviceConfig_${entrepriseId}`;
        const defaultConfig = {
            transport: {
                citoyen: { employeePercent: 0, companyPercent: 0, showInRevenue: false },
                concitoyen: { employeePercent: 50, companyPercent: 50, showInRevenue: true },
                vip: { name: 'VIP', calculation: 'hourly', pricePerUnit: 200, showInRevenue: true }
            },
            restaurant: {
                tipPercent: 10,
                deliveryFee: 5
            },
            general: {
                hideFromHistory: [], // Liste des catégories à cacher
                hideFromRevenue: []  // Liste des catégories qui ne comptent pas dans les revenus
            }
        };
        
        const savedConfig = localStorage.getItem(key);
        return savedConfig ? JSON.parse(savedConfig) : defaultConfig;
    }

    // Sauvegarder la configuration
    saveConfig(entrepriseId, config) {
        const key = `serviceConfig_${entrepriseId}`;
        localStorage.setItem(key, JSON.stringify(config));
    }

    // Mettre à jour la config transport
    updateTransportConfig(entrepriseId, clientType, employeePercent, companyPercent, showInRevenue = true) {
        const config = this.getConfig(entrepriseId);
        if (!config.transport) config.transport = {};
        
        config.transport[clientType] = {
            employeePercent: parseFloat(employeePercent),
            companyPercent: parseFloat(companyPercent),
            showInRevenue: showInRevenue
        };
        
        this.saveConfig(entrepriseId, config);
    }

    // Mettre à jour la config VIP
    updateVIPConfig(entrepriseId, name, calculation, pricePerUnit) {
        const config = this.getConfig(entrepriseId);
        if (!config.transport) config.transport = {};
        
        config.transport.vip = {
            name: name,
            calculation: calculation, // 'hourly', 'km', 'fixed'
            pricePerUnit: parseFloat(pricePerUnit),
            showInRevenue: true
        };
        
        this.saveConfig(entrepriseId, config);
    }

    // Calculer le prix d'un service selon la configuration
    calculateServicePrice(entrepriseId, serviceType, baseAmount, quantity = 1) {
        const config = this.getConfig(entrepriseId);
        
        // Pour les transports
        if (config.transport && config.transport[serviceType.toLowerCase()]) {
            const typeConfig = config.transport[serviceType.toLowerCase()];
            
            if (serviceType.toLowerCase() === 'citoyen' && !typeConfig.showInRevenue) {
                return { total: 0, employeePart: 0, companyPart: 0, hideFromRevenue: true };
            }
            
            const total = baseAmount * quantity;
            const employeePart = total * (typeConfig.employeePercent / 100);
            const companyPart = total * (typeConfig.companyPercent / 100);
            
            return {
                total: total,
                employeePart: employeePart,
                companyPart: companyPart,
                hideFromRevenue: !typeConfig.showInRevenue
            };
        }
        
        // Par défaut
        return {
            total: baseAmount * quantity,
            employeePart: baseAmount * quantity,
            companyPart: 0,
            hideFromRevenue: false
        };
    }

    // Vérifier si un service doit être caché
    shouldHideFromRevenue(entrepriseId, category) {
        const config = this.getConfig(entrepriseId);
        return config.general && config.general.hideFromRevenue.includes(category);
    }

    shouldHideFromHistory(entrepriseId, category) {
        const config = this.getConfig(entrepriseId);
        return config.general && config.general.hideFromHistory.includes(category);
    }
}

// Instance globale
const serviceConfigManager = new ServiceConfigManager();
