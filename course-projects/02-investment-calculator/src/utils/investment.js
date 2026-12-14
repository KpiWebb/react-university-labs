export function calculateInvestmentResults({
    initialInvestment,
    annualInvestment,
    expectedReturn,
    duration,
}) {
    const annualData = [];
    let investmentValue = initialInvestment;

    for (let year = 1; year <= duration; year++) {
        const interest = investmentValue * (expectedReturn / 100);

        investmentValue += interest + annualInvestment;

        const investedCapital =
            initialInvestment + annualInvestment * year;

        annualData.push({
            year,
            interest,
            valueEndOfYear: investmentValue,
            annualInvestment,
            totalInterest: investmentValue - investedCapital,
            investedCapital,
        });
    }

    return annualData;
}

export const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});