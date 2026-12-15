import { useEffect, useRef, useState } from 'react';

export default function TimerChallenge({
    title,
    targetTime,
    level,
}) {
    const timer = useRef(null);
    const startTime = useRef(null);

    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        return () => {
            clearTimeout(timer.current);
        };
    }, []);

    function handleStart() {
        if (timer.current !== null) {
            return;
        }

        setResult(null);
        setIsRunning(true);

        startTime.current = performance.now();

        timer.current = setTimeout(() => {
            timer.current = null;

            setIsRunning(false);

            setResult({
                lost: true,
                remainingTime: 0,
                score: 0,
            });
        }, targetTime * 1000);
    }

    function handleStop() {
        if (timer.current === null) {
            return;
        }

        clearTimeout(timer.current);
        timer.current = null;

        const elapsedTime =
            (performance.now() - startTime.current) / 1000;

        const remainingTime = Math.max(
            0,
            targetTime - elapsedTime
        );

        const lost = elapsedTime >= targetTime;

        const score = lost
            ? 0
            : Math.round((elapsedTime / targetTime) * 100);

        setIsRunning(false);

        setResult({
            lost,
            remainingTime,
            score,
        });
    }

    return (
        <article
            className={`challenge ${isRunning ? 'challenge-running' : ''}`}
        >
            <div className="challenge-header">
                <span className="challenge-level">
                    LEVEL {level}
                </span>

                <span
                    className={`challenge-status ${
                        isRunning ? 'status-running' : ''
                    }`}
                >
                    {isRunning ? 'RUNNING' : 'IDLE'}
                </span>
            </div>

            <h3>{title}</h3>

            <div className="challenge-time">
                {isRunning
                    ? '--.--'
                    : targetTime.toFixed(2).padStart(5, '0')}

                <span>SEC</span>
            </div>

            <p className="challenge-description">
                {isRunning
                    ? 'Timer is running. Trust your instincts.'
                    : 'Stop the timer before the time runs out.'}
            </p>

            <button
                className="challenge-button"
                onClick={isRunning ? handleStop : handleStart}
            >
                {isRunning
                    ? 'Stop challenge'
                    : 'Start challenge'}
            </button>

            {result && (
                <div
                    className={`challenge-result ${
                        result.lost ? 'result-lost' : 'result-success'
                    }`}
                    role="status"
                >
                    <strong>
                        {result.lost ? 'Time is up!' : 'Challenge completed'}
                    </strong>

                    <span>Score: {result.score} / 100</span>

                    <span>
                        Time remaining: {result.remainingTime.toFixed(3)}s
                    </span>
                </div>
            )}
        </article>
    );
}