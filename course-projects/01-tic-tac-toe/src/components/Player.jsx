import { useState } from 'react';
import { Pencil, Check } from 'lucide-react';

export default function Player({
    name,
    symbol,
    isActive,
    onChangeName,
}) {
    const [isEditing, setIsEditing] = useState(false);
    const [draftName, setDraftName] = useState(name);

    function handleSubmit(event) {
        event.preventDefault();

        const newName = draftName.trim();

        if (!newName) return;

        onChangeName(symbol, newName);
        setIsEditing(false);
    }

    function handleEdit() {
        setDraftName(name);
        setIsEditing(true);
    }

    return (
        <div className={`player ${isActive ? 'active' : ''}`}>
            <div className="player-info">
                <span className="player-label">
                    Player {symbol === 'X' ? '1' : '2'}
                </span>

                {isEditing ? (
                    <form
                        className="player-edit"
                        onSubmit={handleSubmit}
                    >
                        <input
                            value={draftName}
                            onChange={(event) =>
                                setDraftName(event.target.value)
                            }
                            maxLength={20}
                            aria-label="Player name"
                            autoFocus
                            required
                        />

                        <button
                            className="icon-button"
                            type="submit"
                            aria-label="Save name"
                        >
                            <Check size={15} />
                        </button>
                    </form>
                ) : (
                    <div className="player-name">
                        <span>{name}</span>

                        <button
                            className="icon-button"
                            onClick={handleEdit}
                            aria-label={`Edit ${name}`}
                        >
                            <Pencil size={13} />
                        </button>
                    </div>
                )}
            </div>

            <span className={`player-symbol symbol-${symbol}`}>
                {symbol}
            </span>
        </div>
    );
}