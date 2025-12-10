// Gestion des services - Gestionnaire de Comptabilité GTA RP

class ServiceManager {
    constructor() {
        this.services = [];
        this.currentPage = 1;
        this.itemsPerPage = 20;
    }

    // Afficher les services avec pagination
    displayServices(page = 1) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        this.services = db.getServices(entrepriseId);
        this.currentPage = page;
        const container = document.getElementById('services-list');
        
        if (!container) return;
        
        container.innerHTML = '';
        
        if (this.services.length === 0) {
            container.innerHTML = `
                <div style="padding: 40px; text-align: center; color: var(--text-muted);">
                    <p>Aucun service enregistré</p>
                </div>
            `;
            return;
        }

        // Trier par date décroissante
        const sortedServices = [...this.services].sort((a, b) => 
            new Date(b.date) - new Date(a.date)
        );

        // Calculer la pagination
        const totalPages = Math.ceil(sortedServices.length / this.itemsPerPage);
        const startIndex = (page - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const servicesPage = sortedServices.slice(startIndex, endIndex);

        // Créer la grille
        const grid = document.createElement('div');
        grid.className = 'services-grid';
        
        servicesPage.forEach(service => {
            const card = this.createServiceCard(service);
            grid.appendChild(card);
        });
        
        container.appendChild(grid);

        // Ajouter la pagination
        if (totalPages > 1) {
            const pagination = this.createPagination(totalPages, page);
            container.appendChild(pagination);
        }
    }

    // Créer une carte de service
    createServiceCard(service) {
        const card = document.createElement('div');
        card.className = 'service-card';
        
        const date = new Date(service.date).toLocaleDateString('fr-FR');
        
        card.innerHTML = `
            <div class="service-card-header">
                <div class="service-card-date">${date}</div>
                <div class="service-card-price">+${parseFloat(service.price).toFixed(2)} €</div>
            </div>
            <div class="service-card-category">${service.category}</div>
            <div class="service-card-employee">${service.employeeName}</div>
            <div class="service-card-description">${service.description || 'Aucune description'}</div>
            <div class="service-card-actions">
                <button class="btn-delete" onclick="serviceManager.deleteService(${service.id})">
                    🗑️ Supprimer
                </button>
            </div>
        `;
        
        return card;
    }

    // Créer les boutons de pagination
    createPagination(totalPages, currentPage) {
        const paginationDiv = document.createElement('div');
        paginationDiv.className = 'pagination';
        
        // Bouton Précédent
        const prevBtn = document.createElement('button');
        prevBtn.textContent = '← Précédent';
        prevBtn.disabled = currentPage === 1;
        prevBtn.onclick = () => this.displayServices(currentPage - 1);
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
        nextBtn.onclick = () => this.displayServices(currentPage + 1);
        paginationDiv.appendChild(nextBtn);
        
        return paginationDiv;
    }

    // Ajouter un service
    addService(formData) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        const service = {
            date: formData.date,
            employeeId: formData.employeeId,
            employeeName: formData.employeeName,
            category: formData.category,
            price: parseFloat(formData.price),
            description: formData.description || ''
        };

        db.addService(entrepriseId, service);
        this.displayServices();
        
        // Rafraîchir le dashboard
        updateDashboard();
    }

    // Supprimer un service
    deleteService(serviceId) {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce service ?')) {
            return;
        }

        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        const success = db.deleteService(entrepriseId, serviceId);
        
        if (success) {
            this.displayServices();
            updateDashboard();
            alert('Service supprimé avec succès');
        } else {
            alert('Erreur lors de la suppression du service');
        }
    }

    // Charger les employés dans le select
    loadEmployees() {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        const employees = db.getEmployees(entrepriseId);
        const select = document.getElementById('service-employee');
        
        if (!select) return;

        select.innerHTML = '<option value="">Sélectionner un employé</option>';
        
        // Filtrer uniquement les employés enregistrés
        const registeredEmployees = employees.filter(e => e.registered);
        
        if (registeredEmployees.length === 0) {
            select.innerHTML = '<option value="">Aucun employé enregistré</option>';
            select.disabled = true;
            return;
        }
        
        select.disabled = false;
        
        registeredEmployees.forEach(employee => {
            const option = document.createElement('option');
            option.value = employee.id;
            option.textContent = `${employee.firstname} ${employee.lastname}`;
            option.dataset.name = `${employee.firstname} ${employee.lastname}`;
            select.appendChild(option);
        });
    }

    // Charger les catégories de service
    loadServiceCategories() {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        const categories = db.getAllCategories(entrepriseId);
        const select = document.getElementById('service-category');
        
        if (!select) return;

        select.innerHTML = '<option value="">Sélectionner une catégorie</option>';
        
        if (!categories.service || categories.service.length === 0) {
            select.innerHTML = '<option value="">Aucune catégorie de service</option>';
            select.disabled = true;
            return;
        }
        
        select.disabled = false;
        
        categories.service.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            select.appendChild(option);
        });
    }
}

// Initialiser le gestionnaire de services
const serviceManager = new ServiceManager();
