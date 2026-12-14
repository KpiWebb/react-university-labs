import { RotateCcw } from 'lucide-react';

export default function GameOver({ winner, onRestart }) {
    return (
        <section className="game-over" aria-live="polite">
            <div>
                <h2>{winner ? `${winner} wins!` : "It's a draw!"}</h2>

                <p>
                    {winner
                        ? 'Congratulations on your victory.'
                        : 'Neither player won this round.'}
                </p>
            </div>

            <button
                className="restart-button"
                onClick={onRestart}
            >
                <RotateCcw size={15} />
                Play again
            </button>
        </section>
    );
}