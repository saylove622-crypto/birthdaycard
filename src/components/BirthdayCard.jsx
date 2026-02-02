import { useState, useEffect, useRef, forwardRef } from 'react';
import PixelCake from './PixelCake';
import { generateShareUrl, copyToClipboard } from '../utils/share';
import './BirthdayCard.css';

const BirthdayCard = forwardRef(function BirthdayCard({
    onOpen,
    onClose,
    onShare,
    recipientName = '',
    theme = null
}, ref) {
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState(recipientName);
    const [message, setMessage] = useState('');
    const [showContent, setShowContent] = useState(false);
    const inputRef = useRef(null);
    const cardRef = useRef(null);

    // Expose cardRef to parent for screenshot
    useEffect(() => {
        if (ref) {
            ref.current = cardRef.current;
        }
    }, [ref]);

    useEffect(() => {
        if (recipientName) {
            setName(recipientName);
        }
    }, [recipientName]);

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                setShowContent(true);
            }, 800);

            const focusTimer = setTimeout(() => {
                if (inputRef.current) {
                    inputRef.current.focus();
                }
            }, 1200);

            return () => {
                clearTimeout(timer);
                clearTimeout(focusTimer);
            };
        } else {
            setShowContent(false);
        }
    }, [isOpen]);

    const handleCardClick = () => {
        if (!isOpen) {
            setIsOpen(true);
            if (onOpen) onOpen();
        }
    };

    const handleCloseCard = (e) => {
        e.stopPropagation();
        setIsOpen(false);
        if (onClose) onClose();
    };

    const handleKeyDown = (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !isOpen) {
            e.preventDefault();
            handleCardClick();
        }
    };

    const handleNameChange = (e) => {
        const value = e.target.value.slice(0, 10);
        setName(value);
    };

    const handleMessageChange = (e) => {
        const value = e.target.value.slice(0, 100);
        setMessage(value);
    };

    const handleShare = async (e) => {
        e.stopPropagation();
        const url = generateShareUrl(name);
        const success = await copyToClipboard(url);
        if (success && onShare) {
            onShare();
        }
    };

    // Apply theme styles
    const cardStyle = theme ? {
        '--card-bg': theme.cardBg,
        '--card-border': theme.cardBorder,
        '--text-color': theme.textColor,
        '--accent-color': theme.accentColor,
    } : {};

    return (
        <div
            ref={cardRef}
            className={`card-container ${isOpen ? 'is-open' : ''}`}
            onClick={handleCardClick}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="button"
            aria-label={isOpen ? '생일 카드가 열렸습니다' : '클릭하여 카드를 열어보세요'}
            style={cardStyle}
        >
            {/* Card Front (Cover) */}
            <div className="card-front">
                <div className="card-front-content">
                    {recipientName && (
                        <div className="recipient-badge">
                            💌 {recipientName}님께
                        </div>
                    )}
                    <PixelCake />
                    <div className="gift-text">🎁 A GIFT FOR YOU</div>
                    <div className="tap-text">▶ TAP TO OPEN ◀</div>
                </div>
            </div>

            {/* Card Inside */}
            <div className="card-inside">
                <div className={`card-inside-content ${showContent ? 'show' : ''}`}>
                    <h2 className="happy-birthday-text">HAPPY<br />BIRTHDAY</h2>

                    <div className="name-section">
                        <label className="name-label">TO:</label>
                        <input
                            ref={inputRef}
                            type="text"
                            className="name-input"
                            value={name}
                            onChange={handleNameChange}
                            placeholder="이름 입력"
                            maxLength={10}
                            onClick={(e) => e.stopPropagation()}
                        />
                    </div>

                    <div className="message-section">
                        <textarea
                            className="message-input"
                            value={message}
                            onChange={handleMessageChange}
                            placeholder="축하 메시지 (100자)"
                            maxLength={100}
                            onClick={(e) => e.stopPropagation()}
                            rows={2}
                        />
                        <span className="message-count">{message.length}/100</span>
                    </div>

                    <div className="decorations">
                        🎈🎉🎊🎁🎈
                    </div>

                    <div className="button-group">
                        <button className="share-button" onClick={handleShare}>
                            📋 링크 복사
                        </button>
                        <button className="close-button" onClick={handleCloseCard}>
                            🔄 다시 닫기
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
});

export default BirthdayCard;
