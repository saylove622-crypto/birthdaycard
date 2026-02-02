function PixelCake() {
    // 11x9 pixel art cake design
    // 0 = transparent, 1 = cream, 2 = pink frosting, 3 = candle, 4 = flame, 5 = cherry
    const cakeData = [
        [0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0],  // flame
        [0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0],  // candle
        [0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0],  // candle
        [0, 5, 0, 5, 0, 3, 0, 5, 0, 5, 0],  // cherries + candle
        [0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0],  // frosting top
        [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],  // cream layer
        [2, 2, 1, 1, 1, 1, 1, 1, 1, 2, 2],  // frosting detail
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],  // cream base
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],  // cake base
    ];

    const colors = {
        0: 'transparent',
        1: '#fff8dc',      // cream
        2: '#ff87ab',      // pink frosting
        3: '#87ceeb',      // candle (light blue)
        4: '#ffeb3b',      // flame (yellow)
        5: '#ff6b9d',      // cherry (bright pink)
    };

    return (
        <div className="pixel-cake">
            {cakeData.map((row, rowIndex) => (
                <div key={rowIndex} className="pixel-row">
                    {row.map((cell, cellIndex) => (
                        <div
                            key={cellIndex}
                            className="pixel"
                            style={{
                                backgroundColor: colors[cell],
                                boxShadow: cell === 4 ? '0 0 8px 2px rgba(255, 235, 59, 0.8)' : 'none',
                            }}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}

export default PixelCake;
