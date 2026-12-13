import React from 'react';
import { KANJI_RUBY_MAP } from '../data/kanjiRubyMap.js';

const KANJI_SEQ_RE = /^[\u4e00-\u9faf々ヶヵ]+/;
const LIT_SEQ_RE = /^[^\u4e00-\u9faf々ヶヵ]+/;
const HAS_KANJI_RE = /[\u4e00-\u9faf々ヶヵ]/;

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
        // Standalone digit without trailing Kanji when allowDigitPrefix is true
        tokens.push({ isKanji: false, text: rest[0], hira: normLit(rest[0]) });
        pos += 1;
      }
    }
  }
  return tokens;
}

function alignSinglePass(text, reading, keyPrefix, allowDigitPrefix = false) {
  if (!text || !reading) return null;
  const normReading = normLit(reading.trim());
  if (!normReading) return null;

  // Handle optional bracketed prefix like ［お］弁当 (reading おべんとう) or ［いろいろ］お世話 (いろいろおせわ)
  let prefixNodes = [];
  let workText = text;
  let workReading = normReading;
  const optPrefix = workText.match(/^［([^］]+)］/);
  if (optPrefix) {
    const innerNorm = normLit(optPrefix[1]);
    if (workReading.startsWith(innerNorm)) {
      prefixNodes.push(optPrefix[0]);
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
    leading.push(tokens[0].text);
    rStart = tokens[0].hira.length;
    tStart = 1;
  }

  let rEnd = workReading.length;
  let tEnd = tokens.length;
  const trailing = [];
  if (tEnd > tStart && !tokens[tEnd - 1].isKanji) {
    const tail = tokens[tEnd - 1];
    if (!workReading.slice(rStart).endsWith(tail.hira)) return null;
    trailing.push(tail.text);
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
      nodes.push(<ruby key={`${keyPrefix}-${i}`}>{tok.text}<rt>{furigana}</rt></ruby>);
      cur = midReading.length;
    } else {
      const foundAt = midReading.indexOf(nextLit.hira, cur + 1);
      if (foundAt === -1) return null;
      const furigana = midReading.slice(cur, foundAt);
      if (!furigana) return null;
      nodes.push(<ruby key={`${keyPrefix}-${i}`}>{tok.text}<rt>{furigana}</rt></ruby>);
      nodes.push(nextLit.text);
      cur = foundAt + nextLit.hira.length;
    }
  }

  if (cur !== midReading.length) return null;
  nodes.push(...trailing);
  return nodes;
}

function renderFallbackKanji(text, keyPrefix = 'fb') {
  if (!text) return [];
  if (!HAS_KANJI_RE.test(text)) return [text];

  const parts = [];
  let lastIndex = 0;
  let match;
  let idx = 0;

  KANJI_REGEX.lastIndex = 0;
  while ((match = KANJI_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const matchedKanji = match[0];
    const furigana = KANJI_RUBY_MAP[matchedKanji];
    const aligned = alignSegments(matchedKanji, furigana, `${keyPrefix}${idx}`);
    if (aligned) {
      parts.push(...aligned);
    } else {
      parts.push(
        <ruby key={`${keyPrefix}${idx}`}>
          {matchedKanji}
          <rt>{furigana}</rt>
        </ruby>
      );
    }
    idx++;
    lastIndex = KANJI_REGEX.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

/**
 * Splits a Japanese text into literal kana/symbol nodes and <ruby> Kanji stem nodes
 * whenever literal non-Kanji characters in `text` align cleanly with `reading`.
 * Handles parallel `/` or `➔` compound entries, digit+kanji counters, and `［hint］`.
 */
export function alignSegments(text, reading, keyPrefix = 'ex') {
  if (!text || !reading) return null;

  // Handle ASCII label prefix like "Group I: 言います ➔ 言われます..." when missing in reading
  const labelMatch = text.match(/^([A-Za-z0-9\s().,\-]+:\s*)(.+)$/);
  if (labelMatch && !reading.trim().startsWith(labelMatch[1].trim())) {
    const inner = alignSegments(labelMatch[2], reading, `${keyPrefix}-lb`);
    if (inner) return [labelMatch[1], ...inner];
  }

  // Handle trailing usage hints like "聞きます［先生に］" with reading "ききます"
  const hintMatch = text.match(/^(.*?)(\s*［[^］]+］)$/);
  if (hintMatch && !reading.includes('［')) {
    const headNodes = alignSegments(hintMatch[1], reading, `${keyPrefix}-hd`);
    if (headNodes) {
      return [...headNodes, ...renderFallbackKanji(hintMatch[2], `${keyPrefix}-ht`)];
    }
  }

  // Split parallel slash expressions ("良い/いい" + "よい/いい", "A / B" + "a / b")
  if (/[\/／]/.test(text) && /[\/／]/.test(reading)) {
    const tParts = text.split(/(\s*[\/／]\s*)/);
    const tItems = tParts.filter((_, idx) => idx % 2 === 0);
    const rItems = reading.split(/\s*[\/／]\s*/);
    if (tItems.length >= 2 && tItems.length === rItems.length) {
      const out = [];
      let allOk = true;
      for (let i = 0; i < tItems.length; i++) {
        const subNodes = alignSegments(tItems[i], rItems[i], `${keyPrefix}-s${i}`);
        if (!subNodes) {
          allOk = false;
          break;
        }
        out.push(...subNodes);
        if (i * 2 + 1 < tParts.length) {
          out.push(tParts[i * 2 + 1]);
        }
      }
      if (allOk) return out;
    }
  }

  // Split conjugation arrow pairs ("言います ➔ 言われます" + "いいます -> いわれます")
  if (/[➔→]|->/.test(text) && /[➔→]|->/.test(reading)) {
    const tParts = text.split(/(\s*(?:[➔→]|->)\s*)/);
    const tItems = tParts.filter((_, idx) => idx % 2 === 0);
    const rItems = reading.split(/\s*(?:[➔→]|->)\s*/);
    if (tItems.length >= 2 && tItems.length === rItems.length) {
      const out = [];
      let allOk = true;
      for (let i = 0; i < tItems.length; i++) {
        const subNodes = alignSegments(tItems[i], rItems[i], `${keyPrefix}-a${i}`);
        if (!subNodes) {
          allOk = false;
          break;
        }
        out.push(...subNodes);
        if (i * 2 + 1 < tParts.length) {
          out.push(tParts[i * 2 + 1]);
        }
      }
      if (allOk) return out;
    }
  }

  // Try standard alignment first; fall back to digit+kanji numeral stem mode
  const pass1 = alignSinglePass(text, reading, keyPrefix, false);
  if (pass1) return pass1;

  if (/[0-9０-９]/.test(text)) {
    const pass2 = alignSinglePass(text, reading, `${keyPrefix}-d`, true);
    if (pass2) return pass2;
  }

  return null;
}

/**
 * Renders Japanese text with <ruby><rt> Furigana above Kanji characters.
 * Accepts an optional exact `reading` (e.g. Kotoba `w.rd`) to override ambiguous lookup entries.
 */
export default function RubyText({ text, reading = '', className = '' }) {
  if (!text) return null;

  if (!HAS_KANJI_RE.test(text)) {
    return <span className={className}>{text}</span>;
  }

  if (reading) {
    const exactNodes = alignSegments(text, reading, 'ex');
    if (exactNodes) {
      return <span className={`ruby-sentence ${className}`}>{exactNodes}</span>;
    }
  }

  return <span className={`ruby-sentence ${className}`}>{renderFallbackKanji(text, 'm')}</span>;
}
