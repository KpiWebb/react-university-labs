import { useState } from 'react';

import Header from './components/Header';
import UserInput from './components/UserInput';
import Results from './components/Results';

export default function App() {
    const [investment, setInvestment] = useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10,
    });

    const isValid =
        Object.values(investment).every(Number.isFinite) &&
        investment.initialInvestment >= 0 &&
        investment.annualInvestment >= 0 &&
        investment.expectedReturn >= -100 &&
        investment.expectedReturn <= 100 &&
        Number.isInteger(investment.duration) &&
        investment.duration >= 1 &&
        investment.duration <= 100;

    function handleInputChange(inputName, newValue) {
        setInvestment((prevInvestment) => ({
            ...prevInvestment,
            [inputName]: newValue,
        }));
    }

    return (
        <>
            <Header />

            <main className="container">
                <section className="intro">
                    <h2>Investment parameters</h2>
                    <p>
                        Enter your investment details to calculate
                        the future value of your savings.
                    </p>
                </section>

                <UserInput
                    investment={investment}
                    onChange={handleInputChange}
                />

                {isValid ? (
                    <Results investment={investment} />
                ) : (
                    <p className="validation-message">
                        Please enter valid investment parameters.
                    </p>
                )}
            </main>
        </>
    );
}