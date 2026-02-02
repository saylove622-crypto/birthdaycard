# ✨ 레트로 도트 생일 카드 ✨

> 5초 내 이해, 30초 내 카드 완성! 픽셀 아트 스타일의 생일 카드를 만들어 소중한 사람에게 전달하세요.

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎮 주요 기능

| 기능 | 설명 |
|------|------|
| 🎂 픽셀 케이크 | 레트로 도트 스타일 디자인 |
| 🃏 3D 카드 펼침 | 부드러운 애니메이션 효과 |
| 🎊 파티클 폭발 | 카드 열 때 화려한 축하 효과 |
| ✏️ 이름 입력 | 받는 사람 맞춤 메시지 |
| 💬 축하 메시지 | 100자 커스텀 메시지 |
| 🎨 테마 선택 | 레트로/파스텔/모노톤 |
| 🔊 8-bit 사운드 | 레트로 게임 스타일 효과음 |
| � PNG 저장 | 카드 이미지 다운로드 |
| �🔗 링크 공유 | URL 파라미터로 이름 전달 |
| 📱 반응형 | 모바일/데스크톱 지원 |

## 🚀 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
```

## 🎨 테마

| 테마 | 설명 |
|------|------|
| 레트로 | 보라색 + 핑크 (기본) |
| 파스텔 | 분홍 + 하늘색 |
| 모노톤 | 흑백 심플 |

## 🔗 공유 방법

```
https://your-domain.com/?name=홍길동
```

## 📁 프로젝트 구조

```
src/
├── components/
│   ├── BirthdayCard.jsx    # 메인 카드
│   ├── PixelCake.jsx       # 픽셀 케이크
│   ├── ParticleCanvas.jsx  # 파티클 효과
│   ├── Stars.jsx           # 배경 별
│   ├── ThemeSelector.jsx   # 테마 선택
│   ├── MuteButton.jsx      # 음소거 버튼
│   └── Toast.jsx           # 알림
├── utils/
│   ├── share.js            # 공유 유틸
│   ├── sound.js            # 사운드 관리
│   └── themes.js           # 테마 설정
└── App.jsx
```

## 📜 라이선스

MIT License
