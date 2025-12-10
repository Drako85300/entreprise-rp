// Application principale - Gestionnaire de Comptabilité GTA RP

// Variables globales
let currentChart = null;

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Vérifier si l'utilisateur est déjà connecté
    if (authManager.isAuthenticated()) {
        showDashboard();
    } else {
        showLoginPage();
    }

    // Event listeners
    setupEventListeners();
}

// Configuration des event listeners
function setupEventListeners() {
    // Formulaire de connexion
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Bouton de déconnexion
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }



    // Bouton Admin
    const adminBtn = document.getElementById('admin-btn');
    if (adminBtn) {
        adminBtn.addEventListener('click', openAdminModal);
    }

    const closeAdminModal = document.getElementById('close-admin-modal');
    if (closeAdminModal) {
        closeAdminModal.addEventListener('click', closeAdminModalFunc);
    }

    const cancelAdminBtn = document.getElementById('cancel-admin-btn');
    if (cancelAdminBtn) {
        cancelAdminBtn.addEventListener('click', closeAdminModalFunc);
    }

    const adminForm = document.getElementById('admin-form');
    if (adminForm) {
        adminForm.addEventListener('submit', handleAdminPasswordChange);
    }

    const createEntrepriseBtn = document.getElementById('create-entreprise-btn');
    if (createEntrepriseBtn) {
        createEntrepriseBtn.addEventListener('click', handleCreateEntreprise);
    }

    const changePasswordBtn = document.getElementById('change-password-btn');
    if (changePasswordBtn) {
        changePasswordBtn.addEventListener('click', openChangePasswordModal);
    }

    // Modal de création d'entreprise
    const closeCreateEntrepriseModalBtn = document.getElementById('close-create-entreprise-modal');
    if (closeCreateEntrepriseModalBtn) {
        closeCreateEntrepriseModalBtn.addEventListener('click', closeCreateEntrepriseModal);
    }

    const cancelCreateEntrepriseBtn = document.getElementById('cancel-create-entreprise-btn');
    if (cancelCreateEntrepriseBtn) {
        cancelCreateEntrepriseBtn.addEventListener('click', closeCreateEntrepriseModal);
    }

    const createEntrepriseForm = document.getElementById('create-entreprise-form');
    if (createEntrepriseForm) {
        createEntrepriseForm.addEventListener('submit', submitCreateEntreprise);
    }

    // Modal de changement de mot de passe
    const closeChangePasswordModalBtn = document.getElementById('close-change-password-modal');
    if (closeChangePasswordModalBtn) {
        closeChangePasswordModalBtn.addEventListener('click', closeChangePasswordModal);
    }

    const cancelChangePasswordBtn = document.getElementById('cancel-change-password-btn');
    if (cancelChangePasswordBtn) {
        cancelChangePasswordBtn.addEventListener('click', closeChangePasswordModal);
    }

    // Clic en dehors du modal
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('transaction-modal');
        if (e.target === modal) {
            closeTransactionModal();
        }
        const adminModal = document.getElementById('admin-modal');
        if (e.target === adminModal) {
            closeAdminModalFunc();
        }
    });
}

// Afficher la page de connexion
function showLoginPage() {
    document.getElementById('login-page').classList.add('active');
    document.getElementById('dashboard-page').classList.remove('active');
    
    // Charger la liste des entreprises
    loadEntreprisesList();
}

// Afficher le dashboard
function showDashboard() {
    document.getElementById('login-page').classList.remove('active');
    document.getElementById('dashboard-page').classList.add('active');
    
    // Mettre à jour le nom de l'entreprise et appliquer le thème
    const entreprise = authManager.getCurrentEntreprise();
    if (entreprise) {
        const nameElement = document.getElementById('entreprise-name');
        nameElement.textContent = entreprise.name.toUpperCase();
        
        // Vérifier s'il y a un thème personnalisé
        const customTheme = loadCustomThemeIfExists();
        const theme = customTheme || getThemeForEntreprise(entreprise.type);
        applyTheme(theme);
        
        // Vérifier s'il y a des paramètres personnalisés
        const customSettings = loadCustomSettingsIfExists();
        
        // Appliquer la couleur, la taille et la police du nom (personnalisées ou par défaut)
        const nameColor = customSettings?.nameColor || theme.accentColor;
        const nameSize = customSettings?.nameSize || 1.8;
        const nameFont = customSettings?.nameFont || "Inter, 'Segoe UI', system-ui, -apple-system, sans-serif";
        nameElement.style.color = nameColor;
        nameElement.style.fontSize = `${nameSize}rem`;
        nameElement.style.fontFamily = nameFont;
        nameElement.style.textShadow = `0 0 30px ${nameColor}80, 0 0 15px ${nameColor}60`;
        nameElement.style.fontWeight = '900';
        nameElement.style.letterSpacing = '2px';
        nameElement.style.textAlign = 'center';
        
        // Appliquer l'image de fond si elle existe
        if (customSettings?.backgroundImage) {
            applyBackgroundImage(customSettings.backgroundImage, customSettings.backgroundOpacity || 50);
        }

        // Appliquer les couleurs personnalisées
        if (customSettings) {
            applyCustomColors(customSettings);
        }
        
        // Personnaliser les labels selon le type
        customizeLabelsForType(entreprise.type);
    }
    
    // Configurer tous les event listeners du dashboard maintenant qu'il est visible
    setupDashboardEventListeners();
    
    // Charger les données
    updateDashboard();
    loadCategories();
    loadEntrepriseInfo();
}

function customizeLabelsForType(entrepriseType) {
    const config = getEntrepriseConfig(entrepriseType);
    if (!config) return;
    
    console.log('Customizing labels for:', entrepriseType, config);
    
    // Attendre que le DOM soit prêt
    setTimeout(() => {
        // Mettre à jour les boutons
        const addServiceBtn = document.querySelector('#add-service-btn');
        if (addServiceBtn) {
            addServiceBtn.innerHTML = `<span>+</span> ${config.terminology.addService}`;
        }
        
        // Mettre à jour les titres de modals
        const serviceModalTitle = document.querySelector('#service-modal h2');
        if (serviceModalTitle) {
            serviceModalTitle.textContent = config.terminology.addService;
        }
        
        const categoriesModalTitle = document.querySelector('#categories-modal h2');
        if (categoriesModalTitle) {
            categoriesModalTitle.textContent = `Gérer les ${config.terminology.categories.toLowerCase()}`;
        }
        
        const employeesModalTitle = document.querySelector('#employees-modal h2');
        if (employeesModalTitle) {
            employeesModalTitle.textContent = `Gestionnaire des ${config.terminology.employees.toLowerCase()}`;
        }
        
        // Mettre à jour le bouton Payer les employés
        const payEmployeesBtn = document.querySelector('#pay-employees-btn');
        if (payEmployeesBtn) {
            payEmployeesBtn.innerHTML = `💵 Payer les ${config.terminology.employees.toLowerCase()}`;
        }
        
        // Mettre à jour les onglets TRANSACTIONS et SERVICES
        const transactionsTab = document.querySelector('[data-section="transactions"]');
        if (transactionsTab) {
            transactionsTab.innerHTML = `💰 TRANSACTIONS`;
        }
        
        const servicesTab = document.querySelector('[data-section="services"]');
        if (servicesTab) {
            servicesTab.innerHTML = `📋 ${config.terminology.services.toUpperCase()}`;
        }
        
        console.log('Labels customized successfully');
    }, 100);
}

