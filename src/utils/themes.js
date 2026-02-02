// Theme configurations
export const themes = {
    retro: {
        id: 'retro',
        name: '레트로',
        background: 'linear-gradient(180deg, #2a1a4a 0%, #1a0a3a 50%, #3a2a5a 100%)',
        gridColor: 'rgba(255, 0, 255, 0.05)',
        cardBg: 'linear-gradient(180deg, #fff8dc 0%, #f5e6c8 100%)',
        cardBorder: '#cd853f',
        textColor: '#8b4513',
        accentColor: '#ff6b9d',
        titleColor: '#ffeb3b',
        starColor: '#ffffff',
    },
    pastel: {
        id: 'pastel',
        name: '파스텔',
        background: 'linear-gradient(180deg, #ffeef8 0%, #e8f4ff 50%, #fff0f5 100%)',
        gridColor: 'rgba(255, 182, 193, 0.15)',
        cardBg: 'linear-gradient(180deg, #ffffff 0%, #fff5f8 100%)',
        cardBorder: '#ffb6c1',
        textColor: '#d4739d',
        accentColor: '#ff85a2',
        titleColor: '#ff69b4',
        starColor: '#ffb6c1',
    },
    mono: {
        id: 'mono',
        name: '모노톤',
        background: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)',
        gridColor: 'rgba(255, 255, 255, 0.03)',
        cardBg: 'linear-gradient(180deg, #f5f5f5 0%, #e8e8e8 100%)',
        cardBorder: '#333333',
        textColor: '#333333',
        accentColor: '#666666',
        titleColor: '#ffffff',
        starColor: '#888888',
    },
};

export const getTheme = (themeId) => themes[themeId] || themes.retro;
