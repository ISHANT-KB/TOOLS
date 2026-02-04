/**
 * Component - Base class for all tool components
 * Provides lifecycle methods and state management
 */

class Component {
    constructor() {
        this.state = {};
        this.element = null;
    }
    
    /**
     * Create and return the component's HTML element
     * Must be implemented by child classes
     */
    render() {
        throw new Error('Component must implement render() method');
    }
    
    /**
     * Update component state and re-render if needed
     * @param {Object} newState - New state object
     */
    setState(newState) {
        this.state = { ...this.state, ...newState };
        if (this.element) {
            this.onStateChange();
        }
    }
    
    /**
     * Called when state changes
     * Override in child classes for custom behavior
     */
    onStateChange() {
        // Default: do nothing, let child components handle updates
    }
    
    /**
     * Called after component is mounted to DOM
     * Override in child classes for initialization
     */
    onMount() {
        // Default: do nothing
    }
    
    /**
     * Called before component is removed from DOM
     * Override in child classes for cleanup
     */
    onUnmount() {
        // Default: do nothing
    }
    
    /**
     * Create HTML element from string
     * @param {string} html - HTML string
     */
    createElement(html) {
        const template = document.createElement('template');
        template.innerHTML = html.trim();
        return template.content.firstChild;
    }
    
    /**
     * Query selector within component
     * @param {string} selector - CSS selector
     */
    query(selector) {
        return this.element ? this.element.querySelector(selector) : null;
    }
    
    /**
     * Query all within component
     * @param {string} selector - CSS selector
     */
    queryAll(selector) {
        return this.element ? this.element.querySelectorAll(selector) : [];
    }
    
    /**
     * Add event listener to component element
     * @param {string} event - Event name
     * @param {string} selector - CSS selector for delegation
     * @param {Function} handler - Event handler
     */
    on(event, selector, handler) {
        if (!this.element) return;
        
        this.element.addEventListener(event, (e) => {
            if (e.target.matches(selector) || e.target.closest(selector)) {
                handler.call(this, e);
            }
        });
    }
    
    /**
     * Initialize and return the component
     */
    init() {
        this.element = this.render();
        
        // Auto-mount after next tick
        setTimeout(() => {
            if (this.element && this.element.parentNode) {
                this.onMount();
            }
        }, 0);
        
        return this.element;
    }
}

/**
 * ToolComponent - Specialized component for tools
 * Provides common tool functionality
 */
class ToolComponent extends Component {
    constructor(name, description, icon = '🔧') {
        super();
        this.name = name;
        this.description = description;
        this.icon = icon;
    }
    
    /**
     * Create standard tool container
     */
    createToolContainer() {
        return this.createElement(`
            <div class="tool-container">
                <div class="tool-header">
                    <div class="tool-icon" style="font-size: 3rem; margin-bottom: 1rem;">${this.icon}</div>
                    <h2>${this.name}</h2>
                    <p>${this.description}</p>
                </div>
                <div class="tool-content">
                    <!-- Tool-specific content goes here -->
                </div>
            </div>
        `);
    }
    
    /**
     * Show result in standard format
     * @param {string} label - Result label
     * @param {string} value - Result value
     */
    showResult(label, value) {
        const existingResult = this.query('.result-display');
        if (existingResult) {
            existingResult.remove();
        }
        
        const resultHTML = `
            <div class="result-display">
                <h4>${label}</h4>
                <div class="result-value">${value}</div>
            </div>
        `;
        
        const toolContent = this.query('.tool-content');
        if (toolContent) {
            toolContent.insertAdjacentHTML('beforeend', resultHTML);
        }
    }
    
    /**
     * Show error message
     * @param {string} message - Error message
     */
    showError(message) {
        this.showResult('Error', `<span style="color: var(--color-error);">${message}</span>`);
    }
}

// Export as globals
window.Component = Component;
window.ToolComponent = ToolComponent;
