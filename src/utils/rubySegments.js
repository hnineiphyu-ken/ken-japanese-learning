import { KANJI_RUBY_MAP } from '../data/kanjiRubyMap.js';

// Pure (non-JSX) ruby segmentation engine. RubyText.jsx renders these
// segments; scripts/audit-ruby.mjs imports the same logic to audit data.
// Segment shape: { text } for plain text, { base, rt } for <ruby>.

const KANJI_SEQ_RE = /^[\u4e00-\u9faf々ヶヵ]+/;
const LIT_SEQ_RE = /^[^\u4e00-\u9faf々ヶヵ]+/;
export const HAS_KANJI_RE = /[\u4e00-\u9faf々ヶヵ]/;

function normLit(str) {
  return str
    .replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/\uff5e/g, '\u301c');
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Sort keys longest-first so multi-Kanji compounds match before single Kanji fallbacks
const SORTED_KEYS = Object.keys(KANJI_RUBY_MAP).sort((a, b) => b.length - a.length);
const KANJI_REGEX = new RegExp(`(${SORTED_KEYS.map(escapeRegExp).join('|')})`, 'g');

function tokenizeText(text, allowDigitPrefix) {
  const tokens = [];
  let pos = 0;
  const kanjiDigitRe = allowDigitPrefix
    ? /^(?:(?:[0-9０-９]+(?:[,、，]\s*[0-9０-９]+)*\s*)?[\u4e00-\u9faf々ヶヵ]+(?:[0-9０-９]+[\u4e00-\u9faf々ヶヵ]*)*|[0-9０-９]+(?:[,、，]\s*[0-9０-９]+)*)/
    : KANJI_SEQ_RE;
  const litStopRe = allowDigitPrefix
    ? /^[^\u4e00-\u9faf々ヶヵ0-9０-９]+/
    : LIT_SEQ_RE;

  while (pos < text.length) {
    const rest = text.slice(pos);
    const kanjiMatch = rest.match(kanjiDigitRe);
    if (kanjiMatch) {
      if (tokens.length > 0 && tokens[tokens.length - 1].isKanji) {
        tokens[tokens.length - 1].text += kanjiMatch[0];
      } else {
        tokens.push({ isKanji: true, text: kanjiMatch[0] });
      }
      pos += kanjiMatch[0].length;
    } else {
      const litMatch = rest.match(litStopRe);
      if (litMatch) {
        tokens.push({ isKanji: false, text: litMatch[0], hira: normLit(litMatch[0]) });
        pos += litMatch[0].length;
      } else {
        tokens.push({ isKanji: false, text: rest[0], hira: normLit(rest[0]) });
        pos += 1;
      }
    }
  }
  return tokens;
}

function alignSinglePass(text, reading, allowDigitPrefix = false) {
  if (!text || !reading) return null;
  const normReading = normLit(reading.trim());
  if (!normReading) return null;

  let prefixNodes = [];
  let workText = text;
  let workReading = normReading;
  const optPrefix = workText.match(/^［([^］]+)］/);
  if (optPrefix) {
    const innerNorm = normLit(optPrefix[1]);
    if (workReading.startsWith(innerNorm)) {
      prefixNodes.push({ text: optPrefix[0] });
      workText = workText.slice(optPrefix[0].length);
      workReading = workReading.slice(innerNorm.length);
      if (!workText) {
        return workReading ? null : prefixNodes;
      }
    }
  }

  const tokens = tokenizeText(workText, allowDigitPrefix);

  let rStart = 0;
  let tStart = 0;
  const leading = [...prefixNodes];
  if (tokens.length > 0 && !tokens[0].isKanji) {
    if (!workReading.startsWith(tokens[0].hira)) return null;
    leading.push({ text: tokens[0].text });
    rStart = tokens[0].hira.length;
    tStart = 1;
  }

  let rEnd = workReading.length;
  let tEnd = tokens.length;
  const trailing = [];
  if (tEnd > tStart && !tokens[tEnd - 1].isKanji) {
    const tail = tokens[tEnd - 1];
    if (!workReading.slice(rStart).endsWith(tail.hira)) return null;
    trailing.push({ text: tail.text });
    rEnd -= tail.hira.length;
    tEnd--;
  }

  const midTokens = tokens.slice(tStart, tEnd);
  const midReading = workReading.slice(rStart, rEnd);
  if (midTokens.length === 0 && !midReading) return [...leading, ...trailing];
  if (midTokens.length === 0 || !midReading) return null;

  const kanjiCount = midTokens.filter(t => t.isKanji).length;
  if (/[\/／]/.test(midReading) && kanjiCount !== 1) {
    return null;
  }

  const nodes = [...leading];
  let cur = 0;
  for (let i = 0; i < midTokens.length; i++) {
    const tok = midTokens[i];
    if (!tok.isKanji) continue;
    const nextLit = i + 1 < midTokens.length ? midTokens[i + 1] : null;
    if (!nextLit) {
      const furigana = midReading.slice(cur);
      if (!furigana) return null;
      nodes.push({ base: tok.text, rt: furigana });
      cur = midReading.length;
    } else {
      const foundAt = midReading.indexOf(nextLit.hira, cur + 1);
      if (foundAt === -1) return null;
      const furigana = midReading.slice(cur, foundAt);
      if (!furigana) return null;
      nodes.push({ base: tok.text, rt: furigana });
      nodes.push({ text: nextLit.text });
      cur = foundAt + nextLit.hira.length;
    }
  }

  if (cur !== midReading.length) return null;
  nodes.push(...trailing);
  return nodes;
}

