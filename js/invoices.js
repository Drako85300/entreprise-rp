// Gestion des devis et factures

class InvoiceManager {
    constructor() {
        this.currentFilter = 'all';
    }

    // Générer un numéro de facture
    generateInvoiceNumber(entrepriseId) {
        const invoices = this.getInvoices(entrepriseId);
        const year = new Date().getFullYear();
        const prefix = 'FACT';
        
        // Compter les factures de l'année en cours
        const count = invoices.filter(inv => {
            const invYear = new Date(inv.date).getFullYear();
            return invYear === year;
        }).length + 1;
        
        return `${prefix}-${year}-${String(count).padStart(4, '0')}`;
    }

    // Récupérer tous les devis/factures d'une entreprise
    getInvoices(entrepriseId) {
        const key = `invoices_${entrepriseId}`;
        return JSON.parse(localStorage.getItem(key)) || [];
    }

    // Ajouter un devis/facture
    addInvoice(entrepriseId, invoiceData) {
        const key = `invoices_${entrepriseId}`;
        const invoices = this.getInvoices(entrepriseId);
        
        invoiceData.id = Date.now();
        invoiceData.createdAt = new Date().toISOString();
        
        invoices.push(invoiceData);
        localStorage.setItem(key, JSON.stringify(invoices));
        
        return invoiceData;
    }

    // Mettre à jour un devis/facture
    updateInvoice(entrepriseId, invoiceId, updates) {
        const key = `invoices_${entrepriseId}`;
        let invoices = this.getInvoices(entrepriseId);
        
        const index = invoices.findIndex(inv => inv.id === invoiceId);
        if (index !== -1) {
            invoices[index] = { ...invoices[index], ...updates };
            localStorage.setItem(key, JSON.stringify(invoices));
            return true;
        }
        return false;
    }

    // Supprimer un devis/facture
    deleteInvoice(entrepriseId, invoiceId) {
        const key = `invoices_${entrepriseId}`;
        let invoices = this.getInvoices(entrepriseId);
        
        invoices = invoices.filter(inv => inv.id !== invoiceId);
        localStorage.setItem(key, JSON.stringify(invoices));
    }

    // Calculer le total d'un devis/facture
    calculateTotal(items) {
        const total = items.reduce((sum, item) => {
            return sum + (parseFloat(item.quantity) * parseFloat(item.price));
        }, 0);
        
        return {
            total: total.toFixed(2)
        };
    }

    // Afficher tous les devis/factures
    displayInvoices() {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        let invoices = this.getInvoices(entrepriseId);
        
        // Appliquer le filtre
        if (this.currentFilter !== 'all') {
            invoices = invoices.filter(inv => inv.status === this.currentFilter);
        }

        // Trier par date décroissante
        invoices.sort((a, b) => new Date(b.date) - new Date(a.date));

        const container = document.getElementById('invoices-list');
        if (!container) return;

        if (invoices.length === 0) {
            container.innerHTML = '<div style="padding: 40px; text-align: center; color: #95a5a6; grid-column: 1/-1;">Aucun devis ou facture trouvé</div>';
            return;
        }

        container.innerHTML = invoices.map(inv => this.createInvoiceCardHTML(inv)).join('');

        // Ajouter les event listeners
        invoices.forEach(inv => {
            const viewBtn = document.getElementById(`view-${inv.id}`);
            const deleteBtn = document.getElementById(`delete-inv-${inv.id}`);
            const statusBtn = document.getElementById(`status-${inv.id}`);

            if (viewBtn) viewBtn.addEventListener('click', () => this.viewInvoice(inv.id));
            if (deleteBtn) deleteBtn.addEventListener('click', () => this.deleteInvoiceConfirm(inv.id));
            if (statusBtn) statusBtn.addEventListener('click', () => this.toggleInvoiceStatus(inv.id));
        });
    }