// Configuration des event listeners du dashboard
function setupDashboardEventListeners() {
    // Tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Modal de transaction
    const addTransactionBtn = document.getElementById('add-transaction-btn');
    if (addTransactionBtn) {
        addTransactionBtn.addEventListener('click', openTransactionModal);
    }

    // Gérer les catégories
    const manageCategoriesBtn = document.getElementById('manage-categories-btn');
    if (manageCategoriesBtn) {
        manageCategoriesBtn.addEventListener('click', openCategoriesModal);
    }

    const closeCategoriesModal = document.getElementById('close-categories-modal');
    if (closeCategoriesModal) {
        closeCategoriesModal.addEventListener('click', closeCategoriesModalFunc);
    }

    const addIncomeCategoryBtn = document.getElementById('add-income-category-btn');
    if (addIncomeCategoryBtn) {
        addIncomeCategoryBtn.addEventListener('click', () => handleAddCategoryInModal('income'));
    }

    const addExpenseCategoryBtn = document.getElementById('add-expense-category-btn');
    if (addExpenseCategoryBtn) {
        addExpenseCategoryBtn.addEventListener('click', () => handleAddCategoryInModal('expense'));
    }

    const addServiceCategoryBtn = document.getElementById('add-service-category-btn');
    if (addServiceCategoryBtn) {
        addServiceCategoryBtn.addEventListener('click', () => handleAddCategoryInModal('service'));
    }

    // Services
    const addServiceBtn = document.getElementById('add-service-btn');
    if (addServiceBtn) {
        addServiceBtn.addEventListener('click', openServiceModal);
    }

    const closeServiceModal = document.getElementById('close-service-modal');
    if (closeServiceModal) {
        closeServiceModal.addEventListener('click', closeServiceModalFunc);
    }

    const cancelServiceBtn = document.getElementById('cancel-service-btn');
    if (cancelServiceBtn) {
        cancelServiceBtn.addEventListener('click', closeServiceModalFunc);
    }

    const serviceForm = document.getElementById('service-form');
    if (serviceForm) {
        serviceForm.addEventListener('submit', handleAddService);
    }

    // Employés
    const manageEmployeesBtn = document.getElementById('manage-employees-btn');
    if (manageEmployeesBtn) {
        manageEmployeesBtn.addEventListener('click', openEmployeesModal);
    }

    const closeEmployeesModal = document.getElementById('close-employees-modal');
    if (closeEmployeesModal) {
        closeEmployeesModal.addEventListener('click', closeEmployeesModalFunc);
    }

    const employeeForm = document.getElementById('employee-form');
    if (employeeForm) {
        employeeForm.addEventListener('submit', handleAddEmployee);
    }

    // Personnalisation du thème
    const openThemeCustomizerBtn = document.getElementById('open-theme-customizer-btn');
    if (openThemeCustomizerBtn) {
        openThemeCustomizerBtn.addEventListener('click', openThemeCustomizerModal);
    }

    const closeThemeCustomizerModal = document.getElementById('close-theme-customizer-modal');
    if (closeThemeCustomizerModal) {
        closeThemeCustomizerModal.addEventListener('click', closeThemeCustomizerModalFunc);
    }

    const cancelThemeCustomizerBtn = document.getElementById('cancel-theme-customizer-btn');
    if (cancelThemeCustomizerBtn) {
        cancelThemeCustomizerBtn.addEventListener('click', closeThemeCustomizerModalFunc);
    }

    const applyCustomThemeBtn = document.getElementById('apply-custom-theme-btn');
    if (applyCustomThemeBtn) {
        applyCustomThemeBtn.addEventListener('click', handleApplyCustomTheme);
    }

    const resetThemeBtn = document.getElementById('reset-theme-btn');
    if (resetThemeBtn) {
        resetThemeBtn.addEventListener('click', handleResetTheme);
    }

    const applyAllCustomThemeBtn = document.getElementById('apply-all-custom-theme-btn');
    if (applyAllCustomThemeBtn) {
        applyAllCustomThemeBtn.addEventListener('click', handleApplyCustomTheme);
    }

    // Sous-modaux de personnalisation
    const openDashboardColorsBtn = document.getElementById('open-dashboard-colors-btn');
    if (openDashboardColorsBtn) {
        openDashboardColorsBtn.addEventListener('click', function() {
            document.getElementById('dashboard-colors-modal').style.display = 'block';
        });
    }

    const closeDashboardColorsModal = document.getElementById('close-dashboard-colors-modal');
    if (closeDashboardColorsModal) {
        closeDashboardColorsModal.addEventListener('click', function() {
            document.getElementById('dashboard-colors-modal').style.display = 'none';
        });
    }

    const openCompanyNameBtn = document.getElementById('open-company-name-btn');
    if (openCompanyNameBtn) {
        openCompanyNameBtn.addEventListener('click', function() {
            document.getElementById('company-name-modal').style.display = 'block';
        });
    }

    const closeCompanyNameModal = document.getElementById('close-company-name-modal');
    if (closeCompanyNameModal) {
        closeCompanyNameModal.addEventListener('click', function() {
            document.getElementById('company-name-modal').style.display = 'none';
        });
    }

    const openTabsBordersBtn = document.getElementById('open-tabs-borders-btn');
    if (openTabsBordersBtn) {
        openTabsBordersBtn.addEventListener('click', function() {
            document.getElementById('tabs-borders-modal').style.display = 'block';
        });
    }

    const closeTabsBordersModal = document.getElementById('close-tabs-borders-modal');
    if (closeTabsBordersModal) {
        closeTabsBordersModal.addEventListener('click', function() {
            document.getElementById('tabs-borders-modal').style.display = 'none';
        });
    }

    const openButtonsFormsBtn = document.getElementById('open-buttons-forms-btn');
    if (openButtonsFormsBtn) {
        openButtonsFormsBtn.addEventListener('click', function() {
            document.getElementById('buttons-forms-modal').style.display = 'block';
        });
    }

    const closeButtonsFormsModal = document.getElementById('close-buttons-forms-modal');
    if (closeButtonsFormsModal) {
        closeButtonsFormsModal.addEventListener('click', function() {
            document.getElementById('buttons-forms-modal').style.display = 'none';
        });
    }

    const openModalsTitlesBtn = document.getElementById('open-modals-titles-btn');
    if (openModalsTitlesBtn) {
        openModalsTitlesBtn.addEventListener('click', function() {
            document.getElementById('modals-titles-modal').style.display = 'block';
        });
    }

    const closeModalsTitlesModal = document.getElementById('close-modals-titles-modal');
    if (closeModalsTitlesModal) {
        closeModalsTitlesModal.addEventListener('click', function() {
            document.getElementById('modals-titles-modal').style.display = 'none';
        });
    }

    const openBackgroundImageBtn = document.getElementById('open-background-image-btn');
    if (openBackgroundImageBtn) {
        openBackgroundImageBtn.addEventListener('click', function() {
            document.getElementById('background-image-modal').style.display = 'block';
        });
    }

    const closeBackgroundImageModal = document.getElementById('close-background-image-modal');
    if (closeBackgroundImageModal) {
        closeBackgroundImageModal.addEventListener('click', function() {
            document.getElementById('background-image-modal').style.display = 'none';
        });
    }

    const openTextColorsBtn = document.getElementById('open-text-colors-btn');
    if (openTextColorsBtn) {
        openTextColorsBtn.addEventListener('click', function() {
            document.getElementById('text-colors-modal').style.display = 'block';
        });
    }

    const closeTextColorsModal = document.getElementById('close-text-colors-modal');
    if (closeTextColorsModal) {
        closeTextColorsModal.addEventListener('click', function() {
            document.getElementById('text-colors-modal').style.display = 'none';
        });
    }

    // Mise à jour en temps réel des valeurs hexadécimales
    const primaryColorInput = document.getElementById('custom-primary-color');
    if (primaryColorInput) {
        primaryColorInput.addEventListener('input', function() {
            document.getElementById('primary-color-value').textContent = this.value.toUpperCase();
        });
    }

    const secondaryColorInput = document.getElementById('custom-secondary-color');
    if (secondaryColorInput) {
        secondaryColorInput.addEventListener('input', function() {
            document.getElementById('secondary-color-value').textContent = this.value.toUpperCase();
        });
    }

    const accentColorInput = document.getElementById('custom-accent-color');
    if (accentColorInput) {
        accentColorInput.addEventListener('input', function() {
            document.getElementById('accent-color-value').textContent = this.value.toUpperCase();
        });
    }

    const nameColorInput = document.getElementById('custom-name-color');
    if (nameColorInput) {
        nameColorInput.addEventListener('input', function() {
            document.getElementById('name-color-value').textContent = this.value.toUpperCase();
        });
    }

    const opacityInput = document.getElementById('custom-background-opacity');
    if (opacityInput) {
        opacityInput.addEventListener('input', function() {
            document.getElementById('opacity-value').textContent = this.value;
        });
    }

    const nameSizeInput = document.getElementById('custom-name-size');
    if (nameSizeInput) {
        nameSizeInput.addEventListener('input', function() {
            document.getElementById('name-size-value').textContent = this.value;
        });
    }

    // Nouveaux color pickers
    const tabColorInput = document.getElementById('custom-tab-color');
    if (tabColorInput) {
        tabColorInput.addEventListener('input', function() {
            document.getElementById('tab-color-value').textContent = this.value.toUpperCase();
        });
    }

    const borderColorInput = document.getElementById('custom-border-color');
    if (borderColorInput) {
        borderColorInput.addEventListener('input', function() {
            document.getElementById('border-color-value').textContent = this.value.toUpperCase();
        });
    }

    const buttonColorInput = document.getElementById('custom-button-color');
    if (buttonColorInput) {
        buttonColorInput.addEventListener('input', function() {
            document.getElementById('button-color-value').textContent = this.value.toUpperCase();
        });
    }

    const formColorInput = document.getElementById('custom-form-color');
    if (formColorInput) {
        formColorInput.addEventListener('input', function() {
            document.getElementById('form-color-value').textContent = this.value.toUpperCase();
        });
    }

    const modalColorInput = document.getElementById('custom-modal-color');
    if (modalColorInput) {
        modalColorInput.addEventListener('input', function() {
            document.getElementById('modal-color-value').textContent = this.value.toUpperCase();
        });
    }

    const titleColorInput = document.getElementById('custom-title-color');
    if (titleColorInput) {
        titleColorInput.addEventListener('input', function() {
            document.getElementById('title-color-value').textContent = this.value.toUpperCase();
        });
    }

    const headerTextColorInput = document.getElementById('custom-header-text-color');
    if (headerTextColorInput) {
        headerTextColorInput.addEventListener('input', function() {
            document.getElementById('header-text-color-value').textContent = this.value.toUpperCase();
        });
    }

    const generalTextColorInput = document.getElementById('custom-general-text-color');
    if (generalTextColorInput) {
        generalTextColorInput.addEventListener('input', function() {
            document.getElementById('general-text-color-value').textContent = this.value.toUpperCase();
        });
    }

    const containerBorderColorInput = document.getElementById('custom-container-border-color');
    if (containerBorderColorInput) {
        containerBorderColorInput.addEventListener('input', function() {
            document.getElementById('container-border-color-value').textContent = this.value.toUpperCase();
        });
    }

    const modalBorderColorInput = document.getElementById('custom-modal-border-color');
    if (modalBorderColorInput) {
        modalBorderColorInput.addEventListener('input', function() {
            document.getElementById('modal-border-color-value').textContent = this.value.toUpperCase();
        });
    }

    const chartColorInput = document.getElementById('custom-chart-color');
    if (chartColorInput) {
        chartColorInput.addEventListener('input', function() {
            document.getElementById('chart-color-value').textContent = this.value.toUpperCase();
        });
    }

    const cardBorderColorInput = document.getElementById('custom-card-border-color');
    if (cardBorderColorInput) {
        cardBorderColorInput.addEventListener('input', function() {
            document.getElementById('card-border-color-value').textContent = this.value.toUpperCase();
        });
    }

    // Quotas
    const manageQuotasBtn = document.getElementById('manage-quotas-btn');
    if (manageQuotasBtn) {
        manageQuotasBtn.addEventListener('click', openQuotasModal);
    }

    const closeQuotasModal = document.getElementById('close-quotas-modal');
    if (closeQuotasModal) {
        closeQuotasModal.addEventListener('click', closeQuotasModalFunc);
    }

    const cancelQuotasBtn = document.getElementById('cancel-quotas-btn');
    if (cancelQuotasBtn) {
        cancelQuotasBtn.addEventListener('click', closeQuotasModalFunc);
    }

    const saveQuotasBtn = document.getElementById('save-quotas-btn');
    if (saveQuotasBtn) {
        saveQuotasBtn.addEventListener('click', handleSaveQuotas);
    }

    // Modals de transaction
    const closeModal = document.getElementById('close-transaction-modal');
    if (closeModal) {
        closeModal.addEventListener('click', closeTransactionModal);
    }

    const cancelBtn = document.getElementById('cancel-transaction-btn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeTransactionModal);
    }

    const transactionForm = document.getElementById('transaction-form');
    if (transactionForm) {
        transactionForm.addEventListener('submit', handleAddTransaction);
    }

    const transactionType = document.getElementById('transaction-type');
    if (transactionType) {
        transactionType.addEventListener('change', function() {
            loadCategories();
        });
    }

    // Filtres de transactions
    const applyFilterBtn = document.getElementById('apply-filter-btn');
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', handleApplyFilters);
    }

    // Génération de rapport
    const generateReportBtn = document.getElementById('generate-report-btn');
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', handleGenerateReport);
    }

    const reportTypeSelect = document.getElementById('report-type');
    if (reportTypeSelect) {
        reportTypeSelect.addEventListener('change', handleReportTypeChange);
    }

    // Paiement des employés
    const payEmployeesBtn = document.getElementById('pay-employees-btn');
    if (payEmployeesBtn) {
        payEmployeesBtn.addEventListener('click', openPayEmployeesModal);
    }

    const closePayEmployeesModal = document.getElementById('close-pay-employees-modal');
    if (closePayEmployeesModal) {
        closePayEmployeesModal.addEventListener('click', closePayEmployeesModalFunc);
    }

    const cancelPayEmployeesBtn = document.getElementById('cancel-pay-employees-btn');
    if (cancelPayEmployeesBtn) {
        cancelPayEmployeesBtn.addEventListener('click', closePayEmployeesModalFunc);
    }

    const confirmPayEmployeesBtn = document.getElementById('confirm-pay-employees-btn');
    if (confirmPayEmployeesBtn) {
        confirmPayEmployeesBtn.addEventListener('click', handlePayEmployees);
    }

    // Filtres de période
    const timeframeBtns = document.querySelectorAll('.timeframe-btn');
    timeframeBtns.forEach(btn => {
        btn.addEventListener('click', () => handleTimeframeChange(btn));
    });
}

// Charger la liste des entreprises
function loadEntreprisesList() {
    const select = document.getElementById('entreprise-select');
    if (!select) return;

    const entreprises = db.getAllEntreprises();
    select.innerHTML = '<option value="">Sélectionner une entreprise</option>';
    
    entreprises.forEach(e => {
        const option = document.createElement('option');
        option.value = e.id;
        option.textContent = `${e.name} (${e.type})`;
        select.appendChild(option);
    });
}

// Gérer la connexion
function handleLogin(e) {
    e.preventDefault();
    
    const entrepriseId = document.getElementById('entreprise-select').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('login-error');
    
    if (!entrepriseId) {
        errorDiv.textContent = 'Veuillez sélectionner une entreprise';
        return;
    }
    
    if (authManager.login(entrepriseId, password)) {
        errorDiv.textContent = '';
        showDashboard();
        document.getElementById('password').value = '';
    } else {
        errorDiv.textContent = 'Code d\'accès incorrect';
    }
}

// Gérer la déconnexion
function handleLogout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        authManager.logout();
        showLoginPage();
    }
}

// Changer d'onglet
function switchTab(tabName) {
    // Retirer la classe active de tous les boutons et contenus
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Ajouter la classe active au bouton et contenu sélectionnés
    const selectedBtn = document.querySelector(`[data-tab="${tabName}"]`);
    const selectedTab = document.getElementById(`${tabName}-tab`);
    
    if (selectedBtn) {
        selectedBtn.classList.add('active');
    }
    
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Charger les données spécifiques à l'onglet
    if (tabName === 'transactions') {
        transactionManager.displayTransactions();
    } else if (tabName === 'services') {
        if (typeof serviceManager !== 'undefined') {
            serviceManager.displayServices();
        }
    } else if (tabName === 'overview') {
        updateDashboard();
    } else if (tabName === 'settings') {
        loadEntrepriseInfo();
    }
}

// Mettre à jour le dashboard
function updateDashboard() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;

    // Mettre à jour les statistiques
    updateStats();
    
    // Mettre à jour le graphique
    updateChart();
    
    // Afficher les transactions récentes
    transactionManager.displayRecentTransactions();
}

