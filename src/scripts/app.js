import { CREDIT_CONFIG } from './constants.js';
import { calculate } from './calculator.js';
import { getCalculatorElements } from './dom.js';
import { validateCreditForm } from './validation.js';

const elements = getCalculatorElements();

function initializeFormControls() {
    elements.amountInput.min = String(CREDIT_CONFIG.minAmount);
    elements.amountInput.max = String(CREDIT_CONFIG.maxAmount);
    elements.amountInput.step = String(CREDIT_CONFIG.amountStep);
    elements.amountInput.value = String(CREDIT_CONFIG.defaultAmount);

    elements.amountRange.min = String(CREDIT_CONFIG.minAmount);
    elements.amountRange.max = String(CREDIT_CONFIG.maxAmount);
    elements.amountRange.step = String(CREDIT_CONFIG.amountStep);
    elements.amountRange.value = String(CREDIT_CONFIG.defaultAmount);

    elements.periodInput.min = String(CREDIT_CONFIG.minPeriod);
    elements.periodInput.max = String(CREDIT_CONFIG.maxPeriod);
    elements.periodInput.step = String(CREDIT_CONFIG.periodStep);
    elements.periodInput.value = String(CREDIT_CONFIG.defaultPeriod);

    elements.periodRange.min = String(CREDIT_CONFIG.minPeriod);
    elements.periodRange.max = String(CREDIT_CONFIG.maxPeriod);
    elements.periodRange.step = String(CREDIT_CONFIG.periodStep);
    elements.periodRange.value = String(CREDIT_CONFIG.defaultPeriod);

    elements.amountHint.textContent = `від ${formatNumber(CREDIT_CONFIG.minAmount)} до ${formatNumber(CREDIT_CONFIG.maxAmount)} грн`;
    elements.periodHint.textContent = `від ${CREDIT_CONFIG.minPeriod} до ${CREDIT_CONFIG.maxPeriod} днів`;
}

function formatNumber(value) {
    return new Intl.NumberFormat('uk-UA').format(value);
}

function formatCurrency(value) {
    return `${value.toFixed(2)} грн`;
}

function getFormValues() {
    return {
        amount: elements.amountInput.value,
        period: elements.periodInput.value,
    };
}

function renderErrors(validation) {
    elements.amountError.textContent = validation.amount.message;
    elements.periodError.textContent = validation.period.message;
}

function renderResult(result) {
    elements.dailyRepaymentOutput.textContent = formatCurrency(result.dailyRepayment);
    elements.totalRepaymentOutput.textContent = formatCurrency(result.totalRepayment);
}

function updateCalculator() {
    const { amount, period } = getFormValues();
    const validation = validateCreditForm(amount, period);

    renderErrors(validation);
    renderSubmitState(validation);

    if (!validation.isValid) {
        elements.dailyRepaymentOutput.textContent = '0 грн';
        elements.totalRepaymentOutput.textContent = '0 грн';
        return;
    }

    const result = calculate(
        validation.amount.value,
        validation.period.value
    );
    renderResult(result);
}

function syncRangeWithInput(input, range) {
    const value = Number(input.value);
    const min = Number(range.min);
    const max = Number(range.max);

    if (!Number.isFinite(value)) {
        return;
    }

    if (value < min || value > max) {
        return;
    }

    range.value = input.value;
}

function syncInputWithRange(input, range) {
    input.value = range.value;
}

function renderSubmitState(validation) {
    elements.submitButton.disabled = !validation.isValid;
}

elements.amountInput.addEventListener('input', () => {
    syncRangeWithInput(elements.amountInput, elements.amountRange);
    updateCalculator();
});

elements.amountRange.addEventListener('input', () => {
    syncInputWithRange(elements.amountInput, elements.amountRange);
    updateCalculator();
});

elements.periodInput.addEventListener('input', () => {
    syncRangeWithInput(elements.periodInput, elements.periodRange);
    updateCalculator();
});

elements.periodRange.addEventListener('input', () => {
    syncInputWithRange(elements.periodInput, elements.periodRange);
    updateCalculator();
});

elements.form.addEventListener('submit', (event) => {
    event.preventDefault();
    updateCalculator();
});

initializeFormControls();
updateCalculator();