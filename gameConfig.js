// Game Configuration - Easy to extend with new memes and gimmicks
// 게임 설정 - 새로운 밈과 기믹을 쉽게 추가할 수 있는 구조

export const GAME_CONFIG = {
  // 기본 게임 설정
  BPM: 120,
  BEAT_INTERVAL: 500, // 60000 / 120 BPM = 500ms
  
  // 타이밍 윈도우 (ms)
  TIMING: {
    PERFECT: 50,   // ±50ms
    GOOD: 100,     // ±100ms  
    OK: 150,       // ±150ms
    // OK 이상은 MISS
  },
  
  // 점수 설정
  SCORE: {
    PERFECT: 100,
    GOOD: 50,
    OK: 25,
    MISS: -50,
    TOO_FAST: -30,
    TOO_SLOW: -30,
    BONUS_GIMMICK: 500, // 보너스 기믹 성공시
  },
  
  // 체력 설정
  HEALTH: {
    MAX: 100,
    INITIAL: 100,
    PERFECT_HEAL: 2,
    GOOD_HEAL: 1,
    OK_HEAL: 0,
    MISS_DAMAGE: 10,
    TOO_FAST_DAMAGE: 5,
    TOO_SLOW_DAMAGE: 5,
    MISSED_BEAT_DAMAGE: 15, // 버튼을 아예 안 눌렀을 때 (레벨 10+)
  },
  
  // 레벨업 설정
  LEVEL: {
    POINTS_PER_LEVEL: 500,
    MAX_LEVEL: 100,
    MISSED_BEAT_PENALTY_START: 10, // 이 레벨부터 놓친 비트에 페널티
  },
};

// ===== 방해 요소 설정 =====
export const DISTURBANCES = [
  // Level 3-10: 기초 방해
  { level: 3, id: 'bgColorChange', name: '🎨 배경색 변화', description: '배경색이 랜덤하게 변함', intensity: 1 },
  { level: 5, id: 'screenShake', name: '📳 화면 흔들림', description: '화면이 좌우로 흔들림', intensity: 1 },
  { level: 7, id: 'guideBarWobble', name: '🎯 가이드바 흔들림', description: '가이드바가 미세하게 흔들림', intensity: 1 },
  { level: 8, id: 'screenBlur', name: '😵 화면 블러', description: '화면이 흐릿해짐', intensity: 2 },
  
  // Level 10-20: 중급 방해
  { level: 10, id: 'strongRotation', name: '🔄 강한 회전', description: '화면 회전 각도 증가', intensity: 2 },
  { level: 12, id: 'randomVibrate', name: '📳 랜덤 진동', description: '예측 불가능한 진동', intensity: 2 },
  { level: 14, id: 'guideBarSpeed', name: '⚡ 가이드바 속도 변화', description: '가이드바가 빨라졌다 느려짐', intensity: 2 },
  { level: 15, id: 'zoomInOut', name: '🔍 확대/축소', description: '화면 크기 변화', intensity: 2 },
  { level: 17, id: 'fakeButton', name: '🎯 가짜 버튼', description: '가짜 버튼들이 등장', intensity: 3 },
  { level: 18, id: 'colorInvert', name: '🌈 색상 반전', description: '색상이 반전됨', intensity: 3 },
  
  // Level 20-30: 고급 방해
  { level: 20, id: 'glitchEffect', name: '⚡ 글리치 효과', description: '화면이 깨지는 효과', intensity: 3 },
  { level: 22, id: 'multipleFakeButtons', name: '🎯 다중 가짜 버튼', description: '여러 개의 가짜 버튼', intensity: 3 },
  { level: 24, id: 'guideBarGlitch', name: '📊 가이드바 글리치', description: '가이드바에 글리치 발생', intensity: 3 },
  { level: 25, id: 'cursorHide', name: '🖱️ 커서 숨김', description: '마우스 커서가 사라짐', intensity: 3 },
  { level: 27, id: 'uiScramble', name: '🔀 UI 섞기', description: 'UI 요소들이 뒤섞임', intensity: 4 },
  { level: 28, id: 'fakeErrorPopup', name: '⚠️ 가짜 에러', description: '시스템 에러 팝업', intensity: 4 },
  
  // Level 30-40: 사운드 방해
  { level: 30, id: 'offbeatSound', name: '🎶 엇박 사운드', description: '엇박에 소리가 남', intensity: 4 },
  { level: 32, id: 'screenSplit', name: '📺 화면 분할', description: '화면이 여러 조각으로', intensity: 4 },
  { level: 34, id: 'guideBarFake', name: '🎭 가짜 가이드바', description: '가이드바가 엇박을 가리킴', intensity: 4 },
  { level: 35, id: 'colorFlash', name: '💥 색상 플래시', description: '강렬한 색상 번쩍임', intensity: 4 },
  { level: 37, id: 'randomMemeSound', name: '🔊 밈 사운드', description: '랜덤 밈 효과음', intensity: 4 },
  { level: 38, id: 'uiMove', name: '📊 UI 이동', description: 'UI가 계속 움직임', intensity: 4 },
  
  // Level 40-50: 극한 방해
  { level: 40, id: 'extremeRotation', name: '🌀 극한 회전', description: '빠른 화면 회전', intensity: 5 },
  { level: 42, id: 'jumpScare', name: '👻 점프 스케어', description: '갑자기 놀래키기', intensity: 5 },
  { level: 44, id: 'matrixEffect', name: '💊 매트릭스', description: '매트릭스 효과', intensity: 5 },
  { level: 45, id: 'fakeSystemReboot', name: '🔄 시스템 재부팅', description: '가짜 재부팅 화면', intensity: 5 },
  { level: 47, id: 'windowsUpdate', name: '💻 윈도우 업데이트', description: '가짜 업데이트 화면', intensity: 5 },
  { level: 48, id: 'allDisturbances', name: '🌪️ 카오스', description: '모든 방해가 동시에', intensity: 5 },
  
  // Level 50+: 지옥 모드
  { level: 50, id: 'hellMode', name: '🔥 지옥 모드', description: '예측 불가능한 혼돈', intensity: 6 },
  { level: 55, id: 'blindMode', name: '🙈 블라인드 모드', description: '화면이 점점 어두워짐', intensity: 6 },
  { level: 60, id: 'reverseControls', name: '↩️ 역방향', description: '타이밍이 반대로', intensity: 6 },
];

