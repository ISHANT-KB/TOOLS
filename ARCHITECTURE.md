# Website Architecture

This document describes the architecture that is actually implemented in this repository today.

## 1. Application Type

The website is a static, client-side single-page application (SPA).

- Entry file: `index.html`
- Styling: `styles.css`
- Application bootstrap: `js/app.js`
- Routing style: hash-based, for example `#/calculator`
- Rendering style: direct DOM updates and HTML string injection
- Backend: none
- Build step: none
- Package manager: none
- Framework: none, plain JavaScript

Everything runs in the browser. There is no API layer, database, server rendering, or bundler.

## 2. Top-Level File Structure

```text
/
|-- index.html
|-- styles.css
|-- ARCHITECTURE.md
|-- README.md
|-- QUICKSTART.md
`-- js/
    |-- app.js
    |-- core/
    |   |-- Router.js
    |   |-- Component.js
    |   |-- SEOManager.js
    |   `-- toolRegistry.js
    |-- pages/
    |   |-- Home.js
    |   `-- About.js
    `-- tools/
        |-- Calculator.js
        |-- UnitConverter.js
        |-- PasswordGenerator.js
        |-- JsonFormatter.js
        |-- ColorPicker.js
        `-- TextCaseConverter.js
```

## 3. Runtime Architecture

The app is assembled in the browser by loading scripts in a fixed order from `index.html`.

### Script load order

1. Core classes
   - `js/core/Router.js`
   - `js/core/Component.js`
   - `js/core/SEOManager.js`
2. Tool classes
   - `js/tools/Calculator.js`
   - `js/tools/UnitConverter.js`
   - `js/tools/PasswordGenerator.js`
   - `js/tools/JsonFormatter.js`
   - `js/tools/ColorPicker.js`
   - `js/tools/TextCaseConverter.js`
3. Registry
   - `js/core/toolRegistry.js`
4. Page classes
   - `js/pages/Home.js`
   - `js/pages/About.js`
5. App bootstrap
   - `js/app.js`

This order matters because the project does not use ES modules or imports. Each class is attached to `window`, and later files depend on those globals already existing.

## 4. Main Architectural Layers

The website has four practical layers.

### Layer 1: HTML shell

`index.html` provides:

- the document head and default SEO tags
- the Google Fonts links
- the root app container `#app`
- the navigation shell
- the main render target `#mainContent`
- the footer
- all script tags

The HTML file does not contain page-specific content for tools. That content is injected at runtime.

### Layer 2: Core browser infrastructure

The `js/core` folder contains the shared browser-side infrastructure:

- `Router.js`
  - registers routes
  - listens to `hashchange` and `load`
  - intercepts clicks on `[data-route]`
  - renders route output into `#mainContent`
  - updates active navigation links
- `Component.js`
  - provides the base `Component` class
  - provides `ToolComponent` for consistent tool layout and result display
  - offers helpers like `createElement`, `query`, `queryAll`, and delegated `on`
- `SEOManager.js`
  - updates `title`, description, keywords, Open Graph, Twitter tags, and canonical URL
  - injects dynamic JSON-LD for tool pages
- `toolRegistry.js`
  - stores the complete list of tools and their metadata
  - acts as the source of truth for homepage cards, routes, nav links, and SEO metadata

### Layer 3: Pages

The `js/pages` folder contains non-tool pages:

- `Home.js`
  - renders hero section
  - reads `window.toolRegistry`
  - creates the homepage tool cards dynamically
- `About.js`
  - renders the about content

The privacy page is not stored in `js/pages`. It is defined inline inside `js/app.js` as an HTML string.

### Layer 4: Tools

The `js/tools` folder contains one class per tool. Every tool extends `ToolComponent` and is mounted only when its route is visited.

## 5. Application Bootstrap Flow

`js/app.js` is the real composition root of the website.

At startup it:

1. creates a `Router` instance
2. creates an `SEOManager` instance
3. stores the SEO manager on `window.seoManager`
4. reads `window.toolRegistry`
5. registers the home route
6. loops through the registry and registers one route per tool
7. registers `/about`
8. registers `/privacy`
9. defines the 404 page
10. builds the navigation links dynamically from the tool registry
11. wires the mobile menu toggle
12. closes the mobile menu when a route link is clicked
13. calls `router.handleRoute()`

