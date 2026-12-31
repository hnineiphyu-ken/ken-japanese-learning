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

// Keys by first character (longest first) for overlap checks below.
const KEYS_BY_FIRST_CHAR = {};
for (const key of SORTED_KEYS) {
  (KEYS_BY_FIRST_CHAR[key[0]] ||= []).push(key);
}

export function renderFallbackSegments(text) {
  if (!text) return [];
  if (!HAS_KANJI_RE.test(text)) return [{ text }];

  const parts = [];
  let lastIndex = 0;
  let match;

  KANJI_REGEX.lastIndex = 0;
  while ((match = KANJI_REGEX.exec(text)) !== null) {
    let matchStart = match.index;
    let matchedKanji = match[0];
    let matchEnd = KANJI_REGEX.lastIndex;
    // A match starting with a digit or ・ can shadow a longer compound
    // starting inside it (２時 in ２時間半, ・金 in ・金閣寺, ・日 in
    // ・日本語): leftmost match wins in the regex, so prefer an inner key
    // that extends past this match's end. Other matches are exempt
    // (大学 in 大学生 must not yield to 学生, 何と must not yield to
    // と言います, で 降り must not yield to 降ります).
    if (/^[0-9０-９・]/.test(matchedKanji)) {
      let best = null;
      for (let start = matchStart + 1; start < matchEnd; start++) {
        for (const key of KEYS_BY_FIRST_CHAR[text[start]] || []) {
          const end = start + key.length;
          if (end > matchEnd && text.startsWith(key, start) && (!best || end > best.end)) {
            best = { start, key, end };
          }
        }
      }
      if (best) {
        matchStart = best.start;
        matchedKanji = best.key;
        matchEnd = best.end;
        KANJI_REGEX.lastIndex = matchEnd;
      }
    }
    if (matchStart > lastIndex) {
      parts.push({ text: text.slice(lastIndex, matchStart) });
    }
    const furigana = KANJI_RUBY_MAP[matchedKanji];
    const aligned = alignSegments(matchedKanji, furigana);
    if (aligned) {
      parts.push(...aligned);
    } else {
      parts.push({ base: matchedKanji, rt: furigana });
    }
    lastIndex = matchEnd;
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex) });
  }
  return applyDigitCounterReadings(parts);
}

// Irregular digit+日 readings (dates and durations share them except
// 1日, see below). The FULL reading goes in rt over 日: showing only the
// suffix (14日 か, 1日 いたち) hides the fused digit part a learner
// cannot recover from the plain digit. Regular values keep rt にち.
export const IRREGULAR_DAY_READINGS = {
  1: 'ついたち', 2: 'ふつか', 3: 'みっか', 4: 'よっか', 5: 'いつか',
  6: 'むいか', 7: 'なのか', 8: 'ようか', 9: 'ここのか', 10: 'とおか',
  14: 'じゅうよっか', 20: 'はつか', 24: 'にじゅうよっか',
};

// Digit+counter readings in fallback (no rd to align): the counter kanji's
// default map reading is wrong after digits (5人 ひと→にん, 10分/30分
// ふん→ぷん, 3階 かい→がい, 3本 ほん→ぼん, 1匹 ひき→ぴき, 3杯
// はい→ばい, 2日 ひ→ふつか, 20歳 さい→はたち). rd-aligned text never
// reaches here, so data-distinguished contexts (1日 duration rd
// いちにち) keep their reading. Digits stay plain (no rt on digits);
// irregular fused readings (day table, はたち) show in full over the
// counter kanji, regular counters show only the counter part.
function digitCounterRt(base, value, nextText, prevText) {
  const last = value % 10;
  switch (base) {
    case '人': return value === 1 || value === 2 ? 'り' : 'にん';
    case '分': return value > 0 && [0, 1, 3, 4, 6, 8].includes(last) ? 'ぷん' : 'ふん';
    case '階': return value === 3 ? 'がい' : 'かい';
    case '月': return 'がつ';
    case '歳': return value === 20 ? 'はたち' : 'さい';
    // Sound changes keyed on the last digit (3ぼん/13ぼん, 6ぽん/16ぽん,
    // 10ぽん/20ぽん; same pattern for 匹/杯 with ぴき・びき / ぱい・ばい).
    case '本': return last === 3 ? 'ぼん' : [0, 6, 8].includes(last) && value > 0 ? 'ぽん' : 'ほん';
    case '匹': return last === 3 ? 'びき' : [0, 1, 6, 8].includes(last) && value > 0 ? 'ぴき' : 'ひき';
    case '杯': return last === 3 ? 'ばい' : [0, 1, 6, 8].includes(last) && value > 0 ? 'ぱい' : 'はい';
    case '日': {
      // Range/list shorthand 2, 3日 (に、さんにち) is duration, not date.
      if (/[0-9０-９]\s*[,、，]\s*[0-9０-９]+$/.test(prevText)) return 'にち';
      if (value === 1) {
        // 1日 duration (いちにち) vs date 1st (ついたち): rd distinguishes
        // where present; in fallback, duration markers in the following
        // text (1日に〜回, 1日だけ, 1日が, 1日・…, 1日 36時間) or an
        // explicit いちにち gloss before it keep the にち part.
        if (/いちにち/.test(prevText)) return 'にち';
        if (/^(だけ|が|は|・|に[^。]*回|\s*[0-9０-９])/.test(nextText)) return 'にち';
      }
      return IRREGULAR_DAY_READINGS[value] || 'にち';
    }
    default: return null;
  }
}

