// Japanese pronunciation replay (K3). speechSynthesis ja-JP with
// graceful fallback: if the API or a Japanese voice is unavailable we
// still attempt with lang set, and any failure is swallowed — TTS is a
// bonus, never a battle breaker. Only Japanese text is ever spoken.

export function speechAvailable() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance === 'function'
  );
}

export function speakJapanese(text) {
  try {
    if (!speechAvailable() || !text) return false;
    window.speechSynthesis.cancel();
    const utter = new window.SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP';
    utter.rate = 0.85;
    const voice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}
