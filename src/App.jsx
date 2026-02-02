import { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import './App.css';
import Stars from './components/Stars';
import BirthdayCard from './components/BirthdayCard';
import ParticleCanvas from './components/ParticleCanvas';
import Toast from './components/Toast';
import MuteButton from './components/MuteButton';
import ThemeSelector from './components/ThemeSelector';
import { getNameFromUrl } from './utils/share';
import { soundManager } from './utils/sound';
import { getTheme } from './utils/themes';

function App() {
  const [recipientName, setRecipientName] = useState('');
  const [cardOpened, setCardOpened] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isMuted, setIsMuted] = useState(true);
  const [currentTheme, setCurrentTheme] = useState('retro');
  const particleRef = useRef(null);
  const cardRef = useRef(null);

  const theme = getTheme(currentTheme);

  useEffect(() => {
    const nameFromUrl = getNameFromUrl();
    if (nameFromUrl) {
      setRecipientName(nameFromUrl);
    }
  }, []);

  // Apply theme to body
  useEffect(() => {
    document.body.style.background = theme.background;
  }, [theme]);

  const handleCardOpen = () => {
    setCardOpened(true);
    soundManager.playOpenSound();

    if (particleRef.current) {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      particleRef.current.triggerExplosion(centerX, centerY);
    }
  };

  const handleCardClose = () => {
    setCardOpened(false);
  };

  const handleShare = () => {
    setToastMessage('링크가 복사되었습니다!');
    setShowToast(true);
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale: 2,
      });

      const link = document.createElement('a');
      link.download = 'birthday-card.png';
      link.href = canvas.toDataURL('image/png');
      link.click();

      setToastMessage('이미지가 저장되었습니다!');
      setShowToast(true);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const handleToastClose = () => {
    setShowToast(false);
  };

  const handleMuteToggle = () => {
    const newMuted = soundManager.toggleMute();
    setIsMuted(newMuted);
  };

  const handleThemeChange = (themeId) => {
    setCurrentTheme(themeId);
  };

  return (
    <div className="app-container">
      <Stars count={40} color={theme.starColor} />
      <ParticleCanvas ref={particleRef} />
      <ThemeSelector currentTheme={currentTheme} onThemeChange={handleThemeChange} />
      <MuteButton isMuted={isMuted} onToggle={handleMuteToggle} />

      <h1 className="app-title" style={{ color: theme.titleColor }}>
        ✨ BIRTHDAY CARD ✨
      </h1>

      <BirthdayCard
        ref={cardRef}
        onOpen={handleCardOpen}
        onClose={handleCardClose}
        onShare={handleShare}
        onDownload={handleDownload}
        recipientName={recipientName}
        theme={theme}
      />

      {!cardOpened && (
        <p className="hint-text">카드를 클릭하여 열어보세요</p>
      )}

      {cardOpened && (
        <button className="download-fab" onClick={handleDownload}>
          📥 저장
        </button>
      )}

      <Toast
        message={toastMessage}
        show={showToast}
        onClose={handleToastClose}
      />
    </div>
  );
}

export default App;
