/**
 * Unit Converter Tool Component
 * Convert between various units (length, weight, temperature, etc.)
 */

class UnitConverter extends ToolComponent {
    constructor() {
        super('Unit Converter', 'Convert between different units of measurement', '📏');
        
        this.conversions = {
            length: {
                name: 'Length',
                units: {
                    meter: { name: 'Meter', factor: 1 },
                    kilometer: { name: 'Kilometer', factor: 0.001 },
                    centimeter: { name: 'Centimeter', factor: 100 },
                    millimeter: { name: 'Millimeter', factor: 1000 },
                    mile: { name: 'Mile', factor: 0.000621371 },
                    yard: { name: 'Yard', factor: 1.09361 },
                    foot: { name: 'Foot', factor: 3.28084 },
                    inch: { name: 'Inch', factor: 39.3701 }
                }
            },
            weight: {
                name: 'Weight',
                units: {
                    kilogram: { name: 'Kilogram', factor: 1 },
                    gram: { name: 'Gram', factor: 1000 },
                    milligram: { name: 'Milligram', factor: 1000000 },
                    pound: { name: 'Pound', factor: 2.20462 },
                    ounce: { name: 'Ounce', factor: 35.274 },
                    ton: { name: 'Metric Ton', factor: 0.001 }
                }
            },
            temperature: {
                name: 'Temperature',
                units: {
                    celsius: { name: 'Celsius' },
                    fahrenheit: { name: 'Fahrenheit' },
                    kelvin: { name: 'Kelvin' }
                }
            },
            volume: {
                name: 'Volume',
                units: {
                    liter: { name: 'Liter', factor: 1 },
                    milliliter: { name: 'Milliliter', factor: 1000 },
                    gallon: { name: 'Gallon (US)', factor: 0.264172 },
                    quart: { name: 'Quart (US)', factor: 1.05669 },
                    pint: { name: 'Pint (US)', factor: 2.11338 },
                    cup: { name: 'Cup (US)', factor: 4.22675 },
                    tablespoon: { name: 'Tablespoon', factor: 67.628 },
                    teaspoon: { name: 'Teaspoon', factor: 202.884 }
                }
            },
            area: {
                name: 'Area',
                units: {
                    'square-meter': { name: 'Square Meter', factor: 1 },
                    'square-kilometer': { name: 'Square Kilometer', factor: 0.000001 },
                    'square-mile': { name: 'Square Mile', factor: 3.861e-7 },
                    'square-yard': { name: 'Square Yard', factor: 1.19599 },
                    'square-foot': { name: 'Square Foot', factor: 10.7639 },
                    hectare: { name: 'Hectare', factor: 0.0001 },
                    acre: { name: 'Acre', factor: 0.000247105 }
                }
            }
        };
        
        this.state = {
            category: 'length',
            fromUnit: 'meter',
            toUnit: 'kilometer',
            inputValue: 1
        };
    }
    
    render() {
        const container = this.createToolContainer();
        const toolContent = container.querySelector('.tool-content');
        
        toolContent.innerHTML = `
            <div class="form-group">
                <label class="form-label" for="categorySelect">Category</label>
                <select class="form-select" id="categorySelect">
                    ${Object.entries(this.conversions).map(([key, category]) => 
                        `<option value="${key}">${category.name}</option>`
                    ).join('')}
                </select>
            </div>
            
            <div class="form-group">
                <label class="form-label" for="inputValue">Value</label>
                <input 
                    type="number" 
                    class="form-input" 
                    id="inputValue" 
                    value="1" 
                    step="any"
                    placeholder="Enter value to convert"
                />
            </div>
            
            <div class="form-group">
                <label class="form-label" for="fromUnit">From</label>
                <select class="form-select" id="fromUnit">
                    ${this.getUnitOptions('length')}
                </select>
            </div>
            
            <div class="form-group">
                <label class="form-label" for="toUnit">To</label>
                <select class="form-select" id="toUnit">
                    ${this.getUnitOptions('length')}
                </select>
            </div>
            
            <div class="btn-group">
                <button class="btn btn-primary" id="convertBtn">Convert</button>
                <button class="btn btn-secondary" id="swapBtn">⇄ Swap</button>
            </div>
        `;
        
        return container;
    }
    
