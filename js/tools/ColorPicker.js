class ColorPicker extends ToolComponent {
    constructor() {
        super(
            'Color Picker',
            'Pick colors and convert between HEX, RGB, and HSL formats instantly.',
            '🎨'
        );

        this.state = {
            hex: '#00ffcc',
            rgb: 'rgb(0, 255, 204)',
            hsl: 'hsl(168, 100%, 50%)'
        };

        this.debounceTimers = {};
    }

    render() {
        const container = this.createToolContainer();
        this.container = container;

        const toolContent = document.createElement('div');
        toolContent.className = 'color-picker-tool';

        toolContent.innerHTML = `
            <div class="color-display-section fade-in">
                <div class="color-preview" id="colorPreview" style="background-color: ${this.state.hex}"></div>

                <div class="color-picker-wrapper">
                    <input type="color" id="nativeColorPicker" value="${this.state.hex}" aria-label="Choose color">
                    <span class="color-picker-label">Click to pick a color</span>
                </div>
            </div>

            <div class="color-values-section slide-up" style="animation-delay:0.1s">

                <div class="input-group">
                    <label>HEX</label>
                    <div class="input-with-button">
                        <input type="text" id="hexInput" value="${this.state.hex}" class="tool-input" spellcheck="false">
                        <button class="tool-btn icon-btn copy-btn" data-target="hexInput" title="Copy HEX">
                            <span class="btn-icon">📋</span>
                        </button>
                    </div>
                </div>

                <div class="input-group">
                    <label>RGB</label>
                    <div class="input-with-button">
                        <input type="text" id="rgbInput" value="${this.state.rgb}" class="tool-input" spellcheck="false">
                        <button class="tool-btn icon-btn copy-btn" data-target="rgbInput" title="Copy RGB">
                            <span class="btn-icon">📋</span>
                        </button>
                    </div>
                </div>

                <div class="input-group">
                    <label>HSL</label>
                    <div class="input-with-button">
                        <input type="text" id="hslInput" value="${this.state.hsl}" class="tool-input" spellcheck="false">
                        <button class="tool-btn icon-btn copy-btn" data-target="hslInput" title="Copy HSL">
                            <span class="btn-icon">📋</span>
                        </button>
                    </div>
                </div>

            </div>

            <div id="copyNotification" class="notification hidden">
                Copied to clipboard!
            </div>
        `;

        container.appendChild(toolContent);
        return container;
    }

    onMount() {

        const q = (s) => this.container.querySelector(s);
        const qa = (s) => this.container.querySelectorAll(s);

        this.elements = {
            preview: q('#colorPreview'),
            nativePicker: q('#nativeColorPicker'),
            hexInput: q('#hexInput'),
            rgbInput: q('#rgbInput'),
            hslInput: q('#hslInput'),
            copyBtns: qa('.copy-btn'),
            notification: q('#copyNotification')
        };

        this.bindEvents();
    }

    bindEvents() {

        this.elements.nativePicker.addEventListener(
            'input',
            (e) => this.handleColorChange(e.target.value)
        );

        this.elements.hexInput.addEventListener(
            'input',
            (e) => this.debounce(() => this.handleHexInput(e.target.value), 250, 'hex')
        );

        this.elements.rgbInput.addEventListener(
            'input',
            (e) => this.debounce(() => this.handleRgbInput(e.target.value), 250, 'rgb')
        );

        this.elements.hslInput.addEventListener(
            'input',
            (e) => this.debounce(() => this.handleHslInput(e.target.value), 250, 'hsl')
        );

        this.elements.copyBtns.forEach(btn => {

            btn.addEventListener('click', () => {

                const target = btn.getAttribute('data-target');
                const text = this.elements[target].value;

                this.copyToClipboard(text);
                this.showCopyFeedback(btn);
            });

        });

    }

    onStateChange() {

        if (!this.elements) return;

        this.elements.preview.style.backgroundColor = this.state.hex;

        if (document.activeElement !== this.elements.nativePicker)
            this.elements.nativePicker.value = this.state.hex;

        if (document.activeElement !== this.elements.hexInput)
            this.elements.hexInput.value = this.state.hex;

        if (document.activeElement !== this.elements.rgbInput)
            this.elements.rgbInput.value = this.state.rgb;

        if (document.activeElement !== this.elements.hslInput)
            this.elements.hslInput.value = this.state.hsl;
    }

    debounce(fn, delay, key) {

        clearTimeout(this.debounceTimers[key]);

        this.debounceTimers[key] = setTimeout(fn, delay);

    }

    handleColorChange(hex) {

        if (!this.isValidHex(hex)) return;

        const rgb = this.hexToRgb(hex);
        const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);

        this.setState({
            hex: hex.toLowerCase(),
            rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
            hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`
        });

    }

    handleHexInput(value) {

        let hex = value.trim();

        if (hex[0] !== '#') hex = '#' + hex;

        if (hex.length === 4) {
            hex =
                '#' +
                hex[1] + hex[1] +
                hex[2] + hex[2] +
                hex[3] + hex[3];
        }

        if (this.isValidHex(hex))
            this.handleColorChange(hex);

    }

    handleRgbInput(value) {

        const match =
            value.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/i) ||
            value.match(/^(\d+),\s*(\d+),\s*(\d+)/);

        if (!match) return;

        let [, r, g, b] = match;

        r = Math.min(255, Math.max(0, parseInt(r)));
        g = Math.min(255, Math.max(0, parseInt(g)));
        b = Math.min(255, Math.max(0, parseInt(b)));

        const hex = this.rgbToHex(r, g, b);

        this.handleColorChange(hex);

    }

    handleHslInput(value) {

        const match =
            value.match(/^hsla?\((\d+),\s*(\d+)%?,\s*(\d+)%?/i) ||
            value.match(/^(\d+),\s*(\d+)%?,\s*(\d+)%?/);

        if (!match) return;

        let [, h, s, l] = match;

        h = parseInt(h) % 360;
        s = Math.min(100, Math.max(0, parseInt(s)));
        l = Math.min(100, Math.max(0, parseInt(l)));

        const rgb = this.hslToRgb(h, s, l);

        const hex = this.rgbToHex(rgb[0], rgb[1], rgb[2]);

        this.handleColorChange(hex);

    }

    isValidHex(hex) {
        return /^#([0-9A-F]{3}){1,2}$/i.test(hex);
    }

    hexToRgb(hex) {

        const res =
            /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);

        return res
            ? {
                  r: parseInt(res[1], 16),
                  g: parseInt(res[2], 16),
                  b: parseInt(res[3], 16)
              }
            : null;
    }

    rgbToHex(r, g, b) {

        return (
            "#" +
            (1 << 24 | r << 16 | g << 8 | b)
                .toString(16)
                .slice(1)
        ).toLowerCase();

    }

    rgbToHsl(r, g, b) {

        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);

        let h, s;
        const l = (max + min) / 2;

        if (max === min) {

            h = s = 0;

        } else {

            const d = max - min;

            s = l > 0.5
                ? d / (2 - max - min)
                : d / (max + min);

            switch (max) {

                case r:
                    h = (g - b) / d + (g < b ? 6 : 0);
                    break;

                case g:
                    h = (b - r) / d + 2;
                    break;

                case b:
                    h = (r - g) / d + 4;
                    break;
            }

            h /= 6;
        }

        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100)
        };
    }

    hslToRgb(h, s, l) {

        s /= 100;
        l /= 100;

        const k = n => (n + h / 30) % 12;
        const a = s * Math.min(l, 1 - l);

        const f = n =>
            l - a *
            Math.max(
                -1,
                Math.min(k(n) - 3, Math.min(9 - k(n), 1))
            );

        return [
            Math.round(255 * f(0)),
            Math.round(255 * f(8)),
            Math.round(255 * f(4))
        ];
    }

    async copyToClipboard(text) {

        try {

            await navigator.clipboard.writeText(text);

            this.showNotification();

        } catch {

            const textarea = document.createElement("textarea");

            textarea.value = text;

            document.body.appendChild(textarea);

            textarea.select();

            document.execCommand('copy');

            document.body.removeChild(textarea);

            this.showNotification();

        }

    }

    showNotification() {

        const el = this.elements.notification;

        if (!el) return;

        el.classList.remove('hidden');
        el.classList.add('show');

        setTimeout(() => {

            el.classList.remove('show');

            setTimeout(() => {
                el.classList.add('hidden');
            }, 300);

        }, 2000);

    }

    showCopyFeedback(btn) {

        const icon = btn.querySelector('.btn-icon');

        if (!icon) return;

        icon.textContent = '✔';

        setTimeout(() => {
            icon.textContent = '📋';
        }, 1200);

    }
}

window.ColorPicker = ColorPicker;