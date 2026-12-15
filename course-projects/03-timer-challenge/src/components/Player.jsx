import { useRef, useState } from 'react';

export default function Player() {
    const playerName = useRef(null);
    const [enteredPlayerName, setEnteredPlayerName] = useState('');

    function handleSaveName(event) {
        event.preventDefault();

        const name = playerName.current.value.trim();

        if (!name) {
            playerName.current.focus();
            return;
        }

        setEnteredPlayerName(name);
        playerName.current.value = '';
    }

    return (
        <section className="player">
            <div className="player-info">
                <span className="player-label">CURRENT PLAYER</span>

                <h2>{enteredPlayerName || 'Guest'}</h2>
            </div>

            <form className="player-form" onSubmit={handleSaveName}>
                <input
                    ref={playerName}
                    type="text"
                    placeholder="Enter your name"
                    aria-label="Player name"
                    maxLength={24}
                />

                <button type="submit">
                    Set name
                </button>
            </form>
        </section>
    );
}