import { themes } from '../utils/themes';
import './ThemeSelector.css';

function ThemeSelector({ currentTheme, onThemeChange }) {
    return (
        <div className="theme-selector">
            {Object.values(themes).map((theme) => (
                <button
                    key={theme.id}
                    className={`theme-button ${currentTheme === theme.id ? 'active' : ''}`}
                    onClick={() => onThemeChange(theme.id)}
                    style={{
                        background: theme.background,
                        borderColor: theme.cardBorder,
                    }}
                    aria-label={`${theme.name} 테마`}
                    title={theme.name}
                >
                    <span className="theme-dot" style={{ background: theme.accentColor }} />
                </button>
            ))}
        </div>
    );
}

export default ThemeSelector;