// Variable globale pour stocker le filtre de période actuel
let currentTimeframeDays = 30;

// Variables globales pour la pagination des employés
let employeesCurrentPage = 1;
const employeesPerPage = 20;

// Mettre à jour les statistiques
function updateStats() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;

    let stats;
    if (currentTimeframeDays === 30) {
        // Utiliser les stats mensuelles pour 1 mois
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        stats = db.getMonthlyStats(entrepriseId, currentYear, currentMonth);
    } else {
        // Utiliser les stats filtrées pour les autres périodes
        stats = db.getFilteredStats(entrepriseId, currentTimeframeDays);
    }
    
    const balance = db.getBalance(entrepriseId);

    // Mettre à jour l'affichage
    document.getElementById('current-balance').textContent = `${balance.toFixed(2)} €`;
    document.getElementById('monthly-income').textContent = `${stats.income.toFixed(2)} €`;
    document.getElementById('monthly-expenses').textContent = `${stats.expense.toFixed(2)} €`;
    
    const monthlyBalanceElem = document.getElementById('monthly-balance');
    const monthlyBalance = stats.balance;
    monthlyBalanceElem.textContent = `${monthlyBalance.toFixed(2)} €`;
    monthlyBalanceElem.style.color = monthlyBalance >= 0 ? 'var(--success-color)' : 'var(--danger-color)';
}

// Mettre à jour le graphique
let currentChartPeriod = 30; // Période par défaut: 30 jours (1 mois)

function updateChart(days = currentChartPeriod) {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;

    let data;
    let periodLabel;
    
    if (days === 30) {
        data = db.getLast12MonthsData(entrepriseId);
        periodLabel = 'mensuelle';
    } else {
        data = db.getDataForPeriod(entrepriseId, days);
        if (days === 1) periodLabel = 'du jour';
        else if (days === 3) periodLabel = 'sur 3 jours';
        else if (days === 7) periodLabel = 'sur 7 jours';
        else if (days === 15) periodLabel = 'sur 15 jours';
    }
    
    // Mettre à jour le label
    const chartPeriodLabel = document.getElementById('chart-period-label');
    if (chartPeriodLabel) {
        chartPeriodLabel.textContent = periodLabel;
    }
    
    const canvas = document.getElementById('monthly-chart');
    if (!canvas) return;

    // Détruire l'ancien graphique s'il existe
    if (currentChart) {
        currentChart.destroy();
    }

    // Créer un graphique simple avec canvas
    const ctx = canvas.getContext('2d');
    const width = canvas.parentElement.clientWidth;
    const height = 300;
    canvas.width = width;
    canvas.height = height;

    // Dessiner le graphique
    drawChart(ctx, data, width, height, days);
}

function updateChartPeriod(days) {
    currentChartPeriod = days;
    updateChart(days);
}

// Dessiner le graphique (version simple sans bibliothèque)
function drawChart(ctx, data, width, height, days = 30) {
    const padding = 50;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // Trouver les valeurs max
    const maxValue = Math.max(...data.map(d => Math.max(d.income, d.expense)));
    const scale = chartHeight / (maxValue * 1.1 || 1);
    
    // Récupérer la couleur personnalisée du graphique
    const entreprise = authManager.getCurrentEntreprise();
    const customSettings = entreprise ? JSON.parse(localStorage.getItem('customSettings') || '{}')[entreprise.id] : null;
    const chartColor = customSettings?.chartColor || '#6366f1';
    
    // Dessiner le fond blanc
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    // Dessiner les axes
    ctx.strokeStyle = chartColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // Dessiner les barres
    const barWidth = chartWidth / (data.length * 2.5);
    const spacing = barWidth * 0.5;
    
    data.forEach((d, i) => {
        const x = padding + (i * (barWidth * 2 + spacing));
        const incomeHeight = d.income * scale;
        const expenseHeight = d.expense * scale;
        
        // Barre de revenus
        ctx.fillStyle = '#27ae60';
        ctx.fillRect(x, height - padding - incomeHeight, barWidth, incomeHeight);
        
        // Barre de dépenses
        ctx.fillStyle = '#e74c3c';
        ctx.fillRect(x + barWidth, height - padding - expenseHeight, barWidth, expenseHeight);
        
        // Labels des mois
        ctx.fillStyle = '#2c3e50';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(d.month, x + barWidth, height - padding + 20);
    });
    
    // Légende
    ctx.fillStyle = '#27ae60';
    ctx.fillRect(width - padding - 150, 20, 20, 15);
    ctx.fillStyle = '#2c3e50';
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('Revenus', width - padding - 125, 32);
    
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(width - padding - 150, 40, 20, 15);
    ctx.fillStyle = '#2c3e50';
    ctx.fillText('Dépenses', width - padding - 125, 52);
}

// Ouvrir le modal de transaction
function openTransactionModal() {
    const modal = document.getElementById('transaction-modal');
    modal.classList.add('active');
    
    // Réinitialiser le formulaire
    document.getElementById('transaction-form').reset();
    
    // Définir la date du jour par défaut
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('transaction-date').value = today;
    
    // Charger les catégories
    loadTransactionCategories();
}

// Fermer le modal de transaction
function closeTransactionModal() {
    const modal = document.getElementById('transaction-modal');
    modal.classList.remove('active');
}

// Charger les catégories pour le formulaire de transaction
function loadTransactionCategories() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;

    const typeSelect = document.getElementById('transaction-type');
    const categorySelect = document.getElementById('transaction-category');
    
    const updateCategories = () => {
        const type = typeSelect.value;
        const categories = db.getAllCategories(entrepriseId);
        
        categorySelect.innerHTML = '<option value="">Sélectionner une catégorie</option>';
        categories[type].forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            categorySelect.appendChild(option);
        });
    };
    
    typeSelect.addEventListener('change', updateCategories);
    updateCategories();
}

// Gérer l'ajout d'une transaction
function handleAddTransaction(e) {
    e.preventDefault();
    
    const formData = {
        type: document.getElementById('transaction-type').value,
        amount: document.getElementById('transaction-amount').value,
        category: document.getElementById('transaction-category').value,
        description: document.getElementById('transaction-description').value,
        date: document.getElementById('transaction-date').value
    };
    
    if (transactionManager.addTransaction(formData)) {
        closeTransactionModal();
        updateDashboard();
        alert('Transaction ajoutée avec succès !');
    }
}

// Gérer l'application des filtres
function handleApplyFilters() {
    const type = document.getElementById('transaction-type-filter').value;
    const startDate = document.getElementById('date-filter-start').value;
    const endDate = document.getElementById('date-filter-end').value;
    
    transactionManager.setFilters(type, startDate, endDate);
}

// Gérer le changement de type de rapport
function handleReportTypeChange() {
    const reportType = document.getElementById('report-type').value;
    const monthInput = document.getElementById('report-month');
    
    if (reportType === 'monthly') {
        monthInput.style.display = 'block';
        monthInput.type = 'month';
    } else if (reportType === 'custom') {
        monthInput.style.display = 'none';
    } else {
        monthInput.style.display = 'block';
        monthInput.type = 'number';
        monthInput.placeholder = reportType === 'quarterly' ? 'Année' : 'Année';
    }
}

// Gérer la génération de rapport
function handleGenerateReport() {
    const reportType = document.getElementById('report-type').value;
    const reportMonth = document.getElementById('report-month').value;
    
    let report;
    
    if (reportType === 'monthly' && reportMonth) {
        const [year, month] = reportMonth.split('-');
        report = reportManager.generateMonthlyReport(parseInt(year), parseInt(month) - 1);
    } else if (reportType === 'annual' && reportMonth) {
        report = reportManager.generateAnnualReport(parseInt(reportMonth));
    } else {
        alert('Veuillez sélectionner une période');
        return;
    }
    
    if (report) {
        reportManager.displayReport(report);
    }
}

// Charger les catégories dans les selects
function loadCategories() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const categories = db.getAllCategories(entrepriseId);
    
    // Mettre à jour le select de catégories dans le formulaire de transaction
    const categorySelect = document.getElementById('transaction-category');
    if (categorySelect) {
        const transactionType = document.getElementById('transaction-type');
        const type = transactionType ? transactionType.value : 'income';
        
        categorySelect.innerHTML = '<option value="">Sélectionner une catégorie</option>';
        
        const relevantCategories = categories[type] || [];
        relevantCategories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            categorySelect.appendChild(option);
        });
    }
}

// Ouvrir le modal de gestion des catégories
function openCategoriesModal() {
    const modal = document.getElementById('categories-modal');
    modal.classList.add('active');
    loadCategoriesInModal();
}

// Fermer le modal de gestion des catégories
function closeCategoriesModalFunc() {
    const modal = document.getElementById('categories-modal');
    modal.classList.remove('active');
}

// Charger les catégories dans le modal
function loadCategoriesInModal() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    console.log('=== loadCategoriesInModal START ===');
    console.log('entrepriseId:', entrepriseId);
    if (!entrepriseId) {
        console.error('Aucune entreprise connectée!');
        return;
    }
    
    const categories = db.getAllCategories(entrepriseId);
    console.log('Toutes les catégories récupérées:', categories);
    console.log('Nombre de catégories service:', categories.service ? categories.service.length : 0);
    
    // Charger les catégories de revenus
    const incomeContainer = document.getElementById('income-categories-list');
    if (incomeContainer) {
        incomeContainer.innerHTML = '';
        
        if (categories.income && categories.income.length > 0) {
            categories.income.forEach(cat => {
                const tag = createCategoryTagInModal(cat, 'income');
                incomeContainer.appendChild(tag);
            });
        } else {
            incomeContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Aucune catégorie de revenu</p>';
        }
    }
    
    // Charger les catégories de dépenses
    const expenseContainer = document.getElementById('expense-categories-list');
    if (expenseContainer) {
        expenseContainer.innerHTML = '';
        
        if (categories.expense && categories.expense.length > 0) {
            categories.expense.forEach(cat => {
                const tag = createCategoryTagInModal(cat, 'expense');
                expenseContainer.appendChild(tag);
            });
        } else {
            expenseContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Aucune catégorie de dépense</p>';
        }
    }
    
    // Charger les catégories de services
    const serviceContainer = document.getElementById('service-categories-modal-list');
    console.log('serviceContainer:', serviceContainer);
    if (serviceContainer) {
        serviceContainer.innerHTML = '';
        
        if (categories.service && categories.service.length > 0) {
            console.log('Affichage de', categories.service.length, 'catégories de service');
            categories.service.forEach(cat => {
                const tag = createCategoryTagInModal(cat, 'service');
                serviceContainer.appendChild(tag);
            });
        } else {
            console.log('Aucune catégorie de service trouvée');
            serviceContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Aucune catégorie de service</p>';
        }
    } else {
        console.error('Element service-categories-modal-list introuvable');
    }
    
    console.log('=== loadCategoriesInModal END ===');
}

// Créer un tag de catégorie dans le modal
function createCategoryTagInModal(category, type) {
    const tag = document.createElement('div');
    tag.className = 'category-tag-modal';
    
    const catName = typeof category === 'string' ? category : category.name;
    const catPrice = typeof category === 'string' ? 0 : (category.price || 0);
    
    if (type === 'service') {
        tag.innerHTML = `
            <div style="flex: 1;">
                <span style="font-weight: 600;">${catName}</span>
                <div style="display: flex; align-items: center; gap: 10px; margin-top: 5px;">
                    <label style="color: var(--text-muted); font-size: 0.85rem;">Prix:</label>
                    <input type="number" step="0.01" value="${catPrice}" 
                           style="width: 100px; padding: 4px 8px; border: 1px solid var(--border-color); border-radius: 6px; background: var(--bg-dark); color: white;"
                           onchange="updateCategoryPrice('${catName}', '${type}', this.value)">
                    <span style="color: var(--text-muted); font-size: 0.85rem;">€</span>
                </div>
            </div>
            <button class="remove-btn" onclick="deleteCategoryFromModal('${catName}', '${type}')">Supprimer</button>
        `;
    } else {
        tag.innerHTML = `
            <span>${catName}</span>
            <button class="remove-btn" onclick="deleteCategoryFromModal('${catName}', '${type}')">Supprimer</button>
        `;
    }
    
    return tag;
}

