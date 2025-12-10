// Thèmes visuels pour chaque type d'entreprise

const THEMES = {
    'Police': {
        name: 'Police',
        primaryColor: '#2563eb',
        secondaryColor: '#3b82f6',
        accentColor: '#60a5fa',
        bgGradient: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 25%, #2563eb 50%, #3b82f6 75%, #60a5fa 100%)',
        bgImage: 'radial-gradient(ellipse at 10% 20%, rgba(37, 99, 235, 0.5) 0%, transparent 60%), radial-gradient(ellipse at 90% 80%, rgba(59, 130, 246, 0.4) 0%, transparent 60%), radial-gradient(ellipse at 50% 50%, rgba(96, 165, 250, 0.3) 0%, transparent 70%)',
        icon: '👮',
        cardBg: 'linear-gradient(135deg, rgba(37, 99, 235, 0.25) 0%, rgba(59, 130, 246, 0.20) 50%, rgba(96, 165, 250, 0.15) 100%)',
        textColor: '#ffffff',
        textSecondary: '#dbeafe',
        glowColor: 'rgba(37, 99, 235, 0.6)'
    },
    'Medical': {
        name: 'Médical',
        primaryColor: '#dc2626',
        secondaryColor: '#ef4444',
        accentColor: '#f87171',
        bgGradient: 'linear-gradient(135deg, #7f1d1d 0%, #991b1b 20%, #dc2626 40%, #ef4444 60%, #f87171 80%, #fca5a5 100%)',
        bgImage: 'radial-gradient(ellipse at 15% 30%, rgba(220, 38, 38, 0.6) 0%, transparent 50%), radial-gradient(ellipse at 85% 70%, rgba(239, 68, 68, 0.5) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(248, 113, 113, 0.4) 0%, transparent 60%)',
        icon: '⚕️',
        cardBg: 'linear-gradient(135deg, rgba(220, 38, 38, 0.3) 0%, rgba(239, 68, 68, 0.25) 50%, rgba(248, 113, 113, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#fee2e2',
        glowColor: 'rgba(220, 38, 38, 0.7)'
    },
    'Gouvernement': {
        name: 'Gouvernement',
        primaryColor: '#d97706',
        secondaryColor: '#f59e0b',
        accentColor: '#fbbf24',
        bgGradient: 'linear-gradient(135deg, #78350f 0%, #92400e 20%, #b45309 40%, #d97706 60%, #f59e0b 80%, #fbbf24 100%)',
        bgImage: 'radial-gradient(ellipse at 20% 25%, rgba(217, 119, 6, 0.6) 0%, transparent 55%), radial-gradient(ellipse at 80% 75%, rgba(245, 158, 11, 0.5) 0%, transparent 55%), radial-gradient(ellipse at 50% 50%, rgba(251, 191, 36, 0.4) 0%, transparent 65%)',
        icon: '🏛️',
        cardBg: 'linear-gradient(135deg, rgba(217, 119, 6, 0.3) 0%, rgba(245, 158, 11, 0.25) 50%, rgba(251, 191, 36, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#fef3c7',
        glowColor: 'rgba(217, 119, 6, 0.7)'
    },
    'Transport': {
        name: 'Transport',
        primaryColor: '#ea580c',
        secondaryColor: '#f97316',
        accentColor: '#fb923c',
        bgGradient: 'linear-gradient(135deg, #7c2d12 0%, #9a3412 20%, #c2410c 40%, #ea580c 60%, #f97316 80%, #fb923c 100%)',
        bgImage: 'radial-gradient(ellipse at 12% 35%, rgba(234, 88, 12, 0.6) 0%, transparent 50%), radial-gradient(ellipse at 88% 65%, rgba(249, 115, 22, 0.5) 0%, transparent 50%), radial-gradient(ellipse at 50% 90%, rgba(251, 146, 60, 0.4) 0%, transparent 60%)',
        icon: '🚖',
        cardBg: 'linear-gradient(135deg, rgba(234, 88, 12, 0.3) 0%, rgba(249, 115, 22, 0.25) 50%, rgba(251, 146, 60, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#ffedd5',
        glowColor: 'rgba(234, 88, 12, 0.7)'
    },
    'Garage': {
        name: 'Garage',
        primaryColor: '#4f46e5',
        secondaryColor: '#6366f1',
        accentColor: '#818cf8',
        bgGradient: 'linear-gradient(135deg, #312e81 0%, #3730a3 20%, #4338ca 40%, #4f46e5 60%, #6366f1 80%, #818cf8 100%)',
        bgImage: 'radial-gradient(ellipse at 18% 28%, rgba(79, 70, 229, 0.6) 0%, transparent 52%), radial-gradient(ellipse at 82% 72%, rgba(99, 102, 241, 0.5) 0%, transparent 52%), radial-gradient(ellipse at 50% 50%, rgba(129, 140, 248, 0.4) 0%, transparent 62%)',
        icon: '🔧',
        cardBg: 'linear-gradient(135deg, rgba(79, 70, 229, 0.3) 0%, rgba(99, 102, 241, 0.25) 50%, rgba(129, 140, 248, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#e0e7ff',
        glowColor: 'rgba(79, 70, 229, 0.7)'
    },
    'Commerce': {
        name: 'Commerce',
        primaryColor: '#059669',
        secondaryColor: '#10b981',
        accentColor: '#34d399',
        bgGradient: 'linear-gradient(135deg, #064e3b 0%, #065f46 20%, #047857 40%, #059669 60%, #10b981 80%, #34d399 100%)',
        bgImage: 'radial-gradient(ellipse at 22% 32%, rgba(5, 150, 105, 0.6) 0%, transparent 48%), radial-gradient(ellipse at 78% 68%, rgba(16, 185, 129, 0.5) 0%, transparent 48%), radial-gradient(ellipse at 45% 85%, rgba(52, 211, 153, 0.4) 0%, transparent 58%)',
        icon: '🏪',
        cardBg: 'linear-gradient(135deg, rgba(5, 150, 105, 0.3) 0%, rgba(16, 185, 129, 0.25) 50%, rgba(52, 211, 153, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#d1fae5',
        glowColor: 'rgba(5, 150, 105, 0.7)'
    },
    'Restaurant': {
        name: 'Restaurant',
        primaryColor: '#d97706',
        secondaryColor: '#f59e0b',
        accentColor: '#fbbf24',
        bgGradient: 'linear-gradient(135deg, #78350f 0%, #92400e 20%, #b45309 40%, #d97706 60%, #f59e0b 80%, #fbbf24 100%)',
        bgImage: 'radial-gradient(ellipse at 28% 28%, rgba(217, 119, 6, 0.6) 0%, transparent 48%), radial-gradient(ellipse at 72% 72%, rgba(245, 158, 11, 0.5) 0%, transparent 48%), radial-gradient(ellipse at 50% 95%, rgba(251, 191, 36, 0.4) 0%, transparent 58%)',
        icon: '🍽️',
        cardBg: 'linear-gradient(135deg, rgba(217, 119, 6, 0.3) 0%, rgba(245, 158, 11, 0.25) 50%, rgba(251, 191, 36, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#fef3c7',
        glowColor: 'rgba(217, 119, 6, 0.7)'
    },
    'Ressources': {
        name: 'Ressources',
        primaryColor: '#65a30d',
        secondaryColor: '#84cc16',
        accentColor: '#a3e635',
        bgGradient: 'linear-gradient(135deg, #1a2e05 0%, #365314 20%, #4d7c0f 40%, #65a30d 60%, #84cc16 80%, #a3e635 100%)',
        bgImage: 'radial-gradient(ellipse at 26% 30%, rgba(101, 163, 13, 0.6) 0%, transparent 50%), radial-gradient(ellipse at 74% 70%, rgba(132, 204, 22, 0.5) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(163, 230, 53, 0.4) 0%, transparent 60%)',
        icon: '⛏️',
        cardBg: 'linear-gradient(135deg, rgba(101, 163, 13, 0.3) 0%, rgba(132, 204, 22, 0.25) 50%, rgba(163, 230, 53, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#ecfccb',
        glowColor: 'rgba(101, 163, 13, 0.7)'
    },
    'Divertissement': {
        name: 'Divertissement',
        primaryColor: '#c026d3',
        secondaryColor: '#d946ef',
        accentColor: '#e879f9',
        bgGradient: 'linear-gradient(135deg, #4a044e 0%, #701a75 20%, #86198f 40%, #c026d3 60%, #d946ef 80%, #e879f9 100%)',
        bgImage: 'radial-gradient(ellipse at 24% 28%, rgba(192, 38, 211, 0.6) 0%, transparent 48%), radial-gradient(ellipse at 76% 72%, rgba(217, 70, 239, 0.5) 0%, transparent 48%), radial-gradient(ellipse at 50% 50%, rgba(232, 121, 249, 0.4) 0%, transparent 58%)',
        icon: '🎮',
        cardBg: 'linear-gradient(135deg, rgba(192, 38, 211, 0.3) 0%, rgba(217, 70, 239, 0.25) 50%, rgba(232, 121, 249, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#fae8ff',
        glowColor: 'rgba(192, 38, 211, 0.7)'
    },
    'Concessionnaire': {
        name: 'Concessionnaire',
        primaryColor: '#0891b2',
        secondaryColor: '#06b6d4',
        accentColor: '#22d3ee',
        bgGradient: 'linear-gradient(135deg, #164e63 0%, #155e75 20%, #0e7490 40%, #0891b2 60%, #06b6d4 80%, #22d3ee 100%)',
        bgImage: 'radial-gradient(ellipse at 20% 32%, rgba(8, 145, 178, 0.6) 0%, transparent 48%), radial-gradient(ellipse at 80% 68%, rgba(6, 182, 212, 0.5) 0%, transparent 48%), radial-gradient(ellipse at 50% 90%, rgba(34, 211, 238, 0.4) 0%, transparent 58%)',
        icon: '🚗',
        cardBg: 'linear-gradient(135deg, rgba(8, 145, 178, 0.3) 0%, rgba(6, 182, 212, 0.25) 50%, rgba(34, 211, 238, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#cffafe',
        glowColor: 'rgba(8, 145, 178, 0.7)'
    },
    'Criminel': {
        name: 'Criminel',
        primaryColor: '#b91c1c',
        secondaryColor: '#dc2626',
        accentColor: '#ef4444',
        bgGradient: 'linear-gradient(135deg, #450a0a 0%, #7f1d1d 20%, #991b1b 40%, #b91c1c 60%, #dc2626 80%, #ef4444 100%)',
        bgImage: 'radial-gradient(ellipse at 16% 36%, rgba(185, 28, 28, 0.6) 0%, transparent 46%), radial-gradient(ellipse at 84% 64%, rgba(220, 38, 38, 0.5) 0%, transparent 46%), radial-gradient(ellipse at 50% 100%, rgba(239, 68, 68, 0.4) 0%, transparent 56%)',
        icon: '💀',
        cardBg: 'linear-gradient(135deg, rgba(185, 28, 28, 0.3) 0%, rgba(220, 38, 38, 0.25) 50%, rgba(239, 68, 68, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#fee2e2',
        glowColor: 'rgba(185, 28, 28, 0.7)'
    },
    'Autre': {
        name: 'Autre',
        primaryColor: '#7c3aed',
        secondaryColor: '#8b5cf6',
        accentColor: '#a78bfa',
        bgGradient: 'linear-gradient(135deg, #3c1361 0%, #5b21b6 20%, #6d28d9 40%, #7c3aed 60%, #8b5cf6 80%, #a78bfa 100%)',
        bgImage: 'radial-gradient(ellipse at 23% 31%, rgba(124, 58, 237, 0.6) 0%, transparent 48%), radial-gradient(ellipse at 77% 69%, rgba(139, 92, 246, 0.5) 0%, transparent 48%), radial-gradient(ellipse at 50% 50%, rgba(167, 139, 250, 0.4) 0%, transparent 58%)',
        icon: '📊',
        cardBg: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3) 0%, rgba(139, 92, 246, 0.25) 50%, rgba(167, 139, 250, 0.2) 100%)',
        textColor: '#ffffff',
        textSecondary: '#ede9fe',
        glowColor: 'rgba(124, 58, 237, 0.7)'
    }
};

