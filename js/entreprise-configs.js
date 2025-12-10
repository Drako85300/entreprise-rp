// Configuration des types d'entreprises - Labels, terminologie et fonctionnalités

const ENTREPRISE_CONFIGS = {
    'Police': {
        name: 'Police',
        terminology: {
            service: 'Intervention',
            services: 'Interventions',
            addService: 'Enregistrer une intervention',
            servicesList: 'Interventions récentes',
            employee: 'Officier',
            employees: 'Officiers',
            categories: 'Types d\'interventions'
        },
        tabs: [
            { id: 'overview', icon: '🚔', label: 'Vue d\'ensemble' },
            { id: 'add-service', icon: '📝', label: 'Nouvelle Intervention' },
            { id: 'services', icon: '🚨', label: 'Mes Interventions' },
            { id: 'employees', icon: '👮', label: 'Équipe' }
        ],
        serviceTypes: [
            { name: 'Patrouille', type: 'fixed', price: 0, description: 'Patrouille de routine' },
            { name: 'Arrestation', type: 'fixed', price: 0, description: 'Arrestation d\'un suspect' },
            { name: 'Enquête', type: 'hourly', basePrice: 50, description: 'Enquête en cours' },
            { name: 'Escorte', type: 'fixed', price: 0, description: 'Escorte officielle' }
        ],
        fields: ['type', 'suspect', 'location', 'description'],
        hideFromRevenue: ['Patrouille'], // Ces services ne comptent pas dans les revenus
        customConfig: {
            showPublicRevenue: false, // Ne pas montrer les revenus publics
            trackTime: true // Suivre le temps d'intervention
        }
    },
    
    'Transport': {
        name: 'Transport',
        terminology: {
            service: 'Course',
            services: 'Courses',
            addService: 'Enregistrer une course',
            servicesList: 'Courses récentes',
            employee: 'Chauffeur',
            employees: 'Chauffeurs',
            categories: 'Types de courses'
        },
        tabs: [
            { id: 'overview', icon: '🚖', label: 'Tableau de bord' },
            { id: 'add-service', icon: '➕', label: 'Nouvelle Course' },
            { id: 'services', icon: '🗺️', label: 'Mes Courses' },
            { id: 'employees', icon: '👥', label: 'Chauffeurs' }
        ],
        serviceTypes: [
            { name: 'Citoyen', type: 'percentage', employeePercent: 0, companyPercent: 0, description: 'Course citoyenne (gratuite)' },
            { name: 'Concitoyen', type: 'percentage', employeePercent: 50, companyPercent: 50, description: 'Course standard', basePrice: 100 },
            { name: 'VIP', type: 'custom', calculation: 'hourly', pricePerUnit: 200, description: 'Course VIP (€/heure)' }
        ],
        fields: ['clientType', 'pickup', 'destination', 'distance', 'duration'],
        customConfig: {
            showDistance: true,
            showDuration: true,
            configurablePercentages: true
        }
    },
    
    'Medical': {
        name: 'Medical',
        terminology: {
            service: 'Intervention',
            services: 'Interventions',
            addService: 'Enregistrer une intervention',
            servicesList: 'Interventions médicales',
            employee: 'Médecin',
            employees: 'Personnel médical',
            categories: 'Types d\'interventions'
        },
        tabs: [
            { id: 'overview', icon: '🏥', label: 'Tableau de bord' },
            { id: 'add-service', icon: '🩺', label: 'Nouvelle Intervention' },
            { id: 'services', icon: '💉', label: 'Mes Interventions' },
            { id: 'employees', icon: '👨‍⚕️', label: 'Personnel' }
        ],
        serviceTypes: [
            { name: 'Urgence', type: 'fixed', price: 0, description: 'Intervention d\'urgence' },
            { name: 'Consultation', type: 'fixed', basePrice: 150, description: 'Consultation médicale' },
            { name: 'Chirurgie', type: 'fixed', basePrice: 5000, description: 'Intervention chirurgicale' },
            { name: 'Ambulance', type: 'fixed', price: 0, description: 'Transport médical' }
        ],
        fields: ['patientName', 'condition', 'treatment', 'location'],
        hideFromRevenue: ['Urgence', 'Ambulance'],
        customConfig: {
            showPatientInfo: true,
            trackMedicalData: true
        }
    },
    
    'Restaurant': {
        name: 'Restaurant',
        terminology: {
            service: 'Commande',
            services: 'Commandes',
            addService: 'Enregistrer une commande',
            servicesList: 'Commandes récentes',
            employee: 'Serveur',
            employees: 'Serveurs',
            categories: 'Types de menus'
        },
        tabs: [
            { id: 'overview', icon: '🍽️', label: 'Tableau de bord' },
            { id: 'add-service', icon: '📝', label: 'Nouvelle Commande' },
            { id: 'services', icon: '🍕', label: 'Mes Commandes' },
            { id: 'employees', icon: '👨‍🍳', label: 'Équipe' }
        ],
        serviceTypes: [
            { name: 'Sur place', type: 'fixed', basePrice: 50, description: 'Repas sur place' },
            { name: 'À emporter', type: 'fixed', basePrice: 40, description: 'Repas à emporter' },
            { name: 'Livraison', type: 'percentage', employeePercent: 80, companyPercent: 20, basePrice: 60, description: 'Livraison' },
            { name: 'Banquet', type: 'custom', calculation: 'perPerson', pricePerUnit: 100, description: 'Banquet (€/personne)' }
        ],
        fields: ['tableNumber', 'items', 'paymentMethod'],
        customConfig: {
            showTableNumber: true,
            tipSystem: true
        }
    },
    
    'Garage': {
        name: 'Garage',
        terminology: {
            service: 'Réparation',
            services: 'Réparations',
            addService: 'Enregistrer une réparation',
            servicesList: 'Réparations récentes',
            employee: 'Mécanicien',
            employees: 'Mécaniciens',
            categories: 'Types de réparations'
        },
        tabs: [
            { id: 'overview', icon: '🔧', label: 'Tableau de bord' },
            { id: 'add-service', icon: '🛠️', label: 'Nouvelle Réparation' },
            { id: 'services', icon: '🚗', label: 'Mes Réparations' },
            { id: 'employees', icon: '👨‍🔧', label: 'Mécaniciens' }
        ],
        serviceTypes: [
            { name: 'Réparation légère', type: 'fixed', basePrice: 500, description: 'Petites réparations' },
            { name: 'Réparation lourde', type: 'fixed', basePrice: 2000, description: 'Grosses réparations' },
            { name: 'Personnalisation', type: 'custom', calculation: 'negotiated', description: 'Prix à négocier' },
            { name: 'Entretien', type: 'fixed', basePrice: 300, description: 'Entretien régulier' }
        ],
        fields: ['vehicleType', 'vehiclePlate', 'workDescription', 'parts'],
        customConfig: {
            showVehicleInfo: true,
            partsInventory: true
        }
    },
    
    'Commerce': {
        name: 'Commerce',
        terminology: {
            service: 'Vente',
            services: 'Ventes',
            addService: 'Enregistrer une vente',
            servicesList: 'Ventes récentes',
            employee: 'Vendeur',
            employees: 'Vendeurs',
            categories: 'Catégories de produits'
        },
        tabs: [
            { id: 'overview', icon: '🛒', label: 'Tableau de bord' },
            { id: 'add-service', icon: '💳', label: 'Nouvelle Vente' },
            { id: 'services', icon: '📦', label: 'Mes Ventes' },
            { id: 'employees', icon: '👥', label: 'Vendeurs' }
        ],
        serviceTypes: [
            { name: 'Vente comptoir', type: 'fixed', basePrice: 0, description: 'Vente directe' },
            { name: 'Vente en gros', type: 'percentage', employeePercent: 90, companyPercent: 10, description: 'Vente en grande quantité' },
            { name: 'Service client', type: 'fixed', price: 0, description: 'Assistance client' }
        ],
        fields: ['items', 'quantity', 'paymentMethod'],
        customConfig: {
            showInventory: true,
            showQuantity: true
        }
    },
    
    'Concessionnaire': {
        name: 'Concessionnaire',
        terminology: {
            service: 'Vente véhicule',
            services: 'Ventes de véhicules',
            addService: 'Enregistrer une vente',
            servicesList: 'Ventes récentes',
            employee: 'Vendeur',
            employees: 'Vendeurs',
            categories: 'Types de véhicules'
        },
        tabs: [
            { id: 'overview', icon: '🚗', label: 'Tableau de bord' },
            { id: 'add-service', icon: '💰', label: 'Nouvelle Vente' },
            { id: 'services', icon: '🚙', label: 'Mes Ventes' },
            { id: 'employees', icon: '👥', label: 'Vendeurs' }
        ],
        serviceTypes: [
            { name: 'Voiture standard', type: 'fixed', basePrice: 50000, description: 'Véhicule standard' },
            { name: 'Voiture sport', type: 'fixed', basePrice: 150000, description: 'Véhicule sportif' },
            { name: 'Voiture luxe', type: 'fixed', basePrice: 300000, description: 'Véhicule de luxe' },
            { name: 'Moto', type: 'fixed', basePrice: 25000, description: 'Moto' }
        ],
        fields: ['vehicleModel', 'vehicleColor', 'clientName', 'financing'],
        customConfig: {
            showVehicleDetails: true,
            financingOptions: true
        }
    },
    
    'Divertissement': {
        name: 'Divertissement',
        terminology: {
            service: 'Prestation',
            services: 'Prestations',
            addService: 'Enregistrer une prestation',
            servicesList: 'Prestations récentes',
            employee: 'Artiste',
            employees: 'Artistes',
            categories: 'Types de prestations'
        },
        tabs: [
            { id: 'overview', icon: '🎭', label: 'Tableau de bord' },
            { id: 'add-service', icon: '🎵', label: 'Nouvelle Prestation' },
            { id: 'services', icon: '🎸', label: 'Mes Prestations' },
            { id: 'employees', icon: '🎤', label: 'Artistes' }
        ],
        serviceTypes: [
            { name: 'DJ Set', type: 'hourly', pricePerUnit: 500, description: 'Set de DJ (€/heure)' },
            { name: 'Concert', type: 'fixed', basePrice: 10000, description: 'Concert live' },
            { name: 'Animation', type: 'hourly', pricePerUnit: 300, description: 'Animation (€/heure)' },
            { name: 'Événement privé', type: 'custom', calculation: 'negotiated', description: 'Prix à négocier' }
        ],
        fields: ['eventType', 'duration', 'attendees', 'location'],
        customConfig: {
            showEventDetails: true,
            showAttendees: true
        }
    },
    
    'Criminel': {
        name: 'Criminel',
        terminology: {
            service: 'Opération',
            services: 'Opérations',
            addService: 'Enregistrer une opération',
            servicesList: 'Opérations récentes',
            employee: 'Membre',
            employees: 'Membres',
            categories: 'Types d\'opérations'
        },
        tabs: [
            { id: 'overview', icon: '🔫', label: 'Tableau de bord' },
            { id: 'add-service', icon: '💼', label: 'Nouvelle Opération' },
            { id: 'services', icon: '🔒', label: 'Mes Opérations' },
            { id: 'employees', icon: '👥', label: 'Membres' }
        ],
        serviceTypes: [
            { name: 'Deal', type: 'percentage', employeePercent: 70, companyPercent: 30, description: 'Transaction' },
            { name: 'Braquage', type: 'percentage', employeePercent: 60, companyPercent: 40, description: 'Braquage' },
            { name: 'Contrat', type: 'fixed', basePrice: 50000, description: 'Contrat' },
            { name: 'Livraison', type: 'fixed', basePrice: 10000, description: 'Livraison' }
        ],
        fields: ['target', 'location', 'crew', 'takeAmount'],
        hideFromRevenue: [], // Toutes les opérations comptent
        customConfig: {
            secretMode: true, // Mode discret
            showCrew: true
        }
    }
};

// Fonction pour obtenir la configuration d'une entreprise
function getEntrepriseConfig(entrepriseType) {
    return ENTREPRISE_CONFIGS[entrepriseType] || ENTREPRISE_CONFIGS['Commerce'];
}

// Fonction pour obtenir la terminologie
function getTerminology(entrepriseType, key) {
    const config = getEntrepriseConfig(entrepriseType);
    return config.terminology[key] || key;
}
