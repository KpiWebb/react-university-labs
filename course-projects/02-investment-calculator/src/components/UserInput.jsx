export default function UserInput() {
    return (
        <section className="user-input">
            <div className="input-group">
                <label htmlFor="initial-investment">
                    Initial investment ($)
                </label>
                <input
                    id="initial-investment"
                    type="number"
                    defaultValue={10000}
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
                    type="number"
                    defaultValue={1200}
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
                    type="number"
                    defaultValue={6}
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
                    type="number"
                    defaultValue={10}
                    min={1}
                    step={1}
                />
                <small>Your investment period.</small>
            </div>
        </section>
    );
}