export function renderFallbackSegments(text) {
  if (!text) return [];
  if (!HAS_KANJI_RE.test(text)) return [{ text }];

  const parts = [];
  let lastIndex = 0;
  let match;

  KANJI_REGEX.lastIndex = 0;
  while ((match = KANJI_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: text.slice(lastIndex, match.index) });
    }
    const matchedKanji = match[0];
    const furigana = KANJI_RUBY_MAP[matchedKanji];
    const aligned = alignSegments(matchedKanji, furigana);
    if (aligned) {
      parts.push(...aligned);
    } else {
      parts.push({ base: matchedKanji, rt: furigana });
    }
    lastIndex = KANJI_REGEX.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex) });
  }
  return parts;
}

export function alignSegments(text, reading) {
  if (!text || !reading) return null;

  const labelMatch = text.match(/^([A-Za-z0-9\s().,\-]+:\s*)(.+)$/);
  if (labelMatch && !reading.trim().startsWith(labelMatch[1].trim())) {
    const inner = alignSegments(labelMatch[2], reading);
    if (inner) return [{ text: labelMatch[1] }, ...inner];
  }

  const hintMatch = text.match(/^(.*?)(\s*［[^］]+］)$/);
  if (hintMatch && !reading.includes('［')) {
    const headNodes = alignSegments(hintMatch[1], reading);
    if (headNodes) {
      return [...headNodes, ...renderFallbackSegments(hintMatch[2])];
    }
  }

  if (/[\/／]/.test(text) && /[\/／]/.test(reading)) {
    const tParts = text.split(/(\s*[\/／]\s*)/);
    const tItems = tParts.filter((_, idx) => idx % 2 === 0);
    const rItems = reading.split(/\s*[\/／]\s*/);
    if (tItems.length >= 2 && tItems.length === rItems.length) {
      const out = [];
      let allOk = true;
      for (let i = 0; i < tItems.length; i++) {
        const subNodes = alignSegments(tItems[i], rItems[i]);
        if (!subNodes) {
          allOk = false;
          break;
        }
        out.push(...subNodes);
        if (i * 2 + 1 < tParts.length) {
          out.push({ text: tParts[i * 2 + 1] });
        }
      }
      if (allOk) return out;
    }
  }

  if (/[➔→]|->/.test(text) && /[➔→]|->/.test(reading)) {
    const tParts = text.split(/(\s*(?:[➔→]|->)\s*)/);
    const tItems = tParts.filter((_, idx) => idx % 2 === 0);
    const rItems = reading.split(/\s*(?:[➔→]|->)\s*/);
    if (tItems.length >= 2 && tItems.length === rItems.length) {
      const out = [];
      let allOk = true;
      for (let i = 0; i < tItems.length; i++) {
        const subNodes = alignSegments(tItems[i], rItems[i]);
        if (!subNodes) {
          allOk = false;
          break;
        }
        out.push(...subNodes);
        if (i * 2 + 1 < tParts.length) {
          out.push({ text: tParts[i * 2 + 1] });
        }
      }
      if (allOk) return out;
    }
  }

  const pass1 = alignSinglePass(text, reading, false);
  if (pass1) return pass1;

  if (/[0-9０-９]/.test(text)) {
    const pass2 = alignSinglePass(text, reading, true);
    if (pass2) return pass2;
  }

  return null;
}

