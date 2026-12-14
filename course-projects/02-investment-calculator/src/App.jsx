import Header from './components/Header';
import UserInput from './components/UserInput';

export default function App() {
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

                <UserInput />
            </main>
        </>
    );
}