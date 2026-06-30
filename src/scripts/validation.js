import { CREDIT_CONFIG } from './constants.js';

export function validateAmount(amount) {
    const normalizedAmount = String(amount).trim();
    const amountValue = Number(normalizedAmount);
    if (!normalizedAmount) {
        return {
            isValid: false,
            message: 'Введіть суму кредиту',
        };
    }
    if (!Number.isFinite(amountValue)) {
        return {
            isValid: false,
            message: 'Некоректне введення числа',
        };
    }
    if (amountValue < CREDIT_CONFIG.minAmount) {
        return {
            isValid: false,
            message: `Мінімальне значення ${CREDIT_CONFIG.minAmount} грн`,
        }
    }
    if (amountValue > CREDIT_CONFIG.maxAmount) {
        return {
            isValid: false,
            message: `Максимальне значення ${CREDIT_CONFIG.maxAmount} грн`,
        }
    }
    return {
        isValid: true,
        message: '',
        value: amountValue
    };
}

export function validatePeriod(period) {
    const normalizedPeriod = String(period).trim();
    const periodValue = Number(normalizedPeriod);
    if (!normalizedPeriod) {
        return {
            isValid: false,
            message: 'Введіть період',
        };
    }
    if (!Number.isInteger(periodValue)) {
        return {
            isValid: false,
            message: 'Введіть ціле число днів',
        };
    }
    if (periodValue < CREDIT_CONFIG.minPeriod) {
        return {
            isValid: false,
            message: `Мінімальний період ${CREDIT_CONFIG.minPeriod} днів`,
        }
    }
    if (periodValue > CREDIT_CONFIG.maxPeriod) {
        return {
            isValid: false,
            message: `Максимальний період ${CREDIT_CONFIG.maxPeriod} днів`,
        }
    }
    return {
        isValid: true,
        message: '',
        value: periodValue
    };
}

export function validateCreditForm(amount, period) {
    const amountValidation = validateAmount(amount);
    const periodValidation = validatePeriod(period);

    return {
        isValid: amountValidation.isValid && periodValidation.isValid,
        amount: amountValidation,
        period: periodValidation,
    };
}