## 6. Routing Architecture

Routing is fully client-side and hash-based.

### Route format

- Home: `#/`
- Tool pages: `#/calculator`, `#/unit-converter`, etc.
- Static pages: `#/about`, `#/privacy`

### Registered routes

The current application registers these routes:

- `/`
- `/calculator`
- `/unit-converter`
- `/password-generator`
- `/json-formatter`
- `/color-picker`
- `/text-converter`
- `/about`
- `/privacy`

Any unknown route falls back to the 404 handler defined in `app.js`.

### Navigation behavior

Links marked with `[data-route]` are intercepted by `Router`.

Flow:

```text
User clicks link
-> Router intercepts click
-> window.location.hash is updated
-> hashchange event fires
-> Router looks up matching route
-> route handler returns HTML string or HTMLElement
-> Router injects content into #mainContent
-> Router marks active nav link
-> SEOManager updates meta tags
```

### Rendering behavior

`Router.renderRoute()`:

- fades out `#mainContent`
- waits 150 ms
- replaces the content
- adds the `page-enter` class
- updates SEO metadata if available
- scrolls the page to the top

There is no virtual DOM, diffing engine, or component tree manager.

## 7. Component Architecture

The project uses a simple class-based component model.

### Base class: `Component`

`Component` provides:

- `state`
- `element`
- `render()`
- `setState()`
- `onStateChange()`
- `onMount()`
- `onUnmount()`
- `createElement()`
- `query()`
- `queryAll()`
- `on()`
- `init()`

Important detail: `setState()` does not re-render the component. It only merges state and calls `onStateChange()`. That means each component is responsible for manually updating DOM nodes after state changes.

### Tool base class: `ToolComponent`

`ToolComponent` extends `Component` and standardizes:

- tool page shell
- icon, title, and description header
- `.tool-content` container
- `showResult(label, value)`
- `showError(message)`

This is the shared base used by all six tools.

## 8. Tool Registry Architecture

`js/core/toolRegistry.js` is the central metadata store for tools.

Each entry contains:

- `name`
- `path`
- `component`
- `icon`
- `description`
- `keywords`

The registry drives four parts of the site:

1. homepage cards
2. route registration
3. top navigation links
4. per-tool SEO metadata

This avoids duplicating tool definitions across multiple files.

## 9. Tool Implementations

Each tool is self-contained and handles its own state, events, and DOM updates.

### Calculator

File: `js/tools/Calculator.js`

- Extends `ToolComponent`
- Holds calculator state in memory:
  - `currentValue`
  - `previousValue`
  - `operation`
  - `resetOnNextInput`
- Supports:
  - number input
  - decimal input
  - sign toggle
  - percentage
  - addition, subtraction, multiplication, division
  - keyboard input
- Updates the display directly through `updateDisplay()`

### Unit Converter

File: `js/tools/UnitConverter.js`

- Extends `ToolComponent`
- Contains an in-file conversion table
- Supports categories:
  - length
  - weight
  - temperature
  - volume
  - area
- Uses factor-based conversion for most categories
- Uses dedicated logic for temperature conversion
- Auto-converts on input changes

### Password Generator

File: `js/tools/PasswordGenerator.js`

- Extends `ToolComponent`
- Stores option flags and generated password in state
- Supports:
  - length slider
  - lowercase toggle
  - uppercase toggle
  - numbers toggle
  - symbols toggle
- Uses `crypto.getRandomValues()` for randomness
- Computes a basic password strength indicator
- Supports clipboard copy

### JSON Formatter

File: `js/tools/JsonFormatter.js`

- Extends `ToolComponent`
- Supports:
  - format
  - minify
  - validate
  - clear
  - copy output
- Uses native `JSON.parse()` and `JSON.stringify()`
- Shows success and error messages with `showResult()` and `showError()`

### Color Picker

File: `js/tools/ColorPicker.js`

- Extends `ToolComponent`
- Stores:
  - `hex`
  - `rgb`
  - `hsl`
- Supports:
  - native color input
  - manual HEX input
  - manual RGB input
  - manual HSL input
  - copy actions for each format
- Contains internal conversion helpers:
  - `hexToRgb`
  - `rgbToHex`
  - `rgbToHsl`
  - `hslToRgb`
- Uses debounced input handling

### Text Case Converter

