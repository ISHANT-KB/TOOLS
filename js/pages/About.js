/**
 * About Page Component
 * Information about the application
 */

class AboutPage {
    render() {
        return `
            <div class="page-enter" style="max-width: 800px; margin: 0 auto;">
                <h1 style="font-size: 3rem; margin-bottom: 1.5rem; font-weight: 900;">
                    About <span class="gradient-text">ToolBox</span>
                </h1>
                
                <div style="
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: 2.5rem;
                    margin-bottom: 2rem;
                ">
                    <h2 style="font-size: 1.75rem; margin-bottom: 1rem; font-weight: 700;">
                        Our Mission
                    </h2>
                    <p style="color: var(--color-text-muted); line-height: 1.8; margin-bottom: 1.5rem;">
                        ToolBox was created to provide fast, simple, and free online tools for everyday tasks.
                        We believe that useful tools should be accessible to everyone without requiring
                        signups, subscriptions, or complicated interfaces.
                    </p>
                    
                    <h2 style="font-size: 1.75rem; margin-bottom: 1rem; margin-top: 2rem; font-weight: 700;">
                        Privacy First
                    </h2>
                    <p style="color: var(--color-text-muted); line-height: 1.8; margin-bottom: 1.5rem;">
                        All our tools run entirely in your browser. No data is sent to our servers.
                        Your calculations, conversions, and generated passwords never leave your device.
                        We don't track you, we don't collect your data, and we don't show you ads.
                    </p>
                    
                    <h2 style="font-size: 1.75rem; margin-bottom: 1rem; margin-top: 2rem; font-weight: 700;">
                        Open Source
                    </h2>
                    <p style="color: var(--color-text-muted); line-height: 1.8;">
                        ToolBox is built with modern web technologies using clean, scalable architecture.
                        The codebase follows best practices for maintainability and performance,
                        making it easy to add new tools and features.
                    </p>
                </div>
                
                <div style="
                    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
                    border-radius: var(--radius-lg);
                    padding: 2.5rem;
                    text-align: center;
                ">
                    <h2 style="
                        font-size: 2rem;
                        margin-bottom: 1rem;
                        font-weight: 900;
                        color: var(--color-bg);
                    ">
                        Start Using ToolBox Today
                    </h2>
                    <p style="
                        color: var(--color-bg);
                        font-size: 1.1rem;
                        margin-bottom: 1.5rem;
                        opacity: 0.9;
                    ">
                        Choose from our collection of essential tools
                    </p>
                    <a 
                        href="#/" 
                        data-route
                        style="
                            display: inline-block;
                            background: var(--color-bg);
                            color: var(--color-primary);
                            padding: 1rem 2rem;
                            border-radius: var(--radius-md);
                            text-decoration: none;
                            font-weight: 700;
                            transition: transform 0.2s ease;
                        "
                        onmouseover="this.style.transform='scale(1.05)'"
                        onmouseout="this.style.transform='scale(1)'"
                    >
                        Browse Tools
                    </a>
                </div>
            </div>
        `;
    }
}

// Export as global
window.AboutPage = AboutPage;
