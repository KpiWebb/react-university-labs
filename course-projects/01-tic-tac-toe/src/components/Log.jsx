export default function Log({ turns, players }) {
    return (
        <section className="game-log">
            <div className="log-header">
                <h2>Move history</h2>
                <span>{turns.length} / 9 moves</span>
            </div>

            {turns.length === 0 ? (
                <p className="empty-log">
                    No moves yet. Make your first move!
                </p>
            ) : (
                <ol>
                    {turns.map((turn, index) => (
                        <li key={index}>
                            <span className={`symbol-${turn.player}`}>
                                {turn.player}
                            </span>

                            <span>{players[turn.player]}</span>

                            <span className="move-position">
                                Row {Math.floor(turn.square / 3) + 1},
                                Col {(turn.square % 3) + 1}
                            </span>
                        </li>
                    ))}
                </ol>
            )}
        </section>
    );
}