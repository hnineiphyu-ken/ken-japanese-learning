/**
 * Web Speech API - Japanese Pronunciation Helper
 */

let cachedVoice = null;

function getJapaneseVoice() {
  if (cachedVoice) return cachedVoice;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  cachedVoice =
    voices.find(v => /^ja/i.test(v.lang)) ||
    voices.find(v => /japanese|日本語/i.test(v.name)) ||
    null;
  return cachedVoice;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
    getJapaneseVoice();
  };
}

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
  '24日': 'にじゅうよっか', '２４日': 'にじゅうよっか'
};

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech synthesis cancel errors
    }
  }
}

export function speakJapanese(text, options = {}) {
  const { onEnd, onError, rate } = options;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported');
    onEnd?.();
    return;
  }
  if (!text) {
    onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();

    // Clean text: strip leading/trailing tildes, ellipses, brackets, blanks, extra symbols
    let cleanText = String(text)
      .replace(/^[.…\s]+/, '')
      .replace(/[.…\s]+$/, '')
      .replace(/^[～~]/, '')
      .replace(/[～~]$/, '')
      .replace(/\[(.*?)\]/g, '$1')
      .replace(/\((.*?)\)/g, '$1')
      .replace(/［(.*?)］/g, '$1')
      .replace(/（[\s　]*）/g, ' ')
      .replace(/（(.*?)）/g, '$1')
      .replace(/_+/g, ' ')
      .replace(/[～~]/g, '')
      .trim();

    // If multiple phrases separated by slash (e.g. おかえり / おかえりなさい), speak the first one
    if (cleanText.includes('/')) {
      cleanText = cleanText.split('/')[0].trim();
    }

    if (!cleanText) {
      onEnd?.();
      return;
    }

    // Check if whole text or exact word matches irregular phonetic map
    if (PHONETIC_MAP[cleanText]) {
      cleanText = PHONETIC_MAP[cleanText];
    }

    const u = new SpeechSynthesisUtterance(cleanText);
    u.lang = 'ja-JP';
    // Slightly relaxed rate for crystal-clear syllable enunciation (prevents slurring muika into mikka)
    u.rate = typeof rate === 'number' ? rate : (cleanText === 'むいか' || cleanText === 'みっか' ? 0.82 : 0.86);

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

    window.speechSynthesis.speak(u);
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
