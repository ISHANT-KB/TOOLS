/**
 * Home Page Component
 * Displays hero section and available tools
 */

class HomePage {
    constructor() {
        this.tools = [
            {
                name: 'Calculator',
                description: 'Perform basic arithmetic calculations quickly and easily',
                icon: '🧮',
                path: '/calculator'
            },
            {
                name: 'Unit Converter',
                description: 'Convert between different units of measurement',
                icon: '📏',
                path: '/unit-converter'
            },
            {
                name: 'Password Generator',
                description: 'Generate strong, secure passwords for your accounts',
                icon: '🔐',
                path: '/password-generator'
            },
            {
                name: 'JSON Formatter',
                description: 'Format and validate JSON data',
                icon: '📝',
                path: '/json-formatter'
            },
            {
                name: 'Color Picker',
                description: 'Pick colors and convert between HEX, RGB, and HSL formats instantly',
                icon: '🎨',
                path: '/color-picker'
            },
            {
                name: 'Text Case Converter',
                description: 'Convert text between different letter cases and analyze count stats',
                icon: '🔠',
                path: '/text-converter'
            }
        ];
    }
    
    render() {
        return `
            <div class="page-enter">
                <section class="hero">
                    <h1>
                        Essential Tools for
                        <span class="gradient-text">Everyday Tasks</span>
                    </h1>
                    <p>
                        Fast, simple, and free online tools to help you get things done.
                        No signup required.
                    </p>
                </section>
                
                <section class="tools-section">
                    <div class="tools-grid">
                        ${this.tools.map((tool, index) => `
                            <a href="#${tool.path}" class="tool-card" data-route>
                                <div class="tool-icon">${tool.icon}</div>
                                <h3>${tool.name}</h3>
                                <p>${tool.description}</p>
                            </a>
                        `).join('')}
                    </div>
                </section>
                
                <section style="text-align: center; margin-top: 4rem; padding: 2rem;">
                    <h2 style="font-size: 2rem; margin-bottom: 1rem; font-weight: 700;">
                        Why Choose ToolBox?
                    </h2>
                    
                    <div style="
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                        gap: 2rem;
                        margin-top: 2rem;
                    ">
                        ${this.renderFeature('⚡', 'Lightning Fast', 'All tools run locally in your browser for instant results')}
                        ${this.renderFeature('🔒', 'Secure & Private', 'No data is sent to our servers. Everything stays on your device')}
                        ${this.renderFeature('🎯', 'Simple to Use', 'Clean, intuitive interfaces designed for ease of use')}
                        ${this.renderFeature('📱', 'Works Everywhere', 'Fully responsive design that works on all devices')}
                    </div>
                </section>
            </div>
        `;
    }
    
    renderFeature(icon, title, description) {
        return `
            <div style="
                background: var(--color-bg-card);
                padding: 2rem;
                border-radius: var(--radius-lg);
                border: 1px solid var(--color-border);
                transition: transform 0.3s ease;
            ">
                <div style="font-size: 3rem; margin-bottom: 1rem;">${icon}</div>
                <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem; font-weight: 700;">${title}</h3>
                <p style="color: var(--color-text-muted); font-size: 0.95rem;">${description}</p>
            </div>
        `;
    }
}

// Export as global
window.HomePage = HomePage;
