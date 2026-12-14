import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

import Header from './components/Header';
import Player from './components/Player';
import GameBoard from './components/GameBoard';
import GameOver from './components/GameOver';
import Log from './components/Log';

import {
    getActivePlayer,
    getGameBoard,
    getWinner,
} from './utils/game';

export default function App() {
    const [players, setPlayers] = useState({
        X: 'Player One',
        O: 'Player Two',
    });

    const [turns, setTurns] = useState([]);

    const activePlayer = getActivePlayer(turns);
    const board = getGameBoard(turns);
    const winner = getWinner(board);

    const isDraw = turns.length === 9 && !winner;
    const isGameOver = Boolean(winner) || isDraw;

    function handleSelectSquare(square) {
        setTurns((previousTurns) => {
            const currentBoard = getGameBoard(previousTurns);

            if (currentBoard[square] || getWinner(currentBoard)) {
                return previousTurns;
            }

            return [
                ...previousTurns,
                {
                    square,
                    player: getActivePlayer(previousTurns),
                },
            ];
        });
    }

    function handleChangeName(symbol, name) {
        setPlayers((previousPlayers) => ({
            ...previousPlayers,
            [symbol]: name,
        }));
    }

    function handleRestart() {
        setTurns([]);
    }

    return (
        <main className="app">
            <Header />

            <section className="players">
                {['X', 'O'].map((symbol) => (
                    <Player
                        key={symbol}
                        name={players[symbol]}
                        symbol={symbol}
                        isActive={
                            activePlayer === symbol && !isGameOver
                        }
                        onChangeName={handleChangeName}
                    />
                ))}
            </section>

            <GameBoard
                board={board}
                onSelectSquare={handleSelectSquare}
                winningCombination={winner?.combination}
                isGameOver={isGameOver}
            />

            {isGameOver ? (
                <GameOver
                    winner={winner ? players[winner.player] : null}
                    onRestart={handleRestart}
                />
            ) : (
                <div className="game-status">
                    <p aria-live="polite">
                        <span className={`status-dot symbol-${activePlayer}`} />
                        {players[activePlayer]}'s turn
                    </p>

                    <button
                        className="restart-button"
                        onClick={handleRestart}
                    >
                        <RotateCcw size={14} />
                        Restart game
                    </button>
                </div>
            )}

            <Log turns={turns} players={players} />

            <footer>
                Tic-tac-toe · React course project
            </footer>
        </main>
    );
}