    onMount() {
        // Event listeners
        this.query('#categorySelect').addEventListener('change', (e) => {
            this.state.category = e.target.value;
            this.updateUnitSelects();
        });
        
        this.query('#inputValue').addEventListener('input', (e) => {
            this.state.inputValue = parseFloat(e.target.value) || 0;
        });
        
        this.query('#fromUnit').addEventListener('change', (e) => {
            this.state.fromUnit = e.target.value;
        });
        
        this.query('#toUnit').addEventListener('change', (e) => {
            this.state.toUnit = e.target.value;
        });
        
        this.query('#convertBtn').addEventListener('click', () => this.convert());
        this.query('#swapBtn').addEventListener('click', () => this.swapUnits());
        
        // Auto-convert on input change
        this.query('#inputValue').addEventListener('input', () => this.convert());
        
        // Initial conversion
        this.convert();
    }
    
    getUnitOptions(category) {
        const units = this.conversions[category].units;
        return Object.entries(units)
            .map(([key, unit]) => `<option value="${key}">${unit.name}</option>`)
            .join('');
    }
    
    updateUnitSelects() {
        const fromSelect = this.query('#fromUnit');
        const toSelect = this.query('#toUnit');
        
        const options = this.getUnitOptions(this.state.category);
        fromSelect.innerHTML = options;
        toSelect.innerHTML = options;
        
        // Update state with first two units
        const units = Object.keys(this.conversions[this.state.category].units);
        this.state.fromUnit = units[0];
        this.state.toUnit = units[1] || units[0];
        
        fromSelect.value = this.state.fromUnit;
        toSelect.value = this.state.toUnit;
        
        this.convert();
    }
    
    convert() {
        const { category, fromUnit, toUnit, inputValue } = this.state;
        
        if (isNaN(inputValue)) {
            this.showError('Please enter a valid number');
            return;
        }
        
        let result;
        
        if (category === 'temperature') {
            result = this.convertTemperature(inputValue, fromUnit, toUnit);
        } else {
            const categoryData = this.conversions[category];
            const fromFactor = categoryData.units[fromUnit].factor;
            const toFactor = categoryData.units[toUnit].factor;
            
            // Convert to base unit, then to target unit
            result = (inputValue / fromFactor) * toFactor;
        }
        
        // Format result
        const formattedResult = this.formatNumber(result);
        const fromUnitName = this.conversions[category].units[fromUnit].name;
        const toUnitName = this.conversions[category].units[toUnit].name;
        
        this.showResult(
            'Result',
            `${this.formatNumber(inputValue)} ${fromUnitName} = ${formattedResult} ${toUnitName}`
        );
    }
    
    convertTemperature(value, from, to) {
        // Convert to Celsius first
        let celsius;
        switch (from) {
            case 'celsius':
                celsius = value;
                break;
            case 'fahrenheit':
                celsius = (value - 32) * 5/9;
                break;
            case 'kelvin':
                celsius = value - 273.15;
                break;
        }
        
        // Convert from Celsius to target
        switch (to) {
            case 'celsius':
                return celsius;
            case 'fahrenheit':
                return celsius * 9/5 + 32;
            case 'kelvin':
                return celsius + 273.15;
        }
    }
    
    swapUnits() {
        const temp = this.state.fromUnit;
        this.state.fromUnit = this.state.toUnit;
        this.state.toUnit = temp;
        
        this.query('#fromUnit').value = this.state.fromUnit;
        this.query('#toUnit').value = this.state.toUnit;
        
        this.convert();
    }
    
    formatNumber(num) {
        if (Math.abs(num) < 0.000001 && num !== 0) {
            return num.toExponential(6);
        }
        return Math.round(num * 1000000) / 1000000;
    }
}

// Export as global
window.UnitConverter = UnitConverter;
