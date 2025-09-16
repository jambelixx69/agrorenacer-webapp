// Configuración de la aplicación
const APP_CONFIG = {
    name: 'Agrorenacer',
    version: '2.0.0',
    apiBaseUrl: 'https://api.agrorenacer.com',
    
    // Configuración de producción
    production: {
        apiUrl: 'https://api.agrorenacer.com',
        enableAnalytics: true,
        logLevel: 'error'
    },
    
    // Configuración de desarrollo
    development: {
        apiUrl: 'http://localhost:3000',
        enableAnalytics: false,
        logLevel: 'debug'
    },
    
    // Líneas productivas
    productLines: [
        {
            id: 'coffee',
            name: 'Café',
            icon: 'fas fa-seedling',
            color: '#6F4E37',
            gradient: 'coffee-gradient',
            description: 'Cultivo especializado de café arábigo y robusta con técnicas sostenibles y control de calidad premium.',
            services: ['Semillas Premium', 'Fertilización', 'Procesamiento', 'Certificaciones'],
            metrics: {
                hectares: 2500,
                producers: 150,
                yield: '18 sacos/hectárea'
            }
        },
        {
            id: 'avocado',
            name: 'Aguacate',
            icon: 'fas fa-leaf',
            color: '#388E3C',
            gradient: 'avocado-gradient',
            description: 'Producción de aguacate Hass y criollo con tecnologías de vanguardia para mercados nacional e internacional.',
            services: ['Injertos', 'Riego Tecnificado', 'Exportación', 'Postcosecha'],
            metrics: {
                hectares: 1800,
                producers: 95,
                yield: '12 ton/hectárea'
            }
        },
        {
            id: 'cacao',
            name: 'Cacao',
            icon: 'fas fa-tree',
            color: '#5D4037',
            gradient: 'cacao-gradient',
            description: 'Cultivo de cacao fino de aroma con procesos de fermentación y secado que garantizan calidad excepcional.',
            services: ['Clones Elite', 'Fermentación', 'Trazabilidad', 'Comercialización'],
            metrics: {
                hectares: 1200,
                producers: 80,
                yield: '1.2 ton/hectárea'
            }
        },
        {
            id: 'banana',
            name: 'Plátano',
            icon: 'fas fa-apple-alt',
            color: '#F57F17',
            gradient: 'banana-gradient',
            description: 'Producción sostenible de plátano dominico hartón y otras variedades con enfoque en seguridad alimentaria.',
            services: ['Propagación', 'Manejo Integral', 'Postcosecha', 'Mercadeo'],
            metrics: {
                hectares: 800,
                producers: 60,
                yield: '15 ton/hectárea'
            }
        }
    ],
    
    // Servicios principales
    services: [
        {
            id: 'technical-assistance',
            name: 'Asistencia Técnica',
            icon: 'fas fa-tools',
            description: 'Acompañamiento especializado en todas las fases del cultivo, desde la preparación del terreno hasta la cosecha.',
            features: ['Diagnóstico de suelos', 'Plan de fertilización', 'Control fitosanitario', 'Capacitación']
        },
        {
            id: 'commercialization',
            name: 'Comercialización',
            icon: 'fas fa-handshake',
            description: 'Conectamos productores con compradores, garantizando mejores precios y acceso a mercados nacionales e internacionales.',
            features: ['Red de compradores', 'Análisis de precios', 'Logística', 'Certificaciones']
        },
        {
            id: 'project-management',
            name: 'Gestión de Proyectos',
            icon: 'fas fa-project-diagram',
            description: 'Diseño, implementación y seguimiento de proyectos agrícolas integrales con enfoque sostenible y rentable.',
            features: ['Planeación', 'Ejecución', 'Monitoreo', 'Evaluación']
        }
    ],
    
    // Configuración de notificaciones
    notifications: {
        default: {
            duration: 5000,
            position: 'top-right'
        },
        types: {
            success: { icon: 'fas fa-check-circle', color: '#4CAF50' },
            error: { icon: 'fas fa-exclamation-circle', color: '#F44336' },
            warning: { icon: 'fas fa-exclamation-triangle', color: '#FF9800' },
            info: { icon: 'fas fa-info-circle', color: '#2196F3' }
        }
    },
    
    // Configuración de formularios
    forms: {
        validation: {
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            phone: /^[\+]?[(]?[\d\s\-\(\)]{10,}$/,
            required: /^.+$/
        },
        messages: {
            required: 'Este campo es obligatorio',
            email: 'Ingrese un email válido',
            phone: 'Ingrese un teléfono válido',
            minLength: 'Mínimo {min} caracteres',
            maxLength: 'Máximo {max} caracteres'
        }
    }
};

// Estado global de la aplicación
const APP_STATE = {
    currentSection: 'home',
    user: null,
    notifications: [],
    loading: false,
    theme: 'light',
    language: 'es',
    
    // Datos del dashboard
    dashboard: {
        stats: {
            totalProducers: 385,
            totalHectares: 6300,
            activeProjects: 24,
            certifications: 156
        },
        recentActivities: [],
        upcomingEvents: []
    }
};

// Funciones de configuración
function getEnvironmentConfig() {
    return window.location.hostname === 'localhost' ? 
           APP_CONFIG.development : 
           APP_CONFIG.production;
}

function isProduction() {
    return window.location.hostname !== 'localhost';
}

// Exportar configuración
window.APP_CONFIG = APP_CONFIG;
window.APP_STATE = APP_STATE;
window.getEnvironmentConfig = getEnvironmentConfig;
window.isProduction = isProduction;
