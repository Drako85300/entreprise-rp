// Service pour éviter que le backend Render.com se mette en veille
// Se déclenche toutes les 14 minutes (avant les 15 min d'inactivité)

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3000';
const PING_INTERVAL = 14 * 60 * 1000; // 14 minutes

let keepAliveInterval = null;

const keepAlive = {
    start() {
        if (keepAliveInterval) {
            return; // Déjà démarré
        }

        console.log('🔄 Keep-alive service démarré');
        
        // Première vérification immédiate
        this.ping();
        
        // Puis toutes les 14 minutes
        keepAliveInterval = setInterval(() => {
            this.ping();
        }, PING_INTERVAL);
    },

    async ping() {
        try {
            const response = await fetch(`${BACKEND_URL}/api/health`);
            if (response.ok) {
                console.log('✅ Keep-alive ping réussi');
            } else {
                console.warn('⚠️ Keep-alive ping échoué:', response.status);
            }
        } catch (error) {
            console.error('❌ Keep-alive erreur:', error.message);
        }
    },

    stop() {
        if (keepAliveInterval) {
            clearInterval(keepAliveInterval);
            keepAliveInterval = null;
            console.log('⏹️ Keep-alive service arrêté');
        }
    }
};

// Démarrer automatiquement en production
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    keepAlive.start();
}

// Exposer pour contrôle manuel si nécessaire
window.keepAlive = keepAlive;
