/**
 * Password Generator Tool Component
 * Generate secure random passwords with customizable options
 */

class PasswordGenerator extends ToolComponent {
    constructor() {
        super('Password Generator', 'Generate strong, secure passwords', '🔐');
        
        this.charSets = {
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            numbers: '0123456789',
            symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
        };
        
        this.state = {
            length: 16,
            lowercase: true,
            uppercase: true,
            numbers: true,
            symbols: true,
            generatedPassword: ''
        };
    }
    
    render() {
        const container = this.createToolContainer();
        const toolContent = container.querySelector('.tool-content');
        
        toolContent.innerHTML = `
            <div class="form-group">
                <label class="form-label" for="passwordLength">
                    Password Length: <span id="lengthValue">16</span>
                </label>
                <input 
                    type="range" 
                    class="form-input" 
                    id="passwordLength" 
                    min="4" 
                    max="64" 
                    value="16"
                    style="width: 100%;"
                />
            </div>
            
            <div class="form-group">
                <label class="form-label">Include Characters</label>
                
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="checkbox" id="includeLowercase" checked>
                        <span>Lowercase (a-z)</span>
                    </label>
                    
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="checkbox" id="includeUppercase" checked>
                        <span>Uppercase (A-Z)</span>
                    </label>
                    
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="checkbox" id="includeNumbers" checked>
                        <span>Numbers (0-9)</span>
                    </label>
                    
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="checkbox" id="includeSymbols" checked>
                        <span>Symbols (!@#$...)</span>
                    </label>
                </div>
            </div>
            
            <div class="btn-group">
                <button class="btn btn-primary" id="generateBtn">🎲 Generate Password</button>
            </div>
            
            <div id="passwordDisplay" class="hidden" style="margin-top: 2rem;">
                <div style="
                    background: var(--color-surface);
                    padding: 1.5rem;
                    border-radius: var(--radius-md);
                    border: 2px solid var(--color-border);
                ">
                    <label class="form-label" style="margin-bottom: 0.5rem;">Your Password</label>
                    <div style="
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                    ">
                        <input 
                            type="text" 
                            id="generatedPassword" 
                            class="form-input" 
                            readonly
                            style="
                                flex: 1;
                                font-family: var(--font-mono);
                                font-size: 1.1rem;
                                font-weight: 600;
                                color: var(--color-primary);
                            "
                        />
                        <button 
                            class="btn btn-secondary" 
                            id="copyBtn"
                            style="white-space: nowrap;"
                        >
                            📋 Copy
                        </button>
                    </div>
                    
                    <div id="strengthMeter" style="margin-top: 1rem;">
                        <!-- Strength indicator will be added here -->
                    </div>
                </div>
            </div>
        `;
        
        return container;
    }
    
    onMount() {
        // Length slider
        const lengthSlider = this.query('#passwordLength');
        const lengthValue = this.query('#lengthValue');
        
        lengthSlider.addEventListener('input', (e) => {
            this.state.length = parseInt(e.target.value);
            lengthValue.textContent = this.state.length;
        });
        
        // Checkboxes
        this.query('#includeLowercase').addEventListener('change', (e) => {
            this.state.lowercase = e.target.checked;
            this.validateOptions();
        });
        
        this.query('#includeUppercase').addEventListener('change', (e) => {
            this.state.uppercase = e.target.checked;
            this.validateOptions();
        });
        
        this.query('#includeNumbers').addEventListener('change', (e) => {
            this.state.numbers = e.target.checked;
            this.validateOptions();
        });
        
        this.query('#includeSymbols').addEventListener('change', (e) => {
            this.state.symbols = e.target.checked;
            this.validateOptions();
        });
        
        // Generate button
        this.query('#generateBtn').addEventListener('click', () => this.generatePassword());
        
        // Copy button
        this.query('#copyBtn').addEventListener('click', () => this.copyPassword());
        
        // Generate initial password
        this.generatePassword();
    }
    
    validateOptions() {
        const hasAtLeastOne = this.state.lowercase || this.state.uppercase || 
                             this.state.numbers || this.state.symbols;
        
        if (!hasAtLeastOne) {
            // Re-enable lowercase if nothing is selected
            this.state.lowercase = true;
            this.query('#includeLowercase').checked = true;
        }
    }
    
    generatePassword() {
        let charset = '';
        
        if (this.state.lowercase) charset += this.charSets.lowercase;
        if (this.state.uppercase) charset += this.charSets.uppercase;
        if (this.state.numbers) charset += this.charSets.numbers;
        if (this.state.symbols) charset += this.charSets.symbols;
        
        if (charset.length === 0) {
            this.showError('Please select at least one character type');
            return;
        }
        
        // Generate password using crypto API for better randomness
        let password = '';
        const array = new Uint32Array(this.state.length);
        crypto.getRandomValues(array);
        
        for (let i = 0; i < this.state.length; i++) {
            password += charset[array[i] % charset.length];
        }
        
        this.state.generatedPassword = password;
        
        // Display password
        const display = this.query('#passwordDisplay');
        const input = this.query('#generatedPassword');
        
        display.classList.remove('hidden');
        input.value = password;
        
        // Show strength
        this.displayStrength(password);
        
        // Animate the display
        display.style.animation = 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    }
    
    displayStrength(password) {
        const strength = this.calculateStrength(password);
        const strengthMeter = this.query('#strengthMeter');
        
        const colors = {
            weak: 'var(--color-error)',
            medium: 'var(--color-warning)',
            strong: 'var(--color-success)'
        };
        
        strengthMeter.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <div style="flex: 1;">
                    <div style="
                        height: 8px;
                        background: var(--color-bg);
                        border-radius: 4px;
                        overflow: hidden;
                    ">
                        <div style="
                            height: 100%;
                            width: ${strength.percentage}%;
                            background: ${colors[strength.level]};
                            transition: width 0.4s ease;
                        "></div>
                    </div>
                </div>
                <div style="
                    font-weight: 600;
                    color: ${colors[strength.level]};
                    text-transform: uppercase;
                    font-size: 0.9rem;
                    min-width: 80px;
                ">
                    ${strength.level}
                </div>
            </div>
        `;
    }
    
    calculateStrength(password) {
        let score = 0;
        
        // Length score
        if (password.length >= 8) score += 20;
        if (password.length >= 12) score += 20;
        if (password.length >= 16) score += 20;
        
        // Character variety score
        if (/[a-z]/.test(password)) score += 10;
        if (/[A-Z]/.test(password)) score += 10;
        if (/[0-9]/.test(password)) score += 10;
        if (/[^a-zA-Z0-9]/.test(password)) score += 10;
        
        // Determine level
        let level, percentage;
        if (score <= 40) {
            level = 'weak';
            percentage = 33;
        } else if (score <= 70) {
            level = 'medium';
            percentage = 66;
        } else {
            level = 'strong';
            percentage = 100;
        }
        
        return { level, percentage, score };
    }
    
    async copyPassword() {
        const password = this.state.generatedPassword;
        const copyBtn = this.query('#copyBtn');
        
        try {
            await navigator.clipboard.writeText(password);
            
            // Visual feedback
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✓ Copied!';
            copyBtn.style.background = 'var(--color-success)';
            copyBtn.style.color = 'white';
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = '';
                copyBtn.style.color = '';
            }, 2000);
        } catch (err) {
            alert('Failed to copy password. Please copy manually.');
        }
    }
}

// Export as global
window.PasswordGenerator = PasswordGenerator;
