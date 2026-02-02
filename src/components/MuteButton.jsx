import { useState } from 'react';
import './MuteButton.css';

function MuteButton({ isMuted, onToggle }) {
    return (
        <button
            className="mute-button"
            onClick={onToggle}
            aria-label={isMuted ? '소리 켜기' : '소리 끄기'}
            title={isMuted ? '소리 켜기' : '소리 끄기'}
        >
            {isMuted ? '🔇' : '🔊'}
        </button>
    );
}

export default MuteButton;
