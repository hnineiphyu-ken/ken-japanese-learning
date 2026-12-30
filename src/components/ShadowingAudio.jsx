import React from 'react';
import RubyText from '../utils/RubyText';

// Shadowing audio lives in the repo-root audio/ folder (Lessons 26-50).
// Vite turns each MP3 into a hashed asset URL at build time; preload="none"
// keeps the ~15 MB set from downloading until Ken actually presses play.
const audioModules = import.meta.glob('../../audio/minna-lesson*-shadowing.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
});

const AUDIO_BY_LESSON = {};
for (const [path, url] of Object.entries(audioModules)) {
  const match = path.match(/minna-lesson(\d+)-shadowing\.mp3$/);
  if (match) AUDIO_BY_LESSON[Number(match[1])] = url;
}

export default function ShadowingAudio({ lessonNum }) {
  const src = AUDIO_BY_LESSON[lessonNum];
  if (!src) return null;

  return (
    <div
      style={{
        background: '#ffffff',
        border: '1.5px solid var(--line)',
        borderRadius: 'var(--radius-md)',
        padding: '18px 20px',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div style={{ marginBottom: '12px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 900, color: 'var(--ink)', margin: 0 }}>
          <RubyText text={`第${lessonNum}課`} /> シャドーイング (Shadowing Audio)
        </h3>
        <p style={{ fontSize: '12.5px', color: 'var(--muted)', margin: '3px 0 0' }}>
          <RubyText text="文型" /> example sentences read twice, slowly — listen and repeat after each one.
        </p>
      </div>
      <audio controls preload="none" src={src} style={{ width: '100%' }}>
        Your browser does not support audio playback.
      </audio>
    </div>
  );
}
