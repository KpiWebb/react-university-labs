import { useState } from 'react';

import Header from './components/Header';
import UserInput from './components/UserInput';
import Results from './components/Results';

import { validateInvestment } from './utils/validation';

export default function App() {
    const [investment, setInvestment] = useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10,
    });

    const errors = validateInvestment(investment);
    const isValid = Object.keys(errors).length === 0;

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
                    errors={errors}
                />

                {isValid ? (
                    <Results investment={investment} />
                ) : (
                    <p
                        className="validation-message"
                        role="status"
                    >
                        Correct the highlighted fields to view
                        your investment projection.
                    </p>
                )}
            </main>
        </>
    );
}