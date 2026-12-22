// Set to false before production release to restore milestone-based progression locks
export const DEV_UNLOCK_ALL = false;

export const BALANCE = {
  nebbyMaxHp: 80,
  normalEnemyMaxHp: 55,
  enemyShieldLayers: 2,
  shieldDamageFactor: 0.5,
  enemyDamage: 8,
  comboDamage: [8, 10, 12, 14, 16],
  comboHealEvery: 3,
  comboHealAmount: 4,
  hintsPerBattle: 3,
  questionMix: { meaning: 0.5, reverse: 0.5 },
  // v2 arcade loop (blueprint 1A): speed-crit + 3-streak fever
  speedBarMs: 5000,
  critWindowMs: 2500,
  critMultiplier: 1.5,
  feverStreak: 3,
  feverMultiplier: 2,
};

export function getComboDamage(combo) {
  const idx = Math.min(
    Math.max(1, Math.floor(combo)) - 1,
    BALANCE.comboDamage.length - 1
  );
  return BALANCE.comboDamage[idx];
}

export const MONSTER_TIERS = [
  { name: 'Star Slime', sprite: 'star-slime', beamX: 359, beamY: 431 },
  { name: 'Comet Imp', sprite: 'comet-imp', beamX: 359, beamY: 418 },
  { name: 'Void Bat', sprite: 'void-bat', beamX: 369, beamY: 424 },
  { name: 'Meteor Golem', sprite: 'meteor-golem', beamX: 380, beamY: 412 },
  { name: 'Nebula Dragon', sprite: 'nebula-dragon', beamX: 393, beamY: 424 },
];

export function getMonsterSpec(planet) {
  const p = Math.min(25, Math.max(1, Math.floor(planet || 1)));
  const tier = MONSTER_TIERS[Math.floor((p - 1) / 5)];
  const isBoss = p % 5 === 0;
  const idx = p - 1;
  return {
    planet: p,
    chapter: Math.floor(idx / 5) + 1,
    name: tier.name,
    sprite: tier.sprite,
    beamX: tier.beamX,
    beamY: tier.beamY,
    maxHp: Math.round(BALANCE.normalEnemyMaxHp + idx * 4 + (isBoss ? 25 : 0)),
    shieldLayers: isBoss || p >= 11 ? 3 : BALANCE.enemyShieldLayers,
    damage: BALANCE.enemyDamage + Math.floor(idx / 4) + (isBoss ? 2 : 0),
    isBoss,
  };
}

export const LEVEL_UNLOCKS = [
  { level: 2, labelMy: 'Hint ၄ ခု' },
  { level: 3, labelMy: 'Damage +1' },
  { level: 5, labelMy: 'Nebula Heal skill' },
  { level: 7, labelMy: 'Damage +2' },
  { level: 10, labelMy: 'Hint ၅ ခု' },
];

export function getNebbyStats(level) {
  const rawLv = Math.max(1, Math.floor(level || 1));
  const lv = DEV_UNLOCK_ALL ? Math.max(10, rawLv) : rawLv;
  return {
    hintsPerBattle: lv >= 10 ? 5 : lv >= 2 ? 4 : BALANCE.hintsPerBattle,
    healUnlocked: lv >= 5,
    damageBonus: (lv >= 3 ? 1 : 0) + (lv >= 7 ? 1 : 0),
    glowTier: Math.min(4, Math.floor((lv - 1) / 3)),
  };
}

export function getNextUnlock(level) {
  if (DEV_UNLOCK_ALL) return null;
  return LEVEL_UNLOCKS.find((u) => u.level > level) ?? null;
}

function hasStar(planet) {
  return (planetStars) =>
    DEV_UNLOCK_ALL || (planetStars[String(planet)] ?? 0) >= 1;
}

