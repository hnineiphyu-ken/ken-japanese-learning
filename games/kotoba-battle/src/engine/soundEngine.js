const AUDIO_KEY = 'kotoba-battle-audio-v1';

const MELODY = [
  72, 0, 76, 79, 81, 0, 79, 76, 74, 0, 76, 74, 72, 0, 0, 0,
  72, 0, 76, 79, 84, 0, 81, 79, 76, 74, 72, 74, 76, 0, 0, 0,
];

const BASS = [
  48, 0, 55, 0, 53, 0, 55, 0, 50, 0, 57, 0, 48, 0, 55, 0,
  48, 0, 55, 0, 53, 0, 55, 0, 50, 0, 55, 0, 48, 0, 0, 0,
];

const STEP_SEC = 60 / 132 / 2;

function midiToHz(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

function loadAudioSettings() {
  try {
    const raw = window.localStorage.getItem(AUDIO_KEY);
    if (!raw) return { music: true, sfx: true };
    const parsed = JSON.parse(raw);
    return {
      music: parsed?.music !== false,
      sfx: parsed?.sfx !== false,
    };
  } catch {
    return { music: true, sfx: true };
  }
}

class SoundEngine {
  constructor() {
    this.settings = typeof window !== 'undefined' ? loadAudioSettings() : { music: true, sfx: true };
    this.ctx = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.scheduler = null;
    this.nextStepTime = 0;
    this.step = 0;
    this.combo = 0;
  }

  unlock() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx();
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.14;
      this.musicGain.connect(this.ctx.destination);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.45;
      this.sfxGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (this.settings.music) {
      this.startMusic();
    }
  }

  setMusic(enabled) {
    this.settings.music = Boolean(enabled);
    this.persist();
    if (this.settings.music) {
      this.unlock();
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  setSfx(enabled) {
    this.settings.sfx = Boolean(enabled);
    this.persist();
  }

  setCombo(combo) {
    this.combo = combo;
  }

  persist() {
    try {
      window.localStorage.setItem(AUDIO_KEY, JSON.stringify(this.settings));
    } catch {
      // Ignore persistence errors
    }
  }

  startMusic() {
    if (!this.ctx || !this.settings.music || this.scheduler !== null) return;
    this.step = 0;
    this.nextStepTime = this.ctx.currentTime + 0.06;
    this.scheduler = window.setInterval(() => this.scheduleAhead(), 90);
  }

  stopMusic() {
    if (this.scheduler !== null) {
      window.clearInterval(this.scheduler);
      this.scheduler = null;
    }
  }

  scheduleAhead() {
    if (!this.ctx || !this.musicGain) return;
    while (this.nextStepTime < this.ctx.currentTime + 0.28) {
      const m = MELODY[this.step % MELODY.length];
      const b = BASS[this.step % BASS.length];
      if (m > 0) {
        this.tone(midiToHz(m), this.nextStepTime, STEP_SEC * 0.92, 'square', 0.5, this.musicGain);
        if (this.combo >= 3) {
          this.tone(midiToHz(m + 7), this.nextStepTime, STEP_SEC * 0.9, 'triangle', 0.3, this.musicGain);
        }
      }
      if (b > 0) {
        this.tone(midiToHz(b), this.nextStepTime, STEP_SEC * 1.8, 'triangle', 0.85, this.musicGain);
      }
      this.step += 1;
      this.nextStepTime += STEP_SEC;
    }
  }

  tone(freq, startTime, duration, type, gainVal, dest) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(gainVal, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain).connect(dest);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  sfx(notes, stepMs, type, gainVal = 0.45) {
    if (!this.ctx || !this.sfxGain || !this.settings.sfx) return;
    const now = this.ctx.currentTime;
    notes.forEach((midi, idx) => {
      this.tone(midiToHz(midi), now + (idx * stepMs) / 1000, 0.16, type, gainVal, this.sfxGain);
    });
  }

  tap() {
    this.sfx([88], 0, 'square', 0.22);
  }

  correct(combo) {
    const shift = Math.min(combo, 8);
    this.sfx([76 + shift, 79 + shift, 84 + shift], 65, 'square', 0.42);
  }

  crit() {
    // Crisp high chime for a fast (speed-crit) answer
    this.sfx([96, 100, 103], 45, 'square', 0.4);
  }

  // Fever combo chime (K3): pitch climbs with the streak, x3 -> x10
  // (clamped), so longer fever runs literally sound higher/hotter.
  feverChime(combo) {
    const step = Math.max(0, Math.min(combo, 10) - 3); // 0..7
    const base = 84 + step * 2;
    this.sfx([base, base + 4, base + 7, base + 12], 42, 'square', 0.4);
  }

  feverIgnite() {
    this.sfx([79, 84, 88, 91, 96], 55, 'square', 0.45);
  }

  wrong() {
    this.sfx([64, 60], 110, 'triangle', 0.4);
  }

  beam() {
    if (!this.ctx || !this.sfxGain || !this.settings.sfx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1180, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.16);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  shieldCrack() {
    this.sfx([96, 91], 55, 'square', 0.3);
  }

  shieldBreak() {
    this.sfx([96, 91, 86, 79], 60, 'square', 0.4);
  }

  hint() {
    this.sfx([84, 88], 80, 'sine', 0.45);
  }

  victory() {
    this.sfx([72, 76, 79, 84, 88], 115, 'square', 0.45);
  }

  defeat() {
    this.sfx([69, 65, 62, 60], 150, 'triangle', 0.42);
  }
}

export const soundEngine = new SoundEngine();
