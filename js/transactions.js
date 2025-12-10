// Gestion des transactions

class TransactionManager {
    constructor() {
        this.currentFilter = {
            type: 'all',
            startDate: null,
            endDate: null
        };
        this.currentPage = 1;
        this.itemsPerPage = 20;
    }

    // Afficher toutes les transactions avec pagination
    displayTransactions(transactions = null, page = 1) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        if (!transactions) {
            transactions = db.getTransactions(entrepriseId);
        }

        // Appliquer les filtres
        transactions = this.applyFilters(transactions);

        // Trier par date décroissante
        transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

        const container = document.getElementById('transactions-list');
        if (!container) return;

        container.innerHTML = '';

        if (transactions.length === 0) {
            container.innerHTML = '<div style="padding: 40px; text-align: center; color: #95a5a6;">Aucune transaction trouvée</div>';
            return;
        }

        // Calculer la pagination
        this.currentPage = page;
        const totalPages = Math.ceil(transactions.length / this.itemsPerPage);
        const startIndex = (page - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const transactionsPage = transactions.slice(startIndex, endIndex);

        // Afficher les transactions de la page
        const transactionsList = document.createElement('div');
        transactionsList.innerHTML = transactionsPage.map(t => this.createTransactionHTML(t)).join('');
        container.appendChild(transactionsList);

        // Ajouter les event listeners pour les boutons de suppression
        transactionsPage.forEach(t => {
            const deleteBtn = document.getElementById(`delete-${t.id}`);
            if (deleteBtn) {
                deleteBtn.addEventListener('click', () => this.deleteTransaction(t.id));
            }
        });

        // Ajouter la pagination si nécessaire
        if (totalPages > 1) {
            const pagination = this.createPagination(totalPages, page, transactions);
            container.appendChild(pagination);
        }
    }

    // Créer les boutons de pagination
    createPagination(totalPages, currentPage, transactions) {
        const paginationDiv = document.createElement('div');
        paginationDiv.className = 'pagination';
        
        // Bouton Précédent
        const prevBtn = document.createElement('button');
        prevBtn.textContent = '← Précédent';
        prevBtn.disabled = currentPage === 1;
        prevBtn.onclick = () => this.displayTransactions(transactions, currentPage - 1);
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
        nextBtn.onclick = () => this.displayTransactions(transactions, currentPage + 1);
        paginationDiv.appendChild(nextBtn);
        
        return paginationDiv;
    }

    // Créer le HTML d'une transaction
    createTransactionHTML(transaction) {
        const typeClass = transaction.type === 'income' ? 'income' : 'expense';
        const typeSymbol = transaction.type === 'income' ? '+' : '-';
        const date = new Date(transaction.date).toLocaleDateString('fr-FR');

        return `
            <div class="transaction-item">
                <div class="transaction-date">${date}</div>
                <div class="transaction-description">
                    <strong>${transaction.description}</strong>
                </div>
                <div class="transaction-category">${transaction.category}</div>
                <div class="transaction-amount ${typeClass}">
                    ${typeSymbol}${parseFloat(transaction.amount).toFixed(2)} €
                </div>
                <div class="transaction-actions">
                    <button id="delete-${transaction.id}" class="btn btn-danger" style="padding: 8px 12px;">
                        Supprimer
                    </button>
                </div>
            </div>
        `;
    }

    // Afficher les transactions récentes (5 dernières)
    displayRecentTransactions() {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        const transactions = db.getTransactions(entrepriseId);
        transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
        const recent = transactions.slice(0, 5);

        const container = document.getElementById('recent-transactions-list');
        if (!container) return;

        if (recent.length === 0) {
            container.innerHTML = '<p style="color: #95a5a6; text-align: center;">Aucune transaction récente</p>';
            return;
        }

        container.innerHTML = recent.map(t => this.createTransactionHTML(t)).join('');
    }

    // Ajouter une transaction
    addTransaction(formData) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return false;

        const transaction = {
            type: formData.type,
            amount: parseFloat(formData.amount),
            category: formData.category,
            description: formData.description,
            date: formData.date
        };

        db.addTransaction(entrepriseId, transaction);
        authManager.refreshCurrentEntreprise();
        
        return true;
    }

    // Supprimer une transaction
    deleteTransaction(transactionId) {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette transaction ?')) {
            return;
        }

        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        if (db.deleteTransaction(entrepriseId, transactionId)) {
            authManager.refreshCurrentEntreprise();
            this.displayTransactions();
            updateDashboard();
        }
    }

    // Appliquer les filtres
    applyFilters(transactions) {
        let filtered = [...transactions];

        // Filtre par type
        if (this.currentFilter.type !== 'all') {
            filtered = filtered.filter(t => t.type === this.currentFilter.type);
        }

        // Filtre par date de début
        if (this.currentFilter.startDate) {
            filtered = filtered.filter(t => new Date(t.date) >= new Date(this.currentFilter.startDate));
        }

        // Filtre par date de fin
        if (this.currentFilter.endDate) {
            filtered = filtered.filter(t => new Date(t.date) <= new Date(this.currentFilter.endDate));
        }

        return filtered;
    }

    // Définir les filtres
    setFilters(type, startDate, endDate) {
        this.currentFilter = {
            type,
            startDate,
            endDate
        };
        this.displayTransactions();
    }

    // Réinitialiser les filtres
    resetFilters() {
        this.currentFilter = {
            type: 'all',
            startDate: null,
            endDate: null
        };
        
        // Réinitialiser les champs du formulaire
        document.getElementById('transaction-type-filter').value = 'all';
        document.getElementById('date-filter-start').value = '';
        document.getElementById('date-filter-end').value = '';
        
        this.displayTransactions();
    }
}

// Instance globale du gestionnaire de transactions
const transactionManager = new TransactionManager();
