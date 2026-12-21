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
      <path d="M24 3 L29 19 L45 24 L29 29 L24 45 L19 29 L3 24 L19 19 Z" fill={color} />
      <path d="M24 11 L27 21 L37 24 L27 27 L24 37 L21 27 L11 24 L21 21 Z" fill={core} />
    </svg>
  );
}

function BeamRibbonSvg({ side }) {
  const main = side === 'nebby' ? '#fde68a' : '#f9a8d4';
  const core = '#ffffff';
  return (
    <svg viewBox="0 0 260 80" width="100%" height="100%" aria-hidden="true">
      <path
        d="M 10 48 Q 130 14 250 44"
        stroke={main}
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        opacity="0.58"
      />
      <path
        d="M 10 48 Q 130 14 250 44"
        stroke={core}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.92"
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

function ShieldDomeSvg({ layers, isBoss, part }) {
  if (layers <= 0) return null;
  const cx = 110;
  const cy = 105;
  const rx = isBoss ? 104 : 100;
  const ry = isBoss ? 98 : 95;
  const back = part !== 'front';
  const front = part !== 'back';
  const glow = layers >= 3 ? 1 : layers === 2 ? 0.92 : 0.58;
  const trails = [
    { cy: 56, rx: 94, ry: 23, rot: -13 },
    { cy: 134, rx: 100, ry: 29, rot: 13 },
    { cy: 98, rx: 105, ry: 47, rot: -5 },
  ].slice(0, layers >= 3 ? 3 : layers === 2 ? 2 : 1);
  const stars = [
    [36, 36, 1.7], [62, 20, 1.2], [160, 24, 1.6],
    [188, 58, 1.2], [184, 150, 1.7], [38, 152, 1.4],
    [110, 12, 1.4], [24, 96, 1.1], [198, 104, 1.1],
  ];
  const sparkles = [
    [22, 70, 1], [198, 42, 0.85], [16, 116, 0.8],
    [204, 156, 1], [112, 50, 0.7], [150, 176, 0.75],
  ];
  const arc = (t, top) => `M ${cx - t.rx} ${t.cy} A ${t.rx} ${t.ry} 0 0 ${top ? 1 : 0} ${cx + t.rx} ${t.cy}`;
  const trailEls = (top) =>
    trails.flatMap((t, ti) => [
      <path
        key={`tb${ti}`}
        d={arc(t, top)}
        fill="none"
        stroke="#f6c453"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity={(top ? 0.34 : 0.5) * glow}
        transform={`rotate(${t.rot} ${cx} ${t.cy})`}
        className="kb-orbit-trail-base"
      />,
      <path
        key={`td${ti}`}
        d={arc(t, top)}
        fill="none"
        stroke="#fde68a"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeOpacity={(top ? 0.55 : 0.85) * glow}
        strokeDasharray={layers === 1 ? '2 7 26 12' : '0.1 6'}
        transform={`rotate(${t.rot} ${cx} ${t.cy})`}
        className="kb-orbit-trail"
      />,
    ]);

  return (
    <svg viewBox="0 0 220 200" width="100%" height="100%" aria-hidden="true" style={{ overflow: 'visible' }}>
      <defs>
        <radialGradient id={`kbNeb${part}`} cx="42%" cy="36%" r="68%">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.30" />
          <stop offset="42%" stopColor="#818cf8" stopOpacity="0.20" />
          <stop offset="74%" stopColor="#c084fc" stopOpacity="0.15" />
          <stop offset="92%" stopColor="#ec4899" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#312e81" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`kbVeil${part}`} cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0" />
          <stop offset="64%" stopColor="#93c5fd" stopOpacity="0.03" />
          <stop offset="87%" stopColor="#a78bfa" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#f0abfc" stopOpacity="0.30" />
        </radialGradient>
        <linearGradient id={`kbAuraRim${part}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="48%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#f0abfc" />
        </linearGradient>
        <filter id={`kbBlur${part}`} x="-45%" y="-45%" width="190%" height="190%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {back ? (
        <g className="kb-nebula-aura">
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#kbNeb${part})`} opacity={glow} />
          <g filter={`url(#kbBlur${part})`} opacity={glow}>
            <ellipse cx="76" cy="68" rx="58" ry="40" fill="#38bdf8" opacity="0.22" />
            <ellipse cx="148" cy="130" rx="62" ry="44" fill="#ec4899" opacity="0.18" />
            <ellipse cx="132" cy="56" rx="52" ry="32" fill="#a78bfa" opacity="0.24" />
            <ellipse cx="70" cy="142" rx="46" ry="30" fill="#6366f1" opacity="0.16" />
          </g>
          <ellipse cx={cx} cy={cy} rx={rx - 2} ry={ry - 2} fill="none" stroke={`url(#kbAuraRim${part})`} strokeWidth="1.7" strokeOpacity={0.5 * glow} />
        </g>
      ) : null}

      {back ? (
        <g className="kb-constellation" fill="none" stroke="#fde68a" strokeWidth="1" strokeOpacity={0.8 * glow}>
          <polyline points="34,40 54,26 74,38 94,27" />
          <polyline points="146,168 166,152 188,164" />
          <polyline points="28,128 44,142 62,136" />
        </g>
      ) : null}

      {back
        ? stars.map((s, i) => (
            <circle
              key={`st${i}`}
              cx={s[0]}
              cy={s[1]}
              r={s[2]}
              fill={i % 3 ? '#ffffff' : '#fde68a'}
              opacity={(0.45 + (i % 3) * 0.18) * glow}
              className="kb-shield-star"
              style={{ animationDelay: `${i * 0.37}s` }}
            />
          ))
        : null}

      {back ? trailEls(true) : null}

      {front ? <ellipse cx={cx} cy={cy} rx={rx - 2} ry={ry - 2} fill={`url(#kbVeil${part})`} opacity={glow} className="kb-nebula-veil" /> : null}
      {front ? (
        <path
          d={`M ${cx - rx + 2} ${cy} A ${rx - 2} ${ry - 2} 0 0 0 ${cx + rx - 2} ${cy}`}
          fill="none"
          stroke={`url(#kbAuraRim${part})`}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeOpacity={0.72 * glow}
          strokeDasharray={layers === 1 ? '44 14 70 16' : 'none'}
        />
      ) : null}

      {front ? trailEls(false) : null}

      {front
        ? sparkles.slice(0, layers >= 3 ? 6 : layers === 2 ? 5 : 3).map((s, i) => (
            <path
              key={`sp${i}`}
              d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z"
              fill="#fde68a"
              opacity={0.95 * glow}
              transform={`translate(${s[0]} ${s[1]}) scale(${s[2]})`}
              className="kb-shield-sparkle"
              style={{ animationDelay: `${i * 0.41}s` }}
            />
          ))
        : null}

      {front && layers === 1 ? (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${cx - 74} 38 L ${cx - 56} 58 L ${cx - 70} 78`} stroke="#ffffff" strokeWidth="2.2" strokeOpacity="0.9" />
          <path d={`M ${cx + 62} 30 L ${cx + 74} 52 L ${cx + 58} 72`} stroke="#f0abfc" strokeWidth="1.8" strokeOpacity="0.85" />
          <path d={`M ${cx - 34} 176 L ${cx - 16} 190 L ${cx + 4} 180`} stroke="#ffffff" strokeWidth="2" strokeOpacity="0.85" />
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
  const [testOutfitId, setTestOutfitId] = useState(outfitId || 'nebby');
  const [testEnemySprite, setTestEnemySprite] = useState(enemySprite || 'star-slime');
  const [slowMo, setSlowMo] = useState(false);

  const effectiveOutfitId = isAnimTest ? testOutfitId : outfitId;
  const effectiveEnemySprite = isAnimTest ? testEnemySprite : enemySprite;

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
  const [nebbyFlash, setNebbyFlash] = useState(false);
  const [enemyFlash, setEnemyFlash] = useState(false);
  const [stageShake, setStageShake] = useState(false);
  const [shieldRipple, setShieldRipple] = useState(false);
  const [barrierPulse, setBarrierPulse] = useState(false);
  const [friendFlash, setFriendFlash] = useState(false);

  const [muzzleOrb, setMuzzleOrb] = useState(null);
  const [beam, setBeam] = useState(null);
  const [projectile, setProjectile] = useState(null);
  const [bursts, setBursts] = useState([]);
  const [rings, setRings] = useState([]);
  const [sparks, setSparks] = useState([]);
  const [dusts, setDusts] = useState([]);
  const [smears, setSmears] = useState([]);
  const [floats, setFloats] = useState([]);

  const timersRef = useRef([]);
  const fxIdRef = useRef(1);
  const battleActiveRef = useRef(true);
  const nebbyAnimRef = useRef('idle');
  const prevStateRef = useRef({ enemySprite, isBoss });
  const slowMoRef = useRef(slowMo);

  nebbyAnimRef.current = nebbyAnim;
  slowMoRef.current = slowMo;

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
    setMuzzleOrb(null);
    setBeam(null);
    setProjectile(null);
    setBursts([]);
    setRings([]);
    setSparks([]);
    setDusts([]);
    setSmears([]);
    setFloats([]);
    setNebbyFlash(false);
    setEnemyFlash(false);
    setStageShake(false);
  }, []);

  const schedule = useCallback((fn, ms) => {
    const mult = slowMoRef.current ? 2 : 1;
    const id = window.setTimeout(fn, Math.round(ms * mult));
    timersRef.current.push(id);
    return id;
  }, []);

  const triggerPoseFlash = useCallback(
    (who) => {
      const setter = who === 'nebby' ? setNebbyFlash : setEnemyFlash;
      setter(false);
      window.requestAnimationFrame(() => setter(true));
      schedule(() => setter(false), 75);
    },
    [schedule]
  );

  const triggerStageShake = useCallback(() => {
    setStageShake(false);
    window.requestAnimationFrame(() => setStageShake(true));
    schedule(() => setStageShake(false), 145);
  }, [schedule]);

  const pushBurst = useCallback(
    (xPct, yPct, color, hearts = false) => {
      const id = fxIdRef.current++;
      setBursts((prev) => [...prev, { id, xPct, yPct, color, hearts }]);
      schedule(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 420);
    },
    [schedule]
  );

  const pushRing = useCallback(
    (xPct, yPct, color) => {
      const id = fxIdRef.current++;
      setRings((prev) => [...prev, { id, xPct, yPct, color }]);
      schedule(() => {
        setRings((prev) => prev.filter((item) => item.id !== id));
      }, 360);
    },
    [schedule]
  );

  const pushSparks = useCallback(
    (xPct, yPct, color = '#fde68a', count = 8) => {
      const batch = Array.from({ length: count }, (_, i) => {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const dist = 22 + Math.random() * 26;
        return {
          id: fxIdRef.current++,
          xPct,
          yPct,
          color: i % 2 === 0 ? '#ffffff' : color,
          dx: `${Math.round(Math.cos(ang) * dist)}px`,
          dy: `${Math.round(Math.sin(ang) * dist)}px`,
        };
      });
      setSparks((prev) => [...prev, ...batch]);
      const ids = new Set(batch.map((s) => s.id));
      schedule(() => {
        setSparks((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 280);
    },
    [schedule]
  );

  const pushDust = useCallback(
    (xPct, yPct = 89, dir = 1) => {
      const batch = Array.from({ length: 4 }, (_, i) => ({
        id: fxIdRef.current++,
        xPct,
        yPct,
        size: 7 + (i % 3) * 2.5,
        dx: `${Math.round(dir * (10 + i * 5))}px`,
        dy: `${-Math.round(7 + i * 3)}px`,
      }));
      setDusts((prev) => [...prev, ...batch]);
      const ids = new Set(batch.map((d) => d.id));
      schedule(() => {
        setDusts((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 290);
    },
    [schedule]
  );

  const pushSmear = useCallback(
    (xPct, yPct, color, dir = 1) => {
      const id = fxIdRef.current++;
      setSmears((prev) => [...prev, { id, xPct, yPct, color, dx: `${16 * dir}px` }]);
      schedule(() => {
        setSmears((prev) => prev.filter((item) => item.id !== id));
      }, 140);
    },
    [schedule]
  );

  const pushFloat = useCallback(
    (xPct, yPct, text, color = '#fde68a', sizePx = 20) => {
      const id = fxIdRef.current++;
      setFloats((prev) => [...prev, { id, xPct, yPct, text, color, sizePx }]);
      schedule(() => {
        setFloats((prev) => prev.filter((item) => item.id !== id));
      }, 800);
    },
    [schedule]
  );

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

  // Randomized natural grounded blink + occasional double-blink when idle
  useEffect(() => {
    let active = true;
    let blinkTimeout;
    const queueBlink = () => {
      const delay = 2500 + Math.random() * 1400;
      blinkTimeout = window.setTimeout(() => {
        if (!active) return;
        if (battleActiveRef.current && nebbyAnimRef.current === 'idle') {
          setNebbyPose('blink');
          schedule(() => {
            if (!active || !battleActiveRef.current || nebbyAnimRef.current !== 'idle') return;
            setNebbyPose('front');
            if (Math.random() < 0.2) {
              schedule(() => {
                if (!active || !battleActiveRef.current || nebbyAnimRef.current !== 'idle') return;
                setNebbyPose('blink');
                schedule(() => {
                  if (active && battleActiveRef.current && nebbyAnimRef.current === 'idle') {
                    setNebbyPose('front');
                  }
                }, 105);
              }, 95);
            }
          }, 125);
        }
        queueBlink();
      }, delay);
    };
    queueBlink();
    return () => {
      active = false;
      window.clearTimeout(blinkTimeout);
    };
  }, [schedule]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Tier 1+2 Actions (~540ms snappy rhythm, zero frozen hold, muzzle charge + beam + hit-stop + sparks)
  const playNebbyAttack = useCallback(
    ({ damage, healed, combo, shieldCracked, shieldBroken, shieldLayers: nextShield }) => {
      clearTimers();
      battleActiveRef.current = true;
      setFriendFlash(false);

      // Beat 1 (0ms): snap anticipation + pose-mask flash + muzzle charge orb
      setNebbyPose('anticipation');
      setNebbyAnim('anticipation');
      triggerPoseFlash('nebby');
      setMuzzleOrb({ id: fxIdRef.current++, xPct: 27, yPct: 57, color: '#fde68a' });

      // Beat 2 (115ms): lunge + smear + dust + beam ribbon + 4 staggered comet stars
      schedule(() => {
        if (!battleActiveRef.current) return;
        setMuzzleOrb(null);
        setNebbyPose('release');
        setNebbyAnim('release');
        triggerPoseFlash('nebby');
        pushSmear(23, 62, '#fde68a', 1);
        pushDust(18, 89, -1);
        soundEngine.beam();
        const fxId = fxIdRef.current++;
        setBeam({ id: fxId, side: 'nebby' });
        setProjectile({ id: fxId, side: 'nebby' });
      }, 115);

      // Beat 3 (275ms): hit-stop + stage shake + impact sparks + enemy tilt knockback
      schedule(() => {
        setProjectile(null);
        setBeam(null);
        setStageState((prev) => ({
          ...prev,
          shieldLayers: nextShield ?? prev.shieldLayers,
        }));
        triggerStageShake();
        pushRing(76, 58, '#f6c453');
        pushBurst(76, 58, '#f6c453');
        pushSparks(76, 58, '#fde68a', 8);
        pushDust(77, 89, 1);
        setEnemyPose('hurt');
        setEnemyAnim('hurt');
        pushFloat(76, 38, `-${damage}`, '#fde68a', 22);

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
          pushSparks(76, 58, '#67e8f9', 8);
          pushFloat(76, 26, 'Shield ကျိုးပြီ!', '#67e8f9', 16);
        } else if (shieldCracked) {
          soundEngine.shieldCrack();
          triggerShieldRipple();
          pushFloat(76, 26, 'Shield အက်ပြီ', '#67e8f9', 15);
        } else if ((nextShield ?? 0) > 0) {
          triggerShieldRipple();
        }
      }, 275);

      // Beat 4 (540ms): clean return to grounded idle
      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('front');
        setNebbyAnim('idle');
        setEnemyPose('idle');
        setEnemyAnim('idle');
      }, 540);
    },
    [clearTimers, pushBurst, pushDust, pushFloat, pushRing, pushSmear, pushSparks, schedule, triggerPoseFlash, triggerShieldRipple, triggerStageShake]
  );

  const playEnemyAttack = useCallback(
    ({ damage, friendShieldBlocked, friendShieldLeft: nextFriendShield }) => {
      clearTimers();
      battleActiveRef.current = true;

      // Beat 1 (0ms): snap inhale + pose-mask flash + muzzle charge orb
      setEnemyPose('inhale');
      setEnemyAnim('inhale');
      triggerPoseFlash('enemy');
      setMuzzleOrb({ id: fxIdRef.current++, xPct: 68, yPct: 57, color: '#f9a8d4' });

      // Beat 2 (125ms): lunge left + smear + dust + beam ribbon + comet stars
      schedule(() => {
        if (!battleActiveRef.current) return;
        setMuzzleOrb(null);
        setEnemyPose('release');
        setEnemyAnim('release');
        triggerPoseFlash('enemy');
        pushSmear(73, 62, '#f9a8d4', -1);
        pushDust(78, 89, 1);
        soundEngine.beam();
        const fxId = fxIdRef.current++;
        setBeam({ id: fxId, side: 'enemy' });
        setProjectile({ id: fxId, side: 'enemy' });
      }, 125);

      // Beat 3 (290ms): hit-stop + stage shake + barrier pulse OR Nebby tilted recoil
      schedule(() => {
        setProjectile(null);
        setBeam(null);
        setStageState((prev) => ({
          ...prev,
          friendShieldLeft: nextFriendShield ?? prev.friendShieldLeft,
        }));
        triggerStageShake();

        if (friendShieldBlocked) {
          setBarrierPulse(true);
          schedule(() => setBarrierPulse(false), 480);
          pushBurst(22, 58, '#93c5fd');
          pushSparks(22, 58, '#93c5fd', 6);
          pushFloat(22, 36, '🛡 0', '#93c5fd', 18);
        } else {
          pushRing(22, 58, '#d86bb7');
          pushBurst(22, 58, '#d86bb7');
          pushSparks(22, 58, '#f9a8d4', 7);
          pushDust(19, 89, -1);
          setNebbyPose('hurt');
          setNebbyAnim('hurt');
          pushFloat(22, 38, `-${damage}`, '#f9a8d4', 21);
        }
      }, 290);

      // Beat 4 (560ms): settle cleanly to grounded idle
      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('front');
        setNebbyAnim('idle');
        setEnemyPose('idle');
        setEnemyAnim('idle');
      }, 560);
    },
    [clearTimers, pushBurst, pushDust, pushFloat, pushRing, pushSmear, pushSparks, schedule, triggerPoseFlash, triggerStageShake]
  );

  const playSkillBreak = useCallback(
    ({ shieldCracked, shieldBroken, shieldLayers: nextShield }) => {
      clearTimers();
      battleActiveRef.current = true;
      setNebbyPose('cast');
      setNebbyAnim('cast');
      triggerPoseFlash('nebby');

      schedule(() => {
        setNebbyPose('release');
        setNebbyAnim('release');
        triggerPoseFlash('nebby');
        triggerStageShake();
        setStageState((prev) => ({
          ...prev,
          shieldLayers: nextShield ?? prev.shieldLayers,
        }));
        pushRing(76, 58, '#67e8f9');
        pushSparks(76, 58, '#67e8f9', 8);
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
      }, 135);

      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('front');
        setNebbyAnim('idle');
      }, 510);
    },
    [clearTimers, pushBurst, pushFloat, pushRing, pushSparks, schedule, triggerPoseFlash, triggerShieldRipple, triggerStageShake]
  );

  const playSkillHeal = useCallback(
    ({ healed }) => {
      clearTimers();
      battleActiveRef.current = true;
      setNebbyPose('cast');
      setNebbyAnim('heal');
      triggerPoseFlash('nebby');
      pushRing(22, 59, '#6ee7b7');
      pushBurst(22, 59, '#6ee7b7');
      pushSparks(22, 59, '#6ee7b7', 6);
      pushFloat(22, 36, `+${healed} HP`, '#6ee7b7', 18);

      schedule(() => {
        if (!battleActiveRef.current) return;
        setNebbyPose('front');
        setNebbyAnim('idle');
      }, 760);
    },
    [clearTimers, pushBurst, pushFloat, pushRing, pushSparks, schedule, triggerPoseFlash]
  );

  const playEndPose = useCallback(
    (victory, onFriendTransform) => {
      clearTimers();
      battleActiveRef.current = false;

      if (victory) {
        soundEngine.victory();
        setNebbyPose('victory');
        setNebbyAnim('victory');
        setEnemyPose('defeat');
        setEnemyAnim('defeat-shake');
        pushBurst(22, 42, '#f6c453');
        pushDust(21, 89, 1);

        // 420ms: expanding flash + zoom punch + ring + sparks
        schedule(() => {
          setFriendFlash(true);
          triggerStageShake();
          pushRing(76, 56, '#f9a8d4');
          pushSparks(76, 56, '#f9a8d4', 8);
        }, 420);

        // 580ms (AT PEAK FLASH): 0ms instant swap to Cute Friend + landing bounce + dust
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
          pushDust(76, 89, 1);
          pushFloat(76, 30, '💗 Friend!', '#f9a8d4', 20);
          onFriendTransform?.();
        }, 580);

        // Settle cleanly
        schedule(() => {
          setFriendFlash(false);
          setNebbyAnim('idle');
          setEnemyAnim('idle');
        }, 1220);
      } else {
        soundEngine.defeat();
        setNebbyPose('defeat');
        setNebbyAnim('defeat');
        setEnemyPose('victory');
        setEnemyAnim('victory');
        pushFloat(44, 24, '💗 အားမလျော့နဲ့!', '#f9a8d4', 16);
      }
    },
    [clearTimers, pushBurst, pushDust, pushFloat, pushRing, pushSparks, schedule, triggerStageShake]
  );

  const syncSetup = useCallback((nextState) => {
    setStageState((prev) => ({
      ...prev,
      ...nextState,
      enemyDevil: prev.isFriend ? false : (nextState.enemyDevil ?? prev.enemyDevil),
    }));
  }, []);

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

  const resetAnimPreview = () => {
    clearTimers();
    battleActiveRef.current = true;
    setFriendFlash(false);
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
      <div className="kb-stage-viewport" style={{ '--kb-speed': slowMo ? 2 : 1 }}>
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
              className={`kb-anim-test-btn ${slowMo ? 'active' : ''}`}
              onClick={() => setSlowMo((v) => !v)}
            >
              {slowMo ? '0.5x ON' : '0.5x Slow-Mo'}
            </button>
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

        <div className={`kb-stage-canvas ${stageShake ? 'shake' : ''}`}>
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

          {/* Ground Contact Shadows */}
          <div className="kb-shadow nebby" data-state={nebbyAnim} aria-hidden="true" />
          <div className="kb-shadow enemy" data-state={enemyAnim} aria-hidden="true" />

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

          {/* Nebby Actor */}
          <div className={`kb-actor-slot nebby ${isStarGuardian ? 'star-guardian' : ''}`}>
            <div className="kb-actor-anim" data-state={nebbyAnim}>
              <div
                className="kb-actor-norm"
                style={{
                  transform: `translateX(${(nebbyMetric.dx * 100) / 400}%) scale(${nebbyMetric.scale})`,
                }}
              >
                <img
                  src={nebbyImgSrc}
                  alt={outfit?.name || 'Nebby'}
                  className={`kb-actor-img ${nebbyFlash ? 'pose-flash' : ''}`}
                />
                <img
                  src={nebbyImgSrc}
                  alt=""
                  aria-hidden="true"
                  className="kb-actor-img kb-hood-lag"
                />
              </div>
            </div>
          </div>

          {/* Enemy Actor */}
          <div
            className={`kb-actor-slot enemy ${isSlime ? 'slime' : ''} ${
              isBoss ? 'boss' : ''
            }`}
          >
            <div className="kb-actor-anim" data-state={enemyAnim}>
              <img
                src={enemyImgSrc}
                alt={effectiveEnemySprite}
                className={`kb-actor-img ${enemyFlash ? 'pose-flash' : ''}`}
              />
            </div>
          </div>

          {/* Nebula Aura Shield SVG (Back + Front Orbit Trails) */}
          {stageState.shieldLayers > 0 ? (
            <>
              <div className={`kb-shield-svg-wrap kb-shield-back ${isBoss ? 'boss ' : ''}${shieldRipple ? 'ripple' : ''}`}>
                <ShieldDomeSvg layers={stageState.shieldLayers} isBoss={isBoss} part="back" />
              </div>
              <div className={`kb-shield-svg-wrap ${isBoss ? 'boss ' : ''}${shieldRipple ? 'ripple' : ''}`}>
                <ShieldDomeSvg layers={stageState.shieldLayers} isBoss={isBoss} part="front" />
              </div>
            </>
          ) : null}

          {/* Muzzle Charge Orb */}
          {muzzleOrb ? (
            <div
              key={muzzleOrb.id}
              className="kb-muzzle-orb"
              style={{
                left: `${muzzleOrb.xPct}%`,
                top: `${muzzleOrb.yPct}%`,
                background: `radial-gradient(circle, #ffffff 0%, ${muzzleOrb.color} 55%, rgba(255,255,255,0) 75%)`,
              }}
              aria-hidden="true"
            />
          ) : null}

          {/* Luminous Beam Ribbon */}
          {beam ? (
            <div key={`beam-${beam.id}`} className={`kb-beam-ribbon ${beam.side}`} aria-hidden="true">
              <BeamRibbonSvg side={beam.side} />
            </div>
          ) : null}

          {/* Spinning 4-Point SVG Projectile + 3 Staggered Ghost Comet Stars */}
          {projectile ? (
            <>
              <div key={`${projectile.id}-g3`} className={`kb-projectile ${projectile.side} ghost-3`}>
                <FourPointStarSvg
                  color={projectile.side === 'nebby' ? '#fde68a' : '#f9a8d4'}
                  core="#ffffff"
                />
              </div>
              <div key={`${projectile.id}-g2`} className={`kb-projectile ${projectile.side} ghost-2`}>
                <FourPointStarSvg
                  color={projectile.side === 'nebby' ? '#fde68a' : '#f9a8d4'}
                  core="#ffffff"
                />
              </div>
              <div key={`${projectile.id}-g1`} className={`kb-projectile ${projectile.side} ghost-1`}>
                <FourPointStarSvg
                  color={projectile.side === 'nebby' ? '#fde68a' : '#f9a8d4'}
                  core="#ffffff"
                />
              </div>
              <div key={projectile.id} className={`kb-projectile ${projectile.side}`}>
                <FourPointStarSvg
                  color={projectile.side === 'nebby' ? '#f6c453' : '#d86bb7'}
                  core="#ffffff"
                />
              </div>
            </>
          ) : null}

          {/* Motion Smear Streaks */}
          {smears.map((s) => (
            <div
              key={s.id}
              className="kb-fx-smear"
              style={{ left: `${s.xPct}%`, top: `${s.yPct}%`, '--smear-dx': s.dx }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 80 28" width="100%" height="100%">
                <path d="M 6 14 Q 40 2 76 14 Q 40 26 6 14 Z" fill={s.color} opacity="0.58" />
              </svg>
            </div>
          ))}

          {/* Impact Sparks */}
          {sparks.map((sp) => (
            <div
              key={sp.id}
              className="kb-spark-dot"
              style={{
                left: `${sp.xPct}%`,
                top: `${sp.yPct}%`,
                background: sp.color,
                boxShadow: `0 0 8px ${sp.color}`,
                '--dx': sp.dx,
                '--dy': sp.dy,
              }}
              aria-hidden="true"
            />
          ))}

          {/* Feet Dust Puffs */}
          {dusts.map((d) => (
            <div
              key={d.id}
              className="kb-dust-puff"
              style={{
                left: `${d.xPct}%`,
                top: `${d.yPct}%`,
                width: `${d.size}px`,
                height: `${d.size}px`,
                '--dx': d.dx,
                '--dy': d.dy,
              }}
              aria-hidden="true"
            />
          ))}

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
