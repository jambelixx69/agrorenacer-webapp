// Simulación de API y manejo de datos
class APIService {
    constructor() {
        this.baseUrl = getEnvironmentConfig().apiUrl;
        this.cache = new Map();
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutos
    }
    
    // Método base para requests
    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };
        
        try {
            // Simular delay de red
            await this.delay(300 + Math.random() * 700);
            
            // En producción, aquí iría el fetch real
            if (isProduction()) {
                const response = await fetch(url, config);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return await response.json();
            }
            
            // Datos simulados para desarrollo
            return await this.getMockData(endpoint, config.method || 'GET');
            
        } catch (error) {
            console.error(`API Error [${endpoint}]:`, error);
            throw error;
        }
    }
    
    // Simular delay
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    // GET con cache
    async get(endpoint, useCache = true) {
        const cacheKey = `GET_${endpoint}`;
        
        if (useCache && this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.cacheTimeout) {
                return cached.data;
            }
        }
        
        const data = await this.request(endpoint);
        
        if (useCache) {
            this.cache.set(cacheKey, {
                data,
                timestamp: Date.now()
            });
        }
        
        return data;
    }
    
    // POST
    async post(endpoint, data) {
        return await this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
    
    // PUT
    async put(endpoint, data) {
        return await this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }
    
    // DELETE
    async delete(endpoint) {
        return await this.request(endpoint, {
            method: 'DELETE'
        });
    }
    
    // Datos mock para desarrollo
    async getMockData(endpoint, method = 'GET') {
        const mockData = {
            '/stats': {
                totalProducers: 385,
                totalHectares: 6300,
                activeProjects: 24,
                certifications: 156,
                monthlyGrowth: 12.5,
                revenue: 2500000000,
                satisfaction: 4.8
            },
            
            '/producers': Array.from({length: 20}, (_, i) => ({
                id: i + 1,
                name: `Productor ${i + 1}`,
                email: `productor${i + 1}@email.com`,
                phone: `+57 300 ${String(Math.floor(Math.random() * 9000000) + 1000000)}`,
                productLine: APP_CONFIG.productLines[Math.floor(Math.random() * APP_CONFIG.productLines.length)].id,
                hectares: Math.floor(Math.random() * 50) + 5,
                location: `Municipio ${i + 1}`,
                joinDate: new Date(2020 + Math.floor(Math.random() * 5), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)),
                status: Math.random() > 0.1 ? 'active' : 'inactive'
            })),
            
            '/projects': Array.from({length: 15}, (_, i) => ({
                id: i + 1,
                name: `Proyecto ${i + 1}`,
                description: `Descripción del proyecto agrícola ${i + 1}`,
                productLine: APP_CONFIG.productLines[Math.floor(Math.random() * APP_CONFIG.productLines.length)].id,
                status: ['planning', 'active', 'completed'][Math.floor(Math.random() * 3)],
                progress: Math.floor(Math.random() * 100),
                startDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)),
                endDate: new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)),
                budget: Math.floor(Math.random() * 500000000) + 50000000,
                hectares: Math.floor(Math.random() * 100) + 10,
                producers: Math.floor(Math.random() * 20) + 5
            })),
            
            '/notifications': Array.from({length: 10}, (_, i) => ({
                id: i + 1,
                title: `Notificación ${i + 1}`,
                message: `Mensaje de la notificación ${i + 1}`,
                type: ['success', 'warning', 'info', 'error'][Math.floor(Math.random() * 4)],
                read: Math.random() > 0.5,
                timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
            })),
            
            '/activities': Array.from({length: 20}, (_, i) => ({
                id: i + 1,
                type: ['harvest', 'planting', 'treatment', 'visit'][Math.floor(Math.random() * 4)],
                description: `Actividad agrícola ${i + 1}`,
                producer: `Productor ${Math.floor(Math.random() * 20) + 1}`,
                location: `Finca ${i + 1}`,
                timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
                status: ['completed', 'pending', 'cancelled'][Math.floor(Math.random() * 3)]
            }))
        };
        
        if (method === 'POST' || method === 'PUT') {
            return { success: true, message: 'Operación exitosa' };
        }
        
        return mockData[endpoint] || [];
    }
    
    // Métodos específicos del dominio
    async getStats() {
        return await this.get('/stats');
    }
    
    async getProducers() {
        return await this.get('/producers');
    }
    
    async getProducer(id) {
        const producers = await this.getProducers();
        return producers.find(p => p.id === parseInt(id));
    }
    
    async getProjects() {
        return await this.get('/projects');
    }
    
    async getProject(id) {
        const projects = await this.getProjects();
        return projects.find(p => p.id === parseInt(id));
    }
    
    async getNotifications() {
        return await this.get('/notifications');
    }
    
    async markNotificationAsRead(id) {
        return await this.put(`/notifications/${id}/read`, { read: true });
    }
    
    async getActivities() {
        return await this.get('/activities');
    }
    
    async submitContact(data) {
        return await this.post('/contact', data);
    }
    
    async createProject(data) {
        return await this.post('/projects', data);
    }
    
    async updateProject(id, data) {
        return await this.put(`/projects/${id}`, data);
    }
    
    async deleteProject(id) {
        return await this.delete(`/projects/${id}`);
    }
}

// Instancia global del API
window.API = new APIService();