File: `js/tools/TextCaseConverter.js`

- Extends `ToolComponent`
- Stores:
  - current text
  - live text stats
- Supports:
  - uppercase
  - lowercase
  - title case
  - sentence case
  - camelCase
  - PascalCase
  - snake_case
  - kebab-case
  - CONSTANT_CASE
  - alternating case
- Provides:
  - character, word, and line counts
  - copy to clipboard
  - download as `.txt`

## 10. SEO Architecture

SEO is split between static defaults in `index.html` and dynamic updates in `SEOManager`.

### Static SEO in `index.html`

The base document includes:

- default title
- description
- keywords
- author
- Open Graph defaults
- Twitter card defaults
- base JSON-LD for the site

### Dynamic SEO in `SEOManager`

When routes change, `SEOManager` updates:

- `document.title`
- `meta[name="description"]`
- `meta[name="keywords"]`
- `meta[property="og:title"]`
- `meta[property="og:description"]`
- `meta[property="og:url"]`
- `meta[name="twitter:title"]`
- `meta[name="twitter:description"]`
- canonical URL

For tool pages, `app.js` also calls `generateToolStructuredData()` to inject tool-specific JSON-LD.

Important implementation detail:

- the site navigates with hashes like `#/calculator`
- the canonical URLs generated by SEOManager use clean paths like `/calculator`

That is the current implementation.

## 11. Styling Architecture

All styling is in one global stylesheet: `styles.css`.

### Style organization

The file is organized by sections:

- design tokens in `:root`
- base reset and body styling
- navigation
- main content and page transitions
- hero section
- tool cards grid
- tool container
- form controls
- buttons
- calculator-specific styles
- result display
- footer
- responsive rules
- utility classes
- color picker-specific styles
- notification styles
- text converter-specific styles

### Styling model

- CSS custom properties are used for theme tokens
- layout uses Flexbox and CSS Grid
- responsive behavior is handled with a single mobile breakpoint at `768px`
- animation is done with CSS keyframes and transitions

There is no CSS preprocessor, CSS module system, or component-scoped styling.

## 12. Data and State Architecture

The site has no shared application store.

State is handled in three places:

- router state inside `Router`
- SEO state through `SEOManager`
- local UI state inside each tool component

### Data characteristics

- all data is in memory
- no persistence layer is implemented
- no `localStorage` usage exists in the current code
- no remote fetch requests are made
- no user accounts or sessions exist

## 13. External Dependencies

The website intentionally has almost no dependencies.

### External resources actually used

- Google Fonts
  - `Outfit`
  - `JetBrains Mono`

### Browser APIs actually used

- `window.location.hash`
- `addEventListener`
- `querySelector` / `querySelectorAll`
- `navigator.clipboard`
- `crypto.getRandomValues()`
- `Blob`
- `URL.createObjectURL()`
- `scrollTo()`

## 14. Privacy and Security Model

The website is privacy-first by architecture because nearly everything happens locally in the browser.

### Current security/privacy properties

- no backend processing
- no analytics scripts
- no tracking code
- no form submission to a server
- no cookie logic in the current code
- password generation uses the browser crypto API

The only external network dependency referenced in the HTML is Google Fonts.

## 15. Deployment Architecture

The project is deployment-ready as a static site.

### Current deployment model

- upload the repository files to any static host
- no build command required
- no environment variables required
- no server process required

This architecture fits platforms like GitHub Pages, Netlify, Vercel static hosting, or any plain web server.

## 16. Practical Constraints of the Current Architecture

This implementation is simple and effective, but it has clear architectural limits.

- All scripts are global and order-dependent
- There is no module system
- Route content is rendered by replacing the full main area
- Most pages are HTML strings, not reusable view templates
- Inline styles are used in some page markup
- Component cleanup is minimal, and `onUnmount()` is defined but not actively used by the router
- Calculator registers a document-level keyboard listener when mounted, with no unmount cleanup
- The whole app ships as separate static files without code splitting

These are not theoretical concerns. They are characteristics of the current codebase.

## 17. Exact Architecture Summary

In one sentence:

This website is a no-build, static, hash-routed vanilla JavaScript SPA that uses global browser classes, a central tool registry, direct DOM injection, one shared stylesheet, and self-contained tool components rendered into a single `#mainContent` outlet.
