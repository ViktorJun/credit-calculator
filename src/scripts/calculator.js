import {CREDIT_CONFIG} from "./constants.js";

const CENTS_IN_CURRENCY_UNIT = 100;
const ROUNDING_EPSILON = 1e-8;

function roundUpToCents(value) {
    return Math.ceil(value * CENTS_IN_CURRENCY_UNIT - ROUNDING_EPSILON) / CENTS_IN_CURRENCY_UNIT;
}

export function calculate(amount, period) {
    const dailyInterestRate = CREDIT_CONFIG.dailyInterestRate / 100;

    const rawDailyRepayment =
        (amount + amount * dailyInterestRate * period) / period;

    const dailyRepayment = roundUpToCents(rawDailyRepayment);
    const totalRepayment = roundUpToCents(dailyRepayment * period);

    return {
        dailyRepayment,
        totalRepayment,
    };
}