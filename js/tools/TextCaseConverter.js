class TextCaseConverter extends ToolComponent {
    constructor() {
        super(
            'Text Case Converter',
            'Convert text between different letter cases and analyze count stats.',
            '🔠'
        );

        this.state = {
            text: '',
            stats: { chars: 0, words: 0, lines: 0 }
        };
    }

    render() {
        this.container = this.createToolContainer();

        const toolContent = document.createElement('div');
        toolContent.className = 'text-converter-tool';

        toolContent.innerHTML = `
        <div class="analyzer-stats fade-in">
            <div class="stat-box">
                <span class="stat-label">Characters</span>
                <span class="stat-value" id="charCount">0</span>
            </div>
            <div class="stat-box">
                <span class="stat-label">Words</span>
                <span class="stat-value" id="wordCount">0</span>
            </div>
            <div class="stat-box">
                <span class="stat-label">Lines</span>
                <span class="stat-value" id="lineCount">0</span>
            </div>
        </div>

        <div class="input-section slide-up" style="animation-delay:0.1s">
            <textarea
                id="textInput"
                class="form-textarea tool-textarea"
                placeholder="Type or paste your text here..."
                spellcheck="false"
            ></textarea>

            <div class="textarea-actions">
                <button class="tool-btn icon-btn" id="copyBtn">
                    <span class="btn-icon">📋</span> Copy
                </button>

                <button class="tool-btn icon-btn" id="clearBtn">
                    <span class="btn-icon">🗑️</span> Clear
                </button>

                <button class="tool-btn icon-btn" id="downloadBtn">
                    <span class="btn-icon">💾</span> Download
                </button>
            </div>
        </div>

        <div class="conversion-actions slide-up" style="animation-delay:0.2s">
            <h3 class="actions-title">Convert To</h3>

            <div class="btn-grid">
                <button class="tool-btn action-btn text-action" data-action="uppercase">UPPERCASE</button>
                <button class="tool-btn action-btn text-action" data-action="lowercase">lowercase</button>
                <button class="tool-btn action-btn text-action" data-action="titlecase">Title Case</button>
                <button class="tool-btn action-btn text-action" data-action="sentencecase">Sentence case</button>
                <button class="tool-btn action-btn text-action" data-action="camelcase">camelCase</button>
                <button class="tool-btn action-btn text-action" data-action="pascalcase">PascalCase</button>
                <button class="tool-btn action-btn text-action" data-action="snakecase">snake_case</button>
                <button class="tool-btn action-btn text-action" data-action="kebabcase">kebab-case</button>
                <button class="tool-btn action-btn text-action" data-action="constantcase">CONSTANT_CASE</button>
                <button class="tool-btn action-btn text-action" data-action="alternatingcase">aLtErNaTiNg cAsE</button>
            </div>
        </div>

        <div id="converterNotification" class="notification hidden"></div>
        `;

        this.container.appendChild(toolContent);
        return this.container;
    }

    onMount() {

        const q = s => this.container.querySelector(s);
        const qa = s => this.container.querySelectorAll(s);

        this.elements = {
            input: q('#textInput'),
            charCount: q('#charCount'),
            wordCount: q('#wordCount'),
            lineCount: q('#lineCount'),
            actionBtns: qa('.text-action'),
            copyBtn: q('#copyBtn'),
            clearBtn: q('#clearBtn'),
            downloadBtn: q('#downloadBtn'),
            notification: q('#converterNotification')
        };

        this.bindEvents();
    }

    bindEvents() {

        this.elements.input.addEventListener('input',
            e => this.handleInput(e.target.value)
        );

        this.elements.actionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.convertText(btn.dataset.action);
            });
        });

        this.elements.clearBtn.addEventListener('click', () => {
            this.handleInput('');
            this.elements.input.focus();
        });

        this.elements.copyBtn.addEventListener('click', () => {
            this.copyToClipboard(this.state.text);
        });

        this.elements.downloadBtn.addEventListener('click',
            () => this.downloadText()
        );
    }

    onStateChange() {

        if (!this.elements) return;

        if (document.activeElement !== this.elements.input) {
            this.elements.input.value = this.state.text;
        }

        this.elements.charCount.textContent = this.state.stats.chars;
        this.elements.wordCount.textContent = this.state.stats.words;
        this.elements.lineCount.textContent = this.state.stats.lines;
    }

    handleInput(text) {

        this.setState({
            text,
            stats: this.analyzeText(text)
        });

    }

    analyzeText(text) {

        const chars = text.length;

        const words = text.trim()
            ? text.trim().split(/\s+/).length
            : 0;

        const lines = text
            ? text.split(/\r\n|\r|\n/).length
            : 0;

        return { chars, words, lines };
    }

    convertText(action) {

        if (!this.state.text) return;

        let text = this.state.text;

        switch (action) {

            case 'uppercase':
                text = text.toUpperCase();
                break;

            case 'lowercase':
                text = text.toLowerCase();
                break;

            case 'titlecase':
                text = this.toTitleCase(text);
                break;

            case 'sentencecase':
                text = this.toSentenceCase(text);
                break;

            case 'camelcase':
                text = this.toCamelCase(text);
                break;

            case 'pascalcase':
                text = this.toPascalCase(text);
                break;

            case 'snakecase':
                text = this.toSnakeCase(text);
                break;

            case 'kebabcase':
                text = this.toKebabCase(text);
                break;

            case 'constantcase':
                text = this.toSnakeCase(text).toUpperCase();
                break;

            case 'alternatingcase':
                text = this.toAlternatingCase(text);
                break;
        }

        this.handleInput(text);
        this.elements.input.value = text;
    }

    splitWords(str) {

        return str
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/[_\-]+/g, ' ')
            .toLowerCase()
            .trim()
            .split(/\s+/);
    }

    toTitleCase(str) {

        return str
            .toLowerCase()
            .replace(/\b\w/g, c => c.toUpperCase());

    }

    toSentenceCase(str) {

        return str
            .toLowerCase()
            .replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());

    }

    toCamelCase(str) {

        const words = this.splitWords(str);

        return words
            .map((w,i) =>
                i === 0
                    ? w
                    : w.charAt(0).toUpperCase() + w.slice(1)
            )
            .join('');

    }

    toPascalCase(str) {

        return this.splitWords(str)
            .map(w =>
                w.charAt(0).toUpperCase() + w.slice(1)
            )
            .join('');

    }

    toSnakeCase(str) {

        return this.splitWords(str).join('_');

    }

    toKebabCase(str) {

        return this.splitWords(str).join('-');

    }

    toAlternatingCase(str) {

        let result = '';
        let toggle = true;

        for (const c of str) {

            if (/[a-z]/i.test(c)) {

                result += toggle
                    ? c.toLowerCase()
                    : c.toUpperCase();

                toggle = !toggle;

            } else {

                result += c;

            }

        }

        return result;
    }

    async copyToClipboard(text) {

        if (!text) return;

        try {

            await navigator.clipboard.writeText(text);

        } catch {

            const t = document.createElement('textarea');

            t.value = text;
            document.body.appendChild(t);
            t.select();
            document.execCommand('copy');
            document.body.removeChild(t);

        }

        this.showNotification('Copied to clipboard!');
    }

    downloadText() {

        if (!this.state.text) return;

        const blob = new Blob([this.state.text], {type:'text/plain'});

        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');

        a.href = url;
        a.download = `text_${Date.now()}.txt`;

        document.body.appendChild(a);
        a.click();

        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showNotification(msg) {

        const el = this.elements.notification;

        if (!el) return;

        el.textContent = msg;

        el.classList.remove('hidden');
        el.classList.add('show');

        setTimeout(() => {

            el.classList.remove('show');

            setTimeout(() => {
                el.classList.add('hidden');
            }, 300);

        }, 2000);
    }
}

window.TextCaseConverter = TextCaseConverter;