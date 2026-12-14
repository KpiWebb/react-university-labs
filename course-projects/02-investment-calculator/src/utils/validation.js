export function validateInvestment(investment) {
    const errors = {};

    const {
        initialInvestment,
        annualInvestment,
        expectedReturn,
        duration,
    } = investment;

    if (!Number.isFinite(initialInvestment) || initialInvestment < 0) {
        errors.initialInvestment = 'Enter a non-negative amount.';
    }

    if (!Number.isFinite(annualInvestment) || annualInvestment < 0) {
        errors.annualInvestment = 'Enter a non-negative contribution.';
    }

    if (
        !Number.isFinite(expectedReturn) ||
        expectedReturn < -100 ||
        expectedReturn > 100
    ) {
        errors.expectedReturn = 'Enter a rate between -100% and 100%.';
    }

    if (
        !Number.isInteger(duration) ||
        duration < 1 ||
        duration > 100
    ) {
        errors.duration = 'Enter a whole number between 1 and 100.';
    }

    return errors;
}