// Mettre à jour le prix d'une catégorie
function updateCategoryPrice(categoryName, type, newPrice) {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    db.updateCategoryPrice(entrepriseId, type, categoryName, newPrice);
}

// Gérer l'ajout d'une catégorie depuis le modal
function handleAddCategoryInModal(type) {
    let typeLabel = '';
    if (type === 'income') {
        typeLabel = 'revenu';
    } else if (type === 'expense') {
        typeLabel = 'dépense';
    } else if (type === 'service') {
        typeLabel = 'service';
    }
    
    const categoryName = prompt(`Nom de la catégorie de ${typeLabel} :`);
    if (!categoryName || categoryName.trim() === '') return;
    
    let price = 0;
    if (type === 'service') {
        const priceStr = prompt(`Prix par défaut pour "${categoryName}" (€) (0 si aucun prix fixe) :`);
        if (priceStr !== null && priceStr.trim() !== '') {
            price = parseFloat(priceStr) || 0;
        }
    }
    
    const entrepriseId = authManager.getCurrentEntrepriseId();
    console.log('Ajout catégorie - entrepriseId:', entrepriseId, 'type:', type, 'nom:', categoryName.trim(), 'prix:', price);
    
    if (entrepriseId) {
        db.addCategory(entrepriseId, type, categoryName.trim(), price);
        console.log('Catégorie ajoutée, rechargement...');
        loadCategoriesInModal();
        loadCategories(); // Mettre à jour les selects aussi
        alert('Catégorie ajoutée avec succès !');
    } else {
        console.error('Aucune entreprise connectée');
        alert('Erreur: Aucune entreprise connectée');
    }
}

// Supprimer une catégorie depuis le modal
function deleteCategoryFromModal(categoryName, type) {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer la catégorie "${categoryName}" ?`)) {
        return;
    }
    
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const key = `customCategories_${entrepriseId}`;
    let customCategories = JSON.parse(localStorage.getItem(key)) || { income: [], expense: [], service: [] };
    
    // Retirer la catégorie du type spécifié
    if (customCategories[type]) {
        customCategories[type] = customCategories[type].filter(cat => cat !== categoryName);
        localStorage.setItem(key, JSON.stringify(customCategories));
        loadCategoriesInModal();
        loadCategories(); // Mettre à jour les selects aussi
        alert('Catégorie supprimée avec succès !');
    }
}



// Charger les informations de l'entreprise
function loadEntrepriseInfo() {
    const entreprise = authManager.getCurrentEntreprise();
    if (!entreprise) return;
    
    const container = document.getElementById('entreprise-info');
    if (!container) return;
    
    container.innerHTML = `
        <div class="entreprise-info-grid">
            <div class="info-item">
                <label>Nom</label>
                <p>${entreprise.name}</p>
            </div>
            <div class="info-item">
                <label>Type</label>
                <p>${entreprise.type}</p>
            </div>
            <div class="info-item">
                <label>Solde actuel</label>
                <p>${entreprise.balance.toFixed(2)} €</p>
            </div>
            <div class="info-item">
                <label>Date de création</label>
                <p>${new Date(entreprise.createdAt).toLocaleDateString('fr-FR')}</p>
            </div>
        </div>
        
        <div style="margin-top: 20px;">
            <button class="btn btn-primary" onclick="handleExportData()">
                Exporter les données
            </button>
        </div>
    `;
}

// Exporter les données
function handleExportData() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const data = db.exportData(entrepriseId);
    const json = JSON.stringify(data, null, 2);
    
    // Créer un fichier téléchargeable
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `comptabilite_${data.entreprise.name}_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// Ouvrir le modal de facture
function openInvoiceModal() {
    const modal = document.getElementById('invoice-modal');
    modal.classList.add('active');
    
    // Réinitialiser le formulaire
    document.getElementById('invoice-form').reset();
    
    // Définir la date du jour par défaut
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('invoice-date').value = today;
    
    // Générer le numéro
    const entrepriseId = authManager.getCurrentEntrepriseId();
    const number = invoiceManager.generateInvoiceNumber(entrepriseId);
    document.getElementById('invoice-number').value = number;
    
    // Charger les catégories de factures
    const categorySelect = document.getElementById('invoice-category');
    const categories = db.getAllCategories(entrepriseId);
    categorySelect.innerHTML = '<option value="">Sélectionner une catégorie</option>';
    
    categories.invoice.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option);
    });
    
    // Réinitialiser les items
    const container = document.getElementById('invoice-items-container');
    container.innerHTML = `
        <div class="invoice-item-row">
            <input type="text" placeholder="Description" class="item-description" required>
            <input type="number" placeholder="Quantité" class="item-quantity" value="1" min="1" required>
            <input type="number" placeholder="Prix unitaire" class="item-price" step="0.01" required>
            <button type="button" class="btn btn-danger remove-item-btn" style="display: none;">-</button>
        </div>
    `;
    
    updateInvoiceTotal();
    setupInvoiceItemListeners();
}

// Fermer le modal de devis/facture
function closeInvoiceModalFunc() {
    const modal = document.getElementById('invoice-modal');
    modal.classList.remove('active');
}

// Ajouter un item au devis/facture
function addInvoiceItem() {
    const container = document.getElementById('invoice-items-container');
    const newRow = document.createElement('div');
    newRow.className = 'invoice-item-row';
    newRow.innerHTML = `
        <input type="text" placeholder="Description" class="item-description" required>
        <input type="number" placeholder="Quantité" class="item-quantity" value="1" min="1" required>
        <input type="number" placeholder="Prix unitaire" class="item-price" step="0.01" required>
        <button type="button" class="btn btn-danger remove-item-btn">-</button>
    `;
    container.appendChild(newRow);
    setupInvoiceItemListeners();
}

// Configurer les listeners des items
function setupInvoiceItemListeners() {
    const container = document.getElementById('invoice-items-container');
    const rows = container.querySelectorAll('.invoice-item-row');
    
    rows.forEach((row, index) => {
        // Afficher/masquer le bouton de suppression
        const removeBtn = row.querySelector('.remove-item-btn');
        if (rows.length > 1) {
            removeBtn.style.display = 'block';
            removeBtn.onclick = function() {
                row.remove();
                updateInvoiceTotal();
                setupInvoiceItemListeners();
            };
        } else {
            removeBtn.style.display = 'none';
        }
        
        // Mettre à jour le total quand les valeurs changent
        const inputs = row.querySelectorAll('input[type="number"]');
        inputs.forEach(input => {
            input.removeEventListener('input', updateInvoiceTotal);
            input.addEventListener('input', updateInvoiceTotal);
        });
    });
}

// Mettre à jour le total du devis/facture
function updateInvoiceTotal() {
    const rows = document.querySelectorAll('.invoice-item-row');
    let total = 0;
    
    rows.forEach(row => {
        const quantity = parseFloat(row.querySelector('.item-quantity').value) || 0;
        const price = parseFloat(row.querySelector('.item-price').value) || 0;
        total += quantity * price;
    });
    
    document.getElementById('invoice-total').textContent = total.toFixed(2) + ' €';
}

// Gérer l'ajout d'un devis/facture
function handleAddInvoice(e) {
    e.preventDefault();
    
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    // Récupérer les items
    const rows = document.querySelectorAll('.invoice-item-row');
    const items = [];
    
    rows.forEach(row => {
        const description = row.querySelector('.item-description').value;
        const quantity = parseFloat(row.querySelector('.item-quantity').value);
        const price = parseFloat(row.querySelector('.item-price').value);
        
        if (description && quantity && price) {
            items.push({ description, quantity, price });
        }
    });
    
    if (items.length === 0) {
        alert('Veuillez ajouter au moins un article');
        return;
    }
    
    const totals = invoiceManager.calculateTotal(items);
    const category = document.getElementById('invoice-category').value;
    
    if (!category) {
        alert('Veuillez sélectionner une catégorie');
        return;
    }
    
    const invoiceData = {
        number: document.getElementById('invoice-number').value,
        status: 'unpaid',
        category: category,
        date: document.getElementById('invoice-date').value,
        dueDate: document.getElementById('invoice-due-date').value || null,
        client: {
            name: document.getElementById('invoice-client-name').value,
            phone: document.getElementById('invoice-client-phone').value || null
        },
        items: items,
        totals: totals,
        notes: document.getElementById('invoice-notes').value || null
    };
    
    invoiceManager.addInvoice(entrepriseId, invoiceData);
    closeInvoiceModalFunc();
    invoiceManager.displayInvoices();
    alert('Facture créée avec succès !');
}

// Appliquer le filtre des devis/factures
function handleApplyInvoiceFilter() {
    const status = document.getElementById('invoice-status-filter').value;
    invoiceManager.setFilter(status);
}

// Ouvrir le modal Admin
function openAdminModal() {
    // Demander le mot de passe administrateur
    const adminPassword = prompt('Entrez le mot de passe administrateur :');
    
    if (adminPassword !== 'Admin') {
        alert('Mot de passe administrateur incorrect !');
        return;
    }
    
    const modal = document.getElementById('admin-modal');
    modal.classList.add('active');
    
    // Charger la liste des entreprises
    const select = document.getElementById('admin-entreprise-select');
    const entreprises = db.getAllEntreprises();
    select.innerHTML = '<option value="">Sélectionner une entreprise</option>';
    
    entreprises.forEach(e => {
        const option = document.createElement('option');
        option.value = e.id;
        option.textContent = `${e.name} (${e.type})`;
        select.appendChild(option);
    });
    
    // Réinitialiser le formulaire
    document.getElementById('admin-form').reset();
    document.getElementById('admin-message').textContent = '';
}

// Fermer le modal Admin
function closeAdminModalFunc() {
    const modal = document.getElementById('admin-modal');
    modal.classList.remove('active');
}

// Gérer le changement de mot de passe Admin
function handleAdminPasswordChange(e) {
    e.preventDefault();
    
    const entrepriseId = document.getElementById('admin-entreprise-select').value;
    const newPassword = document.getElementById('admin-new-password').value;
    const confirmPassword = document.getElementById('admin-confirm-password').value;
    const messageDiv = document.getElementById('admin-message');
    
    if (!entrepriseId) {
        messageDiv.style.color = 'var(--danger-color)';
        messageDiv.textContent = 'Veuillez sélectionner une entreprise';
        return;
    }
    
    if (newPassword !== confirmPassword) {
        messageDiv.style.color = 'var(--danger-color)';
        messageDiv.textContent = 'Les codes d\'accès ne correspondent pas';
        return;
    }
    
    if (newPassword.length < 4) {
        messageDiv.style.color = 'var(--danger-color)';
        messageDiv.textContent = 'Le code doit contenir au moins 4 caractères';
        return;
    }
    
    // Mettre à jour le mot de passe
    const entreprises = db.getAllEntreprises();
    const entreprise = entreprises.find(e => e.id === parseInt(entrepriseId));
    
    if (entreprise) {
        entreprise.password = newPassword;
        localStorage.setItem('entreprises', JSON.stringify(entreprises));
        
        messageDiv.style.color = 'var(--success-color)';
        messageDiv.textContent = `Code d'accès modifié avec succès pour ${entreprise.name}`;
        
        // Réinitialiser le formulaire après 2 secondes
        setTimeout(() => {
            closeAdminModalFunc();
        }, 2000);
    } else {
        messageDiv.style.color = 'var(--danger-color)';
        messageDiv.textContent = 'Entreprise non trouvée';
    }
}

// Gérer la création d'une entreprise
function handleCreateEntreprise() {
    const modal = document.getElementById('create-entreprise-modal');
    modal.classList.add('active');
    
    // Réinitialiser le formulaire
    document.getElementById('create-entreprise-form').reset();
    document.getElementById('create-entreprise-message').textContent = '';
}

// Ouvrir le modal de changement de mot de passe
function openChangePasswordModal() {
    closeAdminModalFunc();
    const modal = document.getElementById('change-password-modal');
    modal.classList.add('active');
    
    // Charger la liste des entreprises
    const select = document.getElementById('admin-entreprise-select');
    const entreprises = db.getAllEntreprises();
    select.innerHTML = '<option value="">Sélectionner une entreprise</option>';
    
    entreprises.forEach(e => {
        const option = document.createElement('option');
        option.value = e.id;
        option.textContent = `${e.name} (${e.type})`;
        select.appendChild(option);
    });
    
    // Réinitialiser le formulaire
    document.getElementById('admin-form').reset();
    document.getElementById('admin-message').textContent = '';
}

