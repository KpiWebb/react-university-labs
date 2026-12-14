import React from 'react';

// don't change the Component name "App"
export default function App() {
    const [isActive, setIsActive] = React.useState(false);

    function handleToggleStyle() {
        setIsActive(prevState => !prevState);
    }

    return (
        <div>
            <p className={isActive ? 'active' : ''}>
                Style me!
            </p>
            <button onClick={handleToggleStyle}>
                Toggle style
            </button>
        </div>
    );
}