export const OUTFITS = [
  {
    id: 'star-guardian',
    name: 'Star Guardian',
    icon: '⭐',
    conditionMy: 'အမြဲ ဝတ်လို့ရတယ်',
    unlockPlanet: null,
    texturePrefix: 'nebby',
    isUnlocked: () => true,
  },
  {
    id: 'comet-rider',
    name: 'Comet Rider',
    icon: '☄️',
    conditionMy: 'Planet 10 Boss ကို နိုင်ရင် ပွင့်မယ်',
    unlockPlanet: 10,
    texturePrefix: 'nebby-comet-rider',
    isUnlocked: hasStar(10),
  },
  {
    id: 'void-bat',
    name: 'Void Bat',
    icon: '🦇',
    conditionMy: 'Planet 15 Boss ကို နိုင်ရင် ပွင့်မယ်',
    unlockPlanet: 15,
    texturePrefix: 'nebby-void-bat',
    isUnlocked: hasStar(15),
  },
  {
    id: 'meteor-knight',
    name: 'Meteor Knight',
    icon: '⛑️',
    conditionMy: 'Planet 20 Boss ကို နိုင်ရင် ပွင့်မယ်',
    unlockPlanet: 20,
    texturePrefix: 'nebby-meteor-knight',
    isUnlocked: hasStar(20),
  },
  {
    id: 'nebula-dragon',
    name: 'Nebula Dragon',
    icon: '🐲',
    conditionMy: 'Planet 25 ကို နိုင်ရင် ပွင့်မယ်',
    unlockPlanet: 25,
    texturePrefix: 'nebby-nebula-dragon',
    isUnlocked: hasStar(25),
  },
];

export const LEGACY_OUTFIT_ALIASES = {
  'star-crown': 'star-guardian',
  'comet-scarf': 'star-guardian',
  'void-bat-wings': 'void-bat',
  'meteor-helmet': 'meteor-knight',
  'dragon-horns': 'nebula-dragon',
  'nebula-kalimba': 'nebula-dragon',
};

export const FRIENDS = [
  {
    id: 'star-slime',
    name: 'Star Slime',
    sprite: 'star-slime',
    bossPlanet: 5,
    accent: '#a78bfa',
    skill: {
      shieldBlocks: 2,
      damageBonus: 0,
      hintBonus: 0,
      hpBonus: 0,
      icon: '🛡',
      labelMy: 'Shield ၂ ကြိမ် ကာမယ်',
    },
    isUnlocked: hasStar(5),
  },
  {
    id: 'comet-imp',
    name: 'Comet Imp',
    sprite: 'comet-imp',
    bossPlanet: 10,
    accent: '#fb7185',
    skill: {
      shieldBlocks: 1,
      damageBonus: 2,
      hintBonus: 0,
      hpBonus: 0,
      icon: '☄️',
      labelMy: 'Shield ၁ + Damage +2',
    },
    isUnlocked: hasStar(10),
  },
  {
    id: 'void-bat',
    name: 'Void Bat',
    sprite: 'void-bat',
    bossPlanet: 15,
    accent: '#60a5fa',
    skill: {
      shieldBlocks: 1,
      damageBonus: 0,
      hintBonus: 1,
      hpBonus: 0,
      icon: '💡',
      labelMy: 'Shield ၁ + Hint +1',
    },
    isUnlocked: hasStar(15),
  },
  {
    id: 'meteor-golem',
    name: 'Meteor Golem',
    sprite: 'meteor-golem',
    bossPlanet: 20,
    accent: '#f59e0b',
    skill: {
      shieldBlocks: 1,
      damageBonus: 0,
      hintBonus: 0,
      hpBonus: 10,
      icon: '💚',
      labelMy: 'Shield ၁ + HP +10',
    },
    isUnlocked: hasStar(20),
  },
  {
    id: 'nebula-dragon',
    name: 'Nebula Dragon',
    sprite: 'nebula-dragon',
    bossPlanet: 25,
    accent: '#e879f9',
    skill: {
      shieldBlocks: 2,
      damageBonus: 2,
      hintBonus: 1,
      hpBonus: 0,
      icon: '🐲',
      labelMy: 'Shield ၂ + Damage +2 + Hint +1',
    },
    isUnlocked: hasStar(25),
  },
];

export const CHAPTER_THEMES = [
  {
    chapter: 1,
    title: 'Chapter 1 · Star Slime Nebula',
    planets: 'Planet 1–5',
    highlight: '#ede9fe',
    light: '#c4b5fd',
    base: '#8b5cf6',
    dark: '#4c1d95',
    accent: '#f0abfc',
    glow: 0x8b5cf6,
  },
  {
    chapter: 2,
    title: 'Chapter 2 · Comet Imp Belt',
    planets: 'Planet 6–10',
    highlight: '#fff7ed',
    light: '#fdba74',
    base: '#fb7185',
    dark: '#9a3412',
    accent: '#fde68a',
    glow: 0xfb7185,
  },
  {
    chapter: 3,
    title: 'Chapter 3 · Void Bat Rift',
    planets: 'Planet 11–15',
    highlight: '#dbeafe',
    light: '#93c5fd',
    base: '#3158b8',
    dark: '#111c4d',
    accent: '#67e8f9',
    glow: 0x38bdf8,
  },
  {
    chapter: 4,
    title: 'Chapter 4 · Meteor Golem Core',
    planets: 'Planet 16–20',
    highlight: '#fef3c7',
    light: '#d6d3d1',
    base: '#78716c',
    dark: '#292524',
    accent: '#f6c453',
    glow: 0xf6c453,
  },
  {
    chapter: 5,
    title: 'Chapter 5 · Nebula Dragon Crown',
    planets: 'Planet 21–25',
    highlight: '#fae8ff',
    light: '#e879f9',
    base: '#a855f7',
    dark: '#581c87',
    accent: '#f6c453',
    glow: 0xc084fc,
  },
];

