import React from 'react';

export default function Workout({ title, description, time, onComplete }) {
    const timer = React.useRef(null);

    function handleStartWorkout() {
        clearTimeout(timer.current);

        timer.current = setTimeout(handleStopWorkout, time);
    }

    function handleStopWorkout() {
        clearTimeout(timer.current);
        timer.current = null;

        onComplete();
    }

    return (
        <article className="workout">
            <h3>{title}</h3>
            <p>{description}</p>
            <p>{time}</p>
            <p>
                <button onClick={handleStartWorkout}>Start</button>
                <button onClick={handleStopWorkout}>Stop</button>
            </p>
        </article>
    );
}