    // Créer le HTML d'une carte de facture
    createInvoiceCardHTML(invoice) {
        const statusText = {
            'paid': 'Payé',
            'unpaid': 'Non payé'
        };

        const date = new Date(invoice.date).toLocaleDateString('fr-FR');
        const dueDate = invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString('fr-FR') : 'N/A';

        return `
            <div class="invoice-card ${invoice.status}">
                <div class="invoice-card-header">
                    <div class="invoice-number">${invoice.number}</div>
                    <span class="invoice-status ${invoice.status}">${statusText[invoice.status]}</span>
                </div>
                
                <div class="invoice-client">
                    <strong>${invoice.client.name}</strong>
                    ${invoice.client.phone ? `<p>📞 ${invoice.client.phone}</p>` : ''}
                    <p style="background: var(--light-gray); padding: 5px 10px; border-radius: 15px; display: inline-block; margin-top: 5px; font-size: 0.85rem;">
                        📁 ${invoice.category}
                    </p>
                </div>
                
                <div class="invoice-details">
                    <div class="invoice-detail-row">
                        <span>Date :</span>
                        <strong>${date}</strong>
                    </div>
                    ${invoice.dueDate ? `
                    <div class="invoice-detail-row">
                        <span>Échéance :</span>
                        <strong>${dueDate}</strong>
                    </div>
                    ` : ''}
                    <div class="invoice-detail-row">
                        <span>Articles :</span>
                        <strong>${invoice.items.length}</strong>
                    </div>
                </div>
                
                <div class="invoice-total">${invoice.totals.total} €</div>
                
                <div class="invoice-actions">
                    <button id="view-${invoice.id}" class="btn btn-primary" style="background: var(--primary-color);">
                        👁️ Voir
                    </button>
                    ${invoice.status !== 'paid' ? `
                    <button id="status-${invoice.id}" class="btn" style="background: var(--success-color); color: white;">
                        ✓ Marquer payé
                    </button>
                    ` : ''}
                    <button id="delete-inv-${invoice.id}" class="btn btn-danger" style="background: var(--danger-color); color: white;">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }

    // Voir un devis/facture en détail
    viewInvoice(invoiceId) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        const invoice = this.getInvoices(entrepriseId).find(inv => inv.id === invoiceId);
        if (!invoice) return;

        const entreprise = authManager.getCurrentEntreprise();
        const date = new Date(invoice.date).toLocaleDateString('fr-FR');
        const dueDate = invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString('fr-FR') : 'N/A';

        const itemsHTML = invoice.items.map(item => `
            <tr>
                <td>${item.description}</td>
                <td style="text-align: center;">${item.quantity}</td>
                <td style="text-align: right;">${parseFloat(item.price).toFixed(2)} €</td>
                <td style="text-align: right; font-weight: bold;">${(item.quantity * item.price).toFixed(2)} €</td>
            </tr>
        `).join('');

        const html = `
            <div class="invoice-print-view" style="max-width: 800px; margin: 0 auto; padding: 40px; background: white;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 3px solid var(--primary-color);">
                    <div>
                        <h1 style="color: var(--primary-color); margin-bottom: 10px;">${entreprise.name}</h1>
                        <p style="color: var(--dark-gray);">${entreprise.type}</p>
                    </div>
                    <div style="text-align: right;">
                        <h2 style="color: var(--secondary-color); margin-bottom: 10px;">FACTURE</h2>
                        <p style="font-size: 1.2rem; font-weight: bold;">${invoice.number}</p>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 40px;">
                    <div>
                        <h3 style="color: var(--secondary-color); margin-bottom: 15px;">Client</h3>
                        <p style="font-weight: bold; font-size: 1.1rem;">${invoice.client.name}</p>
                        ${invoice.client.phone ? `<p>📞 ${invoice.client.phone}</p>` : ''}
                        <p style="background: var(--light-gray); padding: 8px 15px; border-radius: 20px; display: inline-block; margin-top: 10px;">
                            📁 ${invoice.category}
                        </p>
                    </div>
                    <div style="text-align: right;">
                        <h3 style="color: var(--secondary-color); margin-bottom: 15px;">Informations</h3>
                        <p><strong>Date :</strong> ${date}</p>
                        ${invoice.dueDate ? `<p><strong>Échéance :</strong> ${dueDate}</p>` : ''}
                        <p><strong>Statut :</strong> <span style="color: ${invoice.status === 'paid' ? 'var(--success-color)' : 'var(--danger-color)'}; font-weight: bold;">${invoice.status === 'paid' ? 'Payé' : 'Non payé'}</span></p>
                    </div>
                </div>

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                    <thead>
                        <tr style="background: var(--primary-color); color: white;">
                            <th style="padding: 12px; text-align: left;">Description</th>
                            <th style="padding: 12px; text-align: center;">Quantité</th>
                            <th style="padding: 12px; text-align: right;">Prix unitaire</th>
                            <th style="padding: 12px; text-align: right;">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHTML}
                    </tbody>
                </table>

