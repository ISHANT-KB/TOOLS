# Quick Start

This project is a static vanilla JavaScript website. There is no build step, no package install, and no backend.

## Run It

### Fastest option

Open `index.html` in a browser.

That is enough to view the site and use most features.

### Recommended option

Run it on a local server for the best browser compatibility, especially for clipboard-related features.

**Python**

```bash
python -m http.server 8000
```

Open `http://localhost:8000`

**Node.js**

```bash
npx serve
```

or

```bash
npx http-server
```

**PHP**

```bash
php -S localhost:8000
```

## Current Project Structure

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

## What's Included

Current tools:

1. `#/calculator`
2. `#/unit-converter`
3. `#/password-generator`
4. `#/json-formatter`
5. `#/color-picker`
6. `#/text-converter`

Other pages:

1. `#/`
2. `#/about`
3. `#/privacy`

## How The App Starts

1. `index.html` loads the global CSS and all scripts.
2. Core classes load first: router, component base, SEO manager.
3. Tool classes load next.
4. `js/core/toolRegistry.js` defines the available tools.
5. `js/app.js` registers routes, builds the nav, and starts the app.

## Common Development Tasks

### Change the theme

Edit the CSS variables near the top of `styles.css`.

### Add a new tool

1. Create a new file in `js/tools/`, for example `js/tools/MyTool.js`.
2. Make the class extend `ToolComponent`.
3. Export it globally with `window.MyTool = MyTool;`.
4. Add its script tag in `index.html` before `js/core/toolRegistry.js`.
5. Add a new entry to `js/core/toolRegistry.js`.

The registry is the source of truth for:

- homepage cards
- routes
- nav links
- tool SEO metadata

### Add a new non-tool page

1. Create a page class in `js/pages/` or return an HTML string from `js/app.js`.
2. Register the route in `js/app.js`.
3. Add a link with `data-route` if it should appear in navigation or footer.

## Browser Notes

Recommended modern browsers:

- Chrome
- Edge
- Firefox
- Safari

Notes:

- The app uses hash routing, so URLs look like `#/calculator`.
- Clipboard features work more reliably on `http://localhost` than on `file://`.
- Password generation uses the browser `crypto.getRandomValues()` API.

## Troubleshooting

### Page is blank

- Make sure the full folder structure is intact.
- Open the browser console and check for a missing script file.
- Confirm `index.html`, `styles.css`, and the `js/` folder are in the expected locations.

### Routes do not work

- Use the URL format with a hash, like `#/calculator`.
- Make sure links use the `data-route` attribute if they should be handled by the SPA router.

### Copy buttons fail

- Run the site from `http://localhost` instead of opening `index.html` directly.
- Some browsers restrict clipboard APIs outside secure contexts.

### Styles look wrong

- Confirm `styles.css` is loading.
- Hard refresh the browser to clear cached CSS.

## Reference Docs

- Use `ARCHITECTURE.md` for the exact current architecture.
- Use `README.md` for general project documentation.

## One-Line Summary

Start a static server, open the site in a browser, and edit `index.html`, `styles.css`, `js/app.js`, `js/core/toolRegistry.js`, and the files in `js/tools/` to extend it.