function applyDigitCounterReadings(parts) {
  return parts.map((seg, i) => {
    if (!seg.base || !['人', '分', '階', '月', '歳', '日', '本', '匹', '杯'].includes(seg.base)) return seg;
    const prev = parts[i - 1];
    if (!prev || prev.base || !prev.text) return seg;
    const m = prev.text.match(/([0-9０-９][0-9０-９,、，]*)$/);
    if (!m) return seg;
    const value = parseInt(
      m[1].replace(/[,、，]/g, '').replace(/[０-９]/g, ch => String(ch.charCodeAt(0) - 0xff10)),
      10,
    );
    if (Number.isNaN(value)) return seg;
    // Following surface text (plain + bases) so 1日に 何回 is visible
    // even though 何回 is its own ruby segment.
    const nextText = parts.slice(i + 1, i + 5)
      .map(s => s.base || s.text || '').join('');
    const rt = digitCounterRt(seg.base, value, nextText, prev.text);
    return rt ? { base: seg.base, rt } : seg;
  });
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
// Fused digit+counter readings shown in FULL over the counter kanji in
// rd-aligned text too (14日 rt じゅうよっか not か, 20歳 rt はたち not
// たち): the digit side is plain text, so a suffix-only rt would hide
// the irregular part. splitMixedBase lets the digit part consume zero
// reading when the remaining reading is exactly one of these.
const FULL_COUNTER_READINGS = {
  日: Object.values(IRREGULAR_DAY_READINGS),
  歳: ['はたち'],
};
const COUNTER_READINGS = {
  歳: ['はたち', 'さい', 'たち'], 時: ['じ'], 分: ['ふん', 'ぷん'], 円: ['えん'],
  階: ['かい', 'がい'],
  日: [...Object.values(IRREGULAR_DAY_READINGS), 'にち', 'か', 'つか', 'いたち'],
  月: ['がつ', 'げつ'],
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
    // Exception first: a digit part before 日/歳 whose remaining reading
    // is exactly a fused irregular reading consumes zero, so the full
    // reading lands in rt (14日 じゅうよっか, 20歳 はたち).
    if (/^[0-9０-９]/.test(part) && i + 1 < parts.length && KANJI_ONLY_RE.test(parts[i + 1])) {
      const full = FULL_COUNTER_READINGS[parts[i + 1]] || [];
      if (full.includes(reading.slice(pos))) {
        const rest = rec(i + 1, pos);
        if (rest) return [{ text: part }, ...rest];
      }
    }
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
// Also trim rt: rd word-spacing must not leak into furigana
// (妻 つま␣, 中 ␣なか, 見 ␣み) when jp has no matching space.
function sanitizeSegments(segments) {
  return segments.flatMap(seg => {
    if (!seg.base) return [seg];
    if (KANJI_ONLY_RE.test(seg.base) && seg.rt) return [{ base: seg.base, rt: seg.rt.trim() }];
    return splitMixedBase(seg.base, seg.rt).map(s =>
      s.base ? { base: s.base, rt: (s.rt || '').trim() } : s);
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
