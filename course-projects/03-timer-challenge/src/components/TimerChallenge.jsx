import { useEffect, useRef, useState } from 'react';

import ResultModal from './ResultModal';

export default function TimerChallenge({
    title,
    targetTime,
    level,
}) {
    const timer = useRef(null);
    const startTime = useRef(null);
    const dialog = useRef(null);

    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        return () => {
            clearTimeout(timer.current);
        };
    }, []);

    function handleStart() {
        if (timer.current !== null) {
            return;
        }

        setIsRunning(true);

        startTime.current = performance.now();

        timer.current = setTimeout(() => {
            timer.current = null;

            setIsRunning(false);

            dialog.current.open({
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

        dialog.current.open({
            lost,
            remainingTime,
            score,
        });
    }

    return (
        <>
            <ResultModal
                ref={dialog}
                targetTime={targetTime}
                title={title}
            />

            <article
                className={`challenge ${
                    isRunning ? 'challenge-running' : ''
                }`}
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
            </article>
        </>
    );
}