// Fermer le modal de création d'entreprise
function closeCreateEntrepriseModal() {
    const modal = document.getElementById('create-entreprise-modal');
    modal.classList.remove('active');
}

// Fermer le modal de changement de mot de passe
function closeChangePasswordModal() {
    const modal = document.getElementById('change-password-modal');
    modal.classList.remove('active');
}

// Soumettre le formulaire de création d'entreprise
function submitCreateEntreprise(e) {
    e.preventDefault();
    
    const name = document.getElementById('new-entreprise-name').value.trim();
    const type = document.getElementById('new-entreprise-type').value.trim();
    const password = document.getElementById('new-entreprise-password').value;
    const confirmPassword = document.getElementById('new-entreprise-confirm-password').value;
    const balance = parseFloat(document.getElementById('new-entreprise-balance').value) || 0;
    const messageDiv = document.getElementById('create-entreprise-message');
    
    if (password !== confirmPassword) {
        messageDiv.style.color = 'var(--danger-color)';
        messageDiv.textContent = 'Les codes d\'accès ne correspondent pas';
        return;
    }
    
    if (password.length < 4) {
        messageDiv.style.color = 'var(--danger-color)';
        messageDiv.textContent = 'Le code d\'accès doit contenir au moins 4 caractères';
        return;
    }
    
    // Créer l'entreprise
    const entreprises = db.getAllEntreprises();
    const newId = Math.max(...entreprises.map(e => e.id), 0) + 1;
    
    const newEntreprise = {
        id: newId,
        name: name,
        type: type,
        password: password,
        balance: balance,
        createdAt: new Date().toISOString()
    };
    
    entreprises.push(newEntreprise);
    localStorage.setItem('entreprises', JSON.stringify(entreprises));
    
    messageDiv.style.color = 'var(--success-color)';
    messageDiv.textContent = `Entreprise "${name}" créée avec succès!`;
    
    // Rafraîchir la liste sur la page de connexion
    loadEntreprisesList();
    
    // Fermer après 2 secondes
    setTimeout(() => {
        closeCreateEntrepriseModal();
        openAdminModal();
    }, 2000);
}

// === GESTION DES SERVICES ===

function openServiceModal() {
    const modal = document.getElementById('service-modal');
    modal.classList.add('active');
    
    // Réinitialiser le formulaire
    document.getElementById('service-form').reset();
    document.getElementById('service-price-predefined').value = '0.00';
    document.getElementById('service-price-custom').value = '0.00';
    document.getElementById('service-price-total').value = '0.00';
    
    // Définir la date du jour par défaut
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('service-date').value = today;
    
    // Charger les employés et catégories
    serviceManager.loadEmployees();
    loadServiceCategoriesCheckboxes();
    
    // Écouter les changements sur le prix personnalisé
    const customInput = document.getElementById('service-price-custom');
    customInput.addEventListener('input', updateTotalPrice);
}

// Charger les catégories de service avec checkboxes
function loadServiceCategoriesCheckboxes() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const categories = db.getAllCategories(entrepriseId);
    const container = document.getElementById('service-categories-list');
    
    container.innerHTML = '';
    
    if (!categories.service || categories.service.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 20px;">Aucune catégorie de service disponible</p>';
        return;
    }
    
    categories.service.forEach((cat, index) => {
        const catName = typeof cat === 'string' ? cat : cat.name;
        const catPrice = typeof cat === 'string' ? 0 : (cat.price || 0);
        
        const checkboxDiv = document.createElement('div');
        checkboxDiv.style.cssText = 'padding: 10px; margin-bottom: 8px; background: rgba(99, 102, 241, 0.05); border: 1px solid var(--border-color); border-radius: 8px; display: flex; align-items: center; justify-content: space-between; transition: all 0.3s ease;';
        
        checkboxDiv.innerHTML = `
            <label style="display: flex; align-items: center; cursor: pointer; flex: 1;">
                <input type="checkbox" class="service-category-checkbox" data-category="${catName}" data-price="${catPrice}" 
                       style="margin-right: 10px; width: 18px; height: 18px; cursor: pointer;"
                       onchange="updateServicePrice()">
                <span style="color: white; font-weight: 500;">${catName}</span>
            </label>
            <span style="color: var(--success-color); font-weight: 600; font-size: 1.05rem;">${catPrice > 0 ? '+' + catPrice.toFixed(2) + ' €' : 'Prix libre'}</span>
        `;
        
        checkboxDiv.addEventListener('mouseenter', () => {
            checkboxDiv.style.background = 'rgba(99, 102, 241, 0.15)';
            checkboxDiv.style.borderColor = 'var(--primary-color)';
        });
        
        checkboxDiv.addEventListener('mouseleave', () => {
            checkboxDiv.style.background = 'rgba(99, 102, 241, 0.05)';
            checkboxDiv.style.borderColor = 'var(--border-color)';
        });
        
        container.appendChild(checkboxDiv);
    });
}

// Mettre à jour le prix total du service
function updateServicePrice() {
    const checkboxes = document.querySelectorAll('.service-category-checkbox:checked');
    const predefinedInput = document.getElementById('service-price-predefined');
    const customInput = document.getElementById('service-price-custom');
    const totalInput = document.getElementById('service-price-total');
    
    let predefinedTotal = 0;
    
    checkboxes.forEach(cb => {
        const price = parseFloat(cb.dataset.price) || 0;
        predefinedTotal += price;
    });
    
    predefinedInput.value = predefinedTotal.toFixed(2);
    
    // Calculer le total
    const customPrice = parseFloat(customInput.value) || 0;
    const total = predefinedTotal + customPrice;
    totalInput.value = total.toFixed(2);
}

// Mettre à jour le total quand le prix personnalisé change
function updateTotalPrice() {
    const predefinedPrice = parseFloat(document.getElementById('service-price-predefined').value) || 0;
    const customPrice = parseFloat(document.getElementById('service-price-custom').value) || 0;
    const total = predefinedPrice + customPrice;
    document.getElementById('service-price-total').value = total.toFixed(2);
}

function closeServiceModalFunc() {
    const modal = document.getElementById('service-modal');
    modal.classList.remove('active');
}

function handleAddService(e) {
    e.preventDefault();
    
    const employeeSelect = document.getElementById('service-employee');
    const selectedOption = employeeSelect.options[employeeSelect.selectedIndex];
    
    // Récupérer les catégories sélectionnées
    const selectedCheckboxes = document.querySelectorAll('.service-category-checkbox:checked');
    
    if (selectedCheckboxes.length === 0) {
        alert('Veuillez sélectionner au moins une catégorie');
        return;
    }
    
    const selectedCategories = Array.from(selectedCheckboxes).map(cb => cb.dataset.category);
    const categoryString = selectedCategories.join(', ');
    
    const totalPrice = parseFloat(document.getElementById('service-price-total').value) || 0;
    
    if (totalPrice <= 0) {
        alert('Le prix total doit être supérieur à 0');
        return;
    }
    
    const formData = {
        date: document.getElementById('service-date').value,
        employeeId: parseInt(employeeSelect.value),
        employeeName: selectedOption.dataset.name,
        category: categoryString,
        categories: selectedCategories, // Array des catégories
        price: totalPrice,
        description: document.getElementById('service-description').value
    };
    
    serviceManager.addService(formData);
    closeServiceModalFunc();
    alert('Service enregistré avec succès !');
}

// === GESTION DES EMPLOYÉS ===

function openEmployeesModal() {
    const modal = document.getElementById('employees-modal');
    modal.classList.add('active');
    loadEmployeesList();
}

function closeEmployeesModalFunc() {
    const modal = document.getElementById('employees-modal');
    modal.classList.remove('active');
}

// === GESTION DES QUOTAS ===

function openQuotasModal() {
    const modal = document.getElementById('quotas-modal');
    modal.classList.add('active');
    loadQuotasList();
}

function closeQuotasModalFunc() {
    const modal = document.getElementById('quotas-modal');
    modal.classList.remove('active');
}

function loadQuotasList() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const employees = db.getEmployees(entrepriseId);
    const quotasList = document.getElementById('quotas-list');
    
    if (employees.length === 0) {
        quotasList.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Aucun employé disponible</p>';
        return;
    }
    
    let html = '<div style="overflow-x: auto;">';
    html += '<table class="quotas-table" style="width: 100%; border-collapse: collapse;">';
    html += '<thead>';
    html += '<tr style="border-bottom: 2px solid rgba(255, 255, 255, 0.1);">';
    html += '<th style="padding: 12px; text-align: left; color: var(--primary);">Employé</th>';
    html += '<th style="padding: 12px; text-align: center; color: var(--primary);">Quota Hebdo (€)</th>';
    html += '<th style="padding: 12px; text-align: center; color: var(--primary);">Prime Perso (%)</th>';
    html += '<th style="padding: 12px; text-align: center; color: var(--primary);">Prime Entreprise (%)</th>';
    html += '</tr>';
    html += '</thead>';
    html += '<tbody>';
    
    employees.forEach(emp => {
        html += '<tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.05);">';
        html += `<td style="padding: 12px;">${emp.firstname} ${emp.lastname}</td>`;
        html += '<td style="padding: 12px; text-align: center;">';
        html += `<input type="number" class="quota-input" data-employee-id="${emp.id}" data-field="quota" 
                 value="${emp.weeklyQuota || 0}" min="0" step="0.01" 
                 style="width: 100px; padding: 5px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 5px; color: white; text-align: center;">`;
        html += '</td>';
        html += '<td style="padding: 12px; text-align: center;">';
        html += `<input type="number" class="quota-input" data-employee-id="${emp.id}" data-field="personal" 
                 value="${emp.personalBonus || 0}" min="0" max="100" step="0.1" 
                 style="width: 80px; padding: 5px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 5px; color: white; text-align: center;">`;
        html += '</td>';
        html += '<td style="padding: 12px; text-align: center;">';
        html += `<input type="number" class="quota-input" data-employee-id="${emp.id}" data-field="company" 
                 value="${emp.companyBonus || 0}" min="0" max="100" step="0.1" 
                 style="width: 80px; padding: 5px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 5px; color: white; text-align: center;">`;
        html += '</td>';
        html += '</tr>';
    });
    
    html += '</tbody>';
    html += '</table>';
    html += '</div>';
    
    html += '<div style="margin-top: 20px; padding: 15px; background: rgba(99, 102, 241, 0.1); border-radius: 10px;">';
    html += '<h4 style="margin-top: 0;">ℹ️ Informations</h4>';
    html += '<ul style="margin: 10px 0; padding-left: 20px; color: var(--text-muted);">';
    html += '<li><strong>Quota Hebdo</strong> : Objectif de CA hebdomadaire en € (les primes s\'activent si dépassé)</li>';
    html += '<li><strong>Prime Perso</strong> : % du CA hebdomadaire personnel de l\'employé (si quota dépassé)</li>';
    html += '<li><strong>Prime Entreprise</strong> : % du CA hebdomadaire total de l\'entreprise (si quota dépassé)</li>';
    html += '</ul>';
    html += '</div>';
    
    quotasList.innerHTML = html;
}

function handleSaveQuotas() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const inputs = document.querySelectorAll('.quota-input');
    const updates = {};
    
    inputs.forEach(input => {
        const employeeId = parseInt(input.dataset.employeeId);
        const field = input.dataset.field;
        const value = parseFloat(input.value) || 0;
        
        if (!updates[employeeId]) {
            updates[employeeId] = { quota: 0, personal: 0, company: 0 };
        }
        
        updates[employeeId][field] = value;
    });
    
    Object.keys(updates).forEach(employeeId => {
        const data = updates[employeeId];
        db.updateEmployeeQuotas(
            entrepriseId,
            parseInt(employeeId),
            data.quota,
            data.personal,
            data.company
        );
    });
    
    alert('Quotas et primes mis à jour avec succès !');
    closeQuotasModalFunc();
}

