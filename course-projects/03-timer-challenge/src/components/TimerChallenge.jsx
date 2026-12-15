export default function TimerChallenge({
    title,
    targetTime,
    level,
}) {
    return (
        <article className="challenge">
            <div className="challenge-header">
                <span className="challenge-level">
                    LEVEL {level}
                </span>

                <span className="challenge-status">
                    IDLE
                </span>
            </div>

            <h3>{title}</h3>

            <div className="challenge-time">
                {targetTime.toFixed(2).padStart(5, '0')}
                <span>SEC</span>
            </div>

            <p className="challenge-description">
                Stop the timer before the time runs out.
            </p>

            <button className="challenge-button" disabled>
                Start challenge
            </button>
        </article>
    );
}