// Counter/kanji readings used to split digit+kanji ruby bases
// (e.g. ９歳/きゅうさい -> plain ９ + ruby 歳/さい; digits are never ruby base).
const COUNTER_READINGS = {
  歳: ['さい', 'たち'], 時: ['じ'], 分: ['ふん', 'ぷん'], 円: ['えん'],
  階: ['かい', 'がい'], 日: ['にち', 'か', 'つか', 'いたち'], 月: ['がつ', 'げつ'],
  年: ['ねん'], 人: ['にん', 'り'], 本: ['ほん', 'ぽん', 'ぼん'], 枚: ['まい'],
  台: ['だい'], 回: ['かい'], 番: ['ばん'], 号: ['ごう'], 週: ['しゅう'],
  間: ['かん'], 個: ['こ'], 匹: ['ひき', 'ぴき', 'びき'], 冊: ['さつ'],
  杯: ['はい', 'ぱい', 'ばい'], 度: ['ど'], 点: ['てん'], 位: ['い'],
  着: ['ちゃく'], 足: ['そく'], 軒: ['けん'], 頭: ['とう'], 羽: ['わ', 'ば', 'ぱ'],
  名: ['めい'], 件: ['けん'], 泊: ['はく', 'ぱく'], 割: ['わり'], 倍: ['ばい'],
  半: ['はん'], 目: ['め'], 時間: ['じかん'], 週間: ['しゅうかん'],
  番目: ['ばんめ'], ヶ月: ['かげつ'], か月: ['かげつ'],
};
const KANJI_ONLY_RE = /^[\u4e00-\u9faf々ヶヵ]+$/;

// Split a mixed base (digits/kana/symbols + kanji) so only kanji runs carry
// rt. Reading is distributed by backtracking: kanji parts must match a known
// map/counter reading, other parts consume the remaining reading as plain.
function splitMixedBase(base, rt) {
  const parts = base.match(/[0-9０-９]+(?:[,、，]\s*[0-9０-９]+)*|[\u4e00-\u9faf々ヶヵ]+|[^0-9０-９\u4e00-\u9faf々ヶヵ]+/g) || [base];
  const reading = normLit(rt || '');
  function rec(i, pos) {
    if (i === parts.length) return pos === reading.length ? [] : null;
    const part = parts[i];
    if (KANJI_ONLY_RE.test(part)) {
      const cands = [...new Set([KANJI_RUBY_MAP[part], ...(COUNTER_READINGS[part] || [])].filter(Boolean))];
      for (const c of cands) {
        if (reading.startsWith(c, pos)) {
          const rest = rec(i + 1, pos + c.length);
          if (rest) return [{ base: part, rt: c }, ...rest];
        }
      }
      return null;
    }
    // Plain part: consume its literal kana reading if present, else any
    // non-empty slice (digit readings), leaving room for later kanji parts.
    const lit = normLit(part);
    const tries = [];
    if (lit && reading.startsWith(lit, pos)) tries.push(lit.length);
    const remainingParts = parts.length - i - 1;
    for (let len = reading.length - pos - remainingParts; len >= 1; len--) {
      if (!tries.includes(len)) tries.push(len);
    }
    if (i === parts.length - 1) tries.push(reading.length - pos);
    for (const len of tries) {
      if (len < 0 || pos + len > reading.length) continue;
      const rest = rec(i + 1, pos + len);
      if (rest) return [{ text: part }, ...rest];
    }
    return null;
  }
  const split = rec(0, 0);
  if (split) return split;
  // Last resort: kanji runs via map lookup, everything else plain.
  return parts.flatMap(part => {
    if (!KANJI_ONLY_RE.test(part)) return [{ text: part }];
    const known = KANJI_RUBY_MAP[part] || (COUNTER_READINGS[part] || [])[0];
    return known ? [{ base: part, rt: known }] : renderFallbackSegments(part);
  });
}

// Guarantee Check 1: no ruby base ever contains kana/digits/symbols.
function sanitizeSegments(segments) {
  return segments.flatMap(seg => {
    if (!seg.base) return [seg];
    if (KANJI_ONLY_RE.test(seg.base) && seg.rt) return [seg];
    return splitMixedBase(seg.base, seg.rt);
  });
}

/**
 * Segment Japanese text for ruby rendering: plain kana/symbols stay plain,
 * only Kanji stems get { base, rt } furigana segments.
 */
export function rubySegments(text, reading = '') {
  if (!text) return [];
  if (!HAS_KANJI_RE.test(text)) return [{ text }];
  if (reading) {
    const exact = alignSegments(text, reading);
    if (exact) return sanitizeSegments(exact);
  }
  return sanitizeSegments(renderFallbackSegments(text));
}
