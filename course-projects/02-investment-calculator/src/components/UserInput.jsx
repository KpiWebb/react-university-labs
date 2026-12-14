import Input from './Input';

export default function UserInput({
    investment,
    onChange,
    errors,
}) {
    function handleChange(event) {
        const { name, value } = event.target;

        onChange(name, value === '' ? '' : Number(value));
    }

    return (
        <section className="user-input">
            <Input
                id="initial-investment"
                name="initialInvestment"
                label="Initial investment ($)"
                description="The amount you start with."
                type="number"
                value={investment.initialInvestment}
                onChange={handleChange}
                error={errors.initialInvestment}
                min={0}
                step={0.01}
            />

            <Input
                id="annual-investment"
                name="annualInvestment"
                label="Annual investment ($)"
                description="Your yearly contribution."
                type="number"
                value={investment.annualInvestment}
                onChange={handleChange}
                error={errors.annualInvestment}
                min={0}
                step={0.01}
            />

            <Input
                id="expected-return"
                name="expectedReturn"
                label="Expected return (%)"
                description="Estimated annual interest rate."
                type="number"
                value={investment.expectedReturn}
                onChange={handleChange}
                error={errors.expectedReturn}
                min={-100}
                max={100}
                step={0.1}
            />

            <Input
                id="duration"
                name="duration"
                label="Duration (years)"
                description="Your investment period."
                type="number"
                value={investment.duration}
                onChange={handleChange}
                error={errors.duration}
                min={1}
                max={100}
                step={1}
            />
        </section>
    );
}