// Componentes reutilizables
class Components {
    
    // Hero section
    static createHeroSection() {
        return `
            <section class="hero-section" id="home">
                <div class="hero-content">
                    <h1 class="hero-title slide-up">Agrorenacer</h1>
                    <p class="hero-subtitle slide-up">Plataforma digital integral para el desarrollo agrícola sostenible en Colombia</p>
                    <div class="hero-actions slide-up">
                        <button class="btn btn-accent btn-lg" onclick="Router.navigate('dashboard')">
                            <i class="fas fa-chart-line"></i> Ver Dashboard
                        </button>
                        <button class="btn btn-secondary btn-lg" onclick="Router.navigate('contact')">
                            <i class="fas fa-envelope"></i> Contactar
                        </button>
                    </div>
                </div>
            </section>
        `;
    }
    
    // Sección de estadísticas
    static createStatsSection(stats) {
        return `
            <section class="stats-section">
                <div class="section-container">
                    <div class="stats-grid">
                        <div class="stat-item">
                            <div class="stat-number" data-counter="${stats.totalProducers}">${Utils.formatNumber(stats.totalProducers)}+</div>
                            <div class="stat-label">Productores Activos</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number" data-counter="${stats.totalHectares}">${Utils.formatNumber(stats.totalHectares)}</div>
                            <div class="stat-label">Hectáreas Cultivadas</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number" data-counter="${stats.activeProjects}">${stats.activeProjects}</div>
                            <div class="stat-label">Proyectos Activos</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number" data-counter="${stats.certifications}">${stats.certifications}</div>
                            <div class="stat-label">Certificaciones</div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
    
    // Líneas productivas
    static createProductLinesSection() {
        return `
            <section class="section" id="products">
                <div class="section-container">
                    <div class="section-header">
                        <h2 class="section-title">Nuestras Líneas Productivas</h2>
                        <p class="section-subtitle">Especialización y excelencia en cada cultivo</p>
                    </div>
                    <div class="grid grid-responsive">
                        ${APP_CONFIG.productLines.map(line => this.createProductLineCard(line)).join('')}
                    </div>
                </div>
            </section>
        `;
    }
    
    // Tarjeta de línea productiva
    static createProductLineCard(line) {
        return `
            <div class="product-line-card">
                <div class="product-line-header ${line.gradient}">
                    <i class="product-line-icon ${line.icon}"></i>
                </div>
                <div class="product-line-content">
                    <h3 class="product-line-title">${line.name}</h3>
                    <p class="product-line-description">${line.description}</p>
                    <div class="product-services">
                        ${line.services.map(service => `<span class="service-tag">${service}</span>`).join('')}
                    </div>
                    <div class="grid grid-3" style="margin-top: 1rem;">
                        <div class="text-center">
                            <div class="font-bold text-lg" style="color: ${line.color};">${Utils.formatNumber(line.metrics.hectares)}</div>
                            <div class="text-sm">Hectáreas</div>
                        </div>
                        <div class="text-center">
                            <div class="font-bold text-lg" style="color: ${line.color};">${line.metrics.producers}</div>
                            <div class="text-sm">Productores</div>
                        </div>
                        <div class="text-center">
                            <div class="font-bold text-lg" style="color: ${line.color};">${line.metrics.yield}</div>
                            <div class="text-sm">Rendimiento</div>
                        </div>
                    </div>
                    <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;" 
                            onclick="Components.showProductLineModal('${line.id}')">
                        <i class="fas fa-info-circle"></i> Ver Detalles
                    </button>
                </div>
            </div>
        `;
    }
    
    // Sección de servicios
    static createServicesSection() {
        return `
            <section class="section" id="services">
                <div class="section-container">
                    <div class="section-header">
                        <h2 class="section-title">Nuestros Servicios</h2>
                        <p class="section-subtitle">Soluciones integrales para el éxito de tu proyecto agrícola</p>
                    </div>
                    <div class="grid grid-responsive">
                        ${APP_CONFIG.services.map(service => this.createServiceCard(service)).join('')}
                    </div>
                </div>
            </section>
        `;
    }
    
    // Tarjeta de servicio
    static createServiceCard(service) {
        return `
            <div class="card">
                <div class="card-content text-center">
                    <i class="${service.icon}" style="font-size: 3rem; color: var(--primary-green); margin-bottom: 1.5rem;"></i>
                    <h3 class="card-title">${service.name}</h3>
                    <p style="margin-bottom: 1.5rem;">${service.description}</p>
                    <ul style="text-align: left; list-style: none; padding: 0;">
                        ${service.features.map(feature => `
                            <li style="margin-bottom: 0.5rem;">
                                <i class="fas fa-check" style="color: var(--success); margin-right: 0.5rem;"></i>
                                ${feature}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                <div class="card-footer">
                    <button class="btn btn-primary" style="width: 100%;" onclick="Router.navigate('contact')">
                        <i class="fas fa-arrow-right"></i> Solicitar Servicio
                    </button>
                </div>
            </div>
        `;
    }
    
    // Dashboard principal
    static async createDashboard() {
        try {
            App.setLoading(true);
            
            const [stats, projects, activities] = await Promise.all([
                API.getStats(),
                API.getProjects(),
                API.getActivities()
            ]);
            
            return `
                <section class="section" id="dashboard">
                    <div class="section-container">
                        <div class="dashboard-header">
                            <h1 class="dashboard-title">Panel de Control</h1>
                            <p class="dashboard-subtitle">Monitorea el progreso de tus proyectos agrícolas</p>
                        </div>
                        
                        ${this.createStatsGrid(stats)}
                        ${this.createProjectsGrid(projects.slice(0, 6))}
                        ${this.createActivitiesGrid(activities.slice(0, 10))}
                    </div>
                </section>
            `;
        } catch (error) {
            console.error('Error loading dashboard:', error);
            return this.createErrorSection('Error cargando el dashboard');
        } finally {
            App.setLoading(false);
        }
    }
    
    // Grid de estadísticas del dashboard
    static createStatsGrid(stats) {
        return `
            <div class="dashboard-grid">
                <div class="dashboard-card">
                    <div class="dashboard-card-header">
                        <h3 class="dashboard-card-title">Resumen General</h3>
                    </div>
                    <div class="dashboard-card-content">
                        <div class="grid grid-2">
                            <div class="text-center">
                                <div class="text-2xl font-bold" style="color: var(--primary-green);">${Utils.formatNumber(stats.totalProducers)}</div>
                                <div class="text-sm">Productores</div>
                            </div>
                            <div class="text-center">
                                <div class="text-2xl font-bold" style="color: var(--primary-green);">${Utils.formatNumber(stats.totalHectares)}</div>
                                <div class="text-sm">Hectáreas</div>
                            </div>
                            <div class="text-center">
                                <div class="text-2xl font-bold" style="color: var(--accent-yellow);">${stats.activeProjects}</div>
                                <div class="text-sm">Proyectos Activos</div>
                            </div>
                            <div class="text-center">
                                <div class="text-2xl font-bold" style="color: var(--secondary-green);">${stats.certifications}</div>
                                <div class="text-sm">Certificaciones</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="dashboard-card">
                    <div class="dashboard-card-header">
                        <h3 class="dashboard-card-title">Crecimiento Mensual</h3>
                    </div>
                    <div class="dashboard-card-content">
                        <div class="text-center">
                            <div class="text-3xl font-bold" style="color: var(--success);">+${stats.monthlyGrowth}%</div>
                            <div class="text-sm">vs. mes anterior</div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${stats.monthlyGrowth * 2}%"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="dashboard-card">
                    <div class="dashboard-card-header">
                        <h3 class="dashboard-card-title">Ingresos</h3>
                    </div>
                    <div class="dashboard-card-content">
                        <div class="text-center">
                            <div class="text-xl font-bold" style="color: var(--primary-green);">${Utils.formatCurrency(stats.revenue)}</div>
                            <div class="text-sm">Este año</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Grid de proyectos
    static createProjectsGrid(projects) {
        return `
            <div class="dashboard-card" style="margin-top: 2rem;">
                <div class="dashboard-card-header">
                    <h3 class="dashboard-card-title">Proyectos Recientes</h3>
                    <button class="btn btn-sm btn-primary" onclick="Router.navigate('projects')">Ver Todos</button>
                </div>
                <div class="dashboard-card-content">
                    <div class="grid grid-responsive">
                        ${projects.map(project => `
                            <div class="card">
                                <div class="card-header">
                                    <h4 class="card-title">${project.name}</h4>
                                    <span class="service-tag ${project.status}">${this.getStatusText(project.status)}</span>
                                </div>
                                <div class="card-content">
                                    <p>${project.description}</p>
                                    <div class="progress-bar">
                                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                                    </div>
                                    <div class="text-sm" style="margin-top: 0.5rem;">${project.progress}% completado</div>
                                </div>
                                <div class="card-footer">
                                    <div class="flex justify-between items-center">
                                        <span class="text-sm">${Utils.formatNumber(project.hectares)} ha</span>
                                        <button class="btn btn-sm btn-secondary" onclick="Components.showProjectModal(${project.id})">
                                            Ver Detalles
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
    
    // Grid de actividades
    static createActivitiesGrid(activities) {
        return `
            <div class="dashboard-card" style="margin-top: 2rem;">
                <div class="dashboard-card-header">
                    <h3 class="dashboard-card-title">Actividades Recientes</h3>
                </div>
                <div class="dashboard-card-content">
                    <div style="max-height: 400px; overflow-y: auto;">
                        ${activities.map(activity => `
                            <div class="notification-item" style="margin-bottom: 0.5rem;">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <div class="notification-title">${activity.description}</div>
                                        <div class="notification-text">${activity.producer} - ${activity.location}</div>
                                        <div class="notification-time">${Utils.formatTimeAgo(activity.timestamp)}</div>
                                    </div>
                                    <span class="service-tag ${activity.status}">${this.getStatusText(activity.status)}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
    
    // Formulario de contacto
    static createContactForm() {
        return `
            <section class="section" id="contact">
                <div class="section-container">
                    <div class="section-header">
                        <h2 class="section-title">Contáctanos</h2>
                        <p class="section-subtitle">Estamos listos para impulsar tu proyecto agrícola</p>
                    </div>
                    
                    <div class="grid grid-2" style="gap: 3rem;">
                        <div class="card">
                            <div class="card-header">
                                <h3 class="card-title">Información de Contacto</h3>
                            </div>
                            <div class="card-content">
                                <div style="margin-bottom: 2rem;">
                                    <div style="display: flex; align-items: center; margin-bottom: 1rem;">
                                        <i class="fas fa-phone" style="color: var(--primary-green); margin-right: 1rem; width: 20px;"></i>
                                        <span>+57 (1) 123-4567</span>
                                    </div>
                                    <div style="display: flex; align-items: center; margin-bottom: 1rem;">
                                        <i class="fas fa-envelope" style="color: var(--primary-green); margin-right: 1rem; width: 20px;"></i>
                                        <span>contacto@agrorenacer.com</span>
                                    </div>
                                    <div style="display: flex; align-items: center; margin-bottom: 1rem;">
                                        <i class="fas fa-map-marker-alt" style="color: var(--primary-green); margin-right: 1rem; width: 20px;"></i>
                                        <span>Bogotá, Colombia</span>
                                    </div>
                                    <div style="display: flex; align-items: center;">
                                        <i class="fas fa-clock" style="color: var(--primary-green); margin-right: 1rem; width: 20px;"></i>
                                        <span>Lun - Vie: 8:00 AM - 6:00 PM</span>
                                    </div>
                                </div>
                                
                                <h4 style="margin-bottom: 1rem;">Síguenos</h4>
                                <div style="display: flex; gap: 1rem;">
                                    <a href="#" class="btn btn-secondary">
                                        <i class="fab fa-facebook"></i>
                                    </a>
                                    <a href="#" class="btn btn-secondary">
                                        <i class="fab fa-instagram"></i>
                                    </a>
                                    <a href="#" class="btn btn-secondary">
                                        <i class="fab fa-linkedin"></i>
                                    </a>
                                    <a href="#" class="btn btn-secondary">
                                        <i class="fab fa-whatsapp"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                        
                        <div class="card">
                            <div class="card-header">
                                <h3 class="card-title">Envíanos un Mensaje</h3>
                            </div>
                            <div class="card-content">
                                <form id="contactForm" onsubmit="Components.handleContactSubmit(event)">
                                    <div class="form-group">
                                        <label class="form-label" for="nombre">Nombre Completo *</label>
                                        <input type="text" id="nombre" name="nombre" class="form-input" required>
                                    </div>
                                    
                                    <div class="form-group">
                                        <label class="form-label" for="email">Correo Electrónico *</label>
                                        <input type="email" id="email" name="email" class="form-input" required>
                                    </div>
                                    
                                    <div class="form-group">
                                        <label class="form-label" for="telefono">Teléfono *</label>
                                        <input type="tel" id="telefono" name="telefono" class="form-input" required>
                                    </div>
                                    
                                    <div class="form-group">
                                        <label class="form-label" for="linea">Línea de Interés</label>
                                        <select id="linea" name="linea" class="form-select">
                                            <option value="">Selecciona una línea</option>
                                            ${APP_CONFIG.productLines.map(line => `
                                                <option value="${line.id}">${line.name}</option>
                                            `).join('')}
                                        </select>
                                    </div>
                                    
                                    <div class="form-group">
                                        <label class="form-label" for="mensaje">Mensaje *</label>
                                        <textarea id="mensaje" name="mensaje" class="form-textarea" rows="4" 
                                                placeholder="Cuéntanos sobre tu proyecto o necesidades..." required></textarea>
                                    </div>
                                    
                                    <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">
                                        <i class="fas fa-paper-plane"></i> Enviar Mensaje
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
    
    // Sección "Acerca de"
    static createAboutSection() {
        return `
            <section class="section" id="about">
                <div class="section-container">
                    <div class="section-header">
                        <h2 class="section-title">¿Quiénes Somos?</h2>
                        <p class="section-subtitle">Transformando el agro colombiano con tecnología e innovación</p>
                    </div>
                    
                    <div class="grid grid-2" style="gap: 4rem; margin-bottom: 3rem;">
                        <div>
                            <h3 style="color: var(--primary-green); margin-bottom: 2rem;">Nuestra Historia</h3>
                            <p style="margin-bottom: 1.5rem; line-height: 1.8;">
                                <strong>Agrorenacer</strong> nació en 2014 con la visión de revolucionar el sector agrícola colombiano 
                                a través de la tecnología, la innovación y el acompañamiento integral a productores.
                            </p>
                            <p style="margin-bottom: 1.5rem; line-height: 1.8;">
                                Nuestro equipo multidisciplinario combina la experiencia agronómica tradicional con las 
                                últimas tecnologías digitales para ofrecer soluciones que realmente transformen la vida 
                                de los agricultores y la productividad del campo.
                            </p>
                            <p style="line-height: 1.8;">
                                Creemos firmemente que el futuro del agro está en la sostenibilidad, la tecnificación 
                                y el desarrollo humano integral de nuestras comunidades rurales.
                            </p>
                        </div>
                        
                        <div>
                            <h3 style="color: var(--primary-green); margin-bottom: 2rem;">Nuestros Valores</h3>
                            <div class="grid" style="gap: 1rem;">
                                <div class="card">
                                    <div class="card-content">
                                        <h4 style="color: var(--secondary-green); margin-bottom: 0.5rem;">
                                            <i class="fas fa-seedling"></i> Sostenibilidad
                                        </h4>
                                        <p>Prácticas agrícolas que respetan el medio ambiente y garantizan la productividad a largo plazo.</p>
                                    </div>
                                </div>
                                
                                <div class="card">
                                    <div class="card-content">
                                        <h4 style="color: var(--secondary-green); margin-bottom: 0.5rem;">
                                            <i class="fas fa-lightbulb"></i> Innovación
                                        </h4>
                                        <p>Aplicación de tecnologías emergentes para resolver los desafíos del agro moderno.</p>
                                    </div>
                                </div>
                                
                                <div class="card">
                                    <div class="card-content">
                                        <h4 style="color: var(--secondary-green); margin-bottom: 0.5rem;">
                                            <i class="fas fa-users"></i> Comunidad
                                        </h4>
                                        <p>Compromiso con el desarrollo integral de las comunidades rurales y sus familias.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title text-center">Nuestro Impacto</h3>
                        </div>
                        <div class="card-content">
                            <div class="grid grid-4">
                                <div class="text-center">
                                    <div class="text-3xl font-bold" style="color: var(--primary-green);">11</div>
                                    <div class="text-sm">Años de Experiencia</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-3xl font-bold" style="color: var(--primary-green);">25</div>
                                    <div class="text-sm">Municipios Impactados</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-3xl font-bold" style="color: var(--primary-green);">385</div>
                                    <div class="text-sm">Familias Beneficiadas</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-3xl font-bold" style="color: var(--primary-green);">6,300</div>
                                    <div class="text-sm">Hectáreas Transformadas</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
    
    // Sección de error
    static createErrorSection(message) {
        return `
            <section class="section">
                <div class="section-container">
                    <div class="text-center" style="padding: 4rem 2rem;">
                        <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: var(--warning); margin-bottom: 2rem;"></i>
                        <h2 style="color: var(--gray-700); margin-bottom: 1rem;">¡Oops! Algo salió mal</h2>
                        <p style="color: var(--gray-600); margin-bottom: 2rem;">${message}</p>
                        <button class="btn btn-primary" onclick="location.reload()">
                            <i class="fas fa-refresh"></i> Intentar de Nuevo
                        </button>
                    </div>
                </div>
            </section>
        `;
    }
    
    // Obtener texto del estado
    static getStatusText(status) {
        const statusMap = {
            'active': 'Activo',
            'inactive': 'Inactivo',
            'planning': 'Planeación',
            'completed': 'Completado',
            'pending': 'Pendiente',
            'cancelled': 'Cancelado'
        };
        return statusMap[status] || status;
    }
    
    // Manejo del formulario de contacto
    static async handleContactSubmit(event) {
        event.preventDefault();
        
        const form = event.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Validación
        if (!Utils.validateEmail(data.email)) {
            App.showToast('Por favor ingresa un email válido', 'error');
            return;
        }
        
        if (!Utils.validatePhone(data.telefono)) {
            App.showToast('Por favor ingresa un teléfono válido', 'error');
            return;
        }
        
        try {
            App.setLoading(true);
            await API.submitContact(data);
            
            App.showToast('¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.', 'success');
            form.reset();
            
        } catch (error) {
            App.showToast('Error al enviar el mensaje. Inténtalo de nuevo.', 'error');
        } finally {
            App.setLoading(false);
        }
    }
    
    // Modal de línea productiva
    static showProductLineModal(lineId) {
        const line = APP_CONFIG.productLines.find(l => l.id === lineId);
        if (!line) return;
        
        const modal = `
            <div class="modal">
                <div class="modal-header">
                    <h3 class="modal-title">${line.name}</h3>
                    <button onclick="App.closeModal()"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-content">
                    <div class="product-line-header ${line.gradient}" style="height: 150px; margin-bottom: 2rem; border-radius: var(--radius);">
                        <i class="product-line-icon ${line.icon}"></i>
                    </div>
                    
                    <p style="margin-bottom: 2rem; line-height: 1.6;">${line.description}</p>
                    
                    <h4 style="margin-bottom: 1rem;">Servicios Incluidos:</h4>
                    <div class="grid grid-2" style="gap: 0.5rem; margin-bottom: 2rem;">
                        ${line.services.map(service => `
                            <div style="display: flex; align-items: center;">
                                <i class="fas fa-check" style="color: var(--success); margin-right: 0.5rem;"></i>
                                <span>${service}</span>
                            </div>
                        `).join('')}
                    </div>
                    
                    <h4 style="margin-bottom: 1rem;">Métricas de Rendimiento:</h4>
                    <div class="grid grid-3" style="gap: 1rem;">
                        <div class="text-center">
                            <div class="text-2xl font-bold" style="color: ${line.color};">${Utils.formatNumber(line.metrics.hectares)}</div>
                            <div class="text-sm">Hectáreas Cultivadas</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold" style="color: ${line.color};">${line.metrics.producers}</div>
                            <div class="text-sm">Productores Activos</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl font-bold" style="color: ${line.color};">${line.metrics.yield}</div>
                            <div class="text-sm">Rendimiento Promedio</div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="App.closeModal()">Cerrar</button>
                    <button class="btn btn-primary" onclick="Router.navigate('contact'); App.closeModal();">
                        <i class="fas fa-envelope"></i> Contactar
                    </button>
                </div>
            </div>
        `;
        
        App.showModal(modal);
    }
    
    // Modal de proyecto
    static async showProjectModal(projectId) {
        try {
            App.setLoading(true);
            const project = await API.getProject(projectId);
            
            if (!project) {
                App.showToast('Proyecto no encontrado', 'error');
                return;
            }
            
            const line = APP_CONFIG.productLines.find(l => l.id === project.productLine);
            
            const modal = `
                <div class="modal">
                    <div class="modal-header">
                        <h3 class="modal-title">${project.name}</h3>
                        <button onclick="App.closeModal()"><i class="fas fa-times"></i></button>
                    </div>
                    <div class="modal-content">
                        <div class="grid grid-2" style="gap: 2rem; margin-bottom: 2rem;">
                            <div>
                                <h4 style="margin-bottom: 1rem;">Información General</h4>
                                <div style="margin-bottom: 0.5rem;"><strong>Línea Productiva:</strong> ${line ? line.name : 'N/A'}</div>
                                <div style="margin-bottom: 0.5rem;"><strong>Estado:</strong> ${this.getStatusText(project.status)}</div>
                                <div style="margin-bottom: 0.5rem;"><strong>Hectáreas:</strong> ${Utils.formatNumber(project.hectares)} ha</div>
                                <div style="margin-bottom: 0.5rem;"><strong>Productores:</strong> ${project.producers}</div>
                                <div style="margin-bottom: 0.5rem;"><strong>Presupuesto:</strong> ${Utils.formatCurrency(project.budget)}</div>
                            </div>
                            
                            <div>
                                <h4 style="margin-bottom: 1rem;">Cronograma</h4>
                                <div style="margin-bottom: 0.5rem;"><strong>Inicio:</strong> ${Utils.formatDate(project.startDate)}</div>
                                <div style="margin-bottom: 0.5rem;"><strong>Fin:</strong> ${Utils.formatDate(project.endDate)}</div>
                                <div style="margin-bottom: 1rem;"><strong>Progreso:</strong></div>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${project.progress}%"></div>
                                </div>
                                <div class="text-sm" style="margin-top: 0.5rem;">${project.progress}% completado</div>
                            </div>
                        </div>
                        
                        <h4 style="margin-bottom: 1rem;">Descripción</h4>
                        <p style="line-height: 1.6;">${project.description}</p>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" onclick="App.closeModal()">Cerrar</button>
                        <button class="btn btn-primary">
                            <i class="fas fa-edit"></i> Editar Proyecto
                        </button>
                    </div>
                </div>
            `;
            
            App.showModal(modal);
            
        } catch (error) {
            App.showToast('Error cargando el proyecto', 'error');
        } finally {
            App.setLoading(false);
        }
    }
}

// Exportar componentes
window.Components = Components;
