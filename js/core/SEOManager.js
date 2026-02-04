/**
 * SEOManager - Handles dynamic SEO optimization
 * Updates meta tags, titles, and structured data for each route
 */

class SEOManager {
    constructor() {
        this.baseTitle = 'ToolBox - Essential Online Tools';
        this.baseDescription = 'Free online tools for everyday tasks. Fast, simple, and no signup required.';
        this.baseUrl = 'https://toolbox.app';
    }
    
    /**
     * Update page meta tags
     * @param {Object} meta - Meta information object
     */
    updateMeta(meta = {}) {
        const {
            title,
            description,
            keywords,
            path = '/'
        } = meta;
        
        // Update title
        const pageTitle = title ? `${title} | ${this.baseTitle}` : this.baseTitle;
        document.title = pageTitle;
        
        // Update meta description
        this.updateMetaTag('name', 'description', description || this.baseDescription);
        
        // Update keywords if provided
        if (keywords) {
            this.updateMetaTag('name', 'keywords', keywords);
        }
        
        // Update Open Graph tags
        this.updateMetaTag('property', 'og:title', pageTitle);
        this.updateMetaTag('property', 'og:description', description || this.baseDescription);
        this.updateMetaTag('property', 'og:url', `${this.baseUrl}${path}`);
        
        // Update Twitter Card tags
        this.updateMetaTag('name', 'twitter:title', pageTitle);
        this.updateMetaTag('name', 'twitter:description', description || this.baseDescription);
        
        // Update canonical URL
        this.updateCanonical(`${this.baseUrl}${path}`);
    }
    
    /**
     * Update or create a meta tag
     * @param {string} attr - Attribute name (name or property)
     * @param {string} attrValue - Attribute value
     * @param {string} content - Content value
     */
    updateMetaTag(attr, attrValue, content) {
        let element = document.querySelector(`meta[${attr}="${attrValue}"]`);
        
        if (element) {
            element.setAttribute('content', content);
        } else {
            element = document.createElement('meta');
            element.setAttribute(attr, attrValue);
            element.setAttribute('content', content);
            document.head.appendChild(element);
        }
    }
    
    /**
     * Update canonical URL
     * @param {string} url - Canonical URL
     */
    updateCanonical(url) {
        let link = document.querySelector('link[rel="canonical"]');
        
        if (link) {
            link.setAttribute('href', url);
        } else {
            link = document.createElement('link');
            link.setAttribute('rel', 'canonical');
            link.setAttribute('href', url);
            document.head.appendChild(link);
        }
    }
    
    /**
     * Add structured data (JSON-LD)
     * @param {Object} data - Structured data object
     */
    addStructuredData(data) {
        const existing = document.querySelector('script[type="application/ld+json"][data-dynamic]');
        if (existing) {
            existing.remove();
        }
        
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-dynamic', 'true');
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
    }
    
    /**
     * Generate structured data for a tool
     * @param {Object} toolInfo - Tool information
     */
    generateToolStructuredData(toolInfo) {
        const { name, description, path } = toolInfo;
        
        const structuredData = {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            'name': name,
            'description': description,
            'url': `${this.baseUrl}${path}`,
            'applicationCategory': 'UtilityApplication',
            'operatingSystem': 'Any',
            'offers': {
                '@type': 'Offer',
                'price': '0',
                'priceCurrency': 'USD'
            }
        };
        
        this.addStructuredData(structuredData);
    }
}

// Export as global
window.SEOManager = SEOManager;
