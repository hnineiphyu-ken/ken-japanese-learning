import React from 'react';
import { speakJapanese, speechAvailable } from '../engine/speech.js';

// 1-tap Japanese pronunciation replay on the word card (K3).
// Anti-leak rule: in reverse (MM -> JP) questions the prompt is Burmese
// and the Japanese word IS the answer, so the button stays disabled
// until the player has answered (locked). In meaning (JP -> MM)
// questions the Japanese prompt is already visible, so replay is free.
export default function AudioReplayButton({ question, locked }) {
  if (!question?.word) return null;
  const available = speechAvailable();
  const wouldLeak = question.type === 'reverse' && !locked;
  const disabled = !available || wouldLeak;
  const title = !available
    ? 'ဒီ device မှာ အသံထွက် မရနိုင်ပါ'
    : wouldLeak
      ? 'ဖြေပြီးမှ အသံနားထောင်လို့ရမယ်'
      : 'အသံနားထောင်မယ်';
  return (
    <button
      type="button"
      className="kb-audio-btn"
      aria-label="Listen to the Japanese word"
      title={title}
      disabled={disabled}
      onClick={() =>
        speakJapanese(question.word.kana || question.word.japanese)
      }
    >
      {wouldLeak ? '🔇' : '🔊'}
    </button>
  );
}
