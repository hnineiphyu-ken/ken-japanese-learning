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
  // N5 Nebula Galaxy (Chapters 1–5, Planets 1–25)
  { name: 'Dark Hoshi', sprite: 'star-slime', beamX: 359, beamY: 431 },
  { name: 'Dark Sui', sprite: 'comet-imp', beamX: 359, beamY: 418 },
  { name: 'Dark Mori', sprite: 'void-bat', beamX: 369, beamY: 424 },
  { name: 'Dark Iwa', sprite: 'meteor-golem', beamX: 380, beamY: 412 },
  { name: 'Dark Ryuu', sprite: 'nebula-dragon', beamX: 393, beamY: 424 },
  // N4 Aurora Galaxy (Chapters 6–10, Planets 26–50)
  { name: 'Dark Kaze', sprite: 'kaze', beamX: 362, beamY: 422 },
  { name: 'Dark Ame', sprite: 'ame', beamX: 364, beamY: 422 },
  { name: 'Dark Kage', sprite: 'kage', beamX: 370, beamY: 420 },
  { name: 'Dark Tetsu', sprite: 'tetsu', beamX: 380, beamY: 414 },
  { name: 'Dark Tsuki', sprite: 'tsuki', beamX: 390, beamY: 420 },
];

export function getMonsterSpec(planet) {
  const p = Math.min(50, Math.max(1, Math.floor(planet || 1)));
  const tier = MONSTER_TIERS[Math.floor((p - 1) / 5)];
  const isBoss = p % 5 === 0;
  const isN4 = p >= 26;
  const idx = p - 1;
  const galaxyIdx = isN4 ? p - 26 : idx;
  return {
    planet: p,
    chapter: Math.floor(idx / 5) + 1,
    galaxy: isN4 ? 'n4' : 'n5',
    name: tier.name,
    sprite: tier.sprite,
    beamX: tier.beamX,
    beamY: tier.beamY,
    maxHp: isN4
      ? Math.round(65 + galaxyIdx * 4 + (isBoss ? 30 : 0))
      : Math.round(BALANCE.normalEnemyMaxHp + idx * 4 + (isBoss ? 25 : 0)),
    shieldLayers: isBoss || galaxyIdx >= 10 ? 3 : BALANCE.enemyShieldLayers,
    damage: isN4
      ? BALANCE.enemyDamage + 1 + Math.floor(galaxyIdx / 4) + (isBoss ? 2 : 0)
      : BALANCE.enemyDamage + Math.floor(idx / 4) + (isBoss ? 2 : 0),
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
    name: 'Comet Flare',
    icon: '☄️',
    conditionMy: 'Planet 10 Boss ကို နိုင်ရင် ပွင့်မယ်',
    unlockPlanet: 10,
    texturePrefix: 'nebby-comet-rider',
    isUnlocked: hasStar(10),
  },
  {
    id: 'void-bat',
    name: 'Eclipse Cloak',
    icon: '🌙',
    conditionMy: 'Planet 15 Boss ကို နိုင်ရင် ပွင့်မယ်',
    unlockPlanet: 15,
    texturePrefix: 'nebby-void-bat',
    isUnlocked: hasStar(15),
  },
  {
    id: 'meteor-knight',
    name: 'Starlight Knight',
    icon: '🛡️',
    conditionMy: 'Planet 20 Boss ကို နိုင်ရင် ပွင့်မယ်',
    unlockPlanet: 20,
    texturePrefix: 'nebby-meteor-knight',
    isUnlocked: hasStar(20),
  },
  {
    id: 'nebula-dragon',
    name: 'Astral Crown',
    icon: '👑',
    conditionMy: 'Planet 25 ကို နိုင်ရင် ပွင့်မယ်',
    unlockPlanet: 25,
    texturePrefix: 'nebby-nebula-dragon',
    isUnlocked: hasStar(25),
  },
  {
    id: 'aurora-sage',
    name: 'Aurora Sage',
    icon: '🌌',
    conditionMy: 'N4 Planet 50 Boss Tsuki ကို နိုင်ရင် ပွင့်မယ်',
    unlockPlanet: 50,
    texturePrefix: 'nebby-aurora-sage',
    isUnlocked: hasStar(50),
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
    name: 'Hoshi',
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
    name: 'Sui',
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
    name: 'Mori',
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
    name: 'Iwa',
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
    name: 'Ryuu',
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
  {
    id: 'kaze',
    name: 'Kaze',
    sprite: 'kaze',
    bossPlanet: 30,
    accent: '#2dd4bf',
    skill: {
      shieldBlocks: 1,
      damageBonus: 2,
      hintBonus: 0,
      hpBonus: 0,
      icon: '🍃',
      labelMy: 'Shield ၁ + Damage +2',
    },
    isUnlocked: hasStar(30),
  },
  {
    id: 'ame',
    name: 'Ame',
    sprite: 'ame',
    bossPlanet: 35,
    accent: '#38bdf8',
    skill: {
      shieldBlocks: 1,
      damageBonus: 0,
      hintBonus: 0,
      hpBonus: 15,
      icon: '💧',
      labelMy: 'Shield ၁ + HP +15',
    },
    isUnlocked: hasStar(35),
  },
  {
    id: 'kage',
    name: 'Kage',
    sprite: 'kage',
    bossPlanet: 40,
    accent: '#818cf8',
    skill: {
      shieldBlocks: 1,
      damageBonus: 1,
      hintBonus: 1,
      hpBonus: 0,
      icon: '🦊',
      labelMy: 'Shield ၁ + Damage +1 + Hint +1',
    },
    isUnlocked: hasStar(40),
  },
  {
    id: 'tetsu',
    name: 'Tetsu',
    sprite: 'tetsu',
    bossPlanet: 45,
    accent: '#fbbf24',
    skill: {
      shieldBlocks: 2,
      damageBonus: 0,
      hintBonus: 0,
      hpBonus: 15,
      icon: '⚙️',
      labelMy: 'Shield ၂ + HP +15',
    },
    isUnlocked: hasStar(45),
  },
  {
    id: 'tsuki',
    name: 'Tsuki',
    sprite: 'tsuki',
    bossPlanet: 50,
    accent: '#34d399',
    skill: {
      shieldBlocks: 2,
      damageBonus: 3,
      hintBonus: 1,
      hpBonus: 10,
      icon: '🌙',
      labelMy: 'Shield ၂ + Damage +3 + Hint +1 + HP +10',
    },
    isUnlocked: hasStar(50),
  },
];

export const CHAPTER_THEMES = [
  {
    chapter: 1,
    title: 'Chapter 1 · Hoshi Nebula',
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
    title: 'Chapter 2 · Sui Belt',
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
    title: 'Chapter 3 · Mori Rift',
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
    title: 'Chapter 4 · Iwa Core',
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
    galaxy: 'n5',
    title: 'Chapter 5 · Ryuu Crown',
    planets: 'Planet 21–25',
    highlight: '#fae8ff',
    light: '#e879f9',
    base: '#a855f7',
    dark: '#581c87',
    accent: '#f6c453',
    glow: 0xc084fc,
  },
  {
    chapter: 6,
    galaxy: 'n4',
    title: 'Chapter 6 · Kaze Gale',
    planets: 'Planet 26–30',
    highlight: '#ccfbf1',
    light: '#5eead4',
    base: '#14b8a6',
    dark: '#115e59',
    accent: '#2dd4bf',
    glow: 0x14b8a6,
  },
  {
    chapter: 7,
    galaxy: 'n4',
    title: 'Chapter 7 · Ame Mist',
    planets: 'Planet 31–35',
    highlight: '#e0f2fe',
    light: '#7dd3fc',
    base: '#0284c7',
    dark: '#0c4a6e',
    accent: '#38bdf8',
    glow: 0x38bdf8,
  },
  {
    chapter: 8,
    galaxy: 'n4',
    title: 'Chapter 8 · Kage Eclipse',
    planets: 'Planet 36–40',
    highlight: '#e0e7ff',
    light: '#a5b4fc',
    base: '#4f46e5',
    dark: '#312e81',
    accent: '#818cf8',
    glow: 0x6366f1,
  },
  {
    chapter: 9,
    galaxy: 'n4',
    title: 'Chapter 9 · Tetsu Citadel',
    planets: 'Planet 41–45',
    highlight: '#fef3c7',
    light: '#fcd34d',
    base: '#d97706',
    dark: '#78350f',
    accent: '#fbbf24',
    glow: 0xf59e0b,
  },
  {
    chapter: 10,
    galaxy: 'n4',
    title: 'Chapter 10 · Tsuki Sanctuary',
    planets: 'Planet 46–50',
    highlight: '#d1fae5',
    light: '#6ee7b7',
    base: '#10b981',
    dark: '#064e3b',
    accent: '#f6c453',
    glow: 0x10b981,
  },
];

export const CHAPTER_STORIES = [
  {
    questMy: 'စကားလုံးတွေ ပြန်ရှာပြီး Hoshi ကို သူငယ်ချင်းဖြစ်အောင် လုပ်ပါ',
    bubbleNormalMy: '…စကားလုံးတွေ မေ့နေတယ်…',
    bubbleBossMy: 'Shield ထဲမှာ ပုန်းနေမယ်… မလာနဲ့!',
    jp: { word: '言葉', kana: 'ことば' },
  },
  {
    questMy: 'အမြန်ပြေးတဲ့ Sui ရဲ့ လွင့်သွားတဲ့ စကားလုံးတွေ လိုက်စုပါ',
    bubbleNormalMy: 'မြန်မြန် ပြေးမယ်!',
    bubbleBossMy: 'ငါ့ကို မမီနိုင်ဘူး!',
    jp: { word: '速い', kana: 'はやい' },
  },
  {
    questMy: 'အမှောင်ထဲက Mori ကို စကားလုံးအသံတွေ ပြန်ပေးပါ',
    bubbleNormalMy: 'အမှောင်ထဲမှာ အသံ မကြားရဘူး…',
    bubbleBossMy: 'တိတ်တိတ်လေး နေပါရစေ…',
    jp: { word: '声', kana: 'こえ' },
  },
  {
    questMy: 'Iwa ရဲ့ ကျောက်သားထဲ ပိတ်နေတဲ့ စကားလုံးတွေ ဖွင့်ပေးပါ',
    bubbleNormalMy: 'ကျောက်သားထဲမှာ ပိတ်နေတယ်…',
    bubbleBossMy: 'ငါ မရွေ့ချင်ဘူး…',
    jp: { word: '石', kana: 'いし' },
  },
  {
    questMy: 'နောက်ဆုံးစကားလုံးတွေ Ryuu ဆီက ပြန်ယူပါ',
    bubbleNormalMy: 'စကားလုံးအားလုံး ငါ့ဆီမှာ ရှိတယ်',
    bubbleBossMy: 'နောက်ဆုံးစကားလုံး… ပြန်လိုချင်လား?',
    jp: { word: '星', kana: 'ほし' },
  },
  {
    questMy: 'Aurora လေပြင်းထဲ လွင့်နေတဲ့ N4 စကားလုံးတွေ Kaze ဆီက ပြန်စုပါ',
    bubbleNormalMy: 'လေထဲမှာ စကားလုံးတွေ လွင့်ကုန်ပြီ!',
    bubbleBossMy: 'ငါ့လေပြင်းကို ကျော်နိုင်မလား!',
    jp: { word: '風', kana: 'かぜ' },
  },
  {
    questMy: 'မိုးမြူထဲ ပျောက်နေတဲ့ စကားလုံးတွေ Ame နဲ့အတူ ပြန်ရှာပါ',
    bubbleNormalMy: 'မိုးရေထဲမှာ စာလုံးတွေ ဝါးနေတယ်…',
    bubbleBossMy: 'ဒီမိုးမြူထဲက မထွက်နိုင်ဘူး!',
    jp: { word: '雨', kana: 'あめ' },
  },
  {
    questMy: 'အရိပ်ထဲက Kanji တွေကို ဖတ်ပြီး Kage ရဲ့ နှလုံးသားကို ဖွင့်ပါ',
    bubbleNormalMy: 'အရိပ်ထဲမှာ ဘယ်သူလဲ…',
    bubbleBossMy: 'ငါ့အရိပ်ကို ဖတ်နိုင်မယ် ထင်လား?',
    jp: { word: '影', kana: 'かげ' },
  },
  {
    questMy: 'သံခံတပ်ထဲက Tetsu ရဲ့ နာရီစက်ကို N4 စကားလုံးနဲ့ ပြန်လည်ပတ်စေပါ',
    bubbleNormalMy: 'စက်သွားတွေ ရပ်နေတယ်…',
    bubbleBossMy: 'ငါ့သံချပ်ကာကို မဖောက်နိုင်ဘူး!',
    jp: { word: '鉄', kana: 'てつ' },
  },
  {
    questMy: 'Aurora နယ်မြေရဲ့ လမင်း Tsuki ဆီက N4 ဉာဏ်ပညာကို ရယူပါ',
    bubbleNormalMy: 'လရောင်အောက်မှာ စမ်းသပ်ကြမယ်',
    bubbleBossMy: 'N4 ခရီးရဲ့ နောက်ဆုံးစမ်းသပ်မှု… အဆင်သင့်ပဲလား?',
    jp: { word: '月', kana: 'つき' },
  },
];

export const TRAVEL_QUOTES = {
  2: 'Nebby: စကားလုံး အသစ်တွေ တွေ့ပြီ! တစ်လုံးချင်း သင်ကြမယ်။',
  3: 'Nebby: Hoshi ရဲ့ အသံ နည်းနည်း ကြားလာပြီ…',
  4: 'Nebby: Shield က ပိုနီးလာပြီ။ မကြောက်နဲ့၊ အတူတူရှိတယ်။',
  5: 'Nebby: ဟိုမှာ Hoshi! စကားလုံးနဲ့ နှလုံးသား ဖွင့်ကြမယ်။',
  6: 'Nebby: Sui ရဲ့ အမြီး မြင်ရပြီ! မြန်မြန် လိုက်ကြမယ်။',
  11: 'Nebby: အမှောင်ထဲမှာ တောင်ပံအသံ ကြားတယ်… Mori ပဲ။',
  16: 'Nebby: မြေကြီး တုန်နေတယ်… Iwa နိုးလာပြီ။',
  21: 'Nebby: နောက်ဆုံး chapter! Ryuu ဆီ သွားကြမယ်။',
  26: 'Nebby: 🌌 N4 Aurora Galaxy ကို ရောက်ပြီ! Kanji တွေကို ဖူရိဂါနာမပါဘဲ စမ်းဖတ်ကြမယ်။',
  30: 'Nebby: လေပြင်း Kaze Boss ရောက်ပြီ! သတိထားပြီး ဖြေကြမယ်။',
  31: 'Nebby: မိုးမြူတွေ ကျလာပြီ… Ame ရဲ့ နယ်မြေကို ရောက်ပြီ။',
  36: 'Nebby: အရိပ်မြေခွေး Kage ရဲ့ အသံ ကြားရတယ်… Kanji ကို သေချာကြည့်နော်။',
  41: 'Nebby: သံခံတပ် Tetsu Citadel! စကားလုံးအားနဲ့ ဖွင့်ကြမယ်။',
  46: 'Nebby: Aurora ရဲ့ နောက်ဆုံးနယ်မြေ! လမင်း Tsuki ဆီ သွားကြမယ်။',
  50: 'Nebby: 🌙 N4 Final Boss Tsuki! နိုင်ရင် Aurora Sage ဝတ်စုံ ပွင့်မယ်!',
};

export function getChapterInfo(planet) {
  const p = Math.min(50, Math.max(1, Math.floor(planet || 1)));
  const chapterIdx = Math.floor((p - 1) / 5);
  return {
    chapter: chapterIdx + 1,
    galaxy: p >= 26 ? 'n4' : 'n5',
    theme: CHAPTER_THEMES[chapterIdx],
    story: CHAPTER_STORIES[chapterIdx],
    isBoss: p % 5 === 0,
  };
}
