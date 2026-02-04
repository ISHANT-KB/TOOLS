/**
 * Router - Clean SPA routing with hash-based navigation
 * Handles route registration, navigation, and dynamic content loading
 */

class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.notFoundHandler = null;
        
        // Listen for hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
        
        // Handle navigation through data-route links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('[data-route]');
            if (link && link.getAttribute('href')) {
                e.preventDefault();
                const href = link.getAttribute('href');
                window.location.hash = href;
            }
        });
    }
    
    /**
     * Register a route with its handler
     * @param {string} path - Route path (e.g., '/', '/calculator')
     * @param {Function} handler - Function that returns HTML or Component
     */
    register(path, handler, meta = {}) {
        this.routes.set(path, { handler, meta });
    }
    
    /**
     * Set the 404 handler
     * @param {Function} handler - Function to handle not found routes
     */
    setNotFoundHandler(handler) {
        this.notFoundHandler = handler;
    }
    
    /**
     * Navigate to a specific route
     * @param {string} path - Route path to navigate to
     */
    navigate(path) {
        window.location.hash = path;
    }
    
    /**
     * Get current route path from hash
     */
    getCurrentPath() {
        const hash = window.location.hash.slice(1) || '/';
        return hash;
    }
    
    /**
     * Handle route changes
     */
    async handleRoute() {
        const path = this.getCurrentPath();
        const route = this.routes.get(path);
        
        if (route) {
            this.currentRoute = path;
            await this.renderRoute(route);
            this.updateActiveNav(path);
        } else if (this.notFoundHandler) {
            this.currentRoute = null;
            await this.renderRoute({ handler: this.notFoundHandler, meta: {} });
        }
    }
    
    /**
     * Render the route content
     */
    async renderRoute(route) {
        const mainContent = document.getElementById('mainContent');
        const content = await route.handler();
        
        // Add page transition
        mainContent.style.opacity = '0';
        
        setTimeout(() => {
            if (typeof content === 'string') {
                mainContent.innerHTML = content;
            } else if (content instanceof HTMLElement) {
                mainContent.innerHTML = '';
                mainContent.appendChild(content);
            }
            
            mainContent.style.opacity = '1';
            mainContent.classList.add('page-enter');
            
            // Update SEO meta tags
            if (window.seoManager && route.meta) {
                window.seoManager.updateMeta(route.meta);
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 150);
    }
    
    /**
     * Update active navigation state
     */
    updateActiveNav(currentPath) {
        const navLinks = document.querySelectorAll('.nav-links a[data-route]');
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentPath}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    /**
     * Get all registered routes
     */
    getRoutes() {
        return Array.from(this.routes.keys());
    }
}

// Export as global (for vanilla JS architecture)
window.Router = Router;
