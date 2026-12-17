import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import Phaser from 'phaser';
import { findFriend, findOutfit } from '../engine/saveStore.js';
import { soundEngine } from '../engine/soundEngine.js';

const ARENA_W = 540;
const ARENA_H = 360;
const GROUND_Y = 322;
const NEBBY_X = 112;
const ENEMY_X = 412;
const NEBBY_CENTER_Y = 216;
const ENEMY_CENTER_Y = 222;

const COLORS = {
  gold: 0xf6c453,
  nebulaPurple: 0x6d4ad8,
  nebulaPink: 0xd86bb7,
  cyan: 0x7dd3fc,
  white: 0xffffff,
};

const OUTFIT_SLUGS = ['comet-rider', 'void-bat', 'meteor-knight', 'nebula-dragon'];
const OUTFIT_POSES = [
  'front',
  'blink',
  'breath',
  'anticipation',
  'cast',
  'release',
  'hurt',
  'defeat',
  'victory',
];
const MONSTER_SPRITES = [
  'star-slime',
  'comet-imp',
  'void-bat',
  'meteor-golem',
  'nebula-dragon',
];
const MONSTER_POSES = [
  'blink',
  'breath',
  'inhale',
  'charge',
  'release',
  'hurt',
  'defeat',
  'victory',
];

function organicEase(p) {
  return p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
}

function computeWalkFrame(p, steps = 2, squashAmp = 1) {
  const e = organicEase(p);
  const wave = Math.PI * 2 * steps * e;
  const envelope = Math.sin(Math.PI * Math.min(1, Math.max(0, e * 1.15))) ** 0.5;
  const lift = 0.5 - 0.5 * Math.cos(wave);
  const groundContact = (1 - lift) * envelope;
  const airStretch = lift * envelope;
  return {
    lift: lift * envelope,
    scaleX: 1 + (0.07 * groundContact - 0.05 * airStretch) * squashAmp,
    scaleY: 1 + (-0.09 * groundContact + 0.06 * airStretch) * squashAmp,
    tilt: Math.sin(wave / 2) * 3.4 * envelope,
    lagTilt: Math.sin(wave / 2 - 0.95) * 2.4 * envelope,
  };
}

class ArenaScene extends Phaser.Scene {
  constructor(initialState, onReady) {
    super('ArenaScene');
    this.state = {
      outfitId: 'star-guardian',
      companionId: null,
      enemySprite: 'star-slime',
      isBoss: false,
      shieldLayers: 2,
      friendShieldLeft: 0,
      enemyDevil: false,
      ...initialState,
    };
    this.onReady = onReady;
    this.battleActive = true;
    this.poseTimers = [];
  }

  preload() {
    const base = '/kotoba-battle/assets/characters';
    const outfit = findOutfit(this.state.outfitId);
    const outfitPrefix = outfit?.texturePrefix || 'nebby';
    for (const pose of OUTFIT_POSES) {
      this.load.image(`${outfitPrefix}-${pose}`, `${base}/${outfitPrefix}-${pose}.webp`);
    }
    if (outfitPrefix !== 'nebby') {
      this.load.image('nebby-front', `${base}/nebby-front.webp`);
    }

    const companion = findFriend(this.state.companionId);
    if (companion?.sprite) {
      this.load.image(companion.sprite, `${base}/${companion.sprite}.webp`);
    }

    const monster = this.state.enemySprite || 'star-slime';
    this.load.image(monster, `${base}/${monster}.webp`);
    this.load.image(`devil-${monster}`, `${base}/devil-${monster}.webp`);
    for (const pose of MONSTER_POSES) {
      this.load.image(`${monster}-${pose}`, `${base}/${monster}-${pose}.webp`);
      this.load.image(`devil-${monster}-${pose}`, `${base}/devil-${monster}-${pose}.webp`);
    }
  }

  create() {
    this.buildBackdrop();
    this.buildPlatform();
    this.buildActors();
    this.buildShieldVisual();
    this.buildCompanionBadge();
    this.startIdleLoops();
    this.refreshAll();
    this.onReady?.();
  }

