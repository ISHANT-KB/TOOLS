/**
 * JSON Formatter Tool Component
 * Format, validate, and beautify JSON data
 */

class JSONFormatter extends ToolComponent {
    constructor() {
        super('JSON Formatter', 'Format and validate JSON data', '📝');
        
        this.state = {
            input: '',
            output: '',
            isValid: null
        };
    }
    
    render() {
        const container = this.createToolContainer();
        const toolContent = container.querySelector('.tool-content');
        
        toolContent.innerHTML = `
            <div class="form-group">
                <label class="form-label" for="jsonInput">JSON Input</label>
                <textarea 
                    class="form-textarea" 
                    id="jsonInput" 
                    placeholder="Paste your JSON here..."
                    rows="10"
                    style="font-family: var(--font-mono);"
                ></textarea>
            </div>
            
            <div class="btn-group">
                <button class="btn btn-primary" id="formatBtn">✨ Format JSON</button>
                <button class="btn btn-secondary" id="minifyBtn">📦 Minify</button>
                <button class="btn btn-secondary" id="validateBtn">✓ Validate</button>
                <button class="btn btn-secondary" id="clearBtn">🗑️ Clear</button>
            </div>
            
            <div id="outputSection" class="hidden" style="margin-top: 2rem;">
                <div class="form-group">
                    <label class="form-label" for="jsonOutput">Formatted Output</label>
                    <textarea 
                        class="form-textarea" 
                        id="jsonOutput" 
                        readonly
                        rows="10"
                        style="font-family: var(--font-mono);"
                    ></textarea>
                </div>
                
                <button class="btn btn-secondary" id="copyOutputBtn">
                    📋 Copy to Clipboard
                </button>
            </div>
        `;
        
        return container;
    }
    
    onMount() {
        // Get elements
        const input = this.query('#jsonInput');
        const output = this.query('#jsonOutput');
        const outputSection = this.query('#outputSection');
        
        // Format button
        this.query('#formatBtn').addEventListener('click', () => {
            this.formatJSON(2); // 2 spaces indentation
        });
        
        // Minify button
        this.query('#minifyBtn').addEventListener('click', () => {
            this.formatJSON(0); // No spaces = minified
        });
        
        // Validate button
        this.query('#validateBtn').addEventListener('click', () => {
            this.validateJSON();
        });
        
        // Clear button
        this.query('#clearBtn').addEventListener('click', () => {
            input.value = '';
            output.value = '';
            outputSection.classList.add('hidden');
            const existing = this.query('.result-display');
            if (existing) existing.remove();
        });
        
        // Copy output button
        this.query('#copyOutputBtn').addEventListener('click', () => {
            this.copyOutput();
        });
        
        // Real-time input tracking
        input.addEventListener('input', (e) => {
            this.state.input = e.target.value;
        });
    }
    
    formatJSON(spaces = 2) {
        const input = this.query('#jsonInput').value.trim();
        
        if (!input) {
            this.showError('Please enter JSON data');
            return;
        }
        
        try {
            // Parse and format
            const parsed = JSON.parse(input);
            const formatted = spaces > 0 
                ? JSON.stringify(parsed, null, spaces)
                : JSON.stringify(parsed);
            
            // Display result
            const output = this.query('#jsonOutput');
            const outputSection = this.query('#outputSection');
            
            output.value = formatted;
            outputSection.classList.remove('hidden');
            
            // Show success message
            this.showResult(
                'Success',
                `JSON ${spaces > 0 ? 'formatted' : 'minified'} successfully! 
                 ${formatted.split('\n').length} lines, 
                 ${formatted.length} characters`
            );
            
            // Scroll to output
            outputSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
        } catch (error) {
            this.showError(`Invalid JSON: ${error.message}`);
            this.query('#outputSection').classList.add('hidden');
        }
    }
    
    validateJSON() {
        const input = this.query('#jsonInput').value.trim();
        
        if (!input) {
            this.showError('Please enter JSON data');
            return;
        }
        
        try {
            const parsed = JSON.parse(input);
            
            // Determine JSON type
            let type = Array.isArray(parsed) ? 'Array' : typeof parsed;
            type = type.charAt(0).toUpperCase() + type.slice(1);
            
            // Count properties
            let properties = 0;
            if (typeof parsed === 'object' && parsed !== null) {
                properties = Object.keys(parsed).length;
            }
            
            this.showResult(
                'Valid JSON ✓',
                `Type: ${type}<br>
                 ${properties > 0 ? `Properties: ${properties}<br>` : ''}
                 Size: ${input.length} characters`
            );
            
        } catch (error) {
            this.showError(`Invalid JSON: ${error.message}`);
        }
    }
    
    async copyOutput() {
        const output = this.query('#jsonOutput').value;
        const btn = this.query('#copyOutputBtn');
        
        if (!output) return;
        
        try {
            await navigator.clipboard.writeText(output);
            
            // Visual feedback
            const originalText = btn.textContent;
            btn.textContent = '✓ Copied!';
            btn.style.background = 'var(--color-success)';
            btn.style.color = 'white';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.color = '';
            }, 2000);
        } catch (err) {
            alert('Failed to copy. Please copy manually.');
        }
    }
}

// Export as global
window.JSONFormatter = JSONFormatter;