function handleAddEmployee(e) {
    e.preventDefault();
    
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const employee = {
        firstname: document.getElementById('employee-firstname').value,
        lastname: document.getElementById('employee-lastname').value,
        phone: document.getElementById('employee-phone').value,
        salary: parseFloat(document.getElementById('employee-salary').value) || 0,
        hasLicense: document.getElementById('employee-license').checked
    };
    
    const newEmployee = db.addEmployee(entrepriseId, employee);
    
    // Réinitialiser le formulaire
    document.getElementById('employee-form').reset();
    
    // Recharger la liste
    loadEmployeesList();
    
    alert('Employé ajouté avec succès ! Le lien d\'enregistrement a été généré.');
}

function loadEmployeesList(page = 1) {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const employees = db.getEmployees(entrepriseId);
    const container = document.getElementById('employees-list');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    if (employees.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Aucun employé enregistré</p>';
        return;
    }
    
    // Calculer la pagination
    employeesCurrentPage = page;
    const totalPages = Math.ceil(employees.length / employeesPerPage);
    const startIndex = (page - 1) * employeesPerPage;
    const endIndex = startIndex + employeesPerPage;
    const employeesPage = employees.slice(startIndex, endIndex);
    
    // Afficher les employés de la page
    const employeesList = document.createElement('div');
    employeesPage.forEach(employee => {
        const card = createEmployeeCard(employee);
        employeesList.appendChild(card);
    });
    container.appendChild(employeesList);
    
    // Ajouter la pagination si nécessaire
    if (totalPages > 1) {
        const pagination = createEmployeesPagination(totalPages, page);
        container.appendChild(pagination);
    }
}

function createEmployeesPagination(totalPages, currentPage) {
    const paginationDiv = document.createElement('div');
    paginationDiv.className = 'pagination';
    
    // Bouton Précédent
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '← Précédent';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => loadEmployeesList(currentPage - 1);
    paginationDiv.appendChild(prevBtn);
    
    // Info page
    const pageInfo = document.createElement('span');
    pageInfo.className = 'page-info';
    pageInfo.textContent = `Page ${currentPage} sur ${totalPages}`;
    paginationDiv.appendChild(pageInfo);
    
    // Bouton Suivant
    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Suivant →';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => loadEmployeesList(currentPage + 1);
    paginationDiv.appendChild(nextBtn);
    
    return paginationDiv;
}

function createEmployeeCard(employee) {
    const card = document.createElement('div');
    card.className = 'employee-card';
    
    const registrationLink = `${window.location.origin}${window.location.pathname.replace('index.html', '')}employee-register.html?token=${employee.token}`;
    
    const statusClass = employee.registered ? 'registered' : 'pending';
    const statusText = employee.registered ? 'Enregistré' : 'En attente';
    
    card.innerHTML = `
        <h4>${employee.firstname} ${employee.lastname}</h4>
        <p>📱 ${employee.phone}</p>
        <p>🚗 Permis: ${employee.hasLicense ? 'Oui' : 'Non'}</p>
        <span class="employee-status ${statusClass}">${statusText}</span>
        <div class="employee-link">
            <strong>Lien d'activation :</strong><br>
            <a href="${registrationLink}" target="_blank" style="font-size: 0.85em; word-break: break-all;">${registrationLink}</a>
        </div>
        <div class="employee-actions">
            <button class="btn-copy" onclick="copyEmployeeLink('${registrationLink}')">
                📋 Copier le lien
            </button>
            <button class="btn-delete" onclick="deleteEmployee(${employee.id})">
                🗑️ Supprimer
            </button>
        </div>
    `;
    
    return card;
}

function copyEmployeeLink(link) {
    navigator.clipboard.writeText(link).then(() => {
        alert('Lien copié dans le presse-papiers !');
    }).catch(() => {
        alert('Erreur lors de la copie du lien');
    });
}

function deleteEmployee(employeeId) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet employé ?')) {
        return;
    }
    
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    db.deleteEmployee(entrepriseId, employeeId);
    loadEmployeesList();
    alert('Employé supprimé avec succès');
}

// Ouvrir le modal de paiement des employés
function openPayEmployeesModal() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const modal = document.getElementById('pay-employees-modal');
    modal.classList.add('active');
    
    // Initialiser les onglets
    initPaymentTabs();
    
    loadPayEmployeesList();
}

// Initialiser les onglets du modal de paiement
function initPaymentTabs() {
    const tabButtons = document.querySelectorAll('[data-payment-tab]');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.paymentTab;
            
            // Mettre à jour les boutons actifs
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.style.color = 'var(--text-muted)';
                b.style.borderBottom = '2px solid transparent';
            });
            this.classList.add('active');
            this.style.color = 'var(--primary)';
            this.style.borderBottom = '2px solid var(--primary)';
            
            // Afficher le bon contenu
            document.querySelectorAll('.payment-tab-content').forEach(content => {
                content.style.display = 'none';
            });
            
            if (tabName === 'list') {
                document.getElementById('payment-list-tab').style.display = 'block';
                loadPayEmployeesList();
            } else if (tabName === 'history') {
                document.getElementById('payment-history-tab').style.display = 'block';
                loadPaymentHistory();
            }
        });
    });
}

// Fermer le modal de paiement des employés
function closePayEmployeesModalFunc() {
    const modal = document.getElementById('pay-employees-modal');
    modal.classList.remove('active');
}

