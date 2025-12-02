import React, { useState, useEffect, useCallback, useRef } from 'react';
import * as Tone from 'tone';
import './index.css';
import { 
  GAME_CONFIG, 
  DISTURBANCES, 
  BONUS_GIMMICKS, 
  JUMP_SCARES,
  MEME_SOUNDS,
  JUDGMENT_MESSAGES,
  LEVEL_UP_MESSAGES,
  GAME_OVER_MESSAGES 
} from './data/gameConfig';

// ===== 메인 앱 컴포넌트 =====
function App() {
  // 게임 상태
  const [gameState, setGameState] = useState('menu'); // menu, playing, paused, gameover
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [health, setHealth] = useState(GAME_CONFIG.HEALTH.INITIAL);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  
  // 타이밍 상태
  const [beatPhase, setBeatPhase] = useState(0); // 0-1 사이의 비트 위치
  const [lastJudgment, setLastJudgment] = useState(null);
  const [isButtonPressed, setIsButtonPressed] = useState(false);
  
  // 방해 요소 상태
  const [activeDisturbances, setActiveDisturbances] = useState([]);
  const [currentGimmick, setCurrentGimmick] = useState(null);
  const [jumpScare, setJumpScare] = useState(null);
  const [fakeSystem, setFakeSystem] = useState(null);
  
  // UI 상태
  const [fakeButtons, setFakeButtons] = useState([]);
  const [guideBarState, setGuideBarState] = useState('normal'); // normal, glitch, fake
  
  // 참조
  const beatIntervalRef = useRef(null);
  const synthRef = useRef(null);
  const lastBeatTimeRef = useRef(0);
  const beatCountRef = useRef(0);
  const missedBeatRef = useRef(false);
  const gameContainerRef = useRef(null);
  
  // Konami Code 추적
  const konamiSequenceRef = useRef([]);
  const typingBufferRef = useRef('');
  
  // 마우스 추적 (흔들기/원 그리기용)
  const mousePositionsRef = useRef([]);
  const gimmickStartTimeRef = useRef(0);
  const holdStartTimeRef = useRef(null);
  
  // 점수에 따른 레벨 계산
  useEffect(() => {
    const newLevel = Math.floor(score / GAME_CONFIG.LEVEL.POINTS_PER_LEVEL) + 1;
    if (newLevel > level && newLevel <= GAME_CONFIG.LEVEL.MAX_LEVEL) {
      setLevel(newLevel);
      showLevelUpEffect();
    }
  }, [score, level]);
  
  // 레벨에 따른 방해 요소 활성화
  useEffect(() => {
    const newDisturbances = DISTURBANCES.filter(d => d.level <= level);
    setActiveDisturbances(newDisturbances);
  }, [level]);
  
  // 체력 체크
  useEffect(() => {
    if (health <= 0 && gameState === 'playing') {
      gameOver();
    }
  }, [health, gameState]);
  
  // 오디오 초기화
  const initAudio = useCallback(async () => {
    await Tone.start();
    synthRef.current = new Tone.Synth({
      oscillator: { type: 'square' },
      envelope: { attack: 0.01, decay: 0.1, sustain: 0.1, release: 0.1 }
    }).toDestination();
  }, []);
  
  // 비트 재생
  const playBeat = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.triggerAttackRelease('C5', '16n');
    }
  }, []);
  
  // 게임 시작
  const startGame = useCallback(async () => {
    await initAudio();
    
    setGameState('playing');
    setScore(0);
    setLevel(1);
    setHealth(GAME_CONFIG.HEALTH.INITIAL);
    setCombo(0);
    setMaxCombo(0);
    setActiveDisturbances([]);
    setCurrentGimmick(null);
    setJumpScare(null);
    setFakeSystem(null);
    setFakeButtons([]);
    setGuideBarState('normal');
    
    lastBeatTimeRef.current = performance.now();
    beatCountRef.current = 0;
    
    // 비트 루프 시작
    beatIntervalRef.current = setInterval(() => {
      const now = performance.now();
      const elapsed = now - lastBeatTimeRef.current;
      const phase = (elapsed % GAME_CONFIG.BEAT_INTERVAL) / GAME_CONFIG.BEAT_INTERVAL;
      setBeatPhase(phase);
      
      // 비트 시점 체크
      if (elapsed >= GAME_CONFIG.BEAT_INTERVAL) {
        lastBeatTimeRef.current = now;
        beatCountRef.current++;
        playBeat();
        
        // 놓친 비트 체크 (레벨 10 이상)
        if (level >= GAME_CONFIG.LEVEL.MISSED_BEAT_PENALTY_START && missedBeatRef.current) {
          applyDamage(GAME_CONFIG.HEALTH.MISSED_BEAT_DAMAGE);
        }
        missedBeatRef.current = true;
        
        // 랜덤 이벤트 트리거
        triggerRandomEvents();
      }
    }, 16); // ~60fps
  }, [initAudio, level, playBeat]);
  
  // 게임 오버
  const gameOver = useCallback(() => {
    setGameState('gameover');
    if (beatIntervalRef.current) {
      clearInterval(beatIntervalRef.current);
    }
    
    // 로컬 스토리지에 최고 점수 저장
    const highScore = localStorage.getItem('rhythmFocusHighScore') || 0;
    if (score > highScore) {
      localStorage.setItem('rhythmFocusHighScore', score);
    }
  }, [score]);
  
  // 일시정지
  const togglePause = useCallback(() => {
    if (gameState === 'playing') {
      setGameState('paused');
      if (beatIntervalRef.current) {
        clearInterval(beatIntervalRef.current);
      }
    } else if (gameState === 'paused') {
      setGameState('playing');
      lastBeatTimeRef.current = performance.now();
      beatIntervalRef.current = setInterval(() => {
        const now = performance.now();
        const elapsed = now - lastBeatTimeRef.current;
        const phase = (elapsed % GAME_CONFIG.BEAT_INTERVAL) / GAME_CONFIG.BEAT_INTERVAL;
        setBeatPhase(phase);
        
        if (elapsed >= GAME_CONFIG.BEAT_INTERVAL) {
          lastBeatTimeRef.current = now;
          beatCountRef.current++;
          playBeat();
          triggerRandomEvents();
        }
      }, 16);
    }
  }, [gameState, playBeat]);
  
  // 메인 메뉴로
  const goToMenu = useCallback(() => {
    setGameState('menu');
    if (beatIntervalRef.current) {
      clearInterval(beatIntervalRef.current);
    }
  }, []);
  
  // 데미지 적용
  const applyDamage = useCallback((amount) => {
    setHealth(prev => Math.max(0, prev - amount));
  }, []);
  
  // 체력 회복
  const applyHeal = useCallback((amount) => {
    setHealth(prev => Math.min(GAME_CONFIG.HEALTH.MAX, prev + amount));
  }, []);
  
  // 판정 처리
  const processJudgment = useCallback(() => {
    const now = performance.now();
    const timeSinceBeat = now - lastBeatTimeRef.current;
    const timeToNextBeat = GAME_CONFIG.BEAT_INTERVAL - timeSinceBeat;
    
    // 가장 가까운 비트까지의 시간
    const timing = Math.min(timeSinceBeat, timeToNextBeat);
    
    let judgment, scoreChange, healthChange;
    
    if (timing <= GAME_CONFIG.TIMING.PERFECT) {
      judgment = 'PERFECT';
      scoreChange = GAME_CONFIG.SCORE.PERFECT;
      healthChange = GAME_CONFIG.HEALTH.PERFECT_HEAL;
      setCombo(prev => {
        const newCombo = prev + 1;
        if (newCombo > maxCombo) setMaxCombo(newCombo);
        return newCombo;
      });
    } else if (timing <= GAME_CONFIG.TIMING.GOOD) {
      judgment = 'GOOD';
      scoreChange = GAME_CONFIG.SCORE.GOOD;
      healthChange = GAME_CONFIG.HEALTH.GOOD_HEAL;
      setCombo(prev => {
        const newCombo = prev + 1;
        if (newCombo > maxCombo) setMaxCombo(newCombo);
        return newCombo;
      });
    } else if (timing <= GAME_CONFIG.TIMING.OK) {
      judgment = 'OK';
      scoreChange = GAME_CONFIG.SCORE.OK;
      healthChange = GAME_CONFIG.HEALTH.OK_HEAL;
      setCombo(prev => {
        const newCombo = prev + 1;
        if (newCombo > maxCombo) setMaxCombo(newCombo);
        return newCombo;
      });
    } else if (timeSinceBeat < GAME_CONFIG.BEAT_INTERVAL / 2) {
      // 너무 느림
      judgment = 'TOO_SLOW';
      scoreChange = GAME_CONFIG.SCORE.TOO_SLOW;
      healthChange = -GAME_CONFIG.HEALTH.TOO_SLOW_DAMAGE;
      setCombo(0);
    } else {
      // 너무 빠름
      judgment = 'TOO_FAST';
      scoreChange = GAME_CONFIG.SCORE.TOO_FAST;
      healthChange = -GAME_CONFIG.HEALTH.TOO_FAST_DAMAGE;
      setCombo(0);
    }
    
    missedBeatRef.current = false;
    
    setScore(prev => Math.max(0, prev + scoreChange));
    if (healthChange > 0) {
      applyHeal(healthChange);
    } else if (healthChange < 0) {
      applyDamage(-healthChange);
    }
    
    // 판정 메시지 표시
    const messages = JUDGMENT_MESSAGES[judgment];
    setLastJudgment({
      type: judgment.toLowerCase().replace('_', '-'),
      message: messages[Math.floor(Math.random() * messages.length)]
    });
    
    setTimeout(() => setLastJudgment(null), 500);
  }, [maxCombo, applyDamage, applyHeal]);
  
  // 버튼 누름 처리
  const handleBeat = useCallback(() => {
    if (gameState !== 'playing' || currentGimmick) return;
    
    setIsButtonPressed(true);
    setTimeout(() => setIsButtonPressed(false), 100);
    
    processJudgment();
  }, [gameState, currentGimmick, processJudgment]);
  
  // 랜덤 이벤트 트리거
  const triggerRandomEvents = useCallback(() => {
    // 보너스 기믹 (10비트마다 20% 확률)
    if (beatCountRef.current % 10 === 0 && Math.random() < 0.2) {
      const availableGimmicks = BONUS_GIMMICKS.filter(g => g.minLevel <= level);
      if (availableGimmicks.length > 0) {
        const gimmick = availableGimmicks[Math.floor(Math.random() * availableGimmicks.length)];
        triggerGimmick(gimmick);
      }
    }
    
    // 점프 스케어 (레벨 42+, 30비트마다 10% 확률)
    if (level >= 42 && beatCountRef.current % 30 === 0 && Math.random() < 0.1) {
      const availableScares = JUMP_SCARES.filter(s => s.minLevel <= level);
      if (availableScares.length > 0) {
        const scare = availableScares[Math.floor(Math.random() * availableScares.length)];
        triggerJumpScare(scare);
      }
    }
    
    // 가짜 시스템 화면 (레벨 45+, 50비트마다 15% 확률)
    if (level >= 45 && beatCountRef.current % 50 === 0 && Math.random() < 0.15) {
      triggerFakeSystem();
    }
    
    // 가짜 버튼 추가 (레벨 17+)
    if (level >= 17 && beatCountRef.current % 15 === 0 && Math.random() < 0.3) {
      addFakeButton();
    }
    
    // 가이드바 상태 변경 (레벨 24+)
    if (level >= 24 && beatCountRef.current % 20 === 0 && Math.random() < 0.25) {
      setGuideBarState(prev => {
        if (prev === 'normal') return Math.random() < 0.5 ? 'glitch' : 'fake';
        return 'normal';
      });
      setTimeout(() => setGuideBarState('normal'), 3000);
    }
  }, [level]);
  
  // 보너스 기믹 트리거
  const triggerGimmick = useCallback((gimmick) => {
    setCurrentGimmick({
      ...gimmick,
      startTime: performance.now(),
      completed: false,
      progress: 0
    });
    gimmickStartTimeRef.current = performance.now();
    konamiSequenceRef.current = [];
    typingBufferRef.current = '';
    mousePositionsRef.current = [];
    holdStartTimeRef.current = null;
  }, []);
  
  // 기믹 성공
  const completeGimmick = useCallback(() => {
    if (currentGimmick && !currentGimmick.completed) {
      setScore(prev => prev + GAME_CONFIG.SCORE.BONUS_GIMMICK);
      setCurrentGimmick(prev => ({ ...prev, completed: true }));
      
      // 성공 효과음 (TODO: 실제 사운드 추가)
      if (synthRef.current) {
        synthRef.current.triggerAttackRelease('G5', '8n');
        setTimeout(() => synthRef.current.triggerAttackRelease('C6', '8n'), 100);
      }
      
      setTimeout(() => setCurrentGimmick(null), 500);
    }
  }, [currentGimmick]);
  
  // 기믹 실패 (시간 초과)
  const failGimmick = useCallback(() => {
    setCurrentGimmick(null);
  }, []);
  
  // 점프 스케어 트리거
  const triggerJumpScare = useCallback((scare) => {
    setJumpScare(scare);
    
    // 스케어 사운드 (TODO: 실제 사운드 추가)
    if (synthRef.current) {
      synthRef.current.triggerAttackRelease('A2', '4n');
    }
    
    setTimeout(() => setJumpScare(null), scare.duration);
  }, []);
  
  // 가짜 시스템 화면 트리거
  const triggerFakeSystem = useCallback(() => {
    const systems = ['bluescreen', 'windowsUpdate', 'reboot'];
    const system = systems[Math.floor(Math.random() * systems.length)];
    setFakeSystem(system);
    
    setTimeout(() => setFakeSystem(null), 3000);
  }, []);
  
  // 가짜 버튼 추가
  const addFakeButton = useCallback(() => {
    const newButton = {
      id: Date.now(),
      x: Math.random() * 60 + 20, // 20-80%
      y: Math.random() * 60 + 20,
    };
    setFakeButtons(prev => [...prev, newButton].slice(-5)); // 최대 5개
  }, []);
  
  // 레벨업 효과
  const showLevelUpEffect = useCallback(() => {
    // TODO: 레벨업 시각 효과 추가
    console.log('Level Up!', level);
  }, [level]);
  
  // 키보드 이벤트 핸들러
  useEffect(() => {
    const handleKeyDown = (e) => {
      // ESC - 일시정지
      if (e.key === 'Escape') {
        if (gameState === 'playing' || gameState === 'paused') {
          togglePause();
        }
        return;
      }
      
      // 게임 중 입력
      if (gameState === 'playing') {
        // 스페이스바/Enter - 비트
        if (e.code === 'Space' || e.key === 'Enter') {
          e.preventDefault();
          if (!currentGimmick) {
            handleBeat();
          } else if (currentGimmick.type === 'hold' && currentGimmick.key === ' ') {
            holdStartTimeRef.current = performance.now();
          } else if (currentGimmick.type === 'mash' && currentGimmick.key === ' ') {
            setCurrentGimmick(prev => {
              const newProgress = (prev.progress || 0) + 1;
              if (newProgress >= prev.count) {
                completeGimmick();
              }
              return { ...prev, progress: newProgress };
            });
          }
          return;
        }
        
        // 기믹 처리
        if (currentGimmick) {
          handleGimmickInput(e);
        }
      }
      
      // 메뉴에서 Enter - 게임 시작
      if (gameState === 'menu' && e.key === 'Enter') {
        startGame();
      }
      
      // 게임오버에서 Enter - 재시작
      if (gameState === 'gameover' && e.key === 'Enter') {
        startGame();
      }
    };
    
    const handleKeyUp = (e) => {
      if (gameState === 'playing' && currentGimmick) {
        if (currentGimmick.type === 'hold' && e.key === currentGimmick.key && holdStartTimeRef.current) {
          const holdDuration = performance.now() - holdStartTimeRef.current;
          if (holdDuration >= currentGimmick.holdDuration) {
            completeGimmick();
          }
          holdStartTimeRef.current = null;
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, currentGimmick, handleBeat, togglePause, startGame, completeGimmick]);
  
  // 기믹 입력 처리
  const handleGimmickInput = useCallback((e) => {
    if (!currentGimmick) return;
    
    const key = e.key.toLowerCase();
    
    switch (currentGimmick.type) {
      case 'singleKey':
        if (key === currentGimmick.key) {
          completeGimmick();
        }
        break;
        
      case 'sequence':
        const expectedKey = currentGimmick.sequence[konamiSequenceRef.current.length];
        if (e.key === expectedKey || key === expectedKey) {
          konamiSequenceRef.current.push(e.key);
          if (konamiSequenceRef.current.length === currentGimmick.sequence.length) {
            completeGimmick();
          }
        } else {
          konamiSequenceRef.current = [];
        }
        break;
        
      case 'mash':
        if (key === currentGimmick.key) {
          setCurrentGimmick(prev => {
            const newProgress = (prev.progress || 0) + 1;
            if (newProgress >= prev.count) {
              completeGimmick();
            }
            return { ...prev, progress: newProgress };
          });
        }
        break;
        
      case 'typing':
        typingBufferRef.current += key;
        if (typingBufferRef.current === currentGimmick.text) {
          completeGimmick();
        } else if (!currentGimmick.text.startsWith(typingBufferRef.current)) {
          typingBufferRef.current = '';
        }
        break;
        
      case 'combo':
        // Alt+F4 등 콤보 키
        if (currentGimmick.id === 'altF4') {
          if (e.altKey && e.key === 'F4') {
            e.preventDefault();
            completeGimmick();
          }
        }
        break;
        
      case 'qte':
        // Quick Time Event
        if (currentGimmick.currentKey && key === currentGimmick.currentKey) {
          setCurrentGimmick(prev => {
            const newProgress = (prev.progress || 0) + 1;
            if (newProgress >= prev.keyCount) {
              completeGimmick();
            }
            const keys = ['a', 's', 'd', 'w', 'j', 'k', 'l'];
            return { 
              ...prev, 
              progress: newProgress,
              currentKey: keys[Math.floor(Math.random() * keys.length)]
            };
          });
        }
        break;
        
      default:
        break;
    }
  }, [currentGimmick, completeGimmick]);
  
  // 마우스 이벤트
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (gameState === 'playing' && currentGimmick) {
        if (currentGimmick.type === 'shake' || currentGimmick.type === 'spin') {
          mousePositionsRef.current.push({ x: e.clientX, y: e.clientY, time: Date.now() });
          
          // 최근 위치만 유지
          if (mousePositionsRef.current.length > 20) {
            mousePositionsRef.current = mousePositionsRef.current.slice(-20);
          }
          
          // 흔들기 체크
          if (currentGimmick.type === 'shake') {
            let shakes = 0;
            for (let i = 1; i < mousePositionsRef.current.length; i++) {
              const dx = mousePositionsRef.current[i].x - mousePositionsRef.current[i-1].x;
              if (Math.abs(dx) > 50) shakes++;
            }
            if (shakes >= currentGimmick.shakeCount) {
              completeGimmick();
            }
          }
          
          // 원 그리기 체크 (간단한 구현)
          if (currentGimmick.type === 'spin' && mousePositionsRef.current.length >= 10) {
            // 각도 변화 계산
            let totalAngle = 0;
            const center = {
              x: window.innerWidth / 2,
              y: window.innerHeight / 2
            };
            for (let i = 1; i < mousePositionsRef.current.length; i++) {
              const prev = mousePositionsRef.current[i-1];
              const curr = mousePositionsRef.current[i];
              const angle1 = Math.atan2(prev.y - center.y, prev.x - center.x);
              const angle2 = Math.atan2(curr.y - center.y, curr.x - center.x);
              let dAngle = angle2 - angle1;
              if (dAngle > Math.PI) dAngle -= 2 * Math.PI;
              if (dAngle < -Math.PI) dAngle += 2 * Math.PI;
              totalAngle += dAngle;
            }
            if (Math.abs(totalAngle) >= currentGimmick.rotations * 2 * Math.PI) {
              completeGimmick();
            }
          }
        }
      }
    };
    
    const handleClick = (e) => {
      if (gameState === 'playing') {
        if (currentGimmick) {
          if (currentGimmick.type === 'click' || currentGimmick.type === 'clickMash') {
            setCurrentGimmick(prev => {
              if (prev.type === 'click') {
                completeGimmick();
                return prev;
              }
              const newProgress = (prev.progress || 0) + 1;
              if (newProgress >= prev.count) {
                completeGimmick();
              }
              return { ...prev, progress: newProgress };
            });
          }
        } else {
          // 버튼 클릭으로 비트 입력
          handleBeat();
        }
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, [gameState, currentGimmick, handleBeat, completeGimmick]);
  
  // 기믹 타이머
  useEffect(() => {
    if (currentGimmick && !currentGimmick.completed) {
      const timer = setTimeout(() => {
        failGimmick();
      }, currentGimmick.duration);
      
      return () => clearTimeout(timer);
    }
  }, [currentGimmick, failGimmick]);
  
  // 방해 효과 클래스 계산
  const getDisturbanceClasses = () => {
    if (gameState !== 'playing') return '';
    
    const classes = [];
    
    activeDisturbances.forEach(d => {
      switch (d.id) {
        case 'screenShake':
          if (Math.random() < 0.5) classes.push('shake');
          break;
        case 'strongRotation':
          classes.push('rotate-strong');
          break;
        case 'screenBlur':
          if (Math.random() < 0.3) classes.push('blur');
          break;
        case 'colorInvert':
          if (Math.random() < 0.2) classes.push('invert');
          break;
        case 'glitchEffect':
          if (Math.random() < 0.3) classes.push('glitch');
          break;
        case 'extremeRotation':
          classes.push('rotate-extreme');
          break;
        case 'cursorHide':
          classes.push('hide-cursor');
          break;
        case 'zoomInOut':
          classes.push('zoom');
          break;
        default:
          break;
      }
    });
    
    // 가이드바 상태
    if (guideBarState === 'glitch') classes.push('guide-glitch');
    if (guideBarState === 'fake') classes.push('guide-fake');
    
    return classes.join(' ');
  };
  
  // 타이밍 인디케이터 위치 계산
  const getIndicatorPosition = () => {
    // 0에서 시작해서 1까지 갔다가 다시 0으로
    // 0.5일 때 중앙 (정박)
    // beatPhase는 0-1 사이
    // 가이드 바: 왼쪽(0%) = 너무 빠름, 가운데(50%) = 정확, 오른쪽(100%) = 너무 느림
    
    // beatPhase 0 -> 이전 비트 직후 -> 오른쪽에서 시작
    // beatPhase 0.5 -> 비트 사이 -> 중앙
    // beatPhase 1 -> 다음 비트 직전 -> 왼쪽 끝
    
    // 반대로 해석: 인디케이터가 오른쪽에서 왼쪽으로 이동
    // beatPhase 0: 오른쪽 끝 (100%)
    // beatPhase 0.5: 가운데 (50%) - 여기서 치면 정박
    // beatPhase 1: 왼쪽 끝 (0%)
    
    // 실제로는 왼쪽에서 오른쪽으로 이동하게
    // 왼쪽(0%)에서 시작해서 가운데(50%)를 지나 오른쪽(100%)으로
    // beatPhase가 0.5 근처일 때 가운데
    
    // 더 직관적으로: 
    // beatPhase 0 = 비트 직후 = 새 사이클 시작 = 왼쪽에서 시작
    // beatPhase 0.5 = 중간 지점 = 가운데 (여기서 누르면 틀림)
    // beatPhase ~1 = 다음 비트 직전 = 오른쪽 끝 (곧 비트)
    
    // 정박은 beatPhase가 0이거나 1에 가까울 때
    // 가이드 바는 다음 비트까지 얼마나 남았는지를 보여줌
    
    // 수정된 로직:
    // - 인디케이터가 왼쪽에서 오른쪽으로 계속 이동
    // - 가운데(50%)에 도달할 때가 비트 타이밍
    // - 즉, beatPhase를 그대로 사용하되 0.5를 기준점으로
    
    // beatPhase: 0 -> 0.5 -> 1 -> 0 (반복)
    // 원하는 움직임: 0% -> 50% -> 100% -> 0% -> 50%...
    // 가운데가 정박이 되려면:
    // beatPhase 0 또는 1 근처가 정박
    
    // 인디케이터 위치를 beatPhase에 맞춤
    // beatPhase 0 = position 50% (정박 직후)
    // beatPhase 0.5 = position 100% (중간)
    // beatPhase ~1 = position 50% (정박 직전)
    
    // 삼각파 형태로 움직이게
    // beatPhase 0~0.5: 50% -> 100% (중앙에서 오른쪽으로)
    // beatPhase 0.5~1: 100% -> 50% (오른쪽에서 중앙으로, 다음 비트)
    
    // 이렇게 하면 가운데가 비트 타이밍이 됨
    
    // 더 단순하게: 그냥 왼쪽에서 오른쪽으로 쭉 가고, 
    // 가운데 도달할 때 비트 사운드가 나게
    // 현재 beatPhase가 0.5를 기준으로 정박을 판정하면 됨
    
    // 아니, 요청사항 다시 읽어보면:
    // "왼쪽은 너무 빠름, 가운데는 정확, 오른쪽은 너무 느림"
    // 인디케이터가 왼쪽에서 오른쪽으로 이동
    // 가운데에 있을 때 버튼을 누르면 정확
    
    // 즉, 인디케이터가 가운데에 있을 때 = 비트 타이밍
    // beatPhase 0 또는 1에 가까울 때 = 비트 타이밍
    
    // position = beatPhase * 100% 이면
    // beatPhase 0: 왼쪽 (0%)
    // beatPhase 0.5: 가운데 (50%)
    // beatPhase 1: 오른쪽 (100%)
    
    // 근데 비트는 beatPhase가 0일 때 발생함 (우리 코드에서)
    // 그래서 beatPhase 0일 때 가운데에 있어야 함
    
    // position = 50 + (beatPhase - 0.5) * 100
    // beatPhase 0: 50 + (-0.5) * 100 = 0% (왼쪽)... 아닌데
    
    // 다시 생각:
    // beatPhase 0 -> 비트 발생 -> 가운데여야 함 (50%)
    // beatPhase 0.25 -> 비트 후 조금 -> 오른쪽으로 이동 (75%)
    // beatPhase 0.5 -> 중간 -> 오른쪽 끝에서 왼쪽으로 (다시 가운데로)
    // beatPhase 0.75 -> 다음 비트 가까이 -> 25%
    // beatPhase ~1 -> 다음 비트 직전 -> 50% 근처
    
    // 또는 더 단순하게:
    // beatPhase 0 -> 50% (가운데, 정박)
    // beatPhase 0.5 -> 0% 또는 100% (끝)
    // 삼각파로 왔다갔다
    
    // 삼각파 계산:
    // if beatPhase < 0.5: position = 50% + beatPhase * 100% = 50-100%
    // if beatPhase >= 0.5: position = 50% + (1 - beatPhase) * 100% = 50-100%... 아니다
    
    // 좀 더 단순하게, 코사인 사용:
    // position = 50 + 50 * cos(beatPhase * 2 * PI)
    // beatPhase 0: 50 + 50 = 100%... 아니다
    
    // 제일 단순한 방법:
    // 인디케이터가 왼쪽(0%)에서 오른쪽(100%)으로 계속 이동
    // 가운데(50%) 통과할 때가 비트
    // 근데 우리 beatPhase는 0에서 1로 감
    // 그러면:
    // - beatPhase 0 = 비트 직후 = 가운데 조금 지남 = 50% 조금 지남
    // - 인디케이터가 50%를 지나는 순간이 비트
    
    // beatPhase가 0.5 근처일 때 50%가 되게 하면:
    // position = beatPhase * 100%
    // 그러면 beatPhase 0.5 = 50%
    // 하지만 비트는 beatPhase 0에서 발생
    
    // 이렇게 하자:
    // 비트 시점(beatPhase=0)에서 position=50%
    // position = ((beatPhase + 0.5) % 1) * 100
    // beatPhase 0: (0.5 % 1) * 100 = 50%
    // beatPhase 0.25: 0.75 * 100 = 75%
    // beatPhase 0.5: 1 * 100 = 100% -> 0 * 100 = 0% (넘어감)
    // beatPhase 0.75: 0.25 * 100 = 25%
    // beatPhase ~1: ~0.5 * 100 = ~50%
    
    // 이게 맞는 것 같다!
    let position = ((beatPhase + 0.5) % 1) * 100;
    
    // 가이드바 속이기 효과
    if (guideBarState === 'fake') {
      // 엇박 표시 - 0.25 오프셋
      position = ((beatPhase + 0.25) % 1) * 100;
    }
    
    return position;
  };

  // 렌더링
  return (
    <div 
      ref={gameContainerRef}
      className={`game-container ${getDisturbanceClasses()}`}
    >
      {/* 메인 메뉴 */}
      {gameState === 'menu' && (
        <div className="main-menu">
          <h1 className="game-title">RHYTHM FOCUS</h1>
          <p className="game-subtitle">집중력의 한계에 도전하세요</p>
          <button className="menu-button" onClick={startGame}>
            🎮 START GAME
          </button>
          <p style={{ marginTop: '30px', color: 'var(--text-muted)', fontSize: '14px' }}>
            Press ENTER or Click to Start
          </p>
          <p style={{ marginTop: '10px', color: 'var(--text-muted)', fontSize: '12px' }}>
            SPACE / Click = Beat | ESC = Pause
          </p>
        </div>
      )}
      
      {/* 게임 플레이 */}
      {(gameState === 'playing' || gameState === 'paused') && (
        <>
          {/* 점수 패널 */}
          <div className="ui-panel score-panel">
            <div className="score-label">SCORE</div>
            <div className="score-value">{score.toLocaleString()}</div>
          </div>
          
          {/* 레벨 패널 */}
          <div className="ui-panel level-panel">
            <div className="score-label">LEVEL</div>
            <div className="level-value">{level}</div>
          </div>
          
          {/* 콤보 표시 */}
          {combo > 0 && (
            <div className="combo-display">
              <div className="combo-value">{combo}</div>
              <div className="combo-label">COMBO</div>
            </div>
          )}
          
          {/* 타이밍 가이드 바 */}
          <div className="timing-guide-container">
            <div className="timing-guide-bar">
              <div className="center-marker" />
              <div 
                className={`timing-indicator ${isButtonPressed ? 'hit' : ''}`}
                style={{ left: `${getIndicatorPosition()}%` }}
              />
            </div>
            <div className="timing-labels">
              <span>TOO FAST ⚡</span>
              <span>PERFECT 🎯</span>
              <span>TOO SLOW 🐌</span>
            </div>
          </div>
          
          {/* 메인 비트 버튼 */}
          <div className="beat-button-container">
            <button 
              className={`beat-button ${isButtonPressed ? 'pressed pulse' : ''}`}
              onClick={handleBeat}
            >
              <div className="beat-button-inner">
                BEAT!
              </div>
            </button>
          </div>
          
          {/* 체력 바 */}
          <div className="health-bar-container">
            <div className="health-bar-bg">
              <div 
                className="health-bar-fill" 
                style={{ width: `${health}%` }}
              />
              <div className="health-text">
                {health}% HP
              </div>
            </div>
          </div>
          
          {/* 판정 표시 */}
          {lastJudgment && (
            <div className={`judgment-display ${lastJudgment.type}`}>
              {lastJudgment.message}
            </div>
          )}
          
          {/* 가짜 버튼들 */}
          {fakeButtons.map(btn => (
            <div
              key={btn.id}
              className="fake-button"
              style={{ left: `${btn.x}%`, top: `${btn.y}%` }}
              onClick={(e) => {
                e.stopPropagation();
                // 가짜 버튼 클릭시 아무 일도 안 일어남 (함정)
              }}
            />
          ))}
        </>
      )}
      
      {/* 일시정지 메뉴 */}
      {gameState === 'paused' && (
        <div className="pause-overlay">
          <h2 className="pause-title">PAUSED</h2>
          <div className="pause-menu">
            <button className="pause-button" onClick={togglePause}>
              ▶️ RESUME
            </button>
            <button className="pause-button" onClick={startGame}>
              🔄 RESTART
            </button>
            <button className="pause-button" onClick={goToMenu}>
              🏠 MAIN MENU
            </button>
          </div>
        </div>
      )}
      
      {/* 게임 오버 화면 */}
      {gameState === 'gameover' && (
        <div className="gameover-overlay">
          <h1 className="gameover-title">GAME OVER</h1>
          <div className="gameover-stats">
            <div className="stat-item">
              <div className="stat-value">{score.toLocaleString()}</div>
              <div className="stat-label">Final Score</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{level}</div>
              <div className="stat-label">Level Reached</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{maxCombo}</div>
              <div className="stat-label">Max Combo</div>
            </div>
          </div>
          <div className="pause-menu">
            <button className="pause-button" onClick={startGame}>
              🔄 PLAY AGAIN
            </button>
            <button className="pause-button" onClick={goToMenu}>
              🏠 MAIN MENU
            </button>
          </div>
          <p style={{ marginTop: '30px', color: 'var(--text-muted)', fontSize: '14px' }}>
            Press ENTER to Restart
          </p>
        </div>
      )}
      
      {/* 보너스 기믹 오버레이 */}
      {currentGimmick && !currentGimmick.completed && (
        <div className="gimmick-overlay">
          <div className="gimmick-title">{currentGimmick.name}</div>
          <div className="gimmick-description">{currentGimmick.description}</div>
          
          {/* 기믹별 UI */}
          {currentGimmick.type === 'qte' && currentGimmick.currentKey && (
            <div style={{ 
              fontSize: '72px', 
              fontFamily: 'Press Start 2P', 
              color: 'var(--accent)',
              marginBottom: '20px' 
            }}>
              {currentGimmick.currentKey.toUpperCase()}
            </div>
          )}
          
          {(currentGimmick.type === 'mash' || currentGimmick.type === 'clickMash') && (
            <div style={{ 
              fontSize: '36px', 
              color: 'var(--secondary)',
              marginBottom: '20px' 
            }}>
              {currentGimmick.progress || 0} / {currentGimmick.count}
            </div>
          )}
          
          {currentGimmick.type === 'typing' && (
            <div style={{ 
              fontSize: '48px', 
              fontFamily: 'monospace',
              color: 'var(--accent)',
              marginBottom: '20px' 
            }}>
              "{currentGimmick.text}"
            </div>
          )}
          
          {currentGimmick.type === 'hold' && (
            <div style={{ 
              fontSize: '24px', 
              color: holdStartTimeRef.current ? 'var(--success)' : 'var(--text-secondary)',
              marginBottom: '20px' 
            }}>
              {holdStartTimeRef.current ? '⬛ HOLDING...' : '⬜ Hold SPACE'}
            </div>
          )}
          
          <div className="gimmick-timer">
            <div 
              className="gimmick-timer-fill" 
              style={{ 
                width: `${Math.max(0, 100 - ((performance.now() - gimmickStartTimeRef.current) / currentGimmick.duration) * 100)}%` 
              }}
            />
          </div>
        </div>
      )}
      
      {/* 기믹 성공 표시 */}
      {currentGimmick && currentGimmick.completed && (
        <div className="gimmick-overlay" style={{ background: 'rgba(0, 255, 136, 0.3)' }}>
          <div className="gimmick-title" style={{ color: 'var(--success)' }}>
            ✅ SUCCESS!
          </div>
          <div style={{ fontSize: '36px', color: 'var(--accent)' }}>
            +{GAME_CONFIG.SCORE.BONUS_GIMMICK} BONUS
          </div>
        </div>
      )}
      
      {/* 점프 스케어 */}
      {jumpScare && (
        <div className="jumpscare-overlay">
          <div style={{ 
            fontSize: '200px', 
            animation: 'jumpscareShake 0.1s infinite' 
          }}>
            {jumpScare.id === 'ghost' && '👻'}
            {jumpScare.id === 'zombie' && '🧟'}
            {jumpScare.id === 'clown' && '🤡'}
            {jumpScare.id === 'jeff' && '😱'}
          </div>
        </div>
      )}
      
      {/* 가짜 시스템 화면 */}
      {fakeSystem === 'bluescreen' && (
        <div className="fake-system-screen bluescreen">
          <h1>:(</h1>
          <p>Your PC ran into a problem and needs to restart.</p>
          <p>We're just collecting some error info, and then we'll restart for you.</p>
          <p style={{ marginTop: '40px' }}>69% complete</p>
          <p style={{ marginTop: '60px', fontSize: '14px' }}>
            Stop code: RHYTHM_FOCUS_DISTRACTION
          </p>
        </div>
      )}
      
      {fakeSystem === 'windowsUpdate' && (
        <div className="fake-system-screen windows-update">
          <div className="update-circle" />
          <div className="update-text">Working on updates</div>
          <div className="update-percent">69%</div>
          <p style={{ marginTop: '20px' }}>Don't turn off your PC. This might take a while.</p>
        </div>
      )}
      
      {fakeSystem === 'reboot' && (
        <div className="fake-system-screen" style={{ background: 'black' }}>
          <div style={{ color: 'white', fontFamily: 'monospace', fontSize: '16px' }}>
            <p>Rebooting system...</p>
            <p style={{ marginTop: '10px' }}>BIOS Version: RHYTHM_FOCUS_v2.0</p>
            <p>Memory Test: 69420 KB OK</p>
            <p style={{ marginTop: '20px', animation: 'blink 1s infinite' }}>
              Press DEL to enter SETUP
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
