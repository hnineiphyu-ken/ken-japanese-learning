import React from 'react';
import { HAS_KANJI_RE, rubySegments } from './rubySegments.js';

export { alignSegments } from './rubySegments.js';

/**
 * Renders Japanese text with <ruby><rt> Furigana above Kanji characters.
 * Plain Hiragana/Katakana is never wrapped in <ruby>.
 * Accepts an optional exact `reading` (e.g. Kotoba `w.rd`) to override ambiguous lookup entries.
 */
export default function RubyText({ text, reading = '', className = '' }) {
  if (!text) return null;

  if (!HAS_KANJI_RE.test(text)) {
    return <span className={className}>{text}</span>;
  }

  const segments = rubySegments(text, reading);
  return (
    <span className={`ruby-sentence ${className}`}>
      {segments.map((seg, i) =>
        seg.base ? (
          <ruby key={i}>{seg.base}<rt>{seg.rt}</rt></ruby>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        )
      )}
    </span>
  );
}
