export default function GameBoard({
    board,
    onSelectSquare,
    winningCombination = [],
    isGameOver,
}) {
    return (
        <div className="game-board" aria-label="Game board">
            {board.map((symbol, index) => (
                <button
                    key={index}
                    className={[
                        'square',
                        symbol ? `symbol-${symbol}` : '',
                        winningCombination.includes(index)
                            ? 'winning-square'
                            : '',
                    ].join(' ')}
                    disabled={Boolean(symbol) || isGameOver}
                    onClick={() => onSelectSquare(index)}
                    aria-label={
                        `Row ${Math.floor(index / 3) + 1}, ` +
                        `column ${(index % 3) + 1}: ` +
                        (symbol || 'empty')
                    }
                >
                    {symbol}
                </button>
            ))}
        </div>
    );
}