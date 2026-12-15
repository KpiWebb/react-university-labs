import Header from './components/Header';
import Player from './components/Player';

export default function App() {
    return (
        <main className="container">
            <Header />

            <Player />

            <section className="game-section">
                <div className="section-heading">
                    <h2>Challenges</h2>
                    <span>04 LEVELS</span>
                </div>

                <p className="section-description">
                    Select a challenge and test your sense of time.
                </p>
            </section>

            <footer className="footer">
                <span className="status-dot"></span>
                READY TO START
            </footer>
        </main>
    );
}