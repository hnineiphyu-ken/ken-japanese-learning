import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  allFrameUrls,
  companionFrames,
  monsterFrames,
  nebbyFrames,
} from './spriteManifest.js';

// v2 strip player: frame sequences with uniform scale and a
// bottom-center pivot. All VFX (projectile, fever aura, hit flash,
// starburst transform, shield ring) are engine-rendered CSS overlays,
// never baked into sprites (blueprint 2A / Rule 28).

const ACTION_FPS = { idle: 2.4, attack: 9, hurt: 6, happy: 3, victory: 4, defeat: 2.5 };

function useFrameCycle(frames, fps, loop = true) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [frames]);

  useEffect(() => {
    if (frames.length < 2) return undefined;
    const id = window.setInterval(() => {
      setIdx((i) => {
        if (!loop && i >= frames.length - 1) {
          window.clearInterval(id);
          return i;
        }
        return (i + 1) % frames.length;
      });
    }, 1000 / fps);
    return () => window.clearInterval(id);
  }, [frames, fps, loop]);

  return frames[Math.min(idx, frames.length - 1)];
}

function Actor({ frames, action, className, flash = false, lunge = false, shake = false }) {
  const seq = frames[action] ?? frames.idle;
  // Attack and defeat play once and hold the last frame (defeat
  // stagger -> sit -> dizzy settle must not loop back to stagger).
  const src = useFrameCycle(
    seq,
    ACTION_FPS[action] ?? 2.4,
    action !== 'attack' && action !== 'defeat'
  );
  return (
    <div
      className={`kb-actor ${className}${flash ? ' flash' : ''}${lunge ? ' lunge' : ''}${
        shake ? ' shake' : ''
      }`}
    >
      <img src={src} alt="" draggable={false} />
    </div>
  );
}