  buildBackdrop() {
    if (!this.textures.exists('arena-glow-bg')) {
      const canvasTex = this.textures.createCanvas('arena-glow-bg', ARENA_W, ARENA_H);
      if (canvasTex) {
        const ctx = canvasTex.getContext();
        const addRadial = (x, y, r, color) => {
          const g = ctx.createRadialGradient(x, y, 6, x, y, r);
          g.addColorStop(0, color);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, ARENA_W, ARENA_H);
        };
        addRadial(120, 235, 195, 'rgba(249, 168, 212, 0.22)');
        addRadial(270, 195, 245, 'rgba(139, 92, 246, 0.22)');
        addRadial(420, 235, 195, 'rgba(216, 107, 183, 0.20)');
        addRadial(270, 315, 250, 'rgba(196, 181, 253, 0.12)');
        canvasTex.refresh();
      }
    }
    this.add.image(ARENA_W / 2, ARENA_H / 2, 'arena-glow-bg');

    // Subtle twinkling stars
    const stars = [
      [44, 52, 2.2], [160, 38, 1.8], [268, 46, 2.5], [344, 34, 1.6],
      [482, 62, 2.2], [78, 128, 1.5], [468, 146, 1.8], [218, 92, 1.4],
    ];
    stars.forEach(([x, y, r], i) => {
      const star = this.add.circle(x, y, r, 0xfde68a, 0.55);
      this.tweens.add({
        targets: star,
        alpha: 0.18,
        scale: 0.75,
        duration: 1300 + i * 240,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    });
  }

  buildPlatform() {
    this.add.ellipse(ARENA_W / 2, GROUND_Y + 26, 460, 34, 0x05081c, 0.45);
    const rim = this.add.graphics();
    rim.fillGradientStyle(0xa78bda, 0x8b6fd0, 0x5b429e, 0x46307e, 1);
    rim.fillEllipse(ARENA_W / 2, GROUND_Y + 10, 488, 44);
    rim.lineStyle(2.8, COLORS.gold, 0.92);
    rim.strokeEllipse(ARENA_W / 2, GROUND_Y + 10, 488, 44);

    const top = this.add.graphics();
    top.fillGradientStyle(0xf3eaff, 0xe4d5fa, 0xc4aef0, 0xa98bd9, 1);
    top.fillEllipse(ARENA_W / 2, GROUND_Y, 488, 52);
    top.lineStyle(2, COLORS.gold, 0.85);
    top.strokeEllipse(ARENA_W / 2, GROUND_Y, 488, 52);
  }

  nebbyKey(pose) {
    const outfit = findOutfit(this.state.outfitId);
    const prefix = outfit ? outfit.texturePrefix : 'nebby';
    const key = `${prefix}-${pose}`;
    return this.textures.exists(key) ? key : `nebby-${pose}`;
  }

  enemyKey(pose) {
    const prefix = this.state.enemyDevil
      ? `devil-${this.state.enemySprite}`
      : this.state.enemySprite;
    if (!pose || pose === 'idle') return prefix;
    const key = `${prefix}-${pose}`;
    return this.textures.exists(key) ? key : prefix;
  }

  buildActors() {
    // Nebby layered actor (Actor -> MotionLayer -> PoseLayer -> Sprite + Ghost)
    this.nebby = this.add.image(0, 0, this.nebbyKey('front')).setOrigin(0.5, 1);
    this.nebbyGhost = this.add
      .image(0, 0, this.nebbyKey('front'))
      .setOrigin(0.5, 1)
      .setAlpha(0);
    this.nebbyPoseLayer = this.add.container(0, 0, [this.nebbyGhost, this.nebby]);
    this.nebbyMotionLayer = this.add.container(0, 0, [this.nebbyPoseLayer]);
    this.nebbyActor = this.add.container(NEBBY_X, GROUND_Y, [this.nebbyMotionLayer]).setDepth(20);

    // Enemy layered actor
    this.enemy = this.add.image(0, 0, this.enemyKey('idle')).setOrigin(0.5, 1);
    this.enemyGhost = this.add
      .image(0, 0, this.enemyKey('idle'))
      .setOrigin(0.5, 1)
      .setAlpha(0);
    this.enemyPoseLayer = this.add.container(0, 0, [this.enemyGhost, this.enemy]);
    this.enemyMotionLayer = this.add.container(0, 0, [this.enemyPoseLayer]);
    this.enemyActor = this.add.container(ENEMY_X, GROUND_Y, [this.enemyMotionLayer]).setDepth(20);
  }

  buildShieldVisual() {
    this.shieldGraphics = this.add.graphics().setPosition(ENEMY_X, GROUND_Y).setDepth(25);
    this.shieldCracks = this.add.graphics().setPosition(ENEMY_X, GROUND_Y).setDepth(26);
  }

  buildCompanionBadge() {
    this.companionActor = this.add.container(228, 108).setDepth(30);
    this.tweens.add({
      targets: this.companionActor,
      y: 100,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  startIdleLoops() {
    this.startNebbyBreath();
    this.startEnemyBreath();

    // Natural eye blink cadence
    this.time.addEvent({
      delay: 3200,
      loop: true,
      callback: () => {
        if (!this.battleActive) return;
        this.setNebbyPose('blink', 90);
        this.time.delayedCall(150, () => {
          if (this.battleActive) this.setNebbyPose('front', 100);
        });
      },
    });
    this.time.addEvent({
      delay: 3700,
      loop: true,
      callback: () => {
        if (!this.battleActive) return;
        this.setEnemyPose('blink', 90);
        this.time.delayedCall(160, () => {
          if (this.battleActive) this.setEnemyPose('idle', 100);
        });
      },
    });
  }

  startNebbyBreath() {
    if (!this.nebbyMotionLayer) return;
    this.tweens.killTweensOf(this.nebbyMotionLayer);
    this.nebbyMotionLayer.setScale(1, 1).setAngle(0);
    this.tweens.add({
      targets: this.nebbyMotionLayer,
      scaleX: 1.015,
      scaleY: 0.985,
      duration: 1650,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  startEnemyBreath() {
    if (!this.enemyMotionLayer) return;
    this.tweens.killTweensOf(this.enemyMotionLayer);
    this.enemyMotionLayer.setScale(1, 1).setAngle(0);
    this.tweens.add({
      targets: this.enemyMotionLayer,
      scaleX: 1.018,
      scaleY: 0.982,
      duration: 1550,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  refreshAll() {
    const isStarGuardian = this.state.outfitId === 'star-guardian';
    const nw = isStarGuardian ? 116 : 124;
    const nh = isStarGuardian ? 208 : 220;
    this.nebby.setDisplaySize(nw, nh);
    this.nebbyGhost.setDisplaySize(nw, nh);
    this.setNebbyPose('front', 160);

    const isSlime = this.state.enemySprite === 'star-slime';
    const ew = this.state.isBoss ? 196 : 176;
    const eh = isSlime ? (this.state.isBoss ? 162 : 146) : ew;
    this.enemy.setDisplaySize(ew, eh);
    this.enemyGhost.setDisplaySize(ew, eh);
    this.setEnemyPose('idle', 160);

    this.refreshShieldVisual();
    this.refreshCompanion();
  }

  syncSetup(nextState) {
    const prevEnemy = this.state.enemySprite;
    const prevBoss = this.state.isBoss;
    const prevOutfit = this.state.outfitId;
    const prevCompanion = this.state.companionId;
    const prevFriendShield = this.state.friendShieldLeft;
    const prevDevil = this.state.enemyDevil;

    this.state = { ...this.state, ...nextState };

    const battleChanged =
      prevEnemy !== this.state.enemySprite || prevBoss !== this.state.isBoss;

    if (battleChanged) {
      this.battleActive = true;
      this.clearPoseTimers();
      this.nebbyActor.setPosition(NEBBY_X, GROUND_Y).setAngle(0);
      this.enemyActor.setPosition(ENEMY_X, GROUND_Y).setAngle(0);
      this.refreshAll();
      return;
    }

    if (prevOutfit !== this.state.outfitId) {
      const isStarGuardian = this.state.outfitId === 'star-guardian';
      const nw = isStarGuardian ? 116 : 124;
      const nh = isStarGuardian ? 208 : 220;
      this.nebby.setDisplaySize(nw, nh);
      this.nebbyGhost.setDisplaySize(nw, nh);
      this.setNebbyPose('front', 140);
    }

    if (
      prevCompanion !== this.state.companionId ||
      prevFriendShield !== this.state.friendShieldLeft
    ) {
      this.refreshCompanion();
    }

    if (!prevDevil && this.state.enemyDevil) {
      this.createImpactRing(ENEMY_X, ENEMY_CENTER_Y, 0xc084fc);
      this.floatingText(ENEMY_X, 118, 'Devil Form!', '#f0abfc', 24);
    }
  }

  clearPoseTimers() {
    for (const timer of this.poseTimers) {
      timer?.remove?.(false);
    }
    this.poseTimers = [];
  }

  schedulePose(delay, fn) {
    const timer = this.time.delayedCall(delay, fn);
    this.poseTimers.push(timer);
    return timer;
  }

  crossfadePose(mainImg, ghostImg, nextKey, duration = 160) {
    if (!mainImg || !ghostImg || !this.textures.exists(nextKey)) return;
    if (mainImg.texture.key === nextKey) {
      this.tweens.killTweensOf([mainImg, ghostImg]);
      mainImg.setAlpha(1);
      ghostImg.setAlpha(0);
      return;
    }
    this.tweens.killTweensOf([mainImg, ghostImg]);
    ghostImg
      .setTexture(mainImg.texture.key)
      .setDisplaySize(mainImg.displayWidth, mainImg.displayHeight)
      .setPosition(mainImg.x, mainImg.y)
      .setAngle(mainImg.angle)
      .setAlpha(Math.max(mainImg.alpha, 0.001));
    mainImg
      .setTexture(nextKey)
      .setDisplaySize(ghostImg.displayWidth, ghostImg.displayHeight)
      .setAlpha(0);
    this.tweens.add({ targets: mainImg, alpha: 1, duration, ease: 'Sine.easeInOut' });
    this.tweens.add({ targets: ghostImg, alpha: 0, duration, ease: 'Sine.easeInOut' });
  }

  setNebbyPose(pose, duration = 150) {
    this.crossfadePose(this.nebby, this.nebbyGhost, this.nebbyKey(pose), duration);
  }

  setEnemyPose(pose, duration = 150) {
    this.crossfadePose(this.enemy, this.enemyGhost, this.enemyKey(pose), duration);
  }

  refreshShieldVisual() {
    this.shieldGraphics.clear();
    this.shieldCracks.clear();
    if (this.state.shieldLayers <= 0) return;

    const layers = this.state.shieldLayers;
    const rx = this.state.isBoss ? 106 : 96;
    const domeTop = this.state.isBoss ? -194 : -174;
    const midY = domeTop * 0.56;

    // Flat-base shield dome fully containing monster sprite
    this.shieldGraphics.fillStyle(0x67e8f9, layers >= 2 ? 0.14 : 0.1);
    this.shieldGraphics.lineStyle(layers >= 2 ? 3 : 2.2, 0x67e8f9, layers >= 2 ? 0.92 : 0.72);
    this.shieldGraphics.beginPath();
    this.shieldGraphics.moveTo(-rx, 0);
    this.shieldGraphics.lineTo(-rx * 0.92, midY);
    this.shieldGraphics.lineTo(-rx * 0.45, domeTop);
    this.shieldGraphics.lineTo(rx * 0.45, domeTop);
    this.shieldGraphics.lineTo(rx * 0.92, midY);
    this.shieldGraphics.lineTo(rx, 0);
    this.shieldGraphics.closePath();
    this.shieldGraphics.fillPath();
    this.shieldGraphics.strokePath();

    // Inner flat energy base ring
    this.shieldGraphics.lineStyle(2.5, 0xa5f3fc, 0.7);
    this.shieldGraphics.lineBetween(-rx + 8, -2, rx - 8, -2);

    if (layers === 1) {
      this.drawShieldCracks(rx, domeTop);
    }
  }

  drawShieldCracks(rx, domeTop) {
    const paths = [
      [[-rx * 0.55, domeTop * 0.72], [-rx * 0.28, domeTop * 0.52], [0, domeTop * 0.62], [rx * 0.34, domeTop * 0.34]],
      [[-rx * 0.42, domeTop * 0.48], [-rx * 0.16, domeTop * 0.26], [rx * 0.22, domeTop * 0.16]],
      [[0, domeTop * 0.62], [rx * 0.12, domeTop * 0.88]],
    ];
    for (const [w, color, alpha] of [
      [4.5, 0x67e8f9, 0.3],
      [2, 0xffffff, 0.9],
      [1, COLORS.gold, 0.55],
    ]) {
      this.shieldCracks.lineStyle(w, color, alpha);
      for (const pts of paths) {
        this.shieldCracks.beginPath();
        this.shieldCracks.moveTo(pts[0][0], pts[0][1]);
        for (const [px, py] of pts.slice(1)) {
          this.shieldCracks.lineTo(px, py);
        }
        this.shieldCracks.strokePath();
      }
    }
  }

  refreshCompanion() {
    this.companionActor.removeAll(true);
    const friend = findFriend(this.state.companionId);
    if (!friend) {
      this.companionActor.setVisible(false);
      return;
    }
    this.companionActor.setVisible(true);
    const blocks = this.state.friendShieldLeft;
    const halo = this.add.circle(0, 0, 28, COLORS.cyan, 0.2);
    const ring = this.add.circle(0, 0, 23, 0x162043, 0.95).setStrokeStyle(2.2, COLORS.gold, 0.95);
    const sprite = this.add
      .image(0, 2, friend.sprite)
      .setDisplaySize(38, friend.sprite === 'star-slime' ? 31 : 36);
    const shieldDot = this.add
      .circle(18, 18, 11, blocks > 0 ? 0x2563eb : 0x475569, 0.98)
      .setStrokeStyle(1.8, COLORS.white, 0.9);
    const shieldTxt = this.add
      .text(18, 18, `🛡${blocks}`, {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '9px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5);
    this.companionActor.add([halo, ring, sprite, shieldDot, shieldTxt]);
  }

  organicWalk(actor, motionLayer, { fromX, toX, duration = 260, steps = 1, bob = 6, delay = 0, squashAmp = 1, onComplete }) {
    const dir = toX >= fromX ? 1 : -1;
    this.tweens.killTweensOf(motionLayer);
    const state = { p: 0 };
    this.tweens.add({
      targets: state,
      p: 1,
      duration,
      delay,
      ease: 'Linear',
      onUpdate: () => {
        const frame = computeWalkFrame(state.p, steps, squashAmp);
        const smooth = state.p * state.p * (3 - 2 * state.p);
        actor.setX(fromX + (toX - fromX) * smooth);
        actor.setY(GROUND_Y - frame.lift * bob);
        actor.setAngle(dir * 3 * Math.sqrt(Math.sin(Math.PI * state.p)) + frame.tilt);
        motionLayer.setScale(frame.scaleX, frame.scaleY);
        motionLayer.setAngle(frame.lagTilt);
      },
      onComplete: () => {
        actor.setPosition(toX, GROUND_Y).setAngle(0);
        motionLayer.setScale(1, 1).setAngle(0);
        onComplete?.();
      },
    });
  }

  createCoreBeam(fromX, fromY, toX, toY, color, onHit) {
    const aura = this.add.circle(fromX, fromY, 26, color, 0.35).setDepth(38);
    const core = this.add.circle(fromX, fromY, 14, color, 1).setStrokeStyle(3, 0xffffff, 0.95).setDepth(39);
    const flare = this.add.star(fromX, fromY, 4, 7, 20, 0xffffff, 0.95).setDepth(40);
    const trail = this.add.graphics().setDepth(37);
    this.tweens.add({
      targets: [core, aura, flare],
      x: toX,
      y: toY,
      duration: 240,
      ease: 'Cubic.easeOut',
      onUpdate: () => {
        flare.angle += 14;
        trail.clear();
        trail.lineStyle(12, color, 0.34);
        trail.lineBetween(fromX, fromY, core.x, core.y);
        trail.lineStyle(5, 0xffffff, 0.85);
        trail.lineBetween(fromX, fromY, core.x, core.y);
      },
      onComplete: () => {
        core.destroy();
        aura.destroy();
        flare.destroy();
        trail.destroy();
        onHit?.();
      },
    });
  }

  createImpactRing(x, y, color) {
    const ring = this.add.circle(x, y, 16, color, 0).setStrokeStyle(4, color, 0.95).setDepth(36);
    this.tweens.add({
      targets: ring,
      scaleX: 2.8,
      scaleY: 2.8,
      alpha: 0,
      duration: 360,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  createStarBurst(x, y, color) {
    for (let i = 0; i < 8; i += 1) {
      const ang = (Math.PI * 2 * i) / 8;
      const dot = this.add.circle(x, y, 4.5, color, 0.95).setDepth(37);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(ang) * 44,
        y: y + Math.sin(ang) * 44,
        alpha: 0,
        scale: 0.3,
        duration: 380,
        ease: 'Cubic.easeOut',
        onComplete: () => dot.destroy(),
      });
    }
  }

  flashHurt(img, ghostImg) {
    if (!img) return;
    img.setTint(0xff99aa);
    this.time.delayedCall(180, () => img?.clearTint?.());
    if (ghostImg) ghostImg.clearTint?.();
  }

  floatingText(x, y, message, color = '#fde68a', fontSize = 24) {
    const label = this.add
      .text(x, y, message, {
        fontFamily: '"Plus Jakarta Sans", "Noto Sans Myanmar", system-ui, sans-serif',
        fontSize: `${fontSize}px`,
        fontStyle: 'bold',
        color,
        stroke: '#0b1026',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(50);

    this.tweens.add({
      targets: label,
      y: y - 42,
      alpha: 0,
      duration: 950,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    });
  }

  playNebbyAttack({ damage, healed, combo, shieldCracked, shieldBroken, enemyDevil, shieldLayers }) {
    this.clearPoseTimers();
    this.setNebbyPose('anticipation', 140);
    this.schedulePose(190, () => this.setNebbyPose('cast', 140));
    this.schedulePose(360, () => {
      this.setNebbyPose('release', 140);
      soundEngine.beam();
    });

    this.organicWalk(this.nebbyActor, this.nebbyMotionLayer, {
      fromX: NEBBY_X,
      toX: NEBBY_X - 8,
      duration: 180,
      bob: 4,
      onComplete: () =>
        this.organicWalk(this.nebbyActor, this.nebbyMotionLayer, {
          fromX: NEBBY_X - 8,
          toX: NEBBY_X + 16,
          duration: 210,
          bob: 6,
          onComplete: () =>
            this.organicWalk(this.nebbyActor, this.nebbyMotionLayer, {
              fromX: NEBBY_X + 16,
              toX: NEBBY_X,
              duration: 340,
              steps: 2,
              bob: 5,
              delay: 220,
              onComplete: () => {
                if (this.battleActive) {
                  this.setNebbyPose('front', 160);
                  this.startNebbyBreath();
                }
              },
            }),
        }),
    });

    this.schedulePose(160, () => {
      this.createCoreBeam(NEBBY_X + 34, NEBBY_CENTER_Y, ENEMY_X - 42, ENEMY_CENTER_Y, COLORS.gold, () => {
        const becameDevil = Boolean(enemyDevil) && !this.state.enemyDevil;
        this.state.shieldLayers = shieldLayers;
        this.state.enemyDevil = Boolean(enemyDevil);
        this.createImpactRing(ENEMY_X - 24, ENEMY_CENTER_Y, COLORS.gold);
        this.createStarBurst(ENEMY_X - 24, ENEMY_CENTER_Y, COLORS.gold);
        this.setEnemyPose('hurt', 140);
        this.flashHurt(this.enemy, this.enemyGhost);
        this.floatingText(ENEMY_X, 148, `-${damage}`, '#fde68a', 30);

        if (healed > 0) {
          this.floatingText(NEBBY_X + 14, 148, `+${healed} HP`, '#6ee7b7', 22);
        }
        if (combo >= 3 && combo % 3 === 0) {
          this.floatingText(ARENA_W / 2, 108, `★ Combo ${combo}!`, '#f0abfc', 24);
        }

        if (shieldBroken) {
          soundEngine.shieldBreak();
          this.cameras.main.shake(140, 0.0045);
          this.createStarBurst(ENEMY_X, ENEMY_CENTER_Y, COLORS.cyan);
          this.floatingText(ENEMY_X, 110, 'Shield ကျိုးပြီ!', '#67e8f9', 22);
        } else if (shieldCracked) {
          soundEngine.shieldCrack();
          this.cameras.main.shake(90, 0.003);
          this.floatingText(ENEMY_X, 110, 'Shield အက်ပြီ', '#67e8f9', 20);
        }

        if (becameDevil) {
          this.cameras.main.shake(160, 0.005);
          this.createImpactRing(ENEMY_X, ENEMY_CENTER_Y, 0xc084fc);
          this.floatingText(ENEMY_X, 78, 'Devil Awakening!', '#f0abfc', 22);
        }

        this.refreshShieldVisual();
        this.schedulePose(450, () => {
          if (this.battleActive) {
            this.setEnemyPose('idle', 160);
            this.startEnemyBreath();
          }
        });
      });
    });
  }

  playEnemyAttack({ damage, friendShieldBlocked, friendShieldLeft }) {
    this.clearPoseTimers();
    this.setEnemyPose('inhale', 140);
    this.schedulePose(190, () => this.setEnemyPose('charge', 140));
    this.schedulePose(360, () => {
      this.setEnemyPose('release', 140);
      soundEngine.beam();
    });

    this.organicWalk(this.enemyActor, this.enemyMotionLayer, {
      fromX: ENEMY_X,
      toX: ENEMY_X + 8,
      duration: 180,
      bob: 4,
      squashAmp: 0.85,
      onComplete: () =>
        this.organicWalk(this.enemyActor, this.enemyMotionLayer, {
          fromX: ENEMY_X + 8,
          toX: ENEMY_X - 18,
          duration: 210,
          bob: 6,
          squashAmp: 0.85,
          onComplete: () =>
            this.organicWalk(this.enemyActor, this.enemyMotionLayer, {
              fromX: ENEMY_X - 18,
              toX: ENEMY_X,
              duration: 340,
              steps: 2,
              bob: 5,
              delay: 220,
              onComplete: () => {
                if (this.battleActive) {
                  this.setEnemyPose('idle', 160);
                  this.startEnemyBreath();
                }
              },
            }),
        }),
    });

    this.schedulePose(160, () => {
      this.createCoreBeam(ENEMY_X - 42, ENEMY_CENTER_Y, NEBBY_X + 26, NEBBY_CENTER_Y, COLORS.nebulaPink, () => {
        this.state.friendShieldLeft = friendShieldLeft;
        this.refreshCompanion();

        if (friendShieldBlocked) {
          const barrier = this.add
            .circle(NEBBY_X, NEBBY_CENTER_Y, 74, COLORS.cyan, 0.16)
            .setStrokeStyle(4, 0x93c5fd, 0.95)
            .setDepth(36);
          this.tweens.add({
            targets: barrier,
            scale: 1.18,
            alpha: 0,
            duration: 550,
            ease: 'Cubic.easeOut',
            onComplete: () => barrier.destroy(),
          });
          this.createStarBurst(NEBBY_X, NEBBY_CENTER_Y, 0x93c5fd);
          this.floatingText(NEBBY_X, 130, '🛡 Shield!', '#93c5fd', 22);
        } else {
          this.createImpactRing(NEBBY_X, NEBBY_CENTER_Y, COLORS.nebulaPink);
          this.createStarBurst(NEBBY_X, NEBBY_CENTER_Y, COLORS.nebulaPink);
          this.setNebbyPose('hurt', 140);
          this.flashHurt(this.nebby, this.nebbyGhost);
          this.cameras.main.shake(110, 0.0035);
          this.floatingText(NEBBY_X, 148, `-${damage}`, '#fda4af', 28);
          this.schedulePose(450, () => {
            if (this.battleActive) {
              this.setNebbyPose('front', 160);
              this.startNebbyBreath();
            }
          });
        }
      });
    });
  }

  playSkillBreak({ shieldCracked, shieldBroken, shieldLayers }) {
    this.state.shieldLayers = shieldLayers;
    this.refreshShieldVisual();
    this.createImpactRing(ENEMY_X, ENEMY_CENTER_Y, COLORS.cyan);
    this.createStarBurst(ENEMY_X, ENEMY_CENTER_Y, COLORS.cyan);
    if (shieldBroken) {
      soundEngine.shieldBreak();
      this.cameras.main.shake(140, 0.0045);
      this.floatingText(ENEMY_X, 114, 'Shield Break!', '#67e8f9', 24);
    } else if (shieldCracked) {
      soundEngine.shieldCrack();
      this.floatingText(ENEMY_X, 114, 'Shield အက်ပြီ', '#67e8f9', 21);
    }
  }

  playSkillHeal({ healed }) {
    this.createImpactRing(NEBBY_X, NEBBY_CENTER_Y, 0x6ee7b7);
    this.createStarBurst(NEBBY_X, NEBBY_CENTER_Y, 0x6ee7b7);
    this.floatingText(NEBBY_X, 136, `+${healed} HP`, '#6ee7b7', 24);
  }

  playEndPose(victory) {
    this.battleActive = false;
    this.clearPoseTimers();
    if (victory) {
      this.setNebbyPose('victory', 180);
      this.setEnemyPose('defeat', 180);
      this.createStarBurst(NEBBY_X, 135, COLORS.gold);
      soundEngine.victory();
    } else {
      this.setNebbyPose('defeat', 180);
      this.setEnemyPose('victory', 180);
      soundEngine.defeat();
    }
  }
}

const ArenaStage = forwardRef(function ArenaStage(
  { outfitId, companionId, enemySprite, isBoss, shieldLayers, friendShieldLeft, enemyDevil },
  ref
) {
  const hostRef = useRef(null);
  const sceneRef = useRef(null);
  const pendingPropsRef = useRef({
    outfitId,
    companionId,
    enemySprite,
    isBoss,
    shieldLayers,
    friendShieldLeft,
    enemyDevil,
  });

  pendingPropsRef.current = {
    outfitId,
    companionId,
    enemySprite,
    isBoss,
    shieldLayers,
    friendShieldLeft,
    enemyDevil,
  };

  useImperativeHandle(ref, () => ({
    syncSetup(nextState) {
      sceneRef.current?.syncSetup(nextState);
    },
    playNebbyAttack(outcome) {
      sceneRef.current?.playNebbyAttack(outcome);
    },
    playEnemyAttack(outcome) {
      sceneRef.current?.playEnemyAttack(outcome);
    },
    playSkillBreak(outcome) {
      sceneRef.current?.playSkillBreak(outcome);
    },
    playSkillHeal(outcome) {
      sceneRef.current?.playSkillHeal(outcome);
    },
    playEndPose(victory) {
      sceneRef.current?.playEndPose(victory);
    },
  }));

  useEffect(() => {
    const parentEl = hostRef.current;
    if (!parentEl) return undefined;

    const scene = new ArenaScene(pendingPropsRef.current, () => {
      sceneRef.current = scene;
      scene.syncSetup(pendingPropsRef.current);
    });

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: parentEl,
      width: ARENA_W,
      height: ARENA_H,
      transparent: true,
      backgroundColor: '#101736',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [scene],
    });

    return () => {
      sceneRef.current = null;
      game.destroy(true);
    };
  }, []);

  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.syncSetup({
        outfitId,
        companionId,
        enemySprite,
        isBoss,
        shieldLayers,
        friendShieldLeft,
        enemyDevil,
      });
    }
  }, [outfitId, companionId, enemySprite, isBoss, shieldLayers, friendShieldLeft, enemyDevil]);

  return <div ref={hostRef} className="kb-arena-canvas-host" aria-label="Kotoba Battle Arena" />;
});

export default ArenaStage;
