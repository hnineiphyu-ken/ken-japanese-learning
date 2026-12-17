import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { MONSTER_TIERS, OUTFITS } from '../engine/gameConfig.js';
import { findFriend, findOutfit } from '../engine/saveStore.js';
import { soundEngine } from '../engine/soundEngine.js';
import { getNebbyPoseMetric } from './nebbyPoseMetrics.js';
import './arenaAnimations.css';

const CHAR_BASE = '/kotoba-battle/assets/characters';
const OUTFIT_POSES = ['front', 'blink', 'anticipation', 'cast', 'release', 'hurt', 'defeat', 'victory'];
const MONSTER_POSES = ['inhale', 'charge', 'release', 'hurt', 'defeat'];

const STAGE_STARS = [
  { x: 44, y: 52, r: 2.2, d: '0s' },
  { x: 160, y: 38, r: 1.8, d: '0.4s' },
  { x: 268, y: 46, r: 2.4, d: '0.8s' },
  { x: 344, y: 34, r: 1.6, d: '1.1s' },
  { x: 482, y: 62, r: 2.2, d: '0.3s' },
  { x: 78, y: 128, r: 1.5, d: '1.4s' },
  { x: 468, y: 146, r: 1.8, d: '0.7s' },
  { x: 218, y: 92, r: 1.4, d: '1.7s' },
];

function FourPointStarSvg({ color = '#f6c453', core = '#ffffff' }) {
  return (
    <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill={color} opacity="0.28" />
      <path
        d="M24 3 L29 19 L45 24 L29 29 L24 45 L19 29 L3 24 L19 19 Z"
        fill={color}
      />
      <path
        d="M24 11 L27 21 L37 24 L27 27 L24 37 L21 27 L11 24 L21 21 Z"
        fill={core}
      />
    </svg>
  );
}

