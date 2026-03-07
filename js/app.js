/**
 * Main Application Entry Point
 * Initializes router, registers routes, and sets up the app
 */

(function () {
  "use strict";

  // Initialize core systems
  const router = new Router();
  const seoManager = new SEOManager();

  // Make SEO manager globally available
  window.seoManager = seoManager;

  // Define tools configuration
  const tools = [
    {
      name: "Calculator",
      path: "/calculator",
      component: Calculator,
      description: "Perform basic arithmetic calculations",
      keywords: "calculator, math, arithmetic, online calculator",
    },
    {
      name: "Unit Converter",
      path: "/unit-converter",
      component: UnitConverter,
      description: "Convert between different units of measurement",
      keywords:
        "unit converter, length converter, weight converter, temperature converter",
    },
    {
      name: "Password Generator",
      path: "/password-generator",
      component: PasswordGenerator,
      description: "Generate strong, secure passwords",
      keywords:
        "password generator, secure password, random password, strong password",
    },
    {
      name: "Json Formatter",
      path: "/json-formatter",
      component: JSONFormatter,
      description: "Format and validate JSON data",
      keywords: "json formatter, json validator, json beautifier, online json tool",
    },
    {
      name: "Color Picker",
      path: "/color-picker",
      component: ColorPicker,
      description: "Pick colors and convert between HEX, RGB, and HSL formats",
      keywords: "color picker, hex converter, rgb converter, hsl, color tool",
    },
    {
      name: "Text Case Converter",
      path: "/text-converter",
      component: TextCaseConverter,
      description: "Convert text between different letter cases and analyze stats",
      keywords: "text case converter, uppercase, lowercase, camelcase, word count",
    },
  ];

  // Register home route
  router.register(
    "/",
    async () => {
      const homePage = new HomePage();
      return homePage.render();
    },
    {
      title: "ToolBox - Essential Online Tools",
      description:
        "Free online tools for everyday tasks - Calculator, Unit Converter, Password Generator and more. Fast, simple, and no signup required.",
      keywords:
        "online tools, calculator, converter, password generator, free tools",
      path: "/",
    },
  );

  // Register tool routes dynamically
  tools.forEach((tool) => {
    router.register(
      tool.path,
      async () => {
        const component = new tool.component();
        const element = component.init();

        // Update SEO with tool-specific structured data
        seoManager.generateToolStructuredData({
          name: tool.name,
          description: tool.description,
          path: tool.path,
        });

        return element;
      },
      {
        title: tool.name,
        description: tool.description,
        keywords: tool.keywords,
        path: tool.path,
      },
    );
  });

  // Register about route
  router.register(
    "/about",
    async () => {
      const aboutPage = new AboutPage();
      return aboutPage.render();
    },
    {
      title: "About Us",
      description:
        "Learn more about ToolBox and our mission to provide free, fast, and simple online tools.",
      keywords: "about, toolbox, online tools, privacy",
      path: "/about",
    },
  );

  // Register privacy route
  router.register(
    "/privacy",
    async () => {
      return `
            <div class="page-enter" style="max-width: 800px; margin: 0 auto;">
                <h1 style="font-size: 3rem; margin-bottom: 1.5rem; font-weight: 900;">
                    Privacy <span class="gradient-text">Policy</span>
                </h1>
                
                <div style="
                    background: var(--color-bg-card);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-lg);
                    padding: 2.5rem;
                    line-height: 1.8;
                ">
                    <h2 style="font-size: 1.5rem; margin-bottom: 1rem; font-weight: 700;">
                        Your Privacy Matters
                    </h2>
                    <p style="color: var(--color-text-muted); margin-bottom: 1.5rem;">
                        At ToolBox, we take your privacy seriously. Here's our straightforward policy:
                    </p>
                    
                    <h3 style="font-size: 1.25rem; margin-top: 2rem; margin-bottom: 0.75rem; font-weight: 700;">
                        Data Collection
                    </h3>
                    <p style="color: var(--color-text-muted); margin-bottom: 1.5rem;">
                        We don't collect any personal data. All tools run entirely in your browser.
                        Your calculations, conversions, and generated data never leave your device.
                    </p>
                    
                    <h3 style="font-size: 1.25rem; margin-top: 2rem; margin-bottom: 0.75rem; font-weight: 700;">
                        Cookies
                    </h3>
                    <p style="color: var(--color-text-muted); margin-bottom: 1.5rem;">
                        We don't use cookies to track you. Any browser storage is purely for
                        enhancing your experience (like remembering your preferences) and stays
                        on your device.
                    </p>
                    
                    <h3 style="font-size: 1.25rem; margin-top: 2rem; margin-bottom: 0.75rem; font-weight: 700;">
                        Third-Party Services
                    </h3>
                    <p style="color: var(--color-text-muted); margin-bottom: 1.5rem;">
                        We don't integrate third-party tracking or analytics services.
                        The only external resources we load are fonts for better typography.
                    </p>
                    
                    <h3 style="font-size: 1.25rem; margin-top: 2rem; margin-bottom: 0.75rem; font-weight: 700;">
                        Security
                    </h3>
                    <p style="color: var(--color-text-muted);">
                        Since all processing happens on your device and we don't store any data,
                        your information is as secure as your own device. We recommend using
                        modern, updated browsers for the best security.
                    </p>
                </div>
            </div>
        `;
    },
    {
      title: "Privacy Policy",
      description:
        "Our privacy policy - we don't collect data, track users, or show ads.",
      keywords: "privacy policy, data protection, privacy",
      path: "/privacy",
    },
  );

  // Set 404 handler
  router.setNotFoundHandler(async () => {
    return `
            <div class="page-enter" style="text-align: center; padding: 4rem 2rem;">
                <div style="font-size: 6rem; margin-bottom: 1rem;">🔍</div>
                <h1 style="font-size: 3rem; margin-bottom: 1rem; font-weight: 900;">
                    Page Not Found
                </h1>
                <p style="
                    color: var(--color-text-muted);
                    font-size: 1.25rem;
                    margin-bottom: 2rem;
                ">
                    The page you're looking for doesn't exist.
                </p>
                <a 
                    href="#/" 
                    data-route
                    class="btn btn-primary"
                >
                    Go Back Home
                </a>
            </div>
        `;
  });

  // Populate navigation
  const navLinks = document.getElementById("navLinks");
  navLinks.innerHTML = `
        <a href="#/" data-route>Home</a>
        ${tools
          .map((tool) => `<a href="#${tool.path}" data-route>${tool.name}</a>`)
          .join("")}
        <a href="#/about" data-route>About</a>
    `;

  // Mobile menu toggle
  const navToggle = document.getElementById("navToggle");
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    // Animate hamburger
    const spans = navToggle.querySelectorAll("span");
    if (navLinks.classList.contains("active")) {
      spans[0].style.transform = "rotate(45deg) translateY(7px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translateY(-7px)";
    } else {
      spans[0].style.transform = "";
      spans[1].style.opacity = "";
      spans[2].style.transform = "";
    }
  });

  // Close mobile menu on link click
  document.addEventListener("click", (e) => {
    if (e.target.matches("[data-route]")) {
      navLinks.classList.remove("active");
      const spans = navToggle.querySelectorAll("span");
      spans[0].style.transform = "";
      spans[1].style.opacity = "";
      spans[2].style.transform = "";
    }
  });

  // Handle initial route
  router.handleRoute();

  console.log(
    "%c🚀 ToolBox Initialized",
    "color: #00ffcc; font-size: 16px; font-weight: bold;",
  );
  console.log(
    "%cBuilt with clean architecture and modern web standards",
    "color: #8d9bb8; font-size: 12px;",
  );
})();
