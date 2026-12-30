#!/usr/bin/env node
// Two-way Ruby/Furigana audit (Directive 1, 2026-12-30).
// Check 1: zero <ruby> bases containing plain kana/symbols/digits.
// Check 2: zero kanji left without <rt> furigana after rubySegments() runs,
//          plus raw-Japanese JSX slots and parenthesized-furigana conflicts.
// Usage: node scripts/audit-ruby.mjs [--verbose] [--json]
import { readFileSync, readdirSync } from 'node:fs';
import { rubySegments, HAS_KANJI_RE } from '../src/utils/rubySegments.js';
import { KANJI_RUBY_MAP } from '../src/data/kanjiRubyMap.js';
import { LESSON_CONTENT } from '../src/data/lessonContent.js';
import { LESSON_CONTENT_N4 } from '../src/data/lessonContentN4.js';
import { LESSON_EXERCISES } from '../src/data/lessonExercises.js';
import { LESSON_EXERCISES_N4 } from '../src/data/lessonExercisesN4.js';
import { WORDS, MINNA } from '../src/data/wordsData.js';
import { WORDS_N4, MINNA_N4 } from '../src/data/wordsDataN4.js';
import { GRAMMAR_QUESTIONS_N5, GRAMMAR_QUESTIONS_N4 } from '../src/data/grammarQuizData.js';
import { CONJUNCTION_QUESTIONS_N5, CONJUNCTION_QUESTIONS_N4 } from '../src/data/conjunctionData.js';

const VERBOSE = process.argv.includes('--verbose');
const JSON_OUT = process.argv.includes('--json');
const KANJI_RE = /[\u4e00-\u9faf々ヶヵ]/g;
const JP_RE = /[\u3040-\u30ff\u4e00-\u9faf々ヶヵ]/;
// A ruby base may contain ONLY kanji (々ヶヵ allowed as kanji-class).
const BAD_BASE_RE = /[^\u4e00-\u9faf々ヶヵ]/;

// Fields that are readings / Burmese / metadata, not rendered Japanese text.
const SKIP_KEY = /(^rd$|Rd$|reading|kana|romaji|^my$|My$|explanation|note|meaning|id$|Id$|type|level|cat|group|icon|emoji|color|src|url|audio|image|img|flag|symbol|date|time$)/i;

const SOURCES = [
  ['lessonContent.js', LESSON_CONTENT],
  ['lessonContentN4.js', LESSON_CONTENT_N4],
  ['lessonExercises.js', LESSON_EXERCISES],
  ['lessonExercisesN4.js', LESSON_EXERCISES_N4],
  ['wordsData.js:WORDS', WORDS],
  ['wordsData.js:MINNA', MINNA],
  ['wordsDataN4.js:WORDS_N4', WORDS_N4],
  ['wordsDataN4.js:MINNA_N4', MINNA_N4],
  ['grammarQuizData.js', [...GRAMMAR_QUESTIONS_N5, ...GRAMMAR_QUESTIONS_N4]],
  ['conjunctionData.js', [...CONJUNCTION_QUESTIONS_N5, ...CONJUNCTION_QUESTIONS_N4]],
];

function readingFor(obj, key) {
  const cands = [`${key}Rd`, 'rd', 'reading', 'kana'];
  for (const c of cands) {
    if (c !== key && typeof obj[c] === 'string' && obj[c]) return obj[c];
  }
  return '';
}

// Collect {text, reading, source} for every Japanese-bearing string in data.
function collect(node, source, path, out, seen) {
  if (!node || typeof node !== 'object' || seen.has(node)) return;
  seen.add(node);
  if (Array.isArray(node)) {
    node.forEach((v, i) => {
      if (typeof v === 'string') {
        if (JP_RE.test(v)) out.push({ text: v, reading: '', source, path: `${path}[${i}]` });
      } else collect(v, source, `${path}[${i}]`, out, seen);
    });
    return;
  }
  for (const [key, val] of Object.entries(node)) {
    if (typeof val === 'string') {
      if (SKIP_KEY.test(key)) continue;
      if (JP_RE.test(val)) {
        out.push({ text: val, reading: readingFor(node, key), source, path: `${path}.${key}` });
      }
    } else {
      collect(val, source, `${path}.${key}`, out, seen);
    }
  }
}

const entries = [];
for (const [name, data] of SOURCES) collect(data, name, name, entries, new Set());

const check1 = []; // kana/symbol inside ruby base
const check2 = []; // kanji without rt
const parenConflicts = []; // （kana） directly after kanji, alignment-dependent

for (const e of entries) {
  const segs = rubySegments(e.text, e.reading);
  for (const seg of segs) {
    if (seg.base) {
      if (BAD_BASE_RE.test(seg.base) || !seg.rt) {
        check1.push({ ...e, base: seg.base, rt: seg.rt || '' });
      }
    } else if (seg.text && HAS_KANJI_RE.test(seg.text)) {
      const missing = [...new Set(seg.text.match(KANJI_RE) || [])];
      check2.push({ ...e, plain: seg.text, missing: missing.join('') });
    }
  }
  // Parenthesized kana right after kanji: conflict only if the kanji before
  // it ended up unannotated (handled in check2) or kana got ruby-wrapped
  // (check1). Record count for reporting.
  if (/[\u4e00-\u9faf々ヶヵ]（[\u3040-\u30ffー]+）/.test(e.text)) parenConflicts.push(e);
}