// Fonction pour obtenir le thème d'une entreprise
function getThemeForEntreprise(entrepriseType) {
    return THEMES[entrepriseType] || THEMES['Autre'];
}

// Fonction pour appliquer le thème au dashboard
function applyTheme(theme) {
    const root = document.documentElement;
    
    console.log('Applying theme:', theme.name, theme.primaryColor);
    
    // Variables CSS principales
    root.style.setProperty('--primary', theme.primaryColor);
    root.style.setProperty('--primary-hover', theme.secondaryColor);
    root.style.setProperty('--accent', theme.accentColor);
    root.style.setProperty('--card-bg', theme.cardBg);
    root.style.setProperty('--bg-gradient', theme.bgGradient);
    
    // Appliquer le fond dynamique avec dégradés
    const body = document.body;
    body.style.background = `
        ${theme.bgGradient},
        ${theme.bgImage}
    `;
    body.style.backgroundAttachment = 'fixed';
    body.style.color = theme.textColor;
    
    // Créer un overlay avec effet de transparence et particules animées
    let overlay = document.querySelector('.theme-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'theme-overlay';
        document.body.insertBefore(overlay, document.body.firstChild);
    }
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        background: ${theme.bgImage};
        animation: pulse 8s ease-in-out infinite, rotate 60s linear infinite;
        mix-blend-mode: screen;
    `;
    
    // Ajouter animations CSS avancées
    if (!document.getElementById('theme-animations')) {
        const style = document.createElement('style');
        style.id = 'theme-animations';
        style.textContent = `
            @keyframes pulse {
                0%, 100% { opacity: 0.9; transform: scale(1); }
                50% { opacity: 1; transform: scale(1.05); }
            }
            @keyframes float {
                0%, 100% { transform: translateY(0) rotate(0deg); }
                33% { transform: translateY(-15px) rotate(2deg); }
                66% { transform: translateY(-7px) rotate(-2deg); }
            }
            @keyframes glow {
                0%, 100% { box-shadow: 0 8px 40px ${theme.glowColor || theme.primaryColor}60, 0 4px 20px ${theme.glowColor || theme.primaryColor}40; }
                50% { box-shadow: 0 12px 60px ${theme.glowColor || theme.primaryColor}80, 0 6px 30px ${theme.glowColor || theme.primaryColor}60, 0 0 40px ${theme.glowColor || theme.primaryColor}40; }
            }
            @keyframes shimmer {
                0% { background-position: -200% center; }
                100% { background-position: 200% center; }
            }
            @keyframes rotate {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            @keyframes slideIn {
                from { opacity: 0; transform: translateY(30px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Appliquer le dégradé au header avec effet glassmorphism ultra
    const header = document.querySelector('.dashboard-header, .header');
    if (header) {
        header.style.background = `linear-gradient(135deg, ${theme.primaryColor}F2 0%, ${theme.secondaryColor}E6 50%, ${theme.accentColor}D9 100%)`;
        header.style.backdropFilter = 'blur(25px) saturate(200%) brightness(1.1)';
        header.style.boxShadow = `0 10px 50px ${theme.glowColor || theme.primaryColor}90, 0 5px 25px ${theme.glowColor || theme.primaryColor}60, inset 0 1px 0 rgba(255,255,255,0.1)`;
        header.style.borderBottom = `3px solid ${theme.accentColor}60`;
        header.style.animation = 'slideIn 0.6s ease-out';
        header.style.position = 'relative';
        header.style.overflow = 'hidden';
        
        // Ajouter effet de brillance
        let headerShine = header.querySelector('.header-shine');
        if (!headerShine) {
            headerShine = document.createElement('div');
            headerShine.className = 'header-shine';
            header.appendChild(headerShine);
        }
        headerShine.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
            background-size: 200% 100%;
            animation: shimmer 3s infinite;
            pointer-events: none;
        `;
    }
    
    // Appliquer au navbar avec glassmorphism ultra
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.style.background = `linear-gradient(135deg, ${theme.primaryColor}F2 0%, ${theme.secondaryColor}E6 50%, ${theme.accentColor}D9 100%)`;
        navbar.style.backdropFilter = 'blur(25px) saturate(200%) brightness(1.1)';
        navbar.style.boxShadow = `0 10px 50px ${theme.glowColor || theme.primaryColor}90, 0 5px 25px ${theme.glowColor || theme.primaryColor}60, inset 0 1px 0 rgba(255,255,255,0.1)`;
        navbar.style.borderBottom = `3px solid ${theme.accentColor}60`;
    }
    
    // Style des boutons avec effet néon et hover spectaculaire
    const primaryBtns = document.querySelectorAll('.btn-primary');
    primaryBtns.forEach(btn => {
        btn.style.background = `linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 50%, ${theme.accentColor} 100%)`;
        btn.style.backgroundSize = '200% 200%';
        btn.style.borderColor = theme.accentColor;
        btn.style.border = `2px solid ${theme.accentColor}80`;
        btn.style.boxShadow = `0 6px 25px ${theme.glowColor || theme.primaryColor}70, 0 2px 15px ${theme.glowColor || theme.primaryColor}50, inset 0 1px 0 rgba(255,255,255,0.2)`;
        btn.style.textShadow = `0 2px 8px rgba(0,0,0,0.4), 0 0 15px ${theme.primaryColor}40`;
        btn.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.style.fontWeight = '600';
        btn.style.letterSpacing = '0.5px';
        
        btn.onmouseenter = () => {
            btn.style.transform = 'translateY(-3px) scale(1.05)';
            btn.style.backgroundPosition = '100% 100%';
            btn.style.boxShadow = `0 10px 40px ${theme.glowColor || theme.primaryColor}90, 0 5px 25px ${theme.glowColor || theme.primaryColor}70, 0 0 30px ${theme.primaryColor}50, inset 0 1px 0 rgba(255,255,255,0.3)`;
        };
        btn.onmouseleave = () => {
            btn.style.transform = 'translateY(0) scale(1)';
            btn.style.backgroundPosition = '0% 0%';
            btn.style.boxShadow = `0 6px 25px ${theme.glowColor || theme.primaryColor}70, 0 2px 15px ${theme.glowColor || theme.primaryColor}50, inset 0 1px 0 rgba(255,255,255,0.2)`;
        };
        
    });
    
    // Onglets avec effet moderne ultra
    const tabs = document.querySelectorAll('.tabs');
    tabs.forEach(tabContainer => {
        tabContainer.style.background = `linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.3) 100%)`;
        tabContainer.style.backdropFilter = 'blur(15px) saturate(150%)';
        tabContainer.style.borderRadius = '20px';
        tabContainer.style.padding = '8px';
        tabContainer.style.boxShadow = `inset 0 2px 15px rgba(0,0,0,0.4), 0 4px 20px ${theme.primaryColor}20`;
        tabContainer.style.border = `1px solid ${theme.primaryColor}30`;
    });
    
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        btn.style.borderRadius = '15px';
        btn.style.fontWeight = '600';
        btn.style.padding = '12px 24px';
        
        if (btn.classList.contains('active')) {
            btn.style.background = `linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 50%, ${theme.accentColor} 100%)`;
            btn.style.boxShadow = `0 6px 20px ${theme.glowColor || theme.primaryColor}70, inset 0 1px 0 rgba(255,255,255,0.3), 0 0 25px ${theme.primaryColor}40`;
            btn.style.color = 'white';
            btn.style.transform = 'scale(1.05)';
            btn.style.textShadow = `0 2px 8px rgba(0,0,0,0.3)`;
        } else {
            btn.style.background = 'transparent';
            btn.style.color = theme.textSecondary;
        }
        
        btn.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.background = `linear-gradient(135deg, ${theme.primaryColor}40 0%, ${theme.secondaryColor}30 100%)`;
                this.style.transform = 'scale(1.02)';
            }
        });
        
        btn.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.background = 'transparent';
                this.style.transform = 'scale(1)';
            }
        });
    });
    
    // Cartes avec effet glassmorphism ultra et bordures lumineuses
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.background = theme.cardBg;
        card.style.backdropFilter = 'blur(20px) saturate(200%) brightness(1.1)';
        card.style.border = `3px solid ${theme.primaryColor}60`;
        card.style.boxShadow = `
            0 12px 45px rgba(0,0,0,0.5),
            inset 0 2px 4px rgba(255,255,255,0.2),
            0 0 35px ${theme.glowColor || theme.primaryColor}40,
            inset 0 -2px 10px ${theme.primaryColor}20
        `;
        card.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        card.style.color = theme.textColor;
        card.style.animation = `float 6s ease-in-out ${index * 0.5}s infinite, glow 4s ease-in-out ${index * 0.3}s infinite`;
        card.style.borderRadius = '20px';
        card.style.overflow = 'hidden';
        card.style.position = 'relative';
        
        // Ajouter un overlay brillant
        let cardShine = card.querySelector('.card-shine');
        if (!cardShine) {
            cardShine = document.createElement('div');
            cardShine.className = 'card-shine';
            card.appendChild(cardShine);
        }
        cardShine.style.cssText = `
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%);
            transform: rotate(45deg);
            pointer-events: none;
            animation: shimmer 4s infinite;
        `;
        
        const cardTitle = card.querySelector('h3');
        if (cardTitle) {
            cardTitle.style.color = theme.accentColor;
            cardTitle.style.textShadow = `0 3px 15px ${theme.glowColor || theme.primaryColor}80, 0 0 20px ${theme.primaryColor}40`;
            cardTitle.style.fontWeight = '700';
            cardTitle.style.letterSpacing = '0.5px';
        }
        
        const statValue = card.querySelector('.stat-value');
        if (statValue) {
            statValue.style.color = theme.textColor;
            statValue.style.textShadow = `0 4px 20px ${theme.glowColor || theme.primaryColor}90, 0 0 30px ${theme.primaryColor}50`;
            statValue.style.fontWeight = '800';
            statValue.style.fontSize = '2.5rem';
        }
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.05) rotateY(5deg)';
            this.style.boxShadow = `
                0 20px 60px rgba(0,0,0,0.6),
                inset 0 3px 6px rgba(255,255,255,0.3),
                0 0 50px ${theme.glowColor || theme.primaryColor}70,
                inset 0 -3px 15px ${theme.primaryColor}30
            `;
            this.style.borderColor = theme.accentColor;
            this.style.borderWidth = '4px';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
            this.style.boxShadow = `
                0 12px 45px rgba(0,0,0,0.5),
                inset 0 2px 4px rgba(255,255,255,0.2),
                0 0 35px ${theme.glowColor || theme.primaryColor}40,
                inset 0 -2px 10px ${theme.primaryColor}20
            `;
            this.style.borderColor = `${theme.primaryColor}60`;
            this.style.borderWidth = '3px';
        });
    });
    
    // Sections avec effet de profondeur amélioré
    const dashboardSections = document.querySelectorAll('.dashboard-section');
    dashboardSections.forEach(section => {
        section.style.background = `linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.2) 100%)`;
        section.style.backdropFilter = 'blur(15px) saturate(150%)';
        section.style.border = `2px solid ${theme.primaryColor}30`;
        section.style.borderRadius = '20px';
        section.style.boxShadow = `0 8px 32px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.1), 0 0 30px ${theme.primaryColor}15`;
        section.style.transition = 'all 0.3s ease';
        section.style.animation = 'slideIn 0.8s ease-out';
    });
    
    // Modals avec glassmorphism ultra
    const modals = document.querySelectorAll('.modal-content');
    modals.forEach(modal => {
        modal.style.background = `linear-gradient(135deg, rgba(20,20,35,0.97) 0%, rgba(15,15,30,0.99) 100%)`;
        modal.style.backdropFilter = 'blur(30px) saturate(200%) brightness(1.1)';
        modal.style.border = `3px solid ${theme.primaryColor}50`;
        modal.style.borderRadius = '25px';
        modal.style.boxShadow = `
            0 25px 80px rgba(0,0,0,0.6),
            0 0 60px ${theme.glowColor || theme.primaryColor}40,
            inset 0 2px 4px rgba(255,255,255,0.15),
            inset 0 -2px 10px ${theme.primaryColor}20
        `;
    });
    
    // Inputs avec effet moderne spectaculaire
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        if (!input.readOnly) {
            input.style.background = `linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.3) 100%)`;
            input.style.backdropFilter = 'blur(10px) saturate(150%)';
            input.style.border = `2px solid ${theme.primaryColor}40`;
            input.style.borderRadius = '12px';
            input.style.boxShadow = `inset 0 3px 10px rgba(0,0,0,0.3), 0 2px 8px ${theme.primaryColor}15`;
            input.style.color = theme.textColor;
            input.style.padding = '12px 16px';
            input.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            
            input.addEventListener('focus', function() {
                this.style.borderColor = theme.accentColor;
                this.style.borderWidth = '3px';
                this.style.boxShadow = `inset 0 3px 10px rgba(0,0,0,0.4), 0 0 25px ${theme.glowColor || theme.primaryColor}50, 0 4px 15px ${theme.primaryColor}30`;
                this.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', function() {
                this.style.borderColor = `${theme.primaryColor}40`;
                this.style.borderWidth = '2px';
                this.style.boxShadow = `inset 0 3px 10px rgba(0,0,0,0.3), 0 2px 8px ${theme.primaryColor}15`;
                this.style.transform = 'scale(1)';
            });
        }
    });
    
    console.log('Theme applied successfully with modern effects');
}