// Charger la liste des employés à payer
function loadPayEmployeesList() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const employees = db.getEmployees(entrepriseId);
    const container = document.getElementById('pay-employees-list');
    
    container.innerHTML = '';
    
    if (employees.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Aucun employé enregistré</p>';
        return;
    }
    
    employees.forEach(employee => {
        const bonuses = db.calculateEmployeeBonuses(entrepriseId, employee.id);
        const totalPayment = (employee.salary || 0) + bonuses.total;
        const weeklyQuota = employee.weeklyQuota || 0;
        
        // Ne pas afficher les employés qui n'ont rien à payer (0€ de salaire et 0€ de primes)
        if (totalPayment <= 0) {
            return;
        }
        
        const card = document.createElement('div');
        card.style.cssText = 'padding: 15px; background: rgba(255, 255, 255, 0.05); border-radius: 10px; margin-bottom: 10px;';
        
        let quotaStatusHTML = '';
        if (weeklyQuota > 0) {
            if (bonuses.quotaExceeded) {
                quotaStatusHTML = `<div style="padding: 6px 12px; background: rgba(16, 185, 129, 0.2); color: #10b981; border-radius: 5px; display: inline-block; margin-bottom: 8px;">
                    ✓ Quota hebdo (${weeklyQuota.toFixed(2)} €) dépassé - CA: ${bonuses.weeklyCA.toFixed(2)} €
                </div>`;
            } else {
                quotaStatusHTML = `<div style="padding: 6px 12px; background: rgba(239, 68, 68, 0.2); color: #ef4444; border-radius: 5px; display: inline-block; margin-bottom: 8px;">
                    ✗ Quota hebdo (${weeklyQuota.toFixed(2)} €) non atteint - CA: ${bonuses.weeklyCA.toFixed(2)} € - Pas de primes
                </div>`;
            }
        }
        
        card.innerHTML = `
            <div style="flex: 1;">
                <label style="display: flex; align-items: center; cursor: pointer; color: white; margin-bottom: 10px;">
                    <input type="checkbox" class="employee-pay-checkbox" data-employee-id="${employee.id}" data-salary="${employee.salary || 0}" data-bonus="${bonuses.total}" style="margin-right: 10px; width: 20px; height: 20px;">
                    <div>
                        <strong>${employee.firstname} ${employee.lastname}</strong><br>
                        <span style="color: #cbd5e1;">Salaire: ${(employee.salary || 0).toFixed(2)} €</span> | 
                        <span style="color: #10b981;">Primes de la semaine: ${bonuses.total.toFixed(2)} €</span>
                    </div>
                </label>
                <div style="margin-left: 30px; color: var(--text-muted); font-size: 0.9rem;">
                    ${quotaStatusHTML}
                    <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                        <span>💎 Prime perso: <strong style="color: #ec4899;">${bonuses.personalBonus.toFixed(2)} €</strong></span>
                        <span>🏢 Prime entreprise: <strong style="color: #f59e0b;">${bonuses.companyBonus.toFixed(2)} €</strong></span>
                        <span>✨ Total primes: <strong style="color: #22c55e;">${bonuses.total.toFixed(2)} €</strong></span>
                    </div>
                    <div style="margin-top: 8px; padding: 8px; background: rgba(99, 102, 241, 0.1); border-radius: 5px; border-left: 3px solid #6366f1;">
                        <strong style="color: white;">💰 Total à payer: ${totalPayment.toFixed(2)} €</strong> <span style="color: #94a3b8;">(Salaire + Primes)</span>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
    
    // Ajouter les événements pour mettre à jour le total
    const checkboxes = document.querySelectorAll('.employee-pay-checkbox');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', updateTotalToPay);
    });
    
    updateTotalToPay();
    
    // Afficher un message si aucun employé à payer
    if (container.children.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 40px 20px;">Aucun employé à payer actuellement.<br>Les primes seront visibles une fois le quota hebdomadaire dépassé.</p>';
    }
}

// Charger l'historique des paiements
function loadPaymentHistory() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const transactions = db.getTransactions(entrepriseId);
    const container = document.getElementById('payment-history-list');
    
    // Filtrer uniquement les transactions de salaire
    const salaryPayments = transactions
        .filter(t => t.type === 'expense' && t.category === 'Salaire')
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    
    container.innerHTML = '';
    
    if (salaryPayments.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 40px 20px;">Aucun historique de paiement</p>';
        return;
    }
    
    salaryPayments.forEach(payment => {
        const card = document.createElement('div');
        card.style.cssText = 'padding: 15px; background: rgba(255, 255, 255, 0.05); border-radius: 10px; margin-bottom: 10px; border-left: 3px solid #6366f1;';
        
        const date = new Date(payment.date).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                        <span style="font-size: 1.5rem;">💰</span>
                        <div>
                            <strong style="font-size: 1.1rem;">${payment.description}</strong>
                            <div style="color: var(--text-muted); font-size: 0.9rem; margin-top: 4px;">
                                📅 ${date}
                            </div>
                        </div>
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 1.3rem; font-weight: bold; color: #ef4444;">
                        -${parseFloat(payment.amount).toFixed(2)} €
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Mettre à jour le total à payer
function updateTotalToPay() {
    const checkboxes = document.querySelectorAll('.employee-pay-checkbox:checked');
    let total = 0;
    
    checkboxes.forEach(cb => {
        const salary = parseFloat(cb.dataset.salary) || 0;
        const bonus = parseFloat(cb.dataset.bonus) || 0;
        total += salary + bonus;
    });
    
    document.getElementById('total-to-pay').textContent = `${total.toFixed(2)} €`;
}

// Gérer le paiement des employés
function handlePayEmployees() {
    const entrepriseId = authManager.getCurrentEntrepriseId();
    if (!entrepriseId) return;
    
    const checkboxes = document.querySelectorAll('.employee-pay-checkbox:checked');
    
    if (checkboxes.length === 0) {
        alert('Veuillez sélectionner au moins un employé à payer.');
        return;
    }
    
    const employeeIds = Array.from(checkboxes).map(cb => parseInt(cb.dataset.employeeId));
    const total = Array.from(checkboxes).reduce((sum, cb) => {
        const salary = parseFloat(cb.dataset.salary) || 0;
        const bonus = parseFloat(cb.dataset.bonus) || 0;
        return sum + salary + bonus;
    }, 0);
    
    if (!confirm(`Confirmer le paiement de ${total.toFixed(2)} € à ${checkboxes.length} employé(s) ?\n\nCela inclut salaire + primes hebdomadaires.\n\nCela va:\n- Déduire ${total.toFixed(2)} € du solde actuel\n- Ajouter ${total.toFixed(2)} € aux dépenses\n- Réinitialiser le revenue des employés à 0`)) {
        return;
    }
    
    const totalPaid = db.payEmployeeSalaries(entrepriseId, employeeIds);
    
    alert(`Paiement effectué avec succès !\n${totalPaid.toFixed(2)} € versés à ${checkboxes.length} employé(s) (salaire + primes).`);
    
    // Recharger la liste et rafraîchir les données
    loadPayEmployeesList();
    updateStats();
    updateChart();
    loadTransactionsList();
}

// Gérer le changement de période
function handleTimeframeChange(btn) {
    const days = parseInt(btn.dataset.days);
    currentTimeframeDays = days;
    currentChartPeriod = days; // Sync avec le graphique
    
    // Mettre à jour les boutons actifs
    document.querySelectorAll('.timeframe-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Mettre à jour les labels
    const labels = {
        1: 'du jour',
        7: 'des 7 jours',
        15: 'des 15 jours',
        30: 'du mois'
    };
    
    const chartLabels = {
        1: 'du jour',
        7: 'sur 7 jours',
        15: 'sur 15 jours',
        30: 'mensuelle'
    };
    
    const label = labels[days] || 'de la période';
    document.getElementById('period-label').textContent = label;
    document.getElementById('period-label-expense').textContent = label;
    document.getElementById('period-label-balance').textContent = label;
    
    // Mettre à jour le label du graphique
    const chartPeriodLabel = document.getElementById('chart-period-label');
    if (chartPeriodLabel) {
        chartPeriodLabel.textContent = chartLabels[days] || 'mensuelle';
    }
    
    // Rafraîchir les statistiques et le graphique
    updateStats();
    updateChart(days);
}

// Gestion du modal de personnalisation du thème
function openThemeCustomizerModal() {
    const modal = document.getElementById('theme-customizer-modal');
    modal.style.display = 'block';

    // Charger les couleurs et paramètres actuels
    const entreprise = authManager.getCurrentEntreprise();
    if (entreprise) {
        const customSettings = loadCustomSettingsIfExists();
        const customTheme = loadCustomThemeIfExists();
        const theme = customTheme || getThemeForEntreprise(entreprise.type);
        
        // Couleurs principales - charger depuis customSettings si disponibles, sinon depuis theme
        const primaryColor = customSettings?.primaryColor || theme.primaryColor;
        const secondaryColor = customSettings?.secondaryColor || theme.secondaryColor;
        const accentColor = customSettings?.accentColor || theme.accentColor;
        
        document.getElementById('custom-primary-color').value = primaryColor;
        document.getElementById('custom-secondary-color').value = secondaryColor;
        document.getElementById('custom-accent-color').value = accentColor;
        
        document.getElementById('primary-color-value').textContent = primaryColor.toUpperCase();
        document.getElementById('secondary-color-value').textContent = secondaryColor.toUpperCase();
        document.getElementById('accent-color-value').textContent = accentColor.toUpperCase();
        
        // Couleur des graphiques
        const chartColor = customSettings?.chartColor || '#6366f1';
        document.getElementById('custom-chart-color').value = chartColor;
        document.getElementById('chart-color-value').textContent = chartColor.toUpperCase();
        
        // Couleur des bordures de cartes
        const cardBorderColor = customSettings?.cardBorderColor || theme.primaryColor;
        document.getElementById('custom-card-border-color').value = cardBorderColor;
        document.getElementById('card-border-color-value').textContent = cardBorderColor.toUpperCase();

        // Couleur du nom
        const nameColor = customSettings?.nameColor || theme.accentColor;
        document.getElementById('custom-name-color').value = nameColor;
        document.getElementById('name-color-value').textContent = nameColor.toUpperCase();

        // Image de fond
        document.getElementById('custom-background-image').value = customSettings?.backgroundImage || '';
        document.getElementById('custom-background-opacity').value = customSettings?.backgroundOpacity || 50;
        document.getElementById('opacity-value').textContent = customSettings?.backgroundOpacity || 50;

        // Taille du nom
        const nameSize = customSettings?.nameSize || 1.8;
        document.getElementById('custom-name-size').value = nameSize;
        document.getElementById('name-size-value').textContent = nameSize;

        // Police du nom
        const nameFont = customSettings?.nameFont || "Inter, 'Segoe UI', system-ui, -apple-system, sans-serif";
        document.getElementById('custom-name-font').value = nameFont;

        // Couleurs des onglets, bordures, boutons, formulaires et modaux
        const tabColor = customSettings?.tabColor || theme.accentColor;
        const borderColor = customSettings?.borderColor || 'rgba(255, 255, 255, 0.1)';
        const buttonColor = customSettings?.buttonColor || theme.primaryColor;
        const formColor = customSettings?.formColor || theme.secondaryColor;
        const modalColor = customSettings?.modalColor || '#1a1a2e';
        const titleColor = customSettings?.titleColor || theme.accentColor;

        document.getElementById('custom-tab-color').value = tabColor;
        document.getElementById('tab-color-value').textContent = tabColor.toUpperCase();
        
        document.getElementById('custom-border-color').value = borderColor.includes('rgba') ? '#ffffff' : borderColor;
        document.getElementById('border-color-value').textContent = borderColor.includes('rgba') ? 'rgba(255, 255, 255, 0.1)' : borderColor.toUpperCase();
        
        document.getElementById('custom-button-color').value = buttonColor;
        document.getElementById('button-color-value').textContent = buttonColor.toUpperCase();
        
        document.getElementById('custom-form-color').value = formColor;
        document.getElementById('form-color-value').textContent = formColor.toUpperCase();
        
        document.getElementById('custom-modal-color').value = modalColor;
        document.getElementById('modal-color-value').textContent = modalColor.toUpperCase();
        
        document.getElementById('custom-title-color').value = titleColor;
        document.getElementById('title-color-value').textContent = titleColor.toUpperCase();

        // Couleurs du texte
        const headerTextColor = customSettings?.headerTextColor || '#ffffff';
        const generalTextColor = customSettings?.generalTextColor || '#e5e7eb';
        const containerBorderColor = customSettings?.containerBorderColor || theme.primaryColor;

        document.getElementById('custom-header-text-color').value = headerTextColor;
        document.getElementById('header-text-color-value').textContent = headerTextColor.toUpperCase();
        
        document.getElementById('custom-general-text-color').value = generalTextColor;
        document.getElementById('general-text-color-value').textContent = generalTextColor.toUpperCase();
        
        document.getElementById('custom-container-border-color').value = containerBorderColor;
        document.getElementById('container-border-color-value').textContent = containerBorderColor.toUpperCase();
        
        // Couleur des encadrements dans les modaux
        const modalBorderColor = customSettings?.modalBorderColor || '#4a5568';
        document.getElementById('custom-modal-border-color').value = modalBorderColor;
        document.getElementById('modal-border-color-value').textContent = modalBorderColor.toUpperCase();
    }
}

function closeThemeCustomizerModalFunc() {
    const modal = document.getElementById('theme-customizer-modal');
    modal.style.display = 'none';
}

// Gestion des thèmes personnalisés
function handleApplyCustomTheme() {
    const entreprise = authManager.getCurrentEntreprise();
    if (!entreprise) return;

    const primaryColor = document.getElementById('custom-primary-color').value;
    const secondaryColor = document.getElementById('custom-secondary-color').value;
    const accentColor = document.getElementById('custom-accent-color').value;
    const chartColor = document.getElementById('custom-chart-color').value;
    const cardBorderColor = document.getElementById('custom-card-border-color').value;
    const nameColor = document.getElementById('custom-name-color').value;
    const backgroundImage = document.getElementById('custom-background-image').value;
    const backgroundOpacity = document.getElementById('custom-background-opacity').value;
    const nameSize = document.getElementById('custom-name-size').value;
    const nameFont = document.getElementById('custom-name-font').value;
    const tabColor = document.getElementById('custom-tab-color').value;
    const borderColor = document.getElementById('custom-border-color').value;
    const buttonColor = document.getElementById('custom-button-color').value;
    const formColor = document.getElementById('custom-form-color').value;
    const modalColor = document.getElementById('custom-modal-color').value;
    const titleColor = document.getElementById('custom-title-color').value;
    const headerTextColor = document.getElementById('custom-header-text-color').value;
    const generalTextColor = document.getElementById('custom-general-text-color').value;
    const containerBorderColor = document.getElementById('custom-container-border-color').value;
    const modalBorderColor = document.getElementById('custom-modal-border-color').value;

    // Créer un thème personnalisé
    const customTheme = {
        name: 'Personnalisé',
        primaryColor: primaryColor,
        secondaryColor: secondaryColor,
        accentColor: accentColor,
        bgGradient: `linear-gradient(135deg, ${primaryColor}20 0%, ${secondaryColor}15 50%, ${accentColor}10 100%)`,
        bgImage: `radial-gradient(ellipse at 20% 30%, ${primaryColor}40 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, ${secondaryColor}30 0%, transparent 50%)`,
        icon: '🎨',
        cardBg: `linear-gradient(135deg, ${primaryColor}30 0%, ${secondaryColor}25 50%, ${accentColor}20 100%)`,
        textColor: '#ffffff',
        textSecondary: '#e5e7eb',
        glowColor: primaryColor + 'A0'
    };

    // Sauvegarder le thème personnalisé
    const customThemes = JSON.parse(localStorage.getItem('customThemes') || '{}');
    customThemes[entreprise.id] = customTheme;
    localStorage.setItem('customThemes', JSON.stringify(customThemes));

    // Sauvegarder les paramètres personnalisés (couleur, taille, police du nom et image de fond)
    const customSettings = {
        primaryColor: primaryColor,
        secondaryColor: secondaryColor,
        accentColor: accentColor,
        chartColor: chartColor,
        cardBorderColor: cardBorderColor,
        nameColor: nameColor,
        nameSize: nameSize,
        nameFont: nameFont,
        backgroundImage: backgroundImage,
        backgroundOpacity: backgroundOpacity,
        tabColor: tabColor,
        borderColor: borderColor,
        buttonColor: buttonColor,
        formColor: formColor,
        modalColor: modalColor,
        titleColor: titleColor,
        headerTextColor: headerTextColor,
        generalTextColor: generalTextColor,
        containerBorderColor: containerBorderColor,
        modalBorderColor: modalBorderColor
    };
    const allCustomSettings = JSON.parse(localStorage.getItem('customSettings') || '{}');
    allCustomSettings[entreprise.id] = customSettings;
    localStorage.setItem('customSettings', JSON.stringify(allCustomSettings));

    // Appliquer le thème
    applyTheme(customTheme);

    // Mettre à jour le nom avec la couleur, la taille et la police personnalisées
    const nameElement = document.getElementById('entreprise-name');
    if (nameElement) {
        nameElement.style.color = nameColor;
        nameElement.style.fontSize = `${nameSize}rem`;
        nameElement.style.fontFamily = nameFont;
        nameElement.style.textShadow = `0 0 30px ${nameColor}80, 0 0 15px ${nameColor}60`;
    }

    // Appliquer l'image de fond si fournie
    applyBackgroundImage(backgroundImage, backgroundOpacity);

    // Appliquer les couleurs personnalisées
    applyCustomColors(customSettings);

    // Rafraîchir le graphique avec la nouvelle couleur
    updateChart(currentChartPeriod);

    closeThemeCustomizerModalFunc();
    alert('✨ Thème personnalisé appliqué avec succès !');
}

function handleResetTheme() {
    const entreprise = authManager.getCurrentEntreprise();
    if (!entreprise) return;

    // Supprimer le thème personnalisé
    const customThemes = JSON.parse(localStorage.getItem('customThemes') || '{}');
    delete customThemes[entreprise.id];
    localStorage.setItem('customThemes', JSON.stringify(customThemes));

    // Supprimer les paramètres personnalisés
    const customSettings = JSON.parse(localStorage.getItem('customSettings') || '{}');
    delete customSettings[entreprise.id];
    localStorage.setItem('customSettings', JSON.stringify(customSettings));

    // Réappliquer le thème par défaut
    const defaultTheme = getThemeForEntreprise(entreprise.type);
    applyTheme(defaultTheme);

    // Mettre à jour le nom avec les couleurs, taille et police par défaut
    const nameElement = document.getElementById('entreprise-name');
    if (nameElement) {
        nameElement.style.color = defaultTheme.accentColor;
        nameElement.style.fontSize = '1.8rem';
        nameElement.style.fontFamily = "Inter, 'Segoe UI', system-ui, -apple-system, sans-serif";
        nameElement.style.textShadow = `0 0 30px ${defaultTheme.glowColor || defaultTheme.primaryColor}80, 0 0 15px ${defaultTheme.primaryColor}60`;
    }

    // Supprimer l'image de fond
    applyBackgroundImage('', 50);

    // Supprimer les styles personnalisés
    const customStyleIds = [
        'custom-primary-style',
        'custom-secondary-style',
        'custom-accent-style',
        'custom-chart-style',
        'custom-tab-style', 
        'custom-border-style', 
        'custom-button-style', 
        'custom-form-style', 
        'custom-modal-style', 
        'custom-title-style',
        'custom-header-text-style',
        'custom-general-text-style',
        'custom-container-border-style',
        'custom-modal-border-style',
        'custom-card-border-style'
    ];
    customStyleIds.forEach(id => {
        const style = document.getElementById(id);
        if (style) style.remove();
    });

    // Réinitialiser les inputs dans le modal
    document.getElementById('custom-primary-color').value = defaultTheme.primaryColor;
    document.getElementById('custom-secondary-color').value = defaultTheme.secondaryColor;
    document.getElementById('custom-accent-color').value = defaultTheme.accentColor;
    document.getElementById('custom-chart-color').value = '#6366f1';
    document.getElementById('custom-card-border-color').value = defaultTheme.primaryColor;
    document.getElementById('custom-name-color').value = defaultTheme.accentColor;
    document.getElementById('custom-name-size').value = 1.8;
    document.getElementById('custom-name-font').value = "Inter, 'Segoe UI', system-ui, -apple-system, sans-serif";
    document.getElementById('custom-background-image').value = '';
    document.getElementById('custom-background-opacity').value = 50;
    document.getElementById('custom-tab-color').value = defaultTheme.accentColor;
    document.getElementById('custom-border-color').value = '#ffffff';
    document.getElementById('custom-container-border-color').value = defaultTheme.primaryColor;
    document.getElementById('custom-button-color').value = defaultTheme.primaryColor;
    document.getElementById('custom-form-color').value = defaultTheme.secondaryColor;
    document.getElementById('custom-modal-color').value = '#1a1a2e';
    document.getElementById('custom-title-color').value = defaultTheme.accentColor;
    document.getElementById('custom-header-text-color').value = '#ffffff';
    document.getElementById('custom-general-text-color').value = '#ffffff';
    document.getElementById('custom-modal-border-color').value = '#4a5568';
    
    document.getElementById('primary-color-value').textContent = defaultTheme.primaryColor.toUpperCase();
    document.getElementById('secondary-color-value').textContent = defaultTheme.secondaryColor.toUpperCase();
    document.getElementById('accent-color-value').textContent = defaultTheme.accentColor.toUpperCase();
    document.getElementById('chart-color-value').textContent = '#6366F1';
    document.getElementById('card-border-color-value').textContent = defaultTheme.primaryColor.toUpperCase();
    document.getElementById('name-color-value').textContent = defaultTheme.accentColor.toUpperCase();
    document.getElementById('tab-color-value').textContent = defaultTheme.accentColor.toUpperCase();
    document.getElementById('border-color-value').textContent = '#FFFFFF';
    document.getElementById('container-border-color-value').textContent = defaultTheme.primaryColor.toUpperCase();
    document.getElementById('button-color-value').textContent = defaultTheme.primaryColor.toUpperCase();
    document.getElementById('form-color-value').textContent = defaultTheme.secondaryColor.toUpperCase();
    document.getElementById('modal-color-value').textContent = '#1A1A2E';
    document.getElementById('title-color-value').textContent = defaultTheme.accentColor.toUpperCase();
    document.getElementById('header-text-color-value').textContent = '#FFFFFF';
    document.getElementById('general-text-color-value').textContent = '#FFFFFF';
    document.getElementById('modal-border-color-value').textContent = '#4A5568';
    document.getElementById('name-size-value').textContent = '1.8';
    document.getElementById('opacity-value').textContent = '50';

    // Rafraîchir le graphique avec les couleurs par défaut
    updateChart(currentChartPeriod);

    alert('🔄 Thème réinitialisé par défaut !');
}

function loadCustomThemeIfExists() {
    const entreprise = authManager.getCurrentEntreprise();
    if (!entreprise) return null;

    const customThemes = JSON.parse(localStorage.getItem('customThemes') || '{}');
    return customThemes[entreprise.id] || null;
}

function loadCustomSettingsIfExists() {
    const entreprise = authManager.getCurrentEntreprise();
    if (!entreprise) return null;

    const customSettings = JSON.parse(localStorage.getItem('customSettings') || '{}');
    return customSettings[entreprise.id] || null;
}

function applyCustomColors(settings) {
    if (!settings) return;

    const root = document.documentElement;

    // Appliquer primaryColor (couleur principale pour les éléments importants)
    if (settings.primaryColor) {
        root.style.setProperty('--primary-color', settings.primaryColor);
        const style = document.createElement('style');
        style.id = 'custom-primary-style';
        const existingStyle = document.getElementById('custom-primary-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            :root {
                --primary-color: ${settings.primaryColor} !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer secondaryColor (couleur secondaire)
    if (settings.secondaryColor) {
        root.style.setProperty('--secondary-color', settings.secondaryColor);
        const style = document.createElement('style');
        style.id = 'custom-secondary-style';
        const existingStyle = document.getElementById('custom-secondary-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            :root {
                --secondary-color: ${settings.secondaryColor} !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer accentColor (couleur d'accent)
    if (settings.accentColor) {
        root.style.setProperty('--accent-color', settings.accentColor);
        const style = document.createElement('style');
        style.id = 'custom-accent-style';
        const existingStyle = document.getElementById('custom-accent-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            :root {
                --accent-color: ${settings.accentColor} !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer chartColor (couleur pour les graphiques)
    if (settings.chartColor) {
        const style = document.createElement('style');
        style.id = 'custom-chart-style';
        const existingStyle = document.getElementById('custom-chart-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .chart-container canvas {
                border: 2px solid ${settings.chartColor} !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des onglets actifs
    if (settings.tabColor) {
        const style = document.createElement('style');
        style.id = 'custom-tab-style';
        const existingStyle = document.getElementById('custom-tab-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .tab-btn.active {
                background: ${settings.tabColor} !important;
                border-bottom: 3px solid ${settings.tabColor} !important;
                box-shadow: 0 0 20px ${settings.tabColor}80 !important;
            }
            .tab-btn.active::before {
                background: ${settings.tabColor}40 !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des bordures
    if (settings.borderColor) {
        const style = document.createElement('style');
        style.id = 'custom-border-style';
        const existingStyle = document.getElementById('custom-border-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .stat-card, .modal-content, .categories-list, .form-group input, 
            .form-group select, .form-group textarea {
                border-color: ${settings.borderColor} !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des boutons
    if (settings.buttonColor) {
        const style = document.createElement('style');
        style.id = 'custom-button-style';
        const existingStyle = document.getElementById('custom-button-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .btn-primary {
                background: linear-gradient(135deg, ${settings.buttonColor} 0%, ${settings.buttonColor}CC 100%) !important;
                box-shadow: 0 4px 15px ${settings.buttonColor}40, 0 0 20px ${settings.buttonColor}30 !important;
            }
            .btn-primary:hover {
                background: linear-gradient(135deg, ${settings.buttonColor}EE 0%, ${settings.buttonColor}BB 100%) !important;
                box-shadow: 0 6px 20px ${settings.buttonColor}60, 0 0 30px ${settings.buttonColor}50 !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des formulaires
    if (settings.formColor) {
        const style = document.createElement('style');
        style.id = 'custom-form-style';
        const existingStyle = document.getElementById('custom-form-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .form-group input, .form-group select, .form-group textarea {
                background: ${settings.formColor}20 !important;
                border: 2px solid ${settings.formColor}40 !important;
            }
            .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
                border-color: ${settings.formColor} !important;
                box-shadow: 0 0 15px ${settings.formColor}60 !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des modaux
    if (settings.modalColor) {
        const style = document.createElement('style');
        style.id = 'custom-modal-style';
        const existingStyle = document.getElementById('custom-modal-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .modal-content {
                background: ${settings.modalColor} !important;
                box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${settings.modalColor}80 !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des titres
    if (settings.titleColor) {
        const style = document.createElement('style');
        style.id = 'custom-title-style';
        const existingStyle = document.getElementById('custom-title-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .modal-content h2, .modal-content h3, .tab-content h3 {
                color: ${settings.titleColor} !important;
                text-shadow: 0 0 20px ${settings.titleColor}80 !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des en-têtes (titres des cartes)
    if (settings.headerTextColor) {
        const style = document.createElement('style');
        style.id = 'custom-header-text-style';
        const existingStyle = document.getElementById('custom-header-text-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .stat-card h3, .recent-transactions h3, .toolbar h2, 
            .chart-container h3, .reports-section h3, .settings-section h3 {
                color: ${settings.headerTextColor} !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur du texte général
    if (settings.generalTextColor) {
        const style = document.createElement('style');
        style.id = 'custom-general-text-style';
        const existingStyle = document.getElementById('custom-general-text-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            body, p, span, label, input, select, textarea, button, 
            .stat-value, .transaction-item, .service-item, 
            .employee-item, .category-item {
                color: ${settings.generalTextColor} !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des encadrements (graphiques, listes, etc.)
    if (settings.containerBorderColor) {
        const style = document.createElement('style');
        style.id = 'custom-container-border-style';
        const existingStyle = document.getElementById('custom-container-border-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .chart-container, .recent-transactions, .transactions-table,
            .reports-section, .categories-management, .employees-management,
            .toolbar, .filters, .report-options {
                border: 2px solid ${settings.containerBorderColor} !important;
                box-shadow: 0 0 20px ${settings.containerBorderColor}40 !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des encadrements dans les modaux
    if (settings.modalBorderColor) {
        const style = document.createElement('style');
        style.id = 'custom-modal-border-style';
        const existingStyle = document.getElementById('custom-modal-border-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .modal-content input[type="color"] {
                border-color: ${settings.modalBorderColor} !important;
            }
            .modal-content .form-group {
                border: 1px solid ${settings.modalBorderColor} !important;
                padding: 15px;
                border-radius: 10px;
                background: rgba(0,0,0,0.2);
            }
        `;
        document.head.appendChild(style);
    }

    // Appliquer la couleur des bordures de cartes
    if (settings.cardBorderColor) {
        const style = document.createElement('style');
        style.id = 'custom-card-border-style';
        const existingStyle = document.getElementById('custom-card-border-style');
        if (existingStyle) existingStyle.remove();
        
        style.textContent = `
            .stat-card {
                border: 3px solid ${settings.cardBorderColor} !important;
                box-shadow: 0 0 30px ${settings.cardBorderColor}60 !important;
            }
        `;
        document.head.appendChild(style);
    }
}

