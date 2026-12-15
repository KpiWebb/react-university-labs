import Header from './components/Header';
import Player from './components/Player';
import TimerChallenge from './components/TimerChallenge';

const CHALLENGES = [
    {
        id: '01',
        title: 'Easy',
        targetTime: 1,
    },
    {
        id: '02',
        title: 'Medium',
        targetTime: 5,
    },
    {
        id: '03',
        title: 'Hard',
        targetTime: 10,
    },
    {
        id: '04',
        title: 'Expert',
        targetTime: 15,
    },
];

export default function App() {
    return (
        <main className="container">
            <Header />

            <Player />

            <section className="game-section">
                <div className="section-heading">
                    <h2>Challenges</h2>
                    <span>
                        {String(CHALLENGES.length).padStart(2, '0')}
                        {' '}LEVELS
                    </span>
                </div>

                <p className="section-description">
                    Select a challenge and test your sense of time.
                </p>

                <div className="challenges-grid">
                    {CHALLENGES.map((challenge) => (
                        <TimerChallenge
                            key={challenge.id}
                            level={challenge.id}
                            title={challenge.title}
                            targetTime={challenge.targetTime}
                        />
                    ))}
                </div>
            </section>

            <footer className="footer">
                <span className="status-dot"></span>
                READY TO START
            </footer>
        </main>
    );
}