export const CHAPTER_STORIES = [
  {
    questMy: 'စကားလုံးတွေ ပြန်ရှာပြီး Star Slime ကို သူငယ်ချင်းဖြစ်အောင် လုပ်ပါ',
    bubbleNormalMy: '…စကားလုံးတွေ မေ့နေတယ်…',
    bubbleBossMy: 'Shield ထဲမှာ ပုန်းနေမယ်… မလာနဲ့!',
    jp: { word: '言葉', kana: 'ことば' },
  },
  {
    questMy: 'အမြန်ပြေးတဲ့ Comet Imp ရဲ့ လွင့်သွားတဲ့ စကားလုံးတွေ လိုက်စုပါ',
    bubbleNormalMy: 'မြန်မြန် ပြေးမယ်!',
    bubbleBossMy: 'ငါ့ကို မမီနိုင်ဘူး!',
    jp: { word: '速い', kana: 'はやい' },
  },
  {
    questMy: 'အမှောင်ထဲက Void Bat ကို စကားလုံးအသံတွေ ပြန်ပေးပါ',
    bubbleNormalMy: 'အမှောင်ထဲမှာ အသံ မကြားရဘူး…',
    bubbleBossMy: 'တိတ်တိတ်လေး နေပါရစေ…',
    jp: { word: '声', kana: 'こえ' },
  },
  {
    questMy: 'Meteor Golem ရဲ့ ကျောက်သားထဲ ပိတ်နေတဲ့ စကားလုံးတွေ ဖွင့်ပေးပါ',
    bubbleNormalMy: 'ကျောက်သားထဲမှာ ပိတ်နေတယ်…',
    bubbleBossMy: 'ငါ မရွေ့ချင်ဘူး…',
    jp: { word: '石', kana: 'いし' },
  },
  {
    questMy: 'နောက်ဆုံးစကားလုံးတွေ Nebula Dragon ဆီက ပြန်ယူပါ',
    bubbleNormalMy: 'စကားလုံးအားလုံး ငါ့ဆီမှာ ရှိတယ်',
    bubbleBossMy: 'နောက်ဆုံးစကားလုံး… ပြန်လိုချင်လား?',
    jp: { word: '星', kana: 'ほし' },
  },
];

export const TRAVEL_QUOTES = {
  2: 'Nebby: စကားလုံး အသစ်တွေ တွေ့ပြီ! တစ်လုံးချင်း သင်ကြမယ်။',
  3: 'Nebby: Star Slime ရဲ့ အသံ နည်းနည်း ကြားလာပြီ…',
  4: 'Nebby: Shield က ပိုနီးလာပြီ။ မကြောက်နဲ့၊ အတူတူရှိတယ်။',
  5: 'Nebby: ဟိုမှာ Star Slime! စကားလုံးနဲ့ နှလုံးသား ဖွင့်ကြမယ်။',
  6: 'Nebby: Comet Imp ရဲ့ အမြီး မြင်ရပြီ! မြန်မြန် လိုက်ကြမယ်။',
  11: 'Nebby: အမှောင်ထဲမှာ တောင်ပံအသံ ကြားတယ်… Void Bat ပဲ။',
  16: 'Nebby: မြေကြီး တုန်နေတယ်… Meteor Golem နိုးလာပြီ။',
  21: 'Nebby: နောက်ဆုံး chapter! Nebula Dragon ဆီ သွားကြမယ်။',
};

export function getChapterInfo(planet) {
  const p = Math.min(25, Math.max(1, Math.floor(planet || 1)));
  const chapterIdx = Math.floor((p - 1) / 5);
  return {
    chapter: chapterIdx + 1,
    theme: CHAPTER_THEMES[chapterIdx],
    story: CHAPTER_STORIES[chapterIdx],
    isBoss: p % 5 === 0,
  };
}
