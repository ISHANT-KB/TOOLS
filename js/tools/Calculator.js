/**
 * Calculator Tool Component
 * A fully functional calculator with clean UI
 */

class Calculator extends ToolComponent {
    constructor() {
        super('Calculator', 'Perform basic arithmetic calculations', '🧮');
        
        this.state = {
            currentValue: '0',
            previousValue: null,
            operation: null,
            resetOnNextInput: false
        };
    }
    
    render() {
        const container = this.createToolContainer();
        const toolContent = container.querySelector('.tool-content');
        
        toolContent.innerHTML = `
            <div class="calculator">
                <div class="calc-display">
                    <div class="calc-expression" id="calcExpression"></div>
                    <div class="calc-result" id="calcResult">0</div>
                </div>
                
                <div class="calc-buttons">
                    <button class="calc-btn clear" data-action="clear">C</button>
                    <button class="calc-btn operator" data-action="sign">+/-</button>
                    <button class="calc-btn operator" data-action="percent">%</button>
                    <button class="calc-btn operator" data-operation="/">÷</button>
                    
                    <button class="calc-btn" data-number="7">7</button>
                    <button class="calc-btn" data-number="8">8</button>
                    <button class="calc-btn" data-number="9">9</button>
                    <button class="calc-btn operator" data-operation="*">×</button>
                    
                    <button class="calc-btn" data-number="4">4</button>
                    <button class="calc-btn" data-number="5">5</button>
                    <button class="calc-btn" data-number="6">6</button>
                    <button class="calc-btn operator" data-operation="-">−</button>
                    
                    <button class="calc-btn" data-number="1">1</button>
                    <button class="calc-btn" data-number="2">2</button>
                    <button class="calc-btn" data-number="3">3</button>
                    <button class="calc-btn operator" data-operation="+">+</button>
                    
                    <button class="calc-btn" data-number="0">0</button>
                    <button class="calc-btn" data-action="decimal">.</button>
                    <button class="calc-btn equals" data-action="equals">=</button>
                </div>
            </div>
        `;
        
        return container;
    }
    
    onMount() {
        // Number buttons
        this.queryAll('[data-number]').forEach(btn => {
            btn.addEventListener('click', () => this.inputNumber(btn.dataset.number));
        });
        
        // Operation buttons
        this.queryAll('[data-operation]').forEach(btn => {
            btn.addEventListener('click', () => this.setOperation(btn.dataset.operation));
        });
        
        // Action buttons
        const actions = {
            'clear': () => this.clear(),
            'decimal': () => this.inputDecimal(),
            'sign': () => this.toggleSign(),
            'percent': () => this.percent(),
            'equals': () => this.calculate()
        };
        
        this.queryAll('[data-action]').forEach(btn => {
            const action = actions[btn.dataset.action];
            if (action) {
                btn.addEventListener('click', action.bind(this));
            }
        });
        
        // Keyboard support
        document.addEventListener('keydown', this.handleKeyboard.bind(this));
    }
    
    inputNumber(num) {
        if (this.state.resetOnNextInput) {
            this.state.currentValue = num;
            this.state.resetOnNextInput = false;
        } else {
            this.state.currentValue = this.state.currentValue === '0' ? num : this.state.currentValue + num;
        }
        this.updateDisplay();
    }
    
    inputDecimal() {
        if (this.state.resetOnNextInput) {
            this.state.currentValue = '0.';
            this.state.resetOnNextInput = false;
        } else if (!this.state.currentValue.includes('.')) {
            this.state.currentValue += '.';
        }
        this.updateDisplay();
    }
    
    setOperation(op) {
        if (this.state.previousValue !== null) {
            this.calculate();
        }
        
        this.state.operation = op;
        this.state.previousValue = this.state.currentValue;
        this.state.resetOnNextInput = true;
        this.updateDisplay();
    }
    
    calculate() {
        if (this.state.operation === null || this.state.previousValue === null) {
            return;
        }
        
        const prev = parseFloat(this.state.previousValue);
        const current = parseFloat(this.state.currentValue);
        let result = 0;
        
        switch (this.state.operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                result = current !== 0 ? prev / current : 'Error';
                break;
        }
        
        if (result === 'Error') {
            this.state.currentValue = 'Error';
        } else {
            // Round to avoid floating point errors
            this.state.currentValue = Math.round(result * 100000000) / 100000000 + '';
        }
        
        this.state.operation = null;
        this.state.previousValue = null;
        this.state.resetOnNextInput = true;
        this.updateDisplay();
    }
    
    clear() {
        this.state.currentValue = '0';
        this.state.previousValue = null;
        this.state.operation = null;
        this.state.resetOnNextInput = false;
        this.updateDisplay();
    }
    
    toggleSign() {
        this.state.currentValue = this.state.currentValue.startsWith('-') 
            ? this.state.currentValue.slice(1) 
            : '-' + this.state.currentValue;
        this.updateDisplay();
    }
    
    percent() {
        this.state.currentValue = (parseFloat(this.state.currentValue) / 100) + '';
        this.updateDisplay();
    }
    
    updateDisplay() {
        const resultDisplay = this.query('#calcResult');
        const expressionDisplay = this.query('#calcExpression');
        
        if (resultDisplay) {
            resultDisplay.textContent = this.state.currentValue;
        }
        
        if (expressionDisplay) {
            let expression = '';
            if (this.state.previousValue !== null && this.state.operation) {
                const opSymbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
                expression = `${this.state.previousValue} ${opSymbols[this.state.operation]}`;
            }
            expressionDisplay.textContent = expression;
        }
    }
    
    handleKeyboard(e) {
        if (!this.element || !document.body.contains(this.element)) return;
        
        const key = e.key;
        
        if (key >= '0' && key <= '9') {
            this.inputNumber(key);
        } else if (key === '.') {
            this.inputDecimal();
        } else if (key === '+' || key === '-' || key === '*' || key === '/') {
            e.preventDefault();
            this.setOperation(key);
        } else if (key === 'Enter' || key === '=') {
            e.preventDefault();
            this.calculate();
        } else if (key === 'Escape' || key === 'c' || key === 'C') {
            this.clear();
        }
    }
}

// Export as global
window.Calculator = Calculator;