// ===== 보너스 기믹 설정 =====
// 새로운 기믹을 추가하려면 이 배열에 추가하면 됨
export const BONUS_GIMMICKS = [
  // 클래식 게이머 밈
  {
    id: 'pressF',
    name: 'Press F to Pay Respects',
    description: 'F 키를 눌러 경의를 표하세요',
    type: 'singleKey',
    key: 'f',
    duration: 3000,
    minLevel: 5,
    weight: 10, // 등장 확률 가중치
  },
  {
    id: 'konamiCode',
    name: 'Konami Code',
    description: '↑↑↓↓←→←→BA',
    type: 'sequence',
    sequence: ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'],
    duration: 8000,
    minLevel: 15,
    weight: 5,
  },
  {
    id: 'wasd',
    name: 'WASD to Move',
    description: 'W-A-S-D 순서대로 입력',
    type: 'sequence',
    sequence: ['w', 'a', 's', 'd'],
    duration: 4000,
    minLevel: 8,
    weight: 8,
  },
  {
    id: 'eInteract',
    name: 'Press E to Interact',
    description: 'E를 5번 연타하세요!',
    type: 'mash',
    key: 'e',
    count: 5,
    duration: 3000,
    minLevel: 10,
    weight: 7,
  },
  {
    id: 'altF4',
    name: 'Alt+F4 for Extra Life',
    description: '(진짜로 눌러도 됨)',
    type: 'combo',
    keys: ['Alt', 'F4'],
    duration: 3000,
    minLevel: 12,
    weight: 6,
    fake: true, // 실제로는 창이 안 닫힘
  },
  
  // 인터넷 밈
  {
    id: 'typeEz',
    name: 'Type "ez"',
    description: 'ez 라고 입력하세요',
    type: 'typing',
    text: 'ez',
    duration: 4000,
    minLevel: 7,
    weight: 8,
  },
  {
    id: 'typeGG',
    name: 'Type "gg"',
    description: 'gg 라고 입력하세요',
    type: 'typing',
    text: 'gg',
    duration: 3000,
    minLevel: 5,
    weight: 9,
  },
  {
    id: 'holdToCharge',
    name: 'Hold to Charge',
    description: '스페이스바를 3초간 누르고 있기',
    type: 'hold',
    key: ' ',
    holdDuration: 3000,
    duration: 5000,
    minLevel: 15,
    weight: 5,
  },
  {
    id: 'clickHere',
    name: 'Click Here!',
    description: '화면의 특정 위치를 클릭',
    type: 'click',
    duration: 3000,
    minLevel: 6,
    weight: 8,
  },
  {
    id: 'shakeScreen',
    name: 'Shake Your Mouse!',
    description: '마우스를 빠르게 흔들기',
    type: 'shake',
    shakeCount: 10,
    duration: 3000,
    minLevel: 12,
    weight: 6,
  },
  {
    id: 'spinToWin',
    name: 'Spin to Win!',
    description: '마우스로 원을 그리세요',
    type: 'spin',
    rotations: 2,
    duration: 5000,
    minLevel: 18,
    weight: 4,
  },
  {
    id: 'captcha',
    name: 'I\'m not a robot',
    description: '체크박스를 클릭하세요',
    type: 'click',
    duration: 3000,
    minLevel: 10,
    weight: 7,
  },
  {
    id: 'cookieClicker',
    name: 'Cookie Clicker',
    description: '쿠키를 10번 클릭!',
    type: 'clickMash',
    count: 10,
    duration: 5000,
    minLevel: 14,
    weight: 5,
  },
  {
    id: 'simonSays',
    name: 'Simon Says',
    description: '색깔 순서를 따라하세요',
    type: 'simon',
    sequenceLength: 4,
    duration: 6000,
    minLevel: 20,
    weight: 4,
  },
  {
    id: 'quickTimeEvent',
    name: 'Quick Time Event!',
    description: '화면에 나타난 키를 누르세요',
    type: 'qte',
    keyCount: 4,
    duration: 4000,
    minLevel: 16,
    weight: 5,
  },
  
  // 트롤 기믹
  {
    id: 'acceptCookies',
    name: 'Accept Cookies?',
    description: '쿠키 배너를 닫으세요',
    type: 'click',
    duration: 4000,
    minLevel: 8,
    weight: 7,
  },
  {
    id: 'unsubscribe',
    name: 'Unsubscribe',
    description: '모든 체크박스를 해제하세요',
    type: 'multiClick',
    clickCount: 3,
    duration: 5000,
    minLevel: 15,
    weight: 5,
  },
  {
    id: 'blowCartridge',
    name: 'Blow the Cartridge',
    description: '마이크에 후~ 불기',
    type: 'microphone',
    duration: 4000,
    minLevel: 25,
    weight: 3,
  },
  {
    id: 'doABarrelRoll',
    name: 'Do a Barrel Roll!',
    description: '스페이스바 2번 연타',
    type: 'mash',
    key: ' ',
    count: 2,
    duration: 2000,
    minLevel: 8,
    weight: 8,
  },
  {
    id: 'emergencyMeeting',
    name: '🔴 Emergency Meeting',
    description: '빨간 버튼을 누르세요!',
    type: 'click',
    duration: 3000,
    minLevel: 12,
    weight: 6,
  },
  {
    id: 'thisIsFine',
    name: '☕ This is Fine',
    description: '아무것도 하지 마세요 (3초)',
    type: 'doNothing',
    duration: 3000,
    minLevel: 20,
    weight: 4,
  },
  {
    id: 'windowsUpdateCancel',
    name: '💻 Windows Update',
    description: '"나중에"를 클릭하세요',
    type: 'click',
    duration: 4000,
    minLevel: 18,
    weight: 5,
  },
  {
    id: 'dragToTrash',
    name: '🗑️ Drag to Trash',
    description: '아이콘을 휴지통으로 드래그',
    type: 'drag',
    duration: 5000,
    minLevel: 22,
    weight: 4,
  },
];

