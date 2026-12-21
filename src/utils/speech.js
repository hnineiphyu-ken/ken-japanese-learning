/**
 * Web Speech API - Japanese Pronunciation Helper
 * Prioritizes offline local Japanese voices and avoids Chromium cancel() stalls
 * so audio starts immediately without network buffering lag.
 */

let cachedVoice;
let speakTimerId = null;
let speakSeq = 0;

// Explicit phonetic normalization map for irregular Japanese date & number readings
const PHONETIC_MAP = {
  '1日': 'ついたち', '１日': 'ついたち',
  '2日': 'ふつか', '２日': 'ふつか',
  '3日': 'みっか', '３日': 'みっか',
  '4日': 'よっか', '４日': 'よっか',
  '5日': 'いつか', '５日': 'いつか',
  '6日': 'むいか', '６日': 'むいか',
  '7日': 'なのか', '７日': 'なのか',
  '8日': 'ようか', '８日': 'ようか',
  '9日': 'ここのか', '９日': 'ここのか',
  '10日': 'とおか', '１０日': 'とおか',
  '14日': 'じゅうよっか', '１４日': 'じゅうよっか',
  '20日': 'はつか', '２０日': 'はつか',
  '24日': 'にじゅうよっか', '２４日': 'にじゅうよっか',
};

const ACRONYM_KANA_MAP = [
  [/\bIMC\b/gi, 'アイエムシー'],
  [/\bAKC\b/gi, 'エーケーシー'],
  [/\bNHK\b/gi, 'エヌエイチケイ'],
  [/\bABC\b/gi, 'エービーシー'],
  [/\bATM\b/gi, 'エーティーエム'],
  [/\bDVD\b/gi, 'ディーブイディー'],
  [/\bCD\b/gi, 'シーディー'],
  [/\bJR\b/gi, 'ジェイアール'],
  [/\bTV\b/gi, 'テレビ'],
  [/\bvs\.?\b/gi, 'たい'],
];

function scoreJapaneseVoice(v) {
  const lang = String(v.lang || '').toLowerCase();
  const name = String(v.name || '').toLowerCase();
  const isJaLang = /^ja([_-]|$)/i.test(lang);
  const isJaName = /japanese|日本語/.test(name);
  if (!isJaLang && !isJaName) return -1;

  let score = 0;
  // Offline local voices start in <100ms without remote streaming round-trips
  if (v.localService) score += 1000;
  if (!/online|natural|cloud|remote/i.test(name)) score += 150;
  if (lang === 'ja-jp' || lang === 'ja_jp') score += 80;
  else if (isJaLang) score += 40;
  if (/haruka|ayumi|ichiro|sayaka|kyoko|otoya|nanami|keita|o-ren|hattori|google 日本語/.test(name)) {
    score += 50;
  }
  if (/espeak|pico/.test(name)) score -= 300;
  if (v.default && isJaLang) score += 10;
  return score;
}

export function getJapaneseVoice() {
  if (cachedVoice !== undefined) return cachedVoice;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;

  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) return null;

  let best = null;
  let bestScore = -1;
  for (const v of voices) {
    const score = scoreJapaneseVoice(v);
    if (score > bestScore) {
      bestScore = score;
      best = v;
    }
  }
  cachedVoice = best;
  return cachedVoice;
}

export function warmupSpeech() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  cachedVoice = undefined;
  return getJapaneseVoice();
}

export function getSelectedVoiceInfo() {
  const voice = getJapaneseVoice();
  return voice
    ? { name: voice.name, lang: voice.lang, localService: voice.localService }
    : null;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const refreshVoices = () => {
    cachedVoice = undefined;
    getJapaneseVoice();
  };
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  } else {
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }
  // Eagerly trigger OS voice discovery once on module load
  window.speechSynthesis.getVoices();
}

export function cleanSpeechText(text) {
  if (!text) return '';

  let cleanText = String(text)
    .replace(/^[.…\s]+/, '')
    .replace(/[.…\s]+$/, '')
    .replace(/\[(.*?)\]/g, '$1')
    .replace(/\((.*?)\)/g, '$1')
    .replace(/［(.*?)］/g, '$1')
    .replace(/（[\s　]*）/g, ' ')
    .replace(/（(.*?)）/g, '$1')
    .replace(/[_＿]+/g, ' ')
    .replace(/[→➔◯✕○×△]/g, ' ')
    .replace(/[〜～~]/g, '')
    .trim();

  if (cleanText.includes('/')) {
    cleanText = cleanText.split('/')[0].trim();
  }
  if (cleanText.includes('／')) {
    cleanText = cleanText.split('／')[0].trim();
  }

  for (const [pattern, replacement] of ACRONYM_KANA_MAP) {
    cleanText = cleanText.replace(pattern, replacement);
  }

  // Convert katakana middle dots (e.g. ゼロ・れい, マイク・ミラー) into brief Japanese comma pauses
  cleanText = cleanText
    .replace(/・/g, '、')
    .replace(/\s+([。、！？])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!cleanText) return '';

  if (PHONETIC_MAP[cleanText]) {
    cleanText = PHONETIC_MAP[cleanText];
  }

  return cleanText;
}

export function stopSpeaking() {
  speakSeq += 1;
  if (speakTimerId) {
    clearTimeout(speakTimerId);
    speakTimerId = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore speech synthesis cancel errors
    }
  }
}

export function speakJapanese(text, options = {}) {
  const { onEnd, onError, rate } = options;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  const cleanText = cleanSpeechText(text);
  if (!cleanText) {
    onEnd?.();
    return;
  }

  const seq = ++speakSeq;
  if (speakTimerId) {
    clearTimeout(speakTimerId);
    speakTimerId = null;
  }

  try {
    const synth = window.speechSynthesis;
    const wasActive = synth.speaking || synth.pending;

    const dispatch = () => {
      if (seq !== speakSeq) return;
      const u = new SpeechSynthesisUtterance(cleanText);
      u.lang = 'ja-JP';
      u.rate = typeof rate === 'number' ? rate : (cleanText === 'むいか' || cleanText === 'みっか' ? 0.84 : 0.9);

      const voice = getJapaneseVoice();
      if (voice) {
        u.voice = voice;
      }

      if (onEnd) {
        u.onend = () => onEnd();
      }
      if (onError) {
        u.onerror = err => onError(err);
      }

      synth.speak(u);
    };

    if (wasActive) {
      synth.cancel();
      // Brief tick avoids Chromium SpeechSynthesis drop/stall immediately after cancel()
      speakTimerId = setTimeout(dispatch, 25);
    } else {
      dispatch();
    }
  } catch (err) {
    console.error('Speech synthesis error:', err);
    onError?.(err);
    onEnd?.();
  }
}

export function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
