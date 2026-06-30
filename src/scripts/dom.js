function getElement(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        throw new Error(`Element with selector "${selector}" was not found`);
    }
    return element;
}

export function getCalculatorElements() {
    return {
        form: getElement('[data-js="calculator-form"]'),

        amountInput: getElement('[data-js="loan-amount-input"]'),
        amountRange: getElement('[data-js="loan-amount-range"]'),
        amountError: getElement('[data-js="loan-amount-error"]'),
        amountHint: getElement('[data-js="loan-amount-hint"]'),

        periodInput: getElement('[data-js="repayment-period-input"]'),
        periodRange: getElement('[data-js="repayment-period-range"]'),
        periodError: getElement('[data-js="repayment-period-error"]'),
        periodHint: getElement('[data-js="repayment-period-hint"]'),

        dailyRepaymentOutput: getElement('[data-js="daily-repayment-output"]'),
        totalRepaymentOutput: getElement('[data-js="total-repayment-output"]'),

        submitButton: getElement('[data-js="submit-button"]'),
    };
}