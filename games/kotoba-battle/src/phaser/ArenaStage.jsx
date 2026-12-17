import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import Phaser from 'phaser';
import { findFriend, findOutfit } from '../engine/saveStore.js';
import { soundEngine } from '../engine/soundEngine.js';
import { getNebbyPoseMetric } from './nebbyPoseMetrics.js';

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

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

function organicEase(p) {
  const t = clamp01(p);
  return t * t * (3 - 2 * t);
}

const JUMP_KEYFRAMES = [
  { p: 0, lift: 0, scaleX: 1, scaleY: 1, tilt: 0 },
  { p: 0.16, lift: 0, scaleX: 1.13, scaleY: 0.84, tilt: -2.5 },
  { p: 0.27, lift: 0.42, scaleX: 0.89, scaleY: 1.15, tilt: 1.5 },
  { p: 0.5, lift: 1, scaleX: 0.99, scaleY: 1.02, tilt: 3.5 },
  { p: 0.73, lift: 0.42, scaleX: 0.92, scaleY: 1.1, tilt: 2 },
  { p: 0.84, lift: 0, scaleX: 1.15, scaleY: 0.82, tilt: -1 },
  { p: 0.93, lift: 0.03, scaleX: 0.96, scaleY: 1.05, tilt: 0.8 },
  { p: 1, lift: 0, scaleX: 1, scaleY: 1, tilt: 0 },
];

function sampleKeyframes(frames, p) {
  const n = clamp01(p);
  for (let i = 1; i < frames.length; i += 1) {
    if (n <= frames[i].p) {
      const a = frames[i - 1];
      const b = frames[i];
      const k = organicEase((n - a.p) / (b.p - a.p));
      return {
        lift: a.lift + (b.lift - a.lift) * k,
        scaleX: a.scaleX + (b.scaleX - a.scaleX) * k,
        scaleY: a.scaleY + (b.scaleY - a.scaleY) * k,
        tilt: a.tilt + (b.tilt - a.tilt) * k,
      };
    }
  }
  return frames[frames.length - 1];
}

function computeJumpFrame(p, squashAmp = 1) {
  const curr = sampleKeyframes(JUMP_KEYFRAMES, p);
  const prev = sampleKeyframes(JUMP_KEYFRAMES, clamp01(p - 0.07));
  return {
    lift: curr.lift,
    scaleX: 1 + (curr.scaleX - 1) * squashAmp,
    scaleY: 1 + (curr.scaleY - 1) * squashAmp,
    tilt: curr.tilt,
    lagTilt: (prev.tilt - curr.tilt) * 1.6,
  };
}

