import {
    calculateInvestmentResults,
    formatter,
} from '../utils/investment';

export default function Results({ investment }) {
    const results = calculateInvestmentResults(investment);

    return (
        <section className="results">
            <div className="results-header">
                <h2>Investment projection</h2>
                <p>
                    Estimated investment growth over time.
                </p>
            </div>

            <div className="table-wrapper">
                <table className="results-table">
                    <thead>
                        <tr>
                            <th>Year</th>
                            <th>Investment value</th>
                            <th>Interest (year)</th>
                            <th>Total interest</th>
                            <th>Invested capital</th>
                        </tr>
                    </thead>

                    <tbody>
                        {results.map((yearData) => (
                            <tr key={yearData.year}>
                                <td>{yearData.year}</td>
                                <td>
                                    {formatter.format(
                                        yearData.valueEndOfYear
                                    )}
                                </td>
                                <td>
                                    {formatter.format(
                                        yearData.interest
                                    )}
                                </td>
                                <td>
                                    {formatter.format(
                                        yearData.totalInterest
                                    )}
                                </td>
                                <td>
                                    {formatter.format(
                                        yearData.investedCapital
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <p className="results-note">
                This projection assumes a constant annual return
                and does not account for taxes or fees.
            </p>
        </section>
    );
}