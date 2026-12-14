import { useState } from 'react';

import Header from './components/Header';
import UserInput from './components/UserInput';

export default function App() {
    const [investment, setInvestment] = useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10,
    });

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
            </main>
        </>
    );
}