function StarburstSvg({ color = '#f6c453', hearts = false }) {
  const rays = Array.from({ length: 8 }, (_, i) => (i * 45 * Math.PI) / 180);
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <circle cx="60" cy="60" r="24" fill={color} opacity="0.22" />
      {rays.map((ang, idx) => {
        const x = 60 + Math.cos(ang) * 44;
        const y = 60 + Math.sin(ang) * 44;
        return (
          <g key={idx} transform={`translate(${x}, ${y})`}>
            {hearts && idx % 2 === 1 ? (
              <path
                d="M0 5 C-4 1,-8 -2,-5 -6 C-3 -8,0 -5,0 -3 C0 -5,3 -8,5 -6 C8 -2,4 1,0 5 Z"
                fill="#f9a8d4"
              />
            ) : (
              <path d="M0 -8 L2.4 -2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4 -2.4 Z" fill={color} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function PeakFriendFlashSvg() {
  return (
    <svg viewBox="0 0 180 180" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="kb-friend-flash-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="55%" stopColor="#fce7f3" stopOpacity="0.96" />
          <stop offset="85%" stopColor="#f9a8d4" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f9a8d4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="90" cy="90" r="82" fill="url(#kb-friend-flash-grad)" />
      <path
        d="M90 8 L104 72 L168 90 L104 108 L90 172 L76 108 L12 90 L76 72 Z"
        fill="#ffffff"
        opacity="0.95"
      />
    </svg>
  );
}

function ShieldDomeSvg({ layers, isBoss }) {
  if (layers <= 0) return null;
  const rx = isBoss ? 104 : 96;
  const domeTop = isBoss ? 16 : 28;
  const baseY = 196;
  const midY = domeTop + (baseY - domeTop) * 0.44;
  const cx = 110;
  const domePath = `M ${cx - rx} ${baseY} L ${cx - rx * 0.92} ${midY} L ${cx - rx * 0.45} ${domeTop} L ${cx + rx * 0.45} ${domeTop} L ${cx + rx * 0.92} ${midY} L ${cx + rx} ${baseY} Z`;

  return (
    <svg viewBox="0 0 220 200" width="100%" height="100%" aria-hidden="true">
      <path
        d={domePath}
        fill="#67e8f9"
        fillOpacity={layers >= 2 ? 0.14 : 0.1}
        stroke="#67e8f9"
        strokeWidth={layers >= 2 ? 3 : 2.2}
        strokeOpacity={layers >= 2 ? 0.92 : 0.72}
      />
      <line
        x1={cx - rx + 8}
        y1={baseY - 2}
        x2={cx + rx - 8}
        y2={baseY - 2}
        stroke="#a5f3fc"
        strokeWidth="2.5"
        strokeOpacity="0.72"
      />
      {layers === 1 ? (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d={`M ${cx - rx * 0.52} ${domeTop + 42} L ${cx - rx * 0.25} ${domeTop + 72} L ${cx} ${domeTop + 56} L ${cx + rx * 0.34} ${domeTop + 98}`}
            stroke="#ffffff"
            strokeWidth="2.2"
          />
          <path
            d={`M ${cx - rx * 0.4} ${domeTop + 78} L ${cx - rx * 0.14} ${domeTop + 112} L ${cx + rx * 0.22} ${domeTop + 128}`}
            stroke="#f6c453"
            strokeWidth="1.6"
          />
        </g>
      ) : null}
    </svg>
  );
}

const ArenaStage = forwardRef(function ArenaStage(
  { outfitId, companionId, enemySprite, isBoss, shieldLayers, friendShieldLeft, enemyDevil },
  ref
) {
  const isAnimTest =
    typeof window !== 'undefined' && window.location.search.includes('animTest=1');

  const [testOutfitId, setTestOutfitId] = useState(null);
  const [testEnemySprite, setTestEnemySprite] = useState(null);

  const effectiveOutfitId = testOutfitId || outfitId || 'star-guardian';
  const effectiveEnemySprite = testEnemySprite || enemySprite || 'star-slime';
  const outfit = findOutfit(effectiveOutfitId);
  const outfitPrefix = outfit?.texturePrefix || 'nebby';
  const companion = findFriend(companionId);

  const [stageState, setStageState] = useState({
    shieldLayers,
    friendShieldLeft,
    enemyDevil,
    isFriend: false,
  });

  const [nebbyPose, setNebbyPoseRaw] = useState('front');
  const [nebbyPrevPose, setNebbyPrevPose] = useState(null);
  const nebbyPoseRef = useRef('front');
  const setNebbyPose = useCallback((pose) => {
    if (nebbyPoseRef.current !== pose) setNebbyPrevPose(nebbyPoseRef.current);
    nebbyPoseRef.current = pose;
    setNebbyPoseRaw(pose);
  }, []);
  const [nebbyAnim, setNebbyAnim] = useState('idle');
  const [enemyPose, setEnemyPose] = useState('idle');
  const [enemyAnim, setEnemyAnim] = useState('idle');
  const [shieldRipple, setShieldRipple] = useState(false);
  const [barrierPulse, setBarrierPulse] = useState(false);
  const [friendFlash, setFriendFlash] = useState(false);

  const [projectile, setProjectile] = useState(null); // { id, side: 'nebby' | 'enemy' }
  const [bursts, setBursts] = useState([]);
  const [rings, setRings] = useState([]);
  const [floats, setFloats] = useState([]);

  const timersRef = useRef([]);
  const fxIdRef = useRef(1);
  const battleActiveRef = useRef(true);
  const nebbyAnimRef = useRef('idle');
  const enemyAnimRef = useRef('idle');
  const prevStateRef = useRef({ enemySprite, isBoss });

  nebbyAnimRef.current = nebbyAnim;
  enemyAnimRef.current = enemyAnim;

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const pushBurst = useCallback((xPct, yPct, color, hearts = false) => {
    const id = fxIdRef.current++;
    setBursts((prev) => [...prev, { id, xPct, yPct, color, hearts }]);
    schedule(() => {
      setBursts((prev) => prev.filter((item) => item.id !== id));
    }, 600);
  }, [schedule]);

  const pushRing = useCallback((xPct, yPct, color) => {
    const id = fxIdRef.current++;
    setRings((prev) => [...prev, { id, xPct, yPct, color }]);
    schedule(() => {
      setRings((prev) => prev.filter((item) => item.id !== id));
    }, 460);
  }, [schedule]);

  const pushFloat = useCallback((xPct, yPct, text, color = '#fde68a', sizePx = 20) => {
    const id = fxIdRef.current++;
    setFloats((prev) => [...prev, { id, xPct, yPct, text, color, sizePx }]);
    schedule(() => {
      setFloats((prev) => prev.filter((item) => item.id !== id));
    }, 920);
  }, [schedule]);

  const triggerShieldRipple = useCallback(() => {
    setShieldRipple(false);
    window.requestAnimationFrame(() => setShieldRipple(true));
    schedule(() => setShieldRipple(false), 280);
  }, [schedule]);

  // Preload active Nebby outfit + monster devil/cute + companion sprites with zero flicker
  useEffect(() => {
    const urls = new Set();
    for (const pose of OUTFIT_POSES) {
      urls.add(`${CHAR_BASE}/${outfitPrefix}-${pose}.webp`);
    }
    urls.add(`${CHAR_BASE}/${effectiveEnemySprite}.webp`);
    urls.add(`${CHAR_BASE}/${effectiveEnemySprite}-victory.webp`);
    urls.add(`${CHAR_BASE}/devil-${effectiveEnemySprite}.webp`);
    for (const pose of MONSTER_POSES) {
      urls.add(`${CHAR_BASE}/devil-${effectiveEnemySprite}-${pose}.webp`);
    }
    if (companion?.sprite) {
      urls.add(`${CHAR_BASE}/${companion.sprite}.webp`);
    }
    for (const src of urls) {
      const img = new window.Image();
      img.src = src;
    }
  }, [outfitPrefix, effectiveEnemySprite, companion?.sprite]);

  // Sync external HUD/setup props without resetting ongoing animations unless battle changed
  useEffect(() => {
    const battleChanged =
      prevStateRef.current.enemySprite !== enemySprite ||
      prevStateRef.current.isBoss !== isBoss;
    prevStateRef.current = { enemySprite, isBoss };

    if (battleChanged) {
      clearTimers();
      battleActiveRef.current = true;
      setNebbyPose('front');
      setNebbyAnim('idle');
      setEnemyPose('idle');
      setEnemyAnim('idle');
      setProjectile(null);
      setFriendFlash(false);
      setStageState({
        shieldLayers,
        friendShieldLeft,
        enemyDevil,
        isFriend: false,
      });
      return;
    }

    setStageState((prev) => ({
      ...prev,
      shieldLayers,
      friendShieldLeft,
      enemyDevil: prev.isFriend ? false : enemyDevil,
    }));
  }, [enemySprite, isBoss, shieldLayers, friendShieldLeft, enemyDevil, clearTimers]);

  // Natural grounded blink cadence — strictly skipped whenever actor is not in idle
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!battleActiveRef.current || nebbyAnimRef.current !== 'idle') return;
      setNebbyPose('blink');
      schedule(() => {
        if (battleActiveRef.current && nebbyAnimRef.current === 'idle') {
          setNebbyPose('front');
        }
      }, 130);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [schedule]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Actions implementing Yuki's Path 1 Spec
  const playNebbyAttack = useCallback(
    ({ damage, healed, combo, shieldCracked, shieldBroken, shieldLayers: nextShield }) => {
      clearTimers();
      battleActiveRef.current = true;
      setFriendFlash(false);

      // Beat 1 (0ms): snap anticipation + slight pull-back
      setNebbyPose('anticipation');
      setNebbyAnim('anticipation');

      // Beat 2 (230ms): cast in-between pose (hands gather at chest star)
      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('cast');
        setNebbyAnim('cast');
      }, 230);
      // Beat 3 (420ms): release + lunge + star projectile
      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('release');
        setNebbyAnim('release');
        soundEngine.beam();
        setProjectile({ id: fxIdRef.current++, side: 'nebby' });
      }, 420);

      // Beat 3 (400ms): impact flash + starburst + enemy horizontal knockback recoil
      schedule(() => {
        setProjectile(null);
        setStageState((prev) => ({
          ...prev,
          shieldLayers: nextShield ?? prev.shieldLayers,
        }));
        pushRing(76, 59, '#f6c453');
        pushBurst(76, 59, '#f6c453');
        setEnemyPose('hurt');
        setEnemyAnim('hurt');
        pushFloat(76, 40, `-${damage}`, '#fde68a', 22);

        if (healed > 0) {
          pushFloat(22, 42, `+${healed} HP`, '#6ee7b7', 16);
        }
        if (combo >= 3 && combo % 3 === 0) {
          pushFloat(50, 28, `★ Combo ${combo}!`, '#f0abfc', 17);
        }
        if (shieldBroken) {
          soundEngine.shieldBreak();
          pushBurst(76, 58, '#67e8f9');
          pushRing(76, 58, '#67e8f9');
          pushFloat(76, 26, 'Shield ကျိုးပြီ!', '#67e8f9', 16);
        } else if (shieldCracked) {
          soundEngine.shieldCrack();
          triggerShieldRipple();
          pushFloat(76, 26, 'Shield အက်ပြီ', '#67e8f9', 15);
        } else if ((nextShield ?? 0) > 0) {
          triggerShieldRipple();
        }
      }, 720);

      // Beat 4 (1020ms): clean return to grounded idle
      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('front');
        setNebbyAnim('idle');
        setEnemyPose('idle');
        setEnemyAnim('idle');
      }, 1020);
    },
    [clearTimers, pushBurst, pushFloat, pushRing, schedule, triggerShieldRipple]
  );

  const playEnemyAttack = useCallback(
    ({ damage, friendShieldBlocked, friendShieldLeft: nextFriendShield }) => {
      clearTimers();
      battleActiveRef.current = true;

      // Beat 1 (0ms): snap inhale + pull back
      setEnemyPose('inhale');
      setEnemyAnim('inhale');

      // Beat 2 (170ms): snap release + lunge left + launch pink/violet SVG projectile (260ms)
      schedule(() => {
        if (!battleActiveRef.current) return;
        setEnemyPose('release');
        setEnemyAnim('release');
        soundEngine.beam();
        setProjectile({ id: fxIdRef.current++, side: 'enemy' });
      }, 240);

      // Beat 3 (430ms): impact (shield barrier pulse OR Nebby hurt horizontal knockback)
      schedule(() => {
        setProjectile(null);
        setStageState((prev) => ({
          ...prev,
          friendShieldLeft: nextFriendShield ?? prev.friendShieldLeft,
        }));

        if (friendShieldBlocked) {
          setBarrierPulse(true);
          schedule(() => setBarrierPulse(false), 540);
          pushBurst(22, 59, '#93c5fd');
          pushFloat(22, 36, '🛡 0', '#93c5fd', 18);
        } else {
          pushRing(22, 59, '#d86bb7');
          pushBurst(22, 59, '#d86bb7');
          setNebbyPose('hurt');
          setNebbyAnim('hurt');
          pushFloat(22, 40, `-${damage}`, '#f9a8d4', 21);
        }
      }, 560);

      // Beat 4 (700ms): settle cleanly to grounded idle
      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('front');
        setNebbyAnim('idle');
        setEnemyPose('idle');
        setEnemyAnim('idle');
      }, 980);
    },
    [clearTimers, pushBurst, pushFloat, pushRing, schedule]
  );

  const playSkillBreak = useCallback(
    ({ shieldCracked, shieldBroken, shieldLayers: nextShield }) => {
      clearTimers();
      battleActiveRef.current = true;
      setNebbyPose('cast');
      setNebbyAnim('cast');

      schedule(() => {
        setNebbyPose('release');
        setNebbyAnim('release');
        setStageState((prev) => ({
          ...prev,
          shieldLayers: nextShield ?? prev.shieldLayers,
        }));
        pushRing(76, 58, '#67e8f9');
        if (shieldBroken) {
          soundEngine.shieldBreak();
          pushBurst(76, 58, '#67e8f9');
          pushFloat(76, 30, 'Shield Break!', '#67e8f9', 18);
        } else if (shieldCracked) {
          soundEngine.shieldCrack();
          triggerShieldRipple();
          pushBurst(76, 58, '#67e8f9');
          pushFloat(76, 30, 'Shield အက်ပြီ', '#67e8f9', 16);
        }
      }, 280);

      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('front');
        setNebbyAnim('idle');
      }, 820);
    },
    [clearTimers, pushBurst, pushFloat, pushRing, schedule, triggerShieldRipple]
  );

  const playSkillHeal = useCallback(
    ({ healed }) => {
      clearTimers();
      battleActiveRef.current = true;
      setNebbyPose('cast');
      setNebbyAnim('heal');
      pushRing(22, 59, '#6ee7b7');
      pushBurst(22, 59, '#6ee7b7');
      pushFloat(22, 36, `+${healed} HP`, '#6ee7b7', 18);

      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('front');
        setNebbyAnim('idle');
      }, 760);
    },
    [clearTimers, pushBurst, pushFloat, pushRing, schedule]
  );

  const playEndPose = useCallback(
    (victory, onFriendTransform) => {
      clearTimers();
      battleActiveRef.current = false;
      setProjectile(null);

      if (victory) {
        soundEngine.victory();
        setNebbyPose('victory');
        setNebbyAnim('victory');
        setEnemyPose('defeat');
        setEnemyAnim('defeat-shake');
        pushBurst(22, 42, '#f6c453');

        // 420ms: trigger expanding white/pink SVG starburst flash covering enemy
        schedule(() => {
          setFriendFlash(true);
        }, 420);

        // 580ms (AT PEAK FLASH): 0ms instant swap to Cute Friend + celebration bounce!
        schedule(() => {
          setStageState((prev) => ({
            ...prev,
            shieldLayers: 0,
            enemyDevil: false,
            isFriend: true,
          }));
          setEnemyPose('friend');
          setEnemyAnim('friend-bounce');
          pushBurst(76, 56, '#f9a8d4', true);
          pushFloat(76, 30, '💗 Friend!', '#f9a8d4', 20);
          onFriendTransform?.();
        }, 580);

        // Clear flash & settle cleanly into idle
        schedule(() => {
          setFriendFlash(false);
          setNebbyAnim('idle');
          setEnemyAnim('idle');
        }, 1750);
      } else {
        soundEngine.defeat();
        setNebbyPose('defeat');
        setNebbyAnim('defeat');
        setEnemyPose('victory');
        setEnemyAnim('victory');
        pushFloat(44, 24, '💗 အားမလျော့နဲ့!', '#f9a8d4', 16);
      }
    },
    [clearTimers, pushBurst, pushFloat, schedule]
  );

  const syncSetup = useCallback(
    (nextState) => {
      setStageState((prev) => ({
        ...prev,
        ...nextState,
        enemyDevil: prev.isFriend ? false : (nextState.enemyDevil ?? prev.enemyDevil),
      }));
    },
    []
  );

  useImperativeHandle(
    ref,
    () => ({
      syncSetup,
      playNebbyAttack,
      playEnemyAttack,
      playSkillBreak,
      playSkillHeal,
      playEndPose,
    }),
    [syncSetup, playNebbyAttack, playEnemyAttack, playSkillBreak, playSkillHeal, playEndPose]
  );

  // Resolve image paths cleanly with zero ghost overlap
  const nebbyImgSrc = `${CHAR_BASE}/${outfitPrefix}-${nebbyPose}.webp`;
  const nebbyMetric = useMemo(
    () => getNebbyPoseMetric(outfitPrefix, nebbyPose),
    [outfitPrefix, nebbyPose]
  );

  let enemyImgSrc;
  if (stageState.isFriend || enemyPose === 'friend') {
    enemyImgSrc = `${CHAR_BASE}/${effectiveEnemySprite}-victory.webp`;
  } else if (stageState.enemyDevil) {
    enemyImgSrc =
      enemyPose === 'idle'
        ? `${CHAR_BASE}/devil-${effectiveEnemySprite}.webp`
        : enemyPose === 'victory'
          ? `${CHAR_BASE}/devil-${effectiveEnemySprite}-victory.webp`
          : `${CHAR_BASE}/devil-${effectiveEnemySprite}-${enemyPose}.webp`;
  } else {
    enemyImgSrc = `${CHAR_BASE}/${effectiveEnemySprite}.webp`;
  }

  const isStarGuardian = outfitPrefix === 'nebby';
  const isSlime = effectiveEnemySprite === 'star-slime';

  // Reset helper for ?animTest=1 bar
  const resetAnimPreview = () => {
    clearTimers();
    battleActiveRef.current = true;
    setFriendFlash(false);
    setProjectile(null);
    setNebbyPose('front');
    setNebbyAnim('idle');
    setEnemyPose('idle');
    setEnemyAnim('idle');
    setStageState({
      shieldLayers: 2,
      friendShieldLeft: 1,
      enemyDevil: true,
      isFriend: false,
    });
  };

  return (
    <div className="kb-arena-canvas-host" aria-label="Kotoba Battle Arena">
      <div className="kb-stage-viewport">
        {isAnimTest ? (
          <div className="kb-anim-test-bar">
            <select
              className="kb-anim-test-select"
              aria-label="Test Skin"
              value={effectiveOutfitId}
              onChange={(e) => {
                setTestOutfitId(e.target.value);
                resetAnimPreview();
              }}
            >
              {OUTFITS.map((o) => (
                <option key={o.id} value={o.id}>{o.name}</option>
              ))}
            </select>
            <select
              className="kb-anim-test-select"
              aria-label="Test Monster"
              value={effectiveEnemySprite}
              onChange={(e) => {
                setTestEnemySprite(e.target.value);
                resetAnimPreview();
              }}
            >
              {MONSTER_TIERS.map((m) => (
                <option key={m.sprite} value={m.sprite}>{m.name}</option>
              ))}
            </select>
            <button
              type="button"
              className="kb-anim-test-btn"
              onClick={() =>
                playNebbyAttack({
                  damage: 12,
                  healed: 0,
                  combo: 3,
                  shieldCracked: stageState.shieldLayers > 1,
                  shieldBroken: stageState.shieldLayers === 1,
                  shieldLayers: Math.max(0, stageState.shieldLayers - 1),
                })
              }
            >
              Nebby Atk
            </button>
            <button
              type="button"
              className="kb-anim-test-btn"
              onClick={() =>
                playEnemyAttack({
                  damage: 8,
                  friendShieldBlocked: false,
                  friendShieldLeft: stageState.friendShieldLeft,
                })
              }
            >
              Enemy Atk
            </button>
            <button
              type="button"
              className="kb-anim-test-btn"
              onClick={() =>
                playSkillBreak({
                  shieldCracked: stageState.shieldLayers > 1,
                  shieldBroken: stageState.shieldLayers <= 1,
                  shieldLayers: Math.max(0, stageState.shieldLayers - 1),
                })
              }
            >
              Shield Break
            </button>
            <button
              type="button"
              className="kb-anim-test-btn"
              onClick={() => playSkillHeal({ healed: 20 })}
            >
              Heal
            </button>
            <button
              type="button"
              className="kb-anim-test-btn"
              onClick={() => playEndPose(true)}
            >
              Devil→Friend
            </button>
            <button
              type="button"
              className="kb-anim-test-btn"
              onClick={() => playEndPose(false)}
            >
              Defeat
            </button>
            <button
              type="button"
              className="kb-anim-test-btn"
              onClick={resetAnimPreview}
            >
              Reset
            </button>
          </div>
        ) : null}

        <div className="kb-stage-canvas">
          {/* Cosmic Ambient Glow + Stars + Lavender-Gold Crystal Platform */}
          <svg
            className="kb-stage-backdrop-svg"
            viewBox="0 0 540 360"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="kb-glow-l" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f9a8d4" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="kb-glow-m" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="kb-glow-r" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#d86bb7" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="kb-plat-rim" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#a78bda" />
                <stop offset="100%" stopColor="#46307e" />
              </linearGradient>
              <linearGradient id="kb-plat-top" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f3eaff" />
                <stop offset="55%" stopColor="#e4d5fa" />
                <stop offset="100%" stopColor="#a98bd9" />
              </linearGradient>
            </defs>

            <circle cx="120" cy="235" r="195" fill="url(#kb-glow-l)" />
            <circle cx="270" cy="195" r="245" fill="url(#kb-glow-m)" />
            <circle cx="420" cy="235" r="195" fill="url(#kb-glow-r)" />

            {STAGE_STARS.map((s, i) => (
              <circle
                key={i}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill="#fde68a"
                className="kb-stage-star"
                style={{ animationDelay: s.d }}
              />
            ))}

            <ellipse cx="270" cy="348" rx="230" ry="17" fill="#05081c" fillOpacity="0.45" />
            <ellipse
              cx="270"
              cy="332"
              rx="244"
              ry="22"
              fill="url(#kb-plat-rim)"
              stroke="#f6c453"
              strokeWidth="2.8"
              strokeOpacity="0.92"
            />
            <ellipse
              cx="270"
              cy="322"
              rx="244"
              ry="26"
              fill="url(#kb-plat-top)"
              stroke="#f6c453"
              strokeWidth="2"
              strokeOpacity="0.85"
            />
          </svg>

          {/* Companion Floating Badge */}
          {companion ? (
            <div className="kb-companion-badge">
              <div className="kb-companion-ring">
                <img src={`${CHAR_BASE}/${companion.sprite}.webp`} alt={companion.name} />
              </div>
              <span
                className={`kb-companion-shield-pill ${
                  stageState.friendShieldLeft <= 0 ? 'empty' : ''
                }`}
              >
                🛡{stageState.friendShieldLeft}
              </span>
            </div>
          ) : null}

          {barrierPulse ? <div className="kb-barrier-pulse" aria-hidden="true" /> : null}

          {/* Nebby Actor (0ms frame swap, single state enum, normalized pose scale & dx) */}
          <div className={`kb-actor-slot nebby ${isStarGuardian ? 'star-guardian' : ''}`}>
            <div className="kb-actor-anim" data-state={nebbyAnim}>
              <div
                className="kb-actor-norm"
                style={{
                  transform: `translateX(${(nebbyMetric.dx * 100) / 400}%) scale(${nebbyMetric.scale})`,
                }}
              >
                {nebbyPrevPose && nebbyPrevPose !== nebbyPose ? (
                  <img key={`prev-${nebbyPrevPose}-${nebbyPose}`} src={`${CHAR_BASE}/${outfitPrefix}-${nebbyPrevPose}.webp`} alt="" aria-hidden="true" className="kb-actor-img kb-pose-prev" />
                ) : null}
                <img key={nebbyPose} src={nebbyImgSrc} alt={outfit?.name || 'Nebby'} className="kb-actor-img kb-pose-in" />
                <img src={nebbyImgSrc} alt="" aria-hidden="true" className="kb-actor-img kb-hood-lag" />
              </div>
            </div>
          </div>

          {/* Enemy Actor (Devil before friend -> 0ms instant swap to Cute Friend on victory flash) */}
          <div
            className={`kb-actor-slot enemy ${isSlime ? 'slime' : ''} ${
              isBoss ? 'boss' : ''
            }`}
          >
            <div className="kb-actor-anim" data-state={enemyAnim}>
              <img src={enemyImgSrc} alt={effectiveEnemySprite} className="kb-actor-img" />
            </div>
          </div>

          {/* Enemy Shield Dome SVG */}
          {stageState.shieldLayers > 0 ? (
            <div className={`kb-shield-svg-wrap ${shieldRipple ? 'ripple' : ''}`}>
              <ShieldDomeSvg layers={stageState.shieldLayers} isBoss={isBoss} />
            </div>
          ) : null}

          {/* Spinning 4-Point SVG Projectile */}
          {projectile ? (
            <div key={projectile.id} className={`kb-projectile ${projectile.side}`}>
              <FourPointStarSvg
                color={projectile.side === 'nebby' ? '#f6c453' : '#d86bb7'}
                core="#ffffff"
              />
            </div>
          ) : null}

          {/* Impact Rings & Starbursts */}
          {rings.map((r) => (
            <div
              key={r.id}
              className="kb-fx-ring"
              style={{
                left: `${r.xPct}%`,
                top: `${r.yPct}%`,
                border: `4px solid ${r.color}`,
                background: `${r.color}1a`,
              }}
            />
          ))}
          {bursts.map((b) => (
            <div
              key={b.id}
              className="kb-fx-burst"
              style={{ left: `${b.xPct}%`, top: `${b.yPct}%` }}
            >
              <StarburstSvg color={b.color} hearts={b.hearts} />
            </div>
          ))}

          {/* Expanding Starburst Flash Cover for Devil -> Cute Friend Swap */}
          {friendFlash ? (
            <div className="kb-friend-flash">
              <PeakFriendFlashSvg />
            </div>
          ) : null}

          {/* Floating Combat Numbers & Messages */}
          {floats.map((f) => (
            <div
              key={f.id}
              className="kb-float-text"
              style={{
                left: `${f.xPct}%`,
                top: `${f.yPct}%`,
                color: f.color,
                fontSize: `${f.sizePx}px`,
              }}
            >
              {f.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default ArenaStage;