// kanjiRubyMap self-audit: every key must segment cleanly with its reading.
const mapCheck1 = [];
const mapCheck2 = [];
for (const [k, v] of Object.entries(KANJI_RUBY_MAP)) {
  const segs = rubySegments(k, v);
  for (const seg of segs) {
    if (seg.base && (BAD_BASE_RE.test(seg.base) || !seg.rt)) mapCheck1.push({ key: k, reading: v, base: seg.base, rt: seg.rt || '' });
    if (!seg.base && seg.text && HAS_KANJI_RE.test(seg.text)) mapCheck2.push({ key: k, reading: v, plain: seg.text });
  }
}

// JSX raw slots: Japanese-bearing expressions rendered without RubyText.
const JSX_FILES = [
  'src/components/LessonExercises.jsx',
  'src/components/Accordion.jsx',
  'src/pages/LessonDetailPage.jsx',
  'src/pages/KotobaPage.jsx',
  'src/pages/QuizPage.jsx',
  'src/pages/LessonsPage.jsx',
  'src/pages/BasicsPage.jsx',
];
// Raw {expr} where expr looks like Japanese data and is NOT inside RubyText.
const RAW_RE = /\{(?![^}]*RubyText)([A-Za-z0-9_?.[\]()\s|&'":+-]*(?:\.jp|\.ans|\.pattern|\.title|\.name|\.speaker|\.text|\.prompt|\.answerJp|\.statement|\.formula|\.q|\.a)\b[^}]*)\}/g;
const rawSlots = [];
for (const f of JSX_FILES) {
  let src;
  try { src = readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'); } catch { continue; }
  src.split('\n').forEach((line, i) => {
    if (line.includes('RubyText')) return;
    // Not rendered text: audio props, keys, declarations, object literals, props.
    if (/AudioButton|AudioIconButton|=> \(\{|key=\{|^\s*(const|let|var)\s|^\s*(\{\s*)?(note|text|jp|prompt|sub|ans|speakText|title|label|desc|watermark|pill)\s*:|^\s*(jp|title|desc|label)=\{/.test(line)) return;
    for (const m of line.matchAll(RAW_RE)) {
      const expr = m[1].trim();
      if (/^(key|className|style|onClick|href|src|alt|title=|aria-)/.test(expr)) continue;
      rawSlots.push({ file: f, line: i + 1, expr, code: line.trim().slice(0, 140) });
    }
  });
}

const summary = {
  entriesAudited: entries.length,
  check1_kanaInRuby: check1.length,
  check2_kanjiMissingFurigana: check2.length,
  mapCheck1: mapCheck1.length,
  mapCheck2: mapCheck2.length,
  parenFuriganaEntries: parenConflicts.length,
  rawJsxSlots: rawSlots.length,
};

if (JSON_OUT) {
  console.log(JSON.stringify({ summary, check1, check2, mapCheck1, mapCheck2, rawSlots }, null, 2));
} else {
  console.log('=== Ruby two-way audit ===');
  console.log(`Entries audited:            ${summary.entriesAudited}`);
  console.log(`Check1 kana-in-ruby:        ${summary.check1_kanaInRuby}`);
  console.log(`Check2 kanji-missing-rt:    ${summary.check2_kanjiMissingFurigana}`);
  console.log(`kanjiRubyMap check1/check2: ${summary.mapCheck1}/${summary.mapCheck2}`);
  console.log(`Parenthesized-furigana entries (info): ${summary.parenFuriganaEntries}`);
  console.log(`Raw JSX slots (review):     ${summary.rawJsxSlots}`);
  const show = (label, arr, fmt) => {
    if (!arr.length) return;
    console.log(`\n-- ${label} (${arr.length}) --`);
    const n = VERBOSE ? arr.length : Math.min(arr.length, 40);
    for (let i = 0; i < n; i++) console.log(fmt(arr[i]));
    if (n < arr.length) console.log(`… +${arr.length - n} more (--verbose)`);
  };
  show('Check1', check1, e => `${e.source} ${e.path} base=${JSON.stringify(e.base)} rt=${JSON.stringify(e.rt)} text=${JSON.stringify(e.text)} rd=${JSON.stringify(e.reading)}`);
  show('Check2', check2, e => `${e.source} ${e.path} missing=${e.missing} plain=${JSON.stringify(e.plain)} text=${JSON.stringify(e.text)} rd=${JSON.stringify(e.reading)}`);
  show('MapCheck1', mapCheck1, e => `${JSON.stringify(e.key)}=${JSON.stringify(e.reading)} base=${JSON.stringify(e.base)} rt=${JSON.stringify(e.rt)}`);
  show('MapCheck2', mapCheck2, e => `${JSON.stringify(e.key)}=${JSON.stringify(e.reading)} plain=${JSON.stringify(e.plain)}`);
  show('RawJSX', rawSlots, e => `${e.file}:${e.line} {${e.expr}} :: ${e.code}`);
}

process.exit(check1.length + check2.length + mapCheck1.length + mapCheck2.length + rawSlots.length ? 1 : 0);
