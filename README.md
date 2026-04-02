# ToolBox

ToolBox is a static multi-tool website built with vanilla JavaScript, plain CSS, and a hash-based SPA router. It runs entirely in the browser and does not require a build step, package installation, or backend service.

## Overview

The site is designed around a small client-side architecture:

- `index.html` provides the shell, SEO defaults, and script loading order
- `styles.css` contains the full visual system and component styling
- `js/core/` contains the shared runtime pieces
- `js/pages/` contains non-tool pages
- `js/tools/` contains one class per tool
- `js/core/toolRegistry.js` is the source of truth for tool metadata, routes, nav links, and homepage cards

Everything is rendered into a single main content outlet using direct DOM updates.

## Current Features

Current tools:

1. Calculator
2. Unit Converter
3. Password Generator
4. JSON Formatter
5. Color Picker
6. Text Case Converter

Current pages:

1. Home
2. About
3. Privacy
4. 404 fallback

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser APIs such as `crypto.getRandomValues()`, `navigator.clipboard`, `Blob`, and `URL.createObjectURL()`
- Google Fonts for `Outfit` and `JetBrains Mono`

There are no frameworks, no bundlers, and no external state management libraries.

## Project Structure

```text
/
|-- index.html
|-- styles.css
|-- README.md
|-- QUICKSTART.md
|-- ARCHITECTURE.md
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

## Getting Started

### Fastest way

Open `index.html` in a browser.

### Recommended way

Serve the directory locally:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`

You can also use:

```bash
npx serve
```

or

```bash
npx http-server
```

## Routing

The application uses hash-based routes.

Examples:

- `#/`
- `#/calculator`
- `#/unit-converter`
- `#/password-generator`
- `#/json-formatter`
- `#/color-picker`
- `#/text-converter`
- `#/about`
- `#/privacy`

## Architecture Summary

At runtime:

1. `index.html` loads core classes first.
2. Tool classes load next.
3. `js/core/toolRegistry.js` defines available tools.
4. `js/app.js` registers routes and starts the app.
5. `Router` renders route content into `#mainContent`.
6. `SEOManager` updates metadata on navigation.

The project uses global classes attached to `window`, so script order matters.

## Adding A Tool

To add a new tool:

1. Create a new class in `js/tools/YourTool.js` that extends `ToolComponent`.
2. Export it globally with `window.YourTool = YourTool;`.
3. Add the script tag in `index.html` before `js/core/toolRegistry.js`.
4. Add a new tool entry in `js/core/toolRegistry.js`.

The registry entry should include:

- `name`
- `path`
- `component`
- `icon`
- `description`
- `keywords`

Once added, the tool automatically becomes available to:

- route registration
- homepage cards
- navigation links
- SEO metadata setup

## Styling

All styling lives in `styles.css`.

The stylesheet includes:

- theme variables in `:root`
- layout styles
- shared form and button styles
- tool-specific styles
- responsive rules
- animation definitions

## Privacy And Security

The current site is privacy-first by design:

- tool processing happens in the browser
- there is no backend
- there are no analytics scripts
- there is no user account system
- password generation uses the browser crypto API

The main external dependency loaded by the page is Google Fonts.

## Browser Compatibility

The site is intended for modern browsers such as:

- Chrome
- Edge
- Firefox
- Safari

Some clipboard actions behave more reliably when the site is served on `http://localhost` instead of opened directly with `file://`.

## Documentation

- `QUICKSTART.md` explains how to run and extend the site quickly.
- `ARCHITECTURE.md` documents the exact current architecture of the codebase.

## Notes

Important current characteristics of this codebase:

- no build process
- no module system
- route rendering replaces the full main content area
- some pages are rendered as HTML strings
- script order in `index.html` is significant

## License

This repository does not currently define a license file. Add one if you want to make usage terms explicit.
