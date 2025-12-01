[GAME_README.md](https://github.com/user-attachments/files/23848333/GAME_README.md)
# 🎵 RHYTHM FOCUS

<div align="center">

![Game Banner](https://img.shields.io/badge/RHYTHM-FOCUS-purple?style=for-the-badge&logo=musical-note)

**극한의 집중력 리듬 게임**

단순한 리듬, 무한한 방해 요소 🎮

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Tone.js](https://img.shields.io/badge/Tone.js-14.7-green.svg)](https://tonejs.github.io/)

[데모 플레이](#) | [설치 가이드](#-시작하기) | [기여하기](#-기여)

</div>

---

## 🎮 게임 소개

**RHYTHM FOCUS**는 스트리머를 위한 극도로 중독성 있는 리듬 게임입니다. 

### 게임의 핵심
- 🎯 **목표**: 일정한 120 BPM 리듬에 맞춰 버튼을 계속 누르기
- 🌀 **도전**: 레벨이 오를수록 점점 더 극심한 방해 요소 등장
- 🧠 **승부처**: 순수한 집중력과 끈기의 싸움

### 왜 스트리머들에게 완벽한가?
- 📺 보기에 재미있는 시각적 효과
- 😱 점점 미쳐가는 화면이 웃음 유발
- 🏆 도전 욕구를 자극하는 난이도
- 💬 채팅과 소통하며 플레이 가능
- 🎬 클립으로 만들기 좋은 순간들

---

## ✨ 주요 특징

### 🎵 게임 메커니즘
```
단순한 입력 = 스페이스바 또는 클릭
일정한 리듬 = 120 BPM (절대 변하지 않음)
판정 시스템 = PERFECT / GOOD / OK / MISS
```

### 🎯 점수 시스템
- **PERFECT** (±0.1초): 100점 + 체력 +2
- **GOOD** (±0.2초): 50점 + 체력 +1  
- **OK** (±0.3초): 25점
- **MISS** (그 외): -50점 + 체력 -10

### 📈 난이도 곡선
- **500점마다 레벨업** (기존 1000점에서 변경)
- **50개 이상의 레벨** 준비됨
- **점진적 방해 요소** 추가

---

## 🌀 방해 요소 타임라인

<details>
<summary><b>📊 전체 방해 요소 목록 (클릭하여 펼치기)</b></summary>

| 레벨 | 방해 요소 | 설명 | 난이도 |
|------|----------|------|--------|
| **Lv.3** | 🎨 배경색 변화 | 배경색이 계속 변함 | ⭐ |
| **Lv.5** | 🔄 화면 회전 | 화면이 좌우로 흔들림 | ⭐⭐ |
| **Lv.8** | 😵 화면 블러 | 화면이 흐릿해짐 | ⭐⭐ |
| **Lv.10** | 🔄 강한 회전 | 회전 각도 증가 | ⭐⭐⭐ |
| **Lv.12** | 📳 화면 진동 | 랜덤 진동 효과 | ⭐⭐⭐ |
| **Lv.15** | 🔍 확대/축소 | 화면 크기 변화 | ⭐⭐⭐ |
| **Lv.18** | 🌈 색상 반전 | 랜덤 색상 반전 | ⭐⭐⭐⭐ |
| **Lv.20** | ⚡ 글리치 | 화면 깨짐 효과 | ⭐⭐⭐⭐ |
| **Lv.22** | 🎯 가짜 버튼 | 3개의 가짜 버튼 등장 | ⭐⭐⭐⭐ |
| **Lv.25** | 🖱️ 커서 숨김 | 마우스 커서 사라짐 | ⭐⭐⭐⭐ |
| **Lv.28** | ⚠️ 가짜 오류 | 가짜 에러 메시지 | ⭐⭐⭐⭐⭐ |
| **Lv.30** | 🎶 **엇박 사운드** | 리듬 사이 방해음 | ⭐⭐⭐⭐⭐ |
| **Lv.32** | 📺 화면 분할 | 화면이 갈라짐 | ⭐⭐⭐⭐⭐ |
| **Lv.35** | 💥 색상 플래시 | 랜덤 색 번쩍임 | ⭐⭐⭐⭐⭐ |
| **Lv.38** | 📊 UI 이동 | 점수판 위치 변경 | ⭐⭐⭐⭐⭐ |
| **Lv.40+** | 🌀 **극한 모드** | 화면 빠른 회전 | ⭐⭐⭐⭐⭐⭐ |

</details>

---

## 🎵 음악 시스템

### 사운드 레이어
게임은 Tone.js로 실시간 음악을 생성합니다:

```
Layer 1: 메인 비트 (C5, 120 BPM) ← 플레이어가 따라야 할 리듬
Layer 2: 베이스라인 (C2-G1 패턴)
Layer 3: 멜로디 (E4-G4-C5 화음)
Layer 4: 엇박 (F#4) ← Lv.30+ 방해 요소
```

### 엇박 시스템 (Lv.30+)
- 정박 사이에 들어가는 소리
- 플레이어를 혼란시키기 위한 의도적 방해
- **절대 엇박에 맞춰서는 안됨!**

---

## 🚀 시작하기

### 필요 조건
```bash
Node.js 14.0.0 이상
npm 6.0.0 이상
```

### 빠른 시작

```bash
# 1. 저장소 클론
git clone https://github.com/YOUR_USERNAME/rhythm-focus-game.git
cd rhythm-focus-game

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm start
```

브라우저에서 `http://localhost:3000` 접속!

### 프로덕션 빌드

```bash
npm run build
```

`build` 폴더에 최적화된 파일 생성됨

---

## 🎮 플레이 가이드

### 기본 조작
- **스페이스바** 또는 **클릭**: 비트에 맞춰 누르기
- **타이밍이 전부**: 정확한 순간에 누르세요

### 생존 전략
1. 💡 **시각 방해 무시하기**: 눈이 아닌 귀에 집중
2. 🎧 **이어폰 권장**: 소리에만 집중
3. 🧘 **멘탈 관리**: 실수해도 침착하게
4. 🎯 **리듬 내재화**: 몸으로 리듬 느끼기
5. ⚠️ **엇박 주의**: Lv.30부터 가짜 소리 등장!

### 체력 시스템
- 시작: **100% HP**
- PERFECT/GOOD으로 체력 회복
- MISS로 체력 감소
- **0% = GAME OVER**

---

## 🛠️ 기술 스택

### Frontend
- ⚛️ **React 18.2.0**: UI 프레임워크
- 🎨 **Tailwind CSS**: 유틸리티 CSS
- 🎵 **Tone.js 14.7**: 오디오 엔진
- 🎯 **Lucide React**: 아이콘 라이브러리

### Features
- 로컬 스토리지 리더보드
- 실시간 음악 생성
- 60 FPS 애니메이션
- 반응형 디자인

---

## 📊 개발 로드맵

### ✅ 현재 버전 (v1.0)
- [x] 기본 리듬 게임 메커니즘
- [x] 50개 레벨 방해 요소
- [x] 로컬 리더보드
- [x] 음악 시스템
- [x] 엇박 방해 사운드

### 🔜 계획 중 (v1.1)
- [ ] 글로벌 리더보드 (Firebase)
- [ ] 난이도 선택 (Easy/Normal/Hard/Insane)
- [ ] 커스텀 BPM 설정
- [ ] 업적 시스템
- [ ] 일일 챌린지

### 💭 미래 아이디어 (v2.0)
- [ ] 멀티플레이어 모드
- [ ] 커스텀 음악 업로드
- [ ] 스트리머 통합 (Twitch, YouTube)
- [ ] 리플레이 저장/공유
- [ ] 커스텀 스킨/테마
- [ ] 모바일 앱

---

## 🤝 기여하기

기여를 환영합니다! 🎉

### 기여 방법

1. **Fork** 이 저장소
2. **Feature 브랜치** 생성 (`git checkout -b feature/AmazingFeature`)
3. **커밋** (`git commit -m 'Add some AmazingFeature'`)
4. **Push** (`git push origin feature/AmazingFeature`)
5. **Pull Request** 열기

### 코드 스타일
- ESLint 설정 따르기
- 의미 있는 커밋 메시지
- 코드 리뷰 환영

---

## 🐛 버그 리포트

버그를 발견하셨나요? [이슈를 생성](../../issues/new)해주세요!

**포함할 내용:**
- 버그 설명
- 재현 방법
- 예상 동작
- 스크린샷 (가능하면)
- 브라우저/OS 정보

---

## 📝 라이센스

이 프로젝트는 **MIT License** 하에 배포됩니다.

```
MIT License

Copyright (c) 2024 [Your Name]

자유롭게 사용, 수정, 배포하실 수 있습니다!
```

자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

---

## 🌟 스타 히스토리

[![Star History Chart](https://api.star-history.com/svg?repos=YOUR_USERNAME/rhythm-focus-game&type=Date)](https://star-history.com/#YOUR_USERNAME/rhythm-focus-game&Date)

---

## 🎬 스트리머 갤러리

당신의 플레이 영상을 여기에 추가하고 싶으신가요?  
PR을 보내주세요! 📹

<!-- 
### 플레이 영상
- [스트리머 이름](링크) - 최고 점수: XX,XXX
-->

---

## 💬 커뮤니티

- 💬 [Discord](링크) - 커뮤니티 채팅
- 🐦 [Twitter](링크) - 업데이트 소식
- 📺 [Twitch](링크) - 라이브 개발 방송

---

## 🙏 감사의 말

- [Tone.js](https://tonejs.github.io/) - 훌륭한 오디오 라이브러리
- [Tailwind CSS](https://tailwindcss.com/) - 아름다운 스타일링
- 모든 플레이테스터와 기여자분들께 감사드립니다! 🎮

---

<div align="center">

**즐거운 플레이 되세요!** 🎵

최고 점수에 도전하세요! 🏆

Made with ❤️ for Streamers Worldwide

[⬆ 맨 위로](#-rhythm-focus)

</div>