const SpriteStage = forwardRef(function SpriteStage(
  {
    outfitPrefix = 'nebby',
    companionSprite = null,
    enemySprite,
    isBoss = false,
    shieldLayers = 0,
    friendShieldLeft = 0,
    enemyDevil = true,
    fever = false,
  },
  ref
) {
  const nebby = useMemo(() => nebbyFrames(outfitPrefix), [outfitPrefix]);
  const enemy = useMemo(
    () => monsterFrames(enemySprite, enemyDevil),
    [enemySprite, enemyDevil]
  );
  const companion = useMemo(
    () => (companionSprite ? companionFrames(companionSprite) : null),
    [companionSprite]
  );

  const [nebbyAction, setNebbyAction] = useState('idle');
  const [enemyAction, setEnemyAction] = useState('idle');
  const [companionAction, setCompanionAction] = useState('idle');
  const [nebbyFlash, setNebbyFlash] = useState(false);
  const [enemyFlash, setEnemyFlash] = useState(false);
  const [nebbyLunge, setNebbyLunge] = useState(false);
  const [enemyLunge, setEnemyLunge] = useState(false);
  const [enemyShake, setEnemyShake] = useState(false);
  const [stageShake, setStageShake] = useState(false);
  const [projectile, setProjectile] = useState(null);
  const [pops, setPops] = useState([]);
  const [starburst, setStarburst] = useState(false);
  const [impactBurst, setImpactBurst] = useState(null);

  const timersRef = useRef([]);
  const popIdRef = useRef(0);

  const queue = useCallback((fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(
    () => () => {
      for (const id of timersRef.current) window.clearTimeout(id);
      timersRef.current = [];
    },
    []
  );

  // Preload every frame (both devil and friend sets) so the
  // Devil -> Friend swap at the starburst peak is a true 0ms swap.
  useEffect(() => {
    const urls = [
      ...allFrameUrls(nebby),
      ...allFrameUrls(monsterFrames(enemySprite, true)),
      ...allFrameUrls(monsterFrames(enemySprite, false)),
      ...(companion ? allFrameUrls(companion) : []),
    ];
    for (const src of urls) {
      const img = new Image();
      img.src = src;
    }
  }, [nebby, enemySprite, companion]);

  const addPop = useCallback(
    (side, text, kind) => {
      popIdRef.current += 1;
      const id = popIdRef.current;
      setPops((prev) => [...prev.slice(-3), { id, side, text, kind }]);
      queue(() => setPops((prev) => prev.filter((p) => p.id !== id)), 900);
    },
    [queue]
  );

  const playNebbyAttack = useCallback(
    (outcome) => {
      setNebbyAction('attack');
      setNebbyLunge(true);
      queue(() => {
        setNebbyAction('idle');
        setNebbyLunge(false);
      }, 380);

      // Star projectile launches on the release frame, lands ~560ms in.
      queue(() => {
        setProjectile({
          id: Date.now(),
          from: 'nebby',
          crit: !!outcome.crit,
          fever: !!outcome.fever,
        });
      }, 220);
      queue(() => setProjectile(null), 600);

      queue(() => {
        if (outcome.phase === 'victory') {
          setEnemyAction('defeat');
          setEnemyShake(true);
        } else {
          setEnemyAction('hurt');
        }
        setEnemyFlash(true);
        if (outcome.crit || outcome.fever) {
          // K3 juice: single crisp impact burst at projectile landing,
          // cleared before the next beat so frames never ghost/overlap.
          setImpactBurst({
            id: Date.now(),
            kind: outcome.crit ? 'crit' : 'fever',
          });
          queue(() => setImpactBurst(null), 380);
        }
        if (outcome.crit) {
          setStageShake(true);
          queue(() => setStageShake(false), 200);
          addPop('enemy', `⚡ CRIT ${outcome.damage}`, 'crit');
        } else if (outcome.fever) {
          addPop('enemy', `🔥 ${outcome.damage}`, 'fever');
        } else {
          addPop('enemy', `${outcome.damage}`, 'dmg');
        }
        if (outcome.shieldBroken) addPop('enemy', '🛡💥', 'shield');
        else if (outcome.shieldCracked) addPop('enemy', '🛡⚡', 'shield');
        if (outcome.healed > 0) addPop('nebby', `+${outcome.healed} HP`, 'heal');
      }, 560);
      queue(() => {
        setEnemyFlash(false);
        if (outcome.phase !== 'victory') setEnemyAction('idle');
      }, 920);
    },
    [queue, addPop]
  );

  const playEnemyAttack = useCallback(
    (outcome) => {
      setEnemyAction('attack');
      setEnemyLunge(true);
      queue(() => {
        setEnemyAction('idle');
        setEnemyLunge(false);
      }, 380);

      queue(() => {
        setProjectile({ id: Date.now(), from: 'enemy', crit: false, fever: false });
      }, 220);
      queue(() => setProjectile(null), 600);

      queue(() => {
        if (outcome.friendShieldBlocked) {
          addPop('nebby', '🛡 Block!', 'block');
        } else {
          setNebbyAction(outcome.phase === 'defeat' ? 'defeat' : 'hurt');
          setNebbyFlash(true);
          addPop('nebby', `-${outcome.damage}`, 'hurt');
        }
      }, 560);
      queue(() => {
        setNebbyFlash(false);
        if (outcome.phase !== 'defeat') setNebbyAction('idle');
      }, 920);
    },
    [queue, addPop]
  );

  const playHeal = useCallback(() => {
    addPop('nebby', '💖 Heal', 'heal');
  }, [addPop]);

  const playEndPose = useCallback(
    (victory, onBefriended) => {
      if (!victory) {
        setNebbyAction('defeat');
        setEnemyAction('victory');
        return;
      }
      // 300ms defeat shake -> starburst flash -> 0ms Devil/Friend swap
      // at the flash peak -> happy bounce + victory pose.
      setEnemyAction('defeat');
      setEnemyShake(true);
      queue(() => {
        setStarburst(true);
      }, 300);
      queue(() => {
        setEnemyShake(false);
        onBefriended?.();
        setEnemyAction('happy');
        setNebbyAction('victory');
        setCompanionAction('happy');
        addPop('enemy', '💗 Friend!', 'friend');
      }, 480);
      queue(() => setStarburst(false), 760);
    },
    [queue, addPop]
  );

  useImperativeHandle(ref, () => ({
    playNebbyAttack,
    playEnemyAttack,
    playHeal,
    playEndPose,
  }));

  return (
    <div className={`kb-stage${fever ? ' fever' : ''}${stageShake ? ' shake' : ''}`}>
      <div className="kb-stage-sky" aria-hidden="true" />
      {fever ? <div className="kb-fever-aura" aria-hidden="true" /> : null}

      <div className="kb-actor-slot nebby-slot">
        <Actor
          frames={nebby}
          action={nebbyAction}
          className="kb-actor-nebby"
          flash={nebbyFlash}
          lunge={nebbyLunge}
        />
        {companion ? (
          <div className="kb-companion-wrap">
            {friendShieldLeft > 0 ? (
              <span className="kb-companion-bubble" aria-hidden="true" />
            ) : null}
            <Actor
              frames={companion}
              action={companionAction}
              className="kb-actor-companion"
            />
          </div>
        ) : null}
        <span className="kb-ground-shadow nebby-shadow" aria-hidden="true" />
      </div>

      <div className="kb-actor-slot enemy-slot">
        {shieldLayers > 0 ? (
          <span
            key={shieldLayers}
            className="kb-shield-ring"
            style={{ opacity: 0.35 + shieldLayers * 0.2 }}
            aria-hidden="true"
          />
        ) : null}
        <Actor
          frames={enemy}
          action={enemyAction}
          className={`kb-actor-enemy${isBoss ? ' boss' : ''}`}
          flash={enemyFlash}
          lunge={enemyLunge}
          shake={enemyShake}
        />
        <span className="kb-ground-shadow enemy-shadow" aria-hidden="true" />
      </div>

      {projectile ? (
        <span
          key={projectile.id}
          className={`kb-projectile from-${projectile.from}${
            projectile.crit ? ' crit' : ''
          }${projectile.fever ? ' fever' : ''}`}
          aria-hidden="true"
        >
          ✦
        </span>
      ) : null}

      {pops.map((pop) => (
        <span key={pop.id} className={`kb-pop ${pop.side} ${pop.kind}`} aria-hidden="true">
          {pop.text}
        </span>
      ))}

      {starburst ? <div className="kb-starburst" aria-hidden="true" /> : null}
      {impactBurst ? (
        <div
          key={impactBurst.id}
          className={`kb-impact-burst ${impactBurst.kind}`}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
});

export default SpriteStage;
