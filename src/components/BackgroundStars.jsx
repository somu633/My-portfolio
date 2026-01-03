import React from 'react';

const BackgroundStars = () => {
    const stars = Array.from({ length: 50 }); 

    return (
        <div className="stars-container">
            {stars.map((_, i) => (
                <div
                    key={i}
                    className="star"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        width: `${Math.random() * 3}px`,
                        height: `${Math.random() * 3}px`,
                        '--duration': `${2 + Math.random() * 4}s`,
                    }}
                />
            ))}
        </div>
    );
};

export default BackgroundStars;