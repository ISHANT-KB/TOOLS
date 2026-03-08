/**
 * Central Tool Registry
 * Single source of truth for all tools in the application.
 * Defines routing, homepage display, and SEO metadata.
 */

const toolRegistry = [
    {
        name: 'Calculator',
        path: '/calculator',
        component: Calculator,
        icon: '🧮',
        description: 'Perform basic arithmetic calculations quickly and easily',
        keywords: 'calculator, math, arithmetic, online calculator'
    },
    {
        name: 'Unit Converter',
        path: '/unit-converter',
        component: UnitConverter,
        icon: '📏',
        description: 'Convert between different units of measurement',
        keywords: 'unit converter, length converter, weight converter, temperature converter'
    },
    {
        name: 'Password Generator',
        path: '/password-generator',
        component: PasswordGenerator,
        icon: '🔐',
        description: 'Generate strong, secure passwords for your accounts',
        keywords: 'password generator, secure password, random password, strong password'
    },
    {
        name: 'JSON Formatter',
        path: '/json-formatter',
        component: JSONFormatter,
        icon: '📝',
        description: 'Format and validate JSON data',
        keywords: 'json formatter, json validator, json beautifier, online json tool'
    },
    {
        name: 'Color Picker',
        path: '/color-picker',
        component: ColorPicker,
        icon: '🎨',
        description: 'Pick colors and convert between HEX, RGB, and HSL formats instantly',
        keywords: 'color picker, hex converter, rgb converter, hsl, color tool'
    },
    {
        name: 'Text Case Converter',
        path: '/text-converter',
        component: TextCaseConverter,
        icon: '🔠',
        description: 'Convert text between different letter cases and analyze count stats',
        keywords: 'text case converter, uppercase, lowercase, camelcase, word count'
    }
];

// Export as global for vanilla JS access without bundlers
window.toolRegistry = toolRegistry;
