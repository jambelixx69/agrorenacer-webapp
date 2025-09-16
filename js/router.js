// Sistema de enrutamiento SPA
class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.history = [];
        
        // Definir rutas
        this.defineRoutes();
        
        // Event listeners
        window.addEventListener('popstate', this.handlePopState.bind(this));
        window.addEventListener('hashchange', this.handleHashChange.bind(this));
    }
    
    // Definir rutas de la aplicación
    defineRoutes() {
        this.routes.set('home', {
            path: '/home',
            title: 'Inicio - Agrorenacer',
            component: async () => {
                const stats = await API.getStats();
                return `
                    ${Components.createHeroSection()}
                    ${Components.createStatsSection(stats)}
                    ${Components.createProductLinesSection()}
                `;
            }
        });
        
        this.routes.set('products', {
            path: '/products',
            title: 'Líneas Productivas - Agrorenacer',
            component: () => Components.createProductLinesSection()
        });
        
        this.routes.set('services', {
            path: '/services',
            title: 'Servicios - Agrorenacer',
            component: () => Components.createServicesSection()
        });
        
        this.routes.set('dashboard', {
            path: '/dashboard',
            title: 'Dashboard - Agrorenacer',
            component: () => Components.createDashboard()
        });
        
        this.routes.set('projects', {
            path: '/projects',
            title: 'Proyectos - Agrorenacer',
            component: async () => {
                try {
                    const projects = await API.getProjects();
                    return `
                        <section class="section" id="projects">
                            <div class="section-container">
                                <div class="section-header">
                                    <h2 class="section-title">Gestión de Proyectos</h2>
                                    <p class="section-subtitle">Administra y monitorea todos tus proyectos agrícolas</p>
                                    <button class="btn btn-primary" onclick="Components.showNewProjectModal()">
                                        <i class="fas fa-plus"></i> Nuevo Proyecto
                                    </button>
                                </div>
                                
                                <div class="grid grid-responsive">
                                    ${projects.map(project => `
                                        <div class="card">
                                            <div class="card-header">
                                                <h3 class="card-title">${project.name}</h3>
                                                <span class="service-tag ${project.status}">${Components.getStatusText(project.status)}</span>
                                            </div>
                                            <div class="card-content">
                                                <p>${project.description}</p>
                                                <div class="grid grid-2" style="margin: 1rem 0;">
                                                    <div>
                                                        <div class="text-sm">Hectáreas</div>
                                                        <div class="font-semibold">${Utils.formatNumber(project.hectares)} ha</div>
                                                    </div>
                                                    <div>
                                                        <div class="text-sm">Productores</div>
                                                        <div class="font-semibold">${project.producers}</div>
                                                    </div>
                                                </div>
                                                <div class="progress-bar">
                                                    <div class="progress-fill" style="width: ${project.progress}%"></div>
                                                </div>
                                                <div class="text-sm" style="margin-top: 0.5rem;">${project.progress}% completado</div>
                                            </div>
                                            <div class="card-footer">
                                                <div class="flex justify-between items-center">
                                                    <span class="text-sm">${Utils.formatCurrency(project.budget)}</span>
                                                    <button class="btn btn-sm btn-primary" onclick="Components.showProjectModal(${project.id})">
                                                        Ver Detalles
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </section>
                    `;
                } catch (error) {
                    return Components.createErrorSection('Error cargando los proyectos');
                }
            }
        });
        
        this.routes.set('about', {
            path: '/about',
            title: 'Nosotros - Agrorenacer',
            component: () => Components.createAboutSection()
        });
        
        this.routes.set('contact', {
            path: '/contact',
            title: 'Contacto - Agrorenacer',
            component: () => Components.createContactForm()
        });
    }
    
    // Navegar a una ruta
    async navigate(routeName, pushState = true) {
        const route = this.routes.get(routeName);
        
        if (!route) {
            console.error(`Route not found: ${routeName}`);
            return;
        }
        
        try {
            // Actualizar estado
            this.currentRoute = routeName;
            APP_STATE.currentSection = routeName;
            
            // Actualizar URL y título
            if (pushState) {
                window.history.pushState({ route: routeName }, route.title, `#${routeName}`);
                this.history.push(routeName);
            }
            document.title = route.title;
            
            // Actualizar navegación activa
            this.updateActiveNav(routeName);
            
            // Cargar componente
            App.setLoading(true);
            const content = await route.component();
            this.renderContent(content);
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
        } catch (error) {
            console.error('Navigation error:', error);
            this.renderContent(Components.createErrorSection('Error cargando la página'));
        } finally {
            App.setLoading(false);
        }
    }
    
    // Renderizar contenido
    renderContent(content) {
        const app = document.getElementById('app');
        app.innerHTML = content;
        
        // Activar animaciones
        const sections = app.querySelectorAll('.section');
        sections.forEach((section, index) => {
            setTimeout(() => {
                section.classList.add('active');
            }, index * 100);
        });
        
        // Inicializar contadores animados
        this.initCounterAnimations();
    }
    
    // Actualizar navegación activa
    updateActiveNav(routeName) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === routeName) {
                link.classList.add('active');
            }
        });
    }
    
    // Manejar popstate (botón atrás)
    handlePopState(event) {
        if (event.state && event.state.route) {
            this.navigate(event.state.route, false);
        } else {
            this.navigate('home', false);
        }
    }
    
    // Manejar cambio de hash
    handleHashChange() {
        const hash = window.location.hash.slice(1);
        if (hash && this.routes.has(hash)) {
            this.navigate(hash, false);
        }
    }
    
    // Inicializar router
    init() {
        // Obtener ruta inicial del hash o usar 'home'
        const initialRoute = window.location.hash.slice(1) || 'home';
        
        if (this.routes.has(initialRoute)) {
            this.navigate(initialRoute, false);
        } else {
            this.navigate('home', false);
        }
    }
    
    // Ir atrás en el historial
    goBack() {
        if (this.history.length > 1) {
            this.history.pop(); // Remover ruta actual
            const previousRoute = this.history[this.history.length - 1];
            this.navigate(previousRoute);
        } else {
            this.navigate('home');
        }
    }
    
    // Obtener ruta actual
    getCurrentRoute() {
        return this.currentRoute;
    }
    
    // Inicializar animaciones de contadores
    initCounterAnimations() {
        const counters = document.querySelectorAll('[data-counter]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        counters.forEach(counter => observer.observe(counter));
    }
    
    // Animar contador
    animateCounter(element) {
        const target = parseInt(element.dataset.counter);
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        
        let current = start;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = Utils.formatNumber(target) + (element.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Utils.formatNumber(Math.floor(current));
            }
        }, 16);
    }
}

// Crear instancia global del router
window.Router = new Router();