// ===== 점프 스케어 설정 =====
export const JUMP_SCARES = [
  {
    id: 'ghost',
    name: '👻 귀신',
    image: 'ghost.png',
    sound: 'scream.mp3',
    duration: 500,
    minLevel: 42,
  },
  {
    id: 'zombie',
    name: '🧟 좀비',
    image: 'zombie.png',
    sound: 'zombie.mp3',
    duration: 500,
    minLevel: 45,
  },
  {
    id: 'clown',
    name: '🤡 광대',
    image: 'clown.png',
    sound: 'honk.mp3',
    duration: 400,
    minLevel: 48,
  },
  {
    id: 'jeff',
    name: '😱 Jeff',
    image: 'jeff.png',
    sound: 'jumpscare.mp3',
    duration: 300,
    minLevel: 50,
  },
];

// ===== 밈 사운드 설정 =====
export const MEME_SOUNDS = [
  { id: 'bruh', name: 'Bruh', file: 'bruh.mp3', minLevel: 25 },
  { id: 'oof', name: 'Roblox Oof', file: 'oof.mp3', minLevel: 20 },
  { id: 'vineBoom', name: 'Vine Boom', file: 'vine_boom.mp3', minLevel: 22 },
  { id: 'taco', name: 'Taco Bell', file: 'taco_bell.mp3', minLevel: 28 },
  { id: 'mlg', name: 'MLG Airhorn', file: 'airhorn.mp3', minLevel: 30 },
  { id: 'whatTheDog', name: 'What the Dog Doin', file: 'dog.mp3', minLevel: 32 },
  { id: 'amogus', name: 'Among Us', file: 'amogus.mp3', minLevel: 25 },
  { id: 'emotional', name: 'Emotional Damage', file: 'emotional.mp3', minLevel: 35 },
  { id: 'rickroll', name: 'Rickroll', file: 'rickroll.mp3', minLevel: 40 },
  { id: 'windowsXP', name: 'Windows XP', file: 'windows_xp.mp3', minLevel: 30 },
  { id: 'errorSound', name: 'Windows Error', file: 'error.mp3', minLevel: 28 },
];