function applyBackgroundImage(imageUrl, opacity) {
    const dashboardPage = document.getElementById('dashboard-page');
    if (!dashboardPage) return;

    if (imageUrl && imageUrl.trim() !== '') {
        const opacityValue = opacity / 100;
        
        // Créer ou mettre à jour l'image de fond fixe
        let bgContainer = dashboardPage.querySelector('.custom-bg-container');
        if (!bgContainer) {
            bgContainer = document.createElement('div');
            bgContainer.className = 'custom-bg-container';
            dashboardPage.insertBefore(bgContainer, dashboardPage.firstChild);
        }
        bgContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background-image: url('${imageUrl}');
            background-size: cover;
            background-position: center center;
            background-repeat: no-repeat;
            background-attachment: fixed;
            z-index: -2;
        `;
        
        // Créer ou mettre à jour l'overlay d'opacité
        let overlay = dashboardPage.querySelector('.custom-bg-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'custom-bg-overlay';
            dashboardPage.insertBefore(overlay, dashboardPage.firstChild);
        }
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0, 0, 0, ${1 - opacityValue});
            pointer-events: none;
            z-index: -1;
        `;
    } else {
        const bgContainer = dashboardPage.querySelector('.custom-bg-container');
        if (bgContainer) bgContainer.remove();
        const overlay = dashboardPage.querySelector('.custom-bg-overlay');
        if (overlay) overlay.remove();
    }
}

// Redimensionner le graphique quand la fenêtre change de taille
window.addEventListener('resize', () => {
    if (authManager.isAuthenticated()) {
        updateChart();
    }
});
