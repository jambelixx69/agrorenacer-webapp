// Aplicación principal
class App {
    constructor() {
        this.eventEmitter = new EventEmitter();
        this.notifications = [];
        this.isLoading = false;
    }
    
    // Inicializar aplicación
    async init() {
        try {
            // Mostrar loading screen
            this.showLoadingScreen();
            
            // Inicializar componentes
            await this.initializeComponents();
            
            // Configurar event listeners
            this.setupEventListeners();
            
            // Cargar datos iniciales
            await this.loadInitialData();
            
            // Inicializar router
            Router.init();
            
            // Ocultar loading screen
            this.hideLoadingScreen();
            
            console.log('🌱 Agrorenacer App initialized successfully');
            
        } catch (error) {
            console.error('Error initializing app:', error);
            this.showError('Error inicializando la aplicación');
        }
    }
    
    // Mostrar loading screen
    showLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
        }
    }
    
    // Ocultar loading screen
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 1000);
        }
    }
    
    // Inicializar componentes
    async initializeComponents() {
        // Configurar navegación
        this.setupNavigation();
        
        // Inicializar sistema de notificaciones
        await this.initNotifications();
        
        // Configurar PWA
        this.setupPWA();
        
        // Configurar tema
        this.setupTheme();
    }
    
    // Configurar navegación
    setupNavigation() {
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }
        
        // Cerrar menú al hacer clic en un enlace (móvil)
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.dataset.section;
                if (section) {
                    Router.navigate(section);
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
            });
        });
        
        // Configurar botón de notificaciones
        const notificationBtn = document.getElementById('notificationBtn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', () => {
                this.toggleNotificationPanel();
            });
        }
    }
    
    // Inicializar notificaciones
    async initNotifications() {
        try {
            const notifications = await API.getNotifications();
            this.notifications = notifications;
            this.updateNotificationBadge();
            this.renderNotifications();
        } catch (error) {
            console.error('Error loading notifications:', error);
        }
    }
    
    // Actualizar badge de notificaciones
    updateNotificationBadge() {
        const badge = document.querySelector('.notification-badge');
        const unreadCount = this.notifications.filter(n => !n.read).length;
        
        if (badge) {
            if (unreadCount > 0) {
                badge.textContent = unreadCount > 99 ? '99+' : unreadCount;
                badge.style.display = 'block';
            } else {
                badge.style.display = 'none';
            }
        }
    }
    
    // Renderizar notificaciones
    renderNotifications() {
        const notificationList = document.getElementById('notificationList');
        if (!notificationList) return;
        
        const sortedNotifications = [...this.notifications]
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        
        notificationList.innerHTML = sortedNotifications.map(notification => `
            <div class="notification-item ${notification.read ? 'read' : 'unread'}"
                 onclick="App.markNotificationAsRead(${notification.id})">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-text">${notification.message}</div>
                <div class="notification-time">${Utils.formatTimeAgo(notification.timestamp)}</div>
            </div>
        `).join('');
    }
    
    // Alternar panel de notificaciones
    toggleNotificationPanel() {
        const panel = document.getElementById('notificationPanel');
        if (panel) {
            panel.classList.toggle('open');
        }
    }
    
    // Marcar notificación como leída
    async markNotificationAsRead(id) {
        try {
            await API.markNotificationAsRead(id);
            
            const notification = this.notifications.find(n => n.id === id);
            if (notification) {
                notification.read = true;
            }
            
            this.updateNotificationBadge();
            this.renderNotifications();
            
        } catch (error) {
            console.error('Error marking notification as read:', error);
        }
    }
    
    // Configurar event listeners
    setupEventListeners() {
        // Cerrar notificaciones al hacer clic fuera
        document.addEventListener('click', (e) => {
            const panel = document.getElementById('notificationPanel');
            const btn = document.getElementById('notificationBtn');
            
            if (panel && !panel.contains(e.target) && !btn.contains(e.target)) {
                panel.classList.remove('open');
            }
        });
        
        // Cerrar modal al hacer clic fuera
        document.addEventListener('click', (e) => {
            const modalContainer = document.getElementById('modalContainer');
            if (modalContainer && e.target === modalContainer) {
                this.closeModal();
            }
        });
        
        // Atajos de teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
                document.getElementById('notificationPanel').classList.remove('open');
            }
        });
        
        // Configurar botón de cerrar notificaciones
        const closeNotifications = document.getElementById('closeNotifications');
        if (closeNotifications) {
            closeNotifications.addEventListener('click', () => {
                document.getElementById('notificationPanel').classList.remove('open');
            });
        }
        
        // Event listeners personalizados
        this.eventEmitter.on('notification', (data) => {
            this.showToast(data.message, data.type);
        });
        
        this.eventEmitter.on('route-change', (route) => {
            console.log(`Route changed to: ${route}`);
        });
    }
    
    // Cargar datos iniciales
    async loadInitialData() {
        try {
            // Cargar configuración guardada
            const savedConfig = Utils.storage.get('app-config');
            if (savedConfig) {
                Object.assign(APP_STATE, savedConfig);
            }
            
            // Cargar datos del usuario (si está logueado)
            const userData = Utils.storage.get('user-data');
            if (userData) {
                APP_STATE.user = userData;
            }
            
        } catch (error) {
            console.error('Error loading initial data:', error);
        }
    }
    
    // Configurar PWA
    setupPWA() {
        // Service Worker
        if ('serviceWorker' in navigator && isProduction()) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered:', registration);
                })
                .catch(error => {
                    console.log('SW registration failed:', error);
                });
        }
        
        // Install prompt
        let deferredPrompt;
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            
            // Mostrar botón de instalación personalizado
            this.showInstallPrompt(deferredPrompt);
        });
    }
    
    // Mostrar prompt de instalación
    showInstallPrompt(deferredPrompt) {
        const installBtn = document.createElement('button');
        installBtn.className = 'btn btn-accent';
        installBtn.innerHTML = '<i class="fas fa-download"></i> Instalar App';
        installBtn.style.position = 'fixed';
        installBtn.style.bottom = '2rem';
        installBtn.style.right = '2rem';
        installBtn.style.zIndex = '1000';
        
        installBtn.addEventListener('click', () => {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('User accepted the install prompt');
                }
                deferredPrompt = null;
                document.body.removeChild(installBtn);
            });
        });
        
        document.body.appendChild(installBtn);
    }
    
    // Configurar tema
    setupTheme() {
        const savedTheme = Utils.storage.get('theme') || 'light';
        this.setTheme(savedTheme);
        
        // Detectar preferencia del sistema
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches && !Utils.storage.get('theme')) {
            this.setTheme('dark');
        }
        
        // Escuchar cambios en la preferencia del sistema
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!Utils.storage.get('theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
    
    // Establecer tema
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        APP_STATE.theme = theme;
        Utils.storage.set('theme', theme);
    }
    
    // Alternar tema
    toggleTheme() {
        const currentTheme = APP_STATE.theme;
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }
    
    // Mostrar loading
    setLoading(loading) {
        this.isLoading = loading;
        const app = document.getElementById('app');
        
        if (loading) {
            app.style.opacity = '0.7';
            app.style.pointerEvents = 'none';
        } else {
            app.style.opacity = '1';
            app.style.pointerEvents = 'auto';
        }
    }
    
    // Mostrar toast
    showToast(message, type = 'info', duration = 5000) {
        const toastContainer = document.getElementById('toastContainer');
        const toast = Utils.createElement('div', {
            className: `toast ${type}`,
            innerHTML: `
                <div style="display: flex; align-items: center; justify-content: space-between;">
                    <div style="display: flex; align-items: center;">
                        <i class="${APP_CONFIG.notifications.types[type].icon}" 
                           style="color: ${APP_CONFIG.notifications.types[type].color}; margin-right: 0.5rem;"></i>
                        <span>${Utils.escapeHtml(message)}</span>
                    </div>
                    <button onclick="this.parentElement.parentElement.remove()" 
                            style="background: none; border: none; cursor: pointer; margin-left: 1rem;">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `
        });
        
        toastContainer.appendChild(toast);
        
        // Auto remove
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, duration);
    }
    
    // Mostrar modal
    showModal(content) {
        const modalContainer = document.getElementById('modalContainer');
        modalContainer.innerHTML = content;
        modalContainer.classList.add('active');
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }
    
    // Cerrar modal
    closeModal() {
        const modalContainer = document.getElementById('modalContainer');
        modalContainer.classList.remove('active');
        modalContainer.innerHTML = '';
        
        // Restore body scroll
        document.body.style.overflow = '';
    }
    
    // Mostrar error
    showError(message) {
        this.showToast(message, 'error');
        console.error(message);
    }
    
    // Guardar estado de la aplicación
    saveState() {
        Utils.storage.set('app-state', {
            currentSection: APP_STATE.currentSection,
            theme: APP_STATE.theme,
            language: APP_STATE.language
        });
    }
    
    // Método de limpieza
    destroy() {
        // Cleanup event listeners
        this.eventEmitter.events = {};
        
        // Cleanup intervals/timeouts
        // ...
        
        console.log('App destroyed');
    }
}

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.App = new App();
    App.init();
});

// Guardar estado antes de cerrar
window.addEventListener('beforeunload', () => {
    if (window.App) {
        App.saveState();
    }
});
