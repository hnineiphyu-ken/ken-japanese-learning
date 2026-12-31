#!/usr/bin/env node
// Two-way Ruby/Furigana audit (Directive 1, 2026-12-30; reading table
// added in the 2026-12-31 re-audit fix).
// Check 1: zero <ruby> bases containing plain kana/symbols/digits.
// Check 2: zero kanji left without <rt> furigana after rubySegments() runs,
//          plus raw-Japanese JSX slots and parenthesized-furigana conflicts.
// Check 3: fallback-only (no rd) rendering also leaves zero kanji without
//          rt — no-rd UI slots (titles, prompts, options, speakers) rely on
//          the kanjiRubyMap fallback alone.
// Check 4: reading table — exact expected rt for the classes that regressed
//          before (何-counter なん, irregular digit+日, 20歳はたち, counter
//          sound changes 本/匹/杯/分/階/人/歳, missing-rt kanji, wrong
//          fallback compounds). Any mismatch fails the audit.
// Usage: node scripts/audit-ruby.mjs [--verbose] [--json]
import { readFileSync, readdirSync } from 'node:fs';
import { rubySegments, HAS_KANJI_RE, IRREGULAR_DAY_READINGS } from '../src/utils/rubySegments.js';
import { KANJI_RUBY_MAP } from '../src/data/kanjiRubyMap.js';
import { LESSON_CONTENT } from '../src/data/lessonContent.js';
import { LESSON_CONTENT_N4 } from '../src/data/lessonContentN4.js';
import { LESSON_EXERCISES } from '../src/data/lessonExercises.js';
import { LESSON_EXERCISES_N4 } from '../src/data/lessonExercisesN4.js';
import { WORDS, MINNA } from '../src/data/wordsData.js';
import { WORDS_N4, MINNA_N4 } from '../src/data/wordsDataN4.js';
import { GRAMMAR_QUESTIONS_N5, GRAMMAR_QUESTIONS_N4 } from '../src/data/grammarQuizData.js';
import { CONJUNCTION_QUESTIONS_N5, CONJUNCTION_QUESTIONS_N4 } from '../src/data/conjunctionData.js';
import * as TOPICS from '../src/data/topicsData.js';
import * as TOPICS_N4 from '../src/data/topicsDataN4.js';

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
  ['topicsData.js', TOPICS],
  ['topicsDataN4.js', TOPICS_N4],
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
const check3 = []; // kanji without rt in fallback-only (no rd) rendering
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
  for (const seg of rubySegments(e.text, '')) {
    if (!seg.base && seg.text && HAS_KANJI_RE.test(seg.text)) {
      const missing = [...new Set(seg.text.match(KANJI_RE) || [])];
      check3.push({ ...e, plain: seg.text, missing: missing.join('') });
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

// Check 4: reading table. Exact segment format: plain text as-is,
// ruby as base/rt, segments joined with |. Digit cases pin the rt that
// must appear over the counter kanji (digits themselves stay plain).
const fmtSegs = segs => segs.map(s => (s.base ? `${s.base}/${s.rt}` : s.text)).join('|');
const reconReading = segs => segs
  .map(s => (s.base ? s.rt : s.text))
  .join('')
  .replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
  .replace(/[\s　]/g, '');

const readingCases = []; // [text, reading, expectedFmt]
const compoundCases = []; // [text, expectedFullReading] fallback-only

// 何 + counter / なん contexts
for (const [text, expected] of [
  ['何階', '何階/なんがい'], ['何週間', '何週間/なんしゅうかん'],
  ['何時間', '何時間/なんじかん'], ['何の本', '何/なん|の|本/ほん'],
  ['何本', '何本/なんぼん'], ['何匹', '何匹/なんびき'], ['何杯', '何杯/なんばい'],
  ['何人', '何人/なんにん'], ['何分', '何分/なんぷん'], ['何歳', '何歳/なんさい'],
  ['何日', '何日/なんにち'], ['何月', '何月/なんがつ'], ['何回', '何回/なんかい'],
  ['何ですか', '何/なん|ですか'], ['何で', '何/なん|で'], ['何と', '何/なん|と'],
]) readingCases.push([text, '', expected]);

// Digit+日: every value 1-31, irregular full reading else にち;
// duration guards for 1日 and range shorthand.
for (let d = 1; d <= 31; d++) {
  readingCases.push([`${d}日`, '', `${d}|日/${IRREGULAR_DAY_READINGS[d] || 'にち'}`]);
}
readingCases.push(
  ['1日だけ', '', '1|日/にち|だけ'],
  ['1日に 何回', '', '1|日/にち|に |何回/なんかい'],
  ['2, 3日', '', '2, 3|日/にち'],
  ['1日', 'いちにち', '1|日/にち'],
  // Irregular dates, fallback and rd-aligned
  ['9月1日', '', '9|月/がつ|1|日/ついたち'],
  ['11月9日', '', '11|月/がつ|9|日/ここのか'],
  ['9月14日', '', '9|月/がつ|14|日/じゅうよっか'],
  ['4月8日', '', '4|月/がつ|8|日/ようか'],
  ['9月1日です', 'くがつついたちです', '9|月/がつ|1|日/ついたち|です'],
  ['11月9日です', 'じゅういちがつここのかです', '11|月/がつ|9|日/ここのか|です'],
  ['9月14日に 行きます', 'くがつじゅうよっかに いきます', '9|月/がつ|14|日/じゅうよっか|に |行/い|きます'],
  ['4月8日です', 'しがつようかです', '4|月/がつ|8|日/ようか|です'],
  // 20歳 はたち: fallback, rd-aligned passage, kanji form
  ['20歳', '', '20|歳/はたち'],
  ['20歳に なった とき', 'はたちに なった とき', '20|歳/はたち|に なった とき'],
  ['二十歳', '', '二十歳/はたち'],
  ['一日', '', '一日/ついたち'],
  ['一日中', '', '一日中/いちにちじゅう'],
);

// Counter sound changes by digit value.
const COUNTER_TABLE = {
  本: ['ほん', 'ほん', 'ぼん', 'ほん', 'ほん', 'ぽん', 'ほん', 'ぽん', 'ほん', 'ぽん'],
  匹: ['ぴき', 'ひき', 'びき', 'ひき', 'ひき', 'ぴき', 'ひき', 'ぴき', 'ひき', 'ぴき'],
  杯: ['ぱい', 'はい', 'ばい', 'はい', 'はい', 'ぱい', 'はい', 'ぱい', 'はい', 'ぱい'],
  分: ['ぷん', 'ふん', 'ぷん', 'ぷん', 'ふん', 'ぷん', 'ふん', 'ぷん', 'ふん', 'ぷん'],
  階: ['かい', 'かい', 'がい', 'かい', 'かい', 'かい', 'かい', 'かい', 'かい', 'かい'],
  人: ['り', 'り', 'にん', 'にん', 'にん', 'にん', 'にん', 'にん', 'にん', 'にん'],
  歳: ['さい', 'さい', 'さい', 'さい', 'さい', 'さい', 'さい', 'さい', 'さい', 'さい'],
};
for (const [counter, rts] of Object.entries(COUNTER_TABLE)) {
  rts.forEach((rt, i) => readingCases.push([`${i + 1}${counter}`, '', `${i + 1}|${counter}/${rt}`]));
}
readingCases.push(['30分', '', '30|分/ぷん'], ['13本', '', '13|本/ぼん'], ['20歳', '', '20|歳/はたち']);

// Missing-rt kanji and wrong fallback compounds: full reconstructed
// reading (plain kana + rt) must equal the expected reading.
for (const [text, expected] of [
  ['飼えますか', 'かえますか'], ['飼います', 'かいます'], ['折って', 'おって'],
  ['頼んで', 'たのんで'], ['込んで', 'こんで'], ['取り込んで', 'とりこんで'],
  ['鹿児島', 'かごしま'], ['新宿', 'しんじゅく'], ['黒澤', 'くろさわ'],
  ['新人', 'しんじん'], ['来ない', 'こない'], ['来なければ', 'こなければ'],
  ['大嫌い', 'だいきらい'], ['大好き', 'だいすき'], ['大人', 'おとな'],
  ['先輩', 'せんぱい'], ['後輩', 'こうはい'], ['出席', 'しゅっせき'],
  ['渡辺', 'わたなべ'], ['七人', 'しちにん'], ['頑張って', 'がんばって'],
  ['長髪', 'ちょうはつ'], ['短髪', 'たんぱつ'], ['千葉県', 'ちばけん'],
  ['静岡県', 'しずおかけん'], ['山梨県', 'やまなしけん'], ['小鳥', 'ことり'],
  ['白馬', 'はくば'], ['引越し', 'ひっこし'], ['速達', 'そくたつ'],
  ['出社', 'しゅっしゃ'], ['来店', 'らいてん'], ['職場', 'しょくば'],
  ['江戸東京博物館', 'えどとうきょうはくぶつかん'], ['お辞儀', 'おじぎ'],
  ['起床', 'きしょう'], ['就寝', 'しゅうしん'], ['千代田区', 'ちよだく'],
  ['麹町', 'こうじまち'], ['頂上', 'ちょうじょう'], ['牧野', 'まきの'],
  ['吉田', 'よしだ'], ['甘かった', 'あまかった'], ['鶴', 'つる'],
  ['返信', 'へんしん'], ['割ります', 'わります'], ['左折', 'させつ'],
  ['右折', 'うせつ'], ['土・日', 'ど・にち'], ['終わって', 'おわって'],
  ['入らない', 'はいらない'], ['言って', 'いって'], ['分かりません', 'わかりません'],
  ['出さなければ', 'ださなければ'], ['着られなく', 'きられなく'],
  ['ブラジル人', 'ぶらじるじん'], ['ドイツ人', 'どいつじん'],
  ['大阪の 日本橋', 'おおさかのにっぽんばし'], ['金閣寺', 'きんかくじ'],
  ['・日本語', '・にほんご'], ['２時間半', '２じかんはん'],
]) compoundCases.push([text, expected]);

const readingFailures = [];
for (const [text, reading, expected] of readingCases) {
  const got = fmtSegs(rubySegments(text, reading));
  if (got !== expected) readingFailures.push({ text, reading, expected, got });
}
for (const [text, expected] of compoundCases) {
  const segs = rubySegments(text, '');
  const got = reconReading(segs);
  if (got !== expected) readingFailures.push({ text, reading: '', expected, got: `${got} (${fmtSegs(segs)})` });
}
const readingChecks = readingCases.length + compoundCases.length;

const summary = {
  entriesAudited: entries.length,
  check1_kanaInRuby: check1.length,
  check2_kanjiMissingFurigana: check2.length,
  check3_fallbackMissingFurigana: check3.length,
  check3_fallbackMissingUniqueTexts: new Set(check3.map(e => e.text)).size,
  mapCheck1: mapCheck1.length,
  mapCheck2: mapCheck2.length,
  readingChecks,
  readingFailures: readingFailures.length,
  parenFuriganaEntries: parenConflicts.length,
  rawJsxSlots: rawSlots.length,
};

if (JSON_OUT) {
  console.log(JSON.stringify({ summary, check1, check2, check3, mapCheck1, mapCheck2, readingFailures, rawSlots }, null, 2));
} else {
  console.log('=== Ruby two-way audit ===');
  console.log(`Entries audited:            ${summary.entriesAudited}`);
  console.log(`Check1 kana-in-ruby:        ${summary.check1_kanaInRuby}`);
  console.log(`Check2 kanji-missing-rt:    ${summary.check2_kanjiMissingFurigana}`);
  console.log(`Check3 fallback-missing-rt: ${summary.check3_fallbackMissingFurigana} (unique texts ${summary.check3_fallbackMissingUniqueTexts})`);
  console.log(`kanjiRubyMap check1/check2: ${summary.mapCheck1}/${summary.mapCheck2}`);
  console.log(`Check4 reading table:       ${summary.readingChecks - summary.readingFailures}/${summary.readingChecks} pass`);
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
  show('Check3', check3, e => `${e.source} ${e.path} missing=${e.missing} plain=${JSON.stringify(e.plain)} text=${JSON.stringify(e.text)}`);
  show('MapCheck1', mapCheck1, e => `${JSON.stringify(e.key)}=${JSON.stringify(e.reading)} base=${JSON.stringify(e.base)} rt=${JSON.stringify(e.rt)}`);
  show('MapCheck2', mapCheck2, e => `${JSON.stringify(e.key)}=${JSON.stringify(e.reading)} plain=${JSON.stringify(e.plain)}`);
  show('ReadingTable', readingFailures, e => `${JSON.stringify(e.text)} rd=${JSON.stringify(e.reading)} expected=${JSON.stringify(e.expected)} got=${JSON.stringify(e.got)}`);
  show('RawJSX', rawSlots, e => `${e.file}:${e.line} {${e.expr}} :: ${e.code}`);
}

process.exit(check1.length + check2.length + check3.length + mapCheck1.length + mapCheck2.length + readingFailures.length + rawSlots.length ? 1 : 0);