                <div style="max-width: 300px; margin-left: auto;">
                    <div style="display: flex; justify-content: space-between; padding: 15px 0; font-size: 1.3rem; font-weight: bold; color: var(--primary-color); border-top: 2px solid var(--dark-gray);">
                        <span>Total :</span>
                        <strong>${invoice.totals.total} €</strong>
                    </div>
                </div>

                ${invoice.notes ? `
                <div style="margin-top: 40px; padding: 20px; background: var(--light-gray); border-radius: var(--border-radius);">
                    <h4 style="color: var(--secondary-color); margin-bottom: 10px;">Notes / Conditions</h4>
                    <p style="white-space: pre-wrap;">${invoice.notes}</p>
                </div>
                ` : ''}

                <div style="margin-top: 40px; text-align: center;">
                    <button class="btn btn-secondary" onclick="document.getElementById('invoice-view-modal').classList.remove('active')" style="padding: 12px 30px;">
                        Fermer
                    </button>
                </div>
            </div>
        `;

        // Créer ou mettre à jour le modal de visualisation
        let modal = document.getElementById('invoice-view-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'invoice-view-modal';
            modal.className = 'modal';
            modal.innerHTML = `<div class="modal-content" style="max-width: 900px; padding: 0;">${html}</div>`;
            document.body.appendChild(modal);
        } else {
            modal.querySelector('.modal-content').innerHTML = html;
        }

        modal.classList.add('active');
        
        // Fermer au clic en dehors
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    // Supprimer un devis/facture avec confirmation
    deleteInvoiceConfirm(invoiceId) {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce devis/facture ?')) {
            return;
        }

        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        this.deleteInvoice(entrepriseId, invoiceId);
        this.displayInvoices();
    }

    // Changer le statut d'une facture (payé/non payé)
    toggleInvoiceStatus(invoiceId) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return;

        const invoice = this.getInvoices(entrepriseId).find(inv => inv.id === invoiceId);
        if (!invoice) return;

        const newStatus = invoice.status === 'paid' ? 'unpaid' : 'paid';
        this.updateInvoice(entrepriseId, invoiceId, { status: newStatus });
        
        // Si marqué comme payé, créer une transaction de revenu
        if (newStatus === 'paid') {
            const transaction = {
                type: 'income',
                amount: parseFloat(invoice.totals.total),
                category: invoice.category,
                description: `Paiement facture ${invoice.number} - ${invoice.client.name}`,
                date: new Date().toISOString().split('T')[0]
            };
            transactionManager.addTransaction(transaction);
            updateDashboard();
        }

        this.displayInvoices();
    }

    // Appliquer le filtre
    setFilter(status) {
        this.currentFilter = status;
        this.displayInvoices();
    }
}

// Instance globale du gestionnaire de devis/factures
const invoiceManager = new InvoiceManager();