// ===== 판정 메시지 =====
export const JUDGMENT_MESSAGES = {
  PERFECT: ['PERFECT! 🎯', '완벽! ✨', 'SICK! 🔥', 'AMAZING! 💫'],
  GOOD: ['GOOD! 👍', '좋아! 😊', 'NICE! 👌'],
  OK: ['OK 😐', '그냥저냥...', 'MEH 🤷'],
  MISS: ['MISS! ❌', '놓쳤다! 😱', 'FAIL! 💀'],
  TOO_FAST: ['TOO FAST! ⚡', '너무 빨라! 🏃'],
  TOO_SLOW: ['TOO SLOW! 🐌', '너무 느려! 🦥'],
};

// ===== 레벨업 메시지 =====
export const LEVEL_UP_MESSAGES = [
  '레벨 업! 🎉',
  '새로운 방해 요소가 추가됩니다... 😈',
  '이제부터 진짜 시작이야! 💀',
  '아직도 버티고 있어? 🤔',
  '대단한데? 👀',
  '포기하지 마! 💪',
  '지금부터가 진짜 지옥이야 🔥',
];

// ===== 게임 오버 메시지 =====
export const GAME_OVER_MESSAGES = [
  'GAME OVER 💀',
  '그래도 잘했어! 🎮',
  '다시 도전해볼래? 🔄',
  'F를 눌러 경의를 표하세요 😢',
  '스트리머 반응 최고였어! 📺',
];

export default {
  GAME_CONFIG,
  DISTURBANCES,
  BONUS_GIMMICKS,
  JUMP_SCARES,
  MEME_SOUNDS,
  JUDGMENT_MESSAGES,
  LEVEL_UP_MESSAGES,
  GAME_OVER_MESSAGES,
};
