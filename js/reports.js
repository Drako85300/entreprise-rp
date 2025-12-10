// Gestion des rapports

class ReportManager {
    // Générer un rapport mensuel
    generateMonthlyReport(year, month) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return null;

        const stats = db.getMonthlyStats(entrepriseId, year, month);
        const transactions = db.getTransactions(entrepriseId);
        
        const monthTransactions = transactions.filter(t => {
            const date = new Date(t.date);
            return date.getFullYear() === year && date.getMonth() === month;
        });

        // Calculer les catégories les plus utilisées
        const categoryStats = this.getCategoryStats(monthTransactions);

        return {
            period: `${this.getMonthName(month)} ${year}`,
            stats,
            transactions: monthTransactions,
            categoryStats
        };
    }

    // Générer un rapport trimestriel
    generateQuarterlyReport(year, quarter) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return null;

        const startMonth = (quarter - 1) * 3;
        const endMonth = startMonth + 2;

        let totalIncome = 0;
        let totalExpense = 0;
        const allTransactions = [];

        for (let month = startMonth; month <= endMonth; month++) {
            const stats = db.getMonthlyStats(entrepriseId, year, month);
            totalIncome += stats.income;
            totalExpense += stats.expense;

            const transactions = db.getTransactions(entrepriseId);
            const monthTransactions = transactions.filter(t => {
                const date = new Date(t.date);
                return date.getFullYear() === year && date.getMonth() === month;
            });
            allTransactions.push(...monthTransactions);
        }

        const categoryStats = this.getCategoryStats(allTransactions);

        return {
            period: `T${quarter} ${year}`,
            stats: {
                income: totalIncome,
                expense: totalExpense,
                balance: totalIncome - totalExpense
            },
            transactions: allTransactions,
            categoryStats
        };
    }

    // Générer un rapport annuel
    generateAnnualReport(year) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return null;

        let totalIncome = 0;
        let totalExpense = 0;
        const allTransactions = [];
        const monthlyData = [];

        for (let month = 0; month < 12; month++) {
            const stats = db.getMonthlyStats(entrepriseId, year, month);
            totalIncome += stats.income;
            totalExpense += stats.expense;

            monthlyData.push({
                month: this.getMonthName(month),
                ...stats
            });

            const transactions = db.getTransactions(entrepriseId);
            const monthTransactions = transactions.filter(t => {
                const date = new Date(t.date);
                return date.getFullYear() === year && date.getMonth() === month;
            });
            allTransactions.push(...monthTransactions);
        }

        const categoryStats = this.getCategoryStats(allTransactions);

        return {
            period: `Année ${year}`,
            stats: {
                income: totalIncome,
                expense: totalExpense,
                balance: totalIncome - totalExpense
            },
            transactions: allTransactions,
            categoryStats,
            monthlyData
        };
    }

    // Générer un rapport personnalisé
    generateCustomReport(startDate, endDate) {
        const entrepriseId = authManager.getCurrentEntrepriseId();
        if (!entrepriseId) return null;

        const transactions = db.getTransactions(entrepriseId);
        const start = new Date(startDate);
        const end = new Date(endDate);

        const filtered = transactions.filter(t => {
            const date = new Date(t.date);
            return date >= start && date <= end;
        });

        const income = filtered
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        const expense = filtered
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        const categoryStats = this.getCategoryStats(filtered);

        return {
            period: `${start.toLocaleDateString('fr-FR')} - ${end.toLocaleDateString('fr-FR')}`,
            stats: {
                income,
                expense,
                balance: income - expense
            },
            transactions: filtered,
            categoryStats
        };
    }

    // Calculer les statistiques par catégorie
    getCategoryStats(transactions) {
        const stats = {
            income: {},
            expense: {}
        };

        transactions.forEach(t => {
            if (!stats[t.type][t.category]) {
                stats[t.type][t.category] = 0;
            }
            stats[t.type][t.category] += parseFloat(t.amount);
        });

        return stats;
    }

    // Afficher un rapport
    displayReport(report) {
        const container = document.getElementById('report-content');
        if (!container || !report) return;

        let html = `
            <div class="report-header">
                <h2>Rapport - ${report.period}</h2>
            </div>
            
            <div class="report-summary">
                <div class="report-item">
                    <h4>Revenus</h4>
                    <p style="color: var(--success-color);">${report.stats.income.toFixed(2)} €</p>
                </div>
                <div class="report-item">
                    <h4>Dépenses</h4>
                    <p style="color: var(--danger-color);">${report.stats.expense.toFixed(2)} €</p>
                </div>
                <div class="report-item">
                    <h4>Bilan</h4>
                    <p style="color: ${report.stats.balance >= 0 ? 'var(--success-color)' : 'var(--danger-color)'};">
                        ${report.stats.balance.toFixed(2)} €
                    </p>
                </div>
                <div class="report-item">
                    <h4>Transactions</h4>
                    <p>${report.transactions.length}</p>
                </div>
            </div>

            <div style="margin-top: 30px;">
                <h3>Répartition par catégorie</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-top: 20px;">
                    ${this.createCategoryStatsHTML('Revenus', report.categoryStats.income, 'success')}
                    ${this.createCategoryStatsHTML('Dépenses', report.categoryStats.expense, 'danger')}
                </div>
            </div>

            <div style="margin-top: 30px; text-align: center;">
                <button class="btn btn-primary" onclick="reportManager.exportReport()">
                    Exporter en PDF
                </button>
            </div>
        `;

        container.innerHTML = html;
    }

    // Créer le HTML des statistiques par catégorie
    createCategoryStatsHTML(title, stats, colorClass) {
        const entries = Object.entries(stats);
        if (entries.length === 0) {
            return `
                <div style="background: var(--light-gray); padding: 20px; border-radius: var(--border-radius);">
                    <h4>${title}</h4>
                    <p style="color: var(--dark-gray); margin-top: 10px;">Aucune donnée</p>
                </div>
            `;
        }

        const total = entries.reduce((sum, [, amount]) => sum + amount, 0);
        
        const itemsHTML = entries
            .sort((a, b) => b[1] - a[1])
            .map(([category, amount]) => {
                const percentage = total > 0 ? (amount / total * 100).toFixed(1) : 0;
                return `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--light-gray);">
                        <span>${category}</span>
                        <div style="text-align: right;">
                            <div style="font-weight: bold; color: var(--${colorClass}-color);">
                                ${amount.toFixed(2)} €
                            </div>
                            <div style="font-size: 0.85rem; color: var(--dark-gray);">
                                ${percentage}%
                            </div>
                        </div>
                    </div>
                `;
            })
            .join('');

        return `
            <div style="background: var(--light-gray); padding: 20px; border-radius: var(--border-radius);">
                <h4>${title}</h4>
                <div style="margin-top: 15px;">
                    ${itemsHTML}
                </div>
                <div style="margin-top: 15px; padding-top: 15px; border-top: 2px solid var(--dark-gray); font-weight: bold; display: flex; justify-content: space-between;">
                    <span>Total</span>
                    <span style="color: var(--${colorClass}-color);">${total.toFixed(2)} €</span>
                </div>
            </div>
        `;
    }

    // Obtenir le nom du mois
    getMonthName(month) {
        const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                       'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
        return months[month];
    }

    // Exporter le rapport (simulation)
    exportReport() {
        alert('Fonctionnalité d\'export PDF à venir !\nPour l\'instant, vous pouvez faire une capture d\'écran du rapport.');
    }
}

// Instance globale du gestionnaire de rapports
const reportManager = new ReportManager();