function computeWalkFrame(p, steps = 2, squashAmp = 1) {
  const e = clamp01(p);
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
    this.nebbyActing = false;
    this.enemyActing = false;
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
    const sprite = this.state.enemySprite;
    if (pose === 'friend') {
      const cuteKey = `${sprite}-victory`;
      return this.textures.exists(cuteKey) ? cuteKey : sprite;
    }
    const prefix = this.state.enemyDevil ? `devil-${sprite}` : sprite;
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

    // Natural eye blink & gentle breath cadence (paused cleanly while acting)
    this.time.addEvent({
      delay: 3200,
      loop: true,
      callback: () => {
        if (!this.battleActive || this.nebbyActing) return;
        this.setNebbyPose('blink', 90);
        this.time.delayedCall(150, () => {
          if (this.battleActive && !this.nebbyActing) this.setNebbyPose('front', 100);
        });
      },
    });
    this.time.addEvent({
      delay: 3700,
      loop: true,
      callback: () => {
        if (!this.battleActive || this.enemyActing) return;
        this.setEnemyPose('blink', 90);
        this.time.delayedCall(160, () => {
          if (this.battleActive && !this.enemyActing) this.setEnemyPose('idle', 100);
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

  getNebbyDisplaySize() {
    // Exact 400:720 (5:9) aspect ratio across all 5 skins so no pose distorts or shrinks
    const isStarGuardian = this.state.outfitId === 'star-guardian';
    return isStarGuardian ? { w: 120, h: 216 } : { w: 124, h: 223 };
  }

  refreshAll() {
    const { w: nw, h: nh } = this.getNebbyDisplaySize();
    this.nebby.setDisplaySize(nw, nh);
    this.nebbyGhost.setDisplaySize(nw, nh);
    this.setNebbyPose('front', 140);

    const isSlime = this.state.enemySprite === 'star-slime';
    const ew = this.state.isBoss ? 196 : 176;
    const eh = isSlime ? (this.state.isBoss ? 162 : 146) : ew;
    this.enemy.setDisplaySize(ew, eh);
    this.enemyGhost.setDisplaySize(ew, eh);
    this.setEnemyPose('idle', 140);

    this.refreshShieldVisual();
    this.refreshCompanion();
  }

  syncSetup(nextState) {
    const prevEnemy = this.state.enemySprite;
    const prevBoss = this.state.isBoss;
    const prevOutfit = this.state.outfitId;
    const prevCompanion = this.state.companionId;
    const prevFriendShield = this.state.friendShieldLeft;

    this.state = { ...this.state, ...nextState };

    const battleChanged =
      prevEnemy !== this.state.enemySprite || prevBoss !== this.state.isBoss;

    if (battleChanged) {
      this.battleActive = true;
      this.nebbyActing = false;
      this.enemyActing = false;
      this.clearPoseTimers();
      this.nebbyActor.setPosition(NEBBY_X, GROUND_Y).setAngle(0);
      this.enemyActor.setPosition(ENEMY_X, GROUND_Y).setAngle(0);
      this.refreshAll();
      return;
    }

    if (prevOutfit !== this.state.outfitId) {
      const { w: nw, h: nh } = this.getNebbyDisplaySize();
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

  // Solid snap-fade: keeps previous pose opaque beneath incoming pose (zero 75%-alpha ghosting)
  crossfadePose(mainImg, ghostImg, nextKey, duration = 60, layout = null) {
    if (!mainImg || !ghostImg || !this.textures.exists(nextKey)) return;
    const targetW = layout?.w ?? mainImg.displayWidth;
    const targetH = layout?.h ?? mainImg.displayHeight;
    const targetX = layout?.x ?? mainImg.x;

    if (mainImg.texture.key === nextKey) {
      this.tweens.killTweensOf([mainImg, ghostImg]);
      mainImg.setDisplaySize(targetW, targetH).setPosition(targetX, 0).setAlpha(1);
      ghostImg.setAlpha(0);
      return;
    }
    this.tweens.killTweensOf([mainImg, ghostImg]);
    ghostImg
      .setTexture(mainImg.texture.key)
      .setDisplaySize(mainImg.displayWidth, mainImg.displayHeight)
      .setPosition(mainImg.x, mainImg.y)
      .setAngle(mainImg.angle)
      .setAlpha(1);
    mainImg
      .setTexture(nextKey)
      .setDisplaySize(targetW, targetH)
      .setPosition(targetX, 0)
      .setAlpha(0);
    this.tweens.add({
      targets: mainImg,
      alpha: 1,
      duration,
      ease: 'Sine.easeOut',
      onComplete: () => {
        ghostImg?.setAlpha?.(0);
      },
    });
  }

  setNebbyPose(pose, duration = 60) {
    const outfit = findOutfit(this.state.outfitId);
    const prefix = outfit ? outfit.texturePrefix : 'nebby';
    const base = this.getNebbyDisplaySize();
    const metric = getNebbyPoseMetric(prefix, pose);
    const layout = {
      w: base.w * metric.scale,
      h: base.h * metric.scale,
      x: metric.dx * (base.w / 400),
    };
    this.crossfadePose(this.nebby, this.nebbyGhost, this.nebbyKey(pose), duration, layout);
  }

  setEnemyPose(pose, duration = 70) {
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

  organicJump(actor, motionLayer, { height = 34, duration = 680, dir = 1, squashAmp = 1, delay = 0, onComplete }) {
    this.tweens.killTweensOf(motionLayer);
    const state = { p: 0 };
    this.tweens.add({
      targets: state,
      p: 1,
      duration,
      delay,
      ease: 'Linear',
      onUpdate: () => {
        const frame = computeJumpFrame(state.p, squashAmp);
        actor.setY(GROUND_Y - frame.lift * height);
        actor.setAngle(dir * frame.tilt);
        motionLayer.setScale(frame.scaleX, frame.scaleY);
        motionLayer.setAngle(dir * frame.lagTilt);
      },
      onComplete: () => {
        actor.setY(GROUND_Y).setAngle(0);
        motionLayer.setScale(1, 1).setAngle(0);
        onComplete?.();
      },
    });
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

  // Cute spinning 4-point star wand charge-up -> curved magical star arc with twinkling trail
  createCoreBeam(fromX, fromY, toX, toY, color, onHit) {
    const chargeGlow = this.add.circle(fromX, fromY, 24, color, 0.35).setScale(0.3).setDepth(36);
    const chargeOuter = this.add.star(fromX, fromY, 4, 7, 18, color, 0.98).setScale(0.3).setDepth(38);
    const chargeCore = this.add.star(fromX, fromY, 4, 4, 11, COLORS.white, 1).setScale(0.3).setDepth(39);

    this.tweens.add({
      targets: [chargeGlow, chargeOuter, chargeCore],
      scaleX: 1,
      scaleY: 1,
      angle: 45,
      duration: 200,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        chargeGlow.destroy();
        chargeOuter.destroy();
        chargeCore.destroy();

        const glow = this.add.circle(fromX, fromY, 22, color, 0.4).setDepth(37);
        const starOuter = this.add.star(fromX, fromY, 4, 8, 20, color, 1).setDepth(38);
        const starInner = this.add.star(fromX, fromY, 4, 4, 11, COLORS.white, 1).setDepth(39);
        const arcState = { t: 0 };
        let lastSparkT = 0;

        this.tweens.add({
          targets: arcState,
          t: 1,
          duration: 380,
          ease: 'Sine.easeIn',
          onUpdate: () => {
            const p = arcState.t;
            const sx = fromX + (toX - fromX) * p;
            const sy = fromY + (toY - fromY) * p - Math.sin(p * Math.PI) * 16;
            glow.setPosition(sx, sy);
            starOuter.setPosition(sx, sy).setAngle(p * 240);
            starInner.setPosition(sx, sy).setAngle(p * 240);

            if (p - lastSparkT > 0.07) {
              lastSparkT = p;
              const spark = this.add
                .star(sx, sy, 4, 2, Phaser.Math.Between(6, 10), color, 0.85)
                .setDepth(36);
              this.tweens.add({
                targets: spark,
                alpha: 0,
                scaleX: 0.35,
                scaleY: 0.35,
                duration: 380,
                ease: 'Cubic.easeOut',
                onComplete: () => spark.destroy(),
              });
            }
          },
          onComplete: () => {
            onHit?.();
            this.tweens.add({
              targets: [glow, starOuter, starInner],
              scaleX: 1.55,
              scaleY: 1.55,
              alpha: 0,
              duration: 340,
              ease: 'Cubic.easeOut',
              onComplete: () => {
                glow.destroy();
                starOuter.destroy();
                starInner.destroy();
              },
            });
          },
        });
      },
    });
  }

  createImpactRing(x, y, color) {
    const ring = this.add
      .circle(x, y, 38)
      .setStrokeStyle(5, color, 0.9)
      .setFillStyle(color, 0.1)
      .setScale(0.55)
      .setDepth(36);
    this.tweens.add({
      targets: ring,
      scaleX: 1.45,
      scaleY: 1.45,
      alpha: 0,
      duration: 620,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  createStarBurst(x, y, color = COLORS.gold) {
    for (let i = 0; i < 10; i += 1) {
      const ang = (Math.PI * 2 * i) / 10;
      const dist = Phaser.Math.Between(48, 82);
      const star = this.add.star(x, y, 4, 3, 12, color, 0.96).setDepth(37);
      this.tweens.add({
        targets: star,
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist,
        alpha: 0,
        scaleX: 0.3,
        scaleY: 0.3,
        duration: 740,
        ease: 'Cubic.easeOut',
        onComplete: () => star.destroy(),
      });
    }
  }

  shieldRipple() {
    if (!this.shieldGraphics) return;
    this.tweens.killTweensOf(this.shieldGraphics);
    this.shieldGraphics.setScale(1);
    this.tweens.add({
      targets: this.shieldGraphics,
      scaleX: 1.05,
      scaleY: 1.05,
      duration: 220,
      yoyo: true,
      ease: 'Sine.easeInOut',
      onComplete: () => this.shieldGraphics?.setScale(1),
    });
  }

  shieldShatter() {
    for (let i = 0; i < 10; i += 1) {
      const ang = (Math.PI * 2 * i) / 10;
      const shard = this.add
        .star(ENEMY_X, ENEMY_CENTER_Y, 4, 3, 11, COLORS.cyan, 0.95)
        .setDepth(38);
      this.tweens.add({
        targets: shard,
        x: ENEMY_X + Math.cos(ang) * Phaser.Math.Between(55, 92),
        y: ENEMY_CENTER_Y + Math.sin(ang) * Phaser.Math.Between(55, 92),
        angle: 140,
        alpha: 0,
        scale: 0.25,
        duration: 620,
        ease: 'Cubic.easeOut',
        onComplete: () => shard.destroy(),
      });
    }
  }

  flashHurt(img, ghostImg) {
    if (!img) return;
    img.setTint(0xffd9d9);
    if (ghostImg) ghostImg.setTint(0xffd9d9);
    this.time.delayedCall(200, () => {
      img?.clearTint?.();
      ghostImg?.clearTint?.();
    });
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

  playNebbyAttack({ damage, healed, combo, shieldCracked, shieldBroken, shieldLayers }) {
    this.clearPoseTimers();
    this.nebbyActing = true;
    this.enemyActing = true;

    // 1. Grounded Cute Brace (0ms - 180ms): feet stay planted, slight cozy crouch squish
    this.tweens.killTweensOf([this.nebbyActor, this.nebbyMotionLayer, this.nebbyPoseLayer]);
    this.nebbyActor.setPosition(NEBBY_X, GROUND_Y).setAngle(0);
    this.nebbyPoseLayer.setScale(1, 1);
    this.setNebbyPose('anticipation', 55);
    this.tweens.add({
      targets: this.nebbyMotionLayer,
      scaleX: 1.07,
      scaleY: 0.92,
      duration: 160,
      ease: 'Sine.easeOut',
    });

    // 2. Cute Pop-Hop Cast (190ms - 410ms): joyful mini lift while gathering spinning 4-point star
    this.schedulePose(190, () => {
      if (!this.battleActive) return;
      this.setNebbyPose('cast', 55);
      this.tweens.add({
        targets: this.nebbyActor,
        x: NEBBY_X + 6,
        y: GROUND_Y - 8,
        angle: 1.5,
        duration: 190,
        ease: 'Sine.easeOut',
      });
      this.tweens.add({
        targets: this.nebbyMotionLayer,
        scaleX: 0.97,
        scaleY: 1.04,
        duration: 190,
        ease: 'Sine.easeOut',
      });

      // Charge star (200ms) -> fires right on release pose (390ms) -> lands ~770ms
      this.createCoreBeam(NEBBY_X + 46, NEBBY_CENTER_Y + 4, ENEMY_X - 42, ENEMY_CENTER_Y, COLORS.gold, () => {
        this.state.shieldLayers = shieldLayers;
        this.createImpactRing(ENEMY_X - 24, ENEMY_CENTER_Y, COLORS.gold);
        this.createStarBurst(ENEMY_X - 24, ENEMY_CENTER_Y, COLORS.gold);
        this.setEnemyPose('hurt', 65);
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
          this.shieldShatter();
          this.floatingText(ENEMY_X, 110, 'Shield ကျိုးပြီ!', '#67e8f9', 22);
        } else if (shieldCracked) {
          soundEngine.shieldCrack();
          this.shieldRipple();
          this.floatingText(ENEMY_X, 110, 'Shield အက်ပြီ', '#67e8f9', 20);
        } else if (this.state.shieldLayers > 0) {
          this.shieldRipple();
        }

        this.refreshShieldVisual();
        this.tweens.killTweensOf([this.enemyActor, this.enemyPoseLayer]);
        this.tweens.add({
          targets: this.enemyPoseLayer,
          scaleX: 1.06,
          scaleY: 0.92,
          duration: 160,
          yoyo: true,
          ease: 'Sine.easeInOut',
          onComplete: () => {
            if (this.battleActive) this.startEnemyBreath();
          },
        });
        this.organicWalk(this.enemyActor, this.enemyMotionLayer, {
          fromX: ENEMY_X,
          toX: ENEMY_X + 12,
          duration: 180,
          bob: 4,
          squashAmp: 0.85,
          onComplete: () =>
            this.organicWalk(this.enemyActor, this.enemyMotionLayer, {
              fromX: ENEMY_X + 12,
              toX: ENEMY_X,
              duration: 300,
              steps: 2,
              bob: 5,
              squashAmp: 0.85,
              onComplete: () => {
                this.enemyActing = false;
                if (this.battleActive) {
                  this.setEnemyPose('idle', 80);
                }
              },
            }),
        });
      });
    });

    // 3. Snappy Cute Release Pop (390ms): forward landing push as golden star launches
    this.schedulePose(390, () => {
      if (!this.battleActive) return;
      this.setNebbyPose('release', 55);
      soundEngine.beam();
      this.tweens.add({
        targets: this.nebbyActor,
        x: NEBBY_X + 12,
        y: GROUND_Y,
        angle: 2.5,
        duration: 140,
        ease: 'Cubic.easeOut',
      });
      this.tweens.add({
        targets: this.nebbyMotionLayer,
        scaleX: 1.04,
        scaleY: 0.97,
        duration: 140,
        ease: 'Cubic.easeOut',
      });
    });

    // 4. Light Single-Hop Settle Back (860ms -> 1140ms)
    this.schedulePose(860, () => {
      if (!this.battleActive) return;
      this.organicWalk(this.nebbyActor, this.nebbyMotionLayer, {
        fromX: this.nebbyActor.x,
        toX: NEBBY_X,
        duration: 280,
        steps: 1,
        bob: 7,
        onComplete: () => {
          this.nebbyActing = false;
          if (this.battleActive) {
            this.setNebbyPose('front', 75);
            this.startNebbyBreath();
          }
        },
      });
    });
  }

  playEnemyAttack({ damage, friendShieldBlocked, friendShieldLeft }) {
    this.clearPoseTimers();
    this.enemyActing = true;
    this.nebbyActing = true;
    this.setEnemyPose('inhale', 65);
    this.schedulePose(210, () => this.setEnemyPose('charge', 65));
    this.schedulePose(410, () => {
      this.setEnemyPose('release', 65);
      soundEngine.beam();
    });

    this.tweens.killTweensOf([this.enemyActor, this.enemyPoseLayer]);
    this.tweens.add({
      targets: this.enemyPoseLayer,
      scaleX: 1.05,
      scaleY: 0.93,
      duration: 200,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        this.tweens.add({
          targets: this.enemyPoseLayer,
          scaleX: 0.97,
          scaleY: 1.04,
          duration: 190,
          hold: 180,
          yoyo: true,
          ease: 'Sine.easeInOut',
          onComplete: () => {
            if (this.battleActive) this.startEnemyBreath();
          },
        });
      },
    });

    this.organicWalk(this.enemyActor, this.enemyMotionLayer, {
      fromX: ENEMY_X,
      toX: ENEMY_X + 8,
      duration: 200,
      bob: 5,
      squashAmp: 0.85,
      onComplete: () =>
        this.organicWalk(this.enemyActor, this.enemyMotionLayer, {
          fromX: ENEMY_X + 8,
          toX: ENEMY_X - 16,
          duration: 220,
          bob: 6,
          squashAmp: 0.85,
          onComplete: () =>
            this.organicWalk(this.enemyActor, this.enemyMotionLayer, {
              fromX: ENEMY_X - 16,
              toX: ENEMY_X,
              duration: 360,
              steps: 2,
              bob: 5,
              delay: 220,
              squashAmp: 0.85,
              onComplete: () => {
                this.enemyActing = false;
                if (this.battleActive) {
                  this.setEnemyPose('idle', 80);
                }
              },
            }),
        }),
    });

    this.schedulePose(210, () => {
      this.createCoreBeam(ENEMY_X - 42, ENEMY_CENTER_Y, NEBBY_X + 26, NEBBY_CENTER_Y, COLORS.nebulaPink, () => {
        this.state.friendShieldLeft = friendShieldLeft;
        this.refreshCompanion();

        if (friendShieldBlocked) {
          const barrier = this.add
            .circle(NEBBY_X, NEBBY_CENTER_Y, 72, COLORS.cyan, 0.16)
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
          this.floatingText(NEBBY_X, 130, '🛡 0', '#93c5fd', 24);
          this.nebbyActing = false;
        } else {
          this.createImpactRing(NEBBY_X, NEBBY_CENTER_Y, COLORS.nebulaPink);
          this.createStarBurst(NEBBY_X, NEBBY_CENTER_Y, COLORS.nebulaPink);
          this.setNebbyPose('hurt', 55);
          this.flashHurt(this.nebby, this.nebbyGhost);
          this.floatingText(NEBBY_X, 148, `-${damage}`, '#f9a8d4', 28);
          this.tweens.killTweensOf([this.nebbyActor, this.nebbyMotionLayer]);
          this.organicJump(this.nebbyActor, this.nebbyMotionLayer, {
            height: 16,
            duration: 460,
            dir: -1,
            squashAmp: 0.85,
            onComplete: () => {
              this.nebbyActing = false;
              if (this.battleActive) {
                this.setNebbyPose('front', 75);
                this.startNebbyBreath();
              }
            },
          });
        }
      });
    });
  }

  playSkillBreak({ shieldCracked, shieldBroken, shieldLayers }) {
    this.nebbyActing = true;
    this.setNebbyPose('cast', 100);
    this.schedulePose(180, () => {
      this.setNebbyPose('release', 100);
      this.state.shieldLayers = shieldLayers;
      this.refreshShieldVisual();
      this.createImpactRing(ENEMY_X, ENEMY_CENTER_Y, COLORS.cyan);
      if (shieldBroken) {
        soundEngine.shieldBreak();
        this.shieldShatter();
        this.floatingText(ENEMY_X, 114, 'Shield Break!', '#67e8f9', 24);
      } else if (shieldCracked) {
        soundEngine.shieldCrack();
        this.shieldRipple();
        this.createStarBurst(ENEMY_X, ENEMY_CENTER_Y, COLORS.cyan);
        this.floatingText(ENEMY_X, 114, 'Shield အက်ပြီ', '#67e8f9', 21);
      }
      this.schedulePose(320, () => {
        this.nebbyActing = false;
        if (this.battleActive) this.setNebbyPose('front', 160);
      });
    });
  }

  playSkillHeal({ healed }) {
    this.nebbyActing = true;
    this.setNebbyPose('cast', 110);
    this.organicJump(this.nebbyActor, this.nebbyMotionLayer, {
      height: 18,
      duration: 460,
      squashAmp: 0.75,
      onComplete: () => {
        this.nebbyActing = false;
        if (this.battleActive) {
          this.setNebbyPose('front', 160);
          this.startNebbyBreath();
        }
      },
    });
    this.createImpactRing(NEBBY_X, NEBBY_CENTER_Y, 0x6ee7b7);
    this.createStarBurst(NEBBY_X, NEBBY_CENTER_Y, 0x6ee7b7);
    this.floatingText(NEBBY_X, 136, `+${healed} HP`, '#6ee7b7', 24);
  }

  playEndPose(victory, onFriendTransform) {
    this.battleActive = false;
    this.nebbyActing = true;
    this.enemyActing = true;
    this.clearPoseTimers();
    this.tweens.killTweensOf([this.nebbyActor, this.enemyActor, this.enemyPoseLayer]);

    if (victory) {
      soundEngine.victory();
      this.setNebbyPose('victory', 220);
      this.createStarBurst(NEBBY_X, 145, COLORS.gold);
      this.createStarBurst(ENEMY_X, 155, COLORS.cyan);

      // Nebby performs 3 playful alternating cute hops
      let nebbyHops = 3;
      const runNebbyHop = () => {
        this.organicJump(this.nebbyActor, this.nebbyMotionLayer, {
          height: 36,
          duration: 620,
          dir: nebbyHops % 2 === 0 ? -1 : 1,
          onComplete: () => {
            nebbyHops -= 1;
            if (nebbyHops > 0) runNebbyHop();
            else this.startNebbyBreath();
          },
        });
      };
      runNebbyHop();

      // Devil -> Cute Friend transformation celebration
      this.enemy.clearTint();
      this.enemyGhost?.clearTint?.();
      this.setEnemyPose('defeat', 240);

      this.schedulePose(750, () => {
        this.state.enemyDevil = false;
        this.setEnemyPose('friend', 460);
        this.createStarBurst(ENEMY_X, ENEMY_CENTER_Y - 12, 0xf9a8d4);
        this.floatingText(ENEMY_X, 114, '💗 Friend!', '#f9a8d4', 28);
        onFriendTransform?.();

        this.enemyPoseLayer.setScale(1, 1);
        this.tweens.add({
          targets: this.enemyPoseLayer,
          scaleX: 1.07,
          scaleY: 1.07,
          duration: 380,
          yoyo: true,
          ease: 'Sine.easeInOut',
          onComplete: () => {
            let friendHops = 2;
            const runFriendHop = () => {
              this.organicJump(this.enemyActor, this.enemyMotionLayer, {
                height: 22,
                duration: 580,
                squashAmp: 0.85,
                onComplete: () => {
                  friendHops -= 1;
                  if (friendHops > 0) runFriendHop();
                  else this.startEnemyBreath();
                },
              });
            };
            runFriendHop();
          },
        });
      });
    } else {
      soundEngine.defeat();
      this.setNebbyPose('defeat', 300);
      this.tweens.add({
        targets: this.nebbyActor,
        y: GROUND_Y + 4,
        angle: 4,
        duration: 650,
        ease: 'Cubic.easeOut',
      });
      this.floatingText(228, 86, '💗 အားမလျော့နဲ့!', '#f9a8d4', 21);
      this.setEnemyPose('victory', 220);

      let enemyHops = 2;
      const runEnemyHop = () => {
        this.organicJump(this.enemyActor, this.enemyMotionLayer, {
          height: 18,
          duration: 560,
          squashAmp: 0.8,
          dir: -1,
          onComplete: () => {
            enemyHops -= 1;
            if (enemyHops > 0) runEnemyHop();
          },
        });
      };
      runEnemyHop();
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
    playEndPose(victory, onFriendTransform) {
      sceneRef.current?.playEndPose(victory, onFriendTransform);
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
