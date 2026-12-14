export default function UserInput({ investment, onChange }) {
    function handleChange(event) {
        const { name, value } = event.target;

        onChange(name, value === '' ? '' : Number(value));
    }

    return (
        <section className="user-input">
            <div className="input-group">
                <label htmlFor="initial-investment">
                    Initial investment ($)
                </label>
                <input
                    id="initial-investment"
                    name="initialInvestment"
                    type="number"
                    value={investment.initialInvestment}
                    onChange={handleChange}
                    min={0}
                />
                <small>The amount you start with.</small>
            </div>

            <div className="input-group">
                <label htmlFor="annual-investment">
                    Annual investment ($)
                </label>
                <input
                    id="annual-investment"
                    name="annualInvestment"
                    type="number"
                    value={investment.annualInvestment}
                    onChange={handleChange}
                    min={0}
                />
                <small>Your yearly contribution.</small>
            </div>

            <div className="input-group">
                <label htmlFor="expected-return">
                    Expected return (%)
                </label>
                <input
                    id="expected-return"
                    name="expectedReturn"
                    type="number"
                    value={investment.expectedReturn}
                    onChange={handleChange}
                    step={0.1}
                />
                <small>Estimated annual interest rate.</small>
            </div>

            <div className="input-group">
                <label htmlFor="duration">
                    Duration (years)
                </label>
                <input
                    id="duration"
                    name="duration"
                    type="number"
                    value={investment.duration}
                    onChange={handleChange}
                    min={1}
                    step={1}
                />
                <small>Your investment period.</small>
            </div>
        </section>
    );
}