import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  ALL_WORDS,
  buildQuestion,
  formatWordPair,
  getWordById,
  getWordsForPlanet,
} from '../engine/battleEngine.js';
import { getWeakWordIds, recordMistakeAnswer } from '../engine/saveStore.js';
import { soundEngine } from '../engine/soundEngine.js';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function buildDojoQuestion(wordId, wordStats) {
  const word = getWordById(wordId);
  return buildQuestion({
    words: word ? getWordsForPlanet(word.lesson) : ALL_WORDS,
    battle: { reviewWordIds: [] },
    savedWordStats: wordStats,
    forcedWordId: wordId,
  });
}

// K1 Weak-Word Dojo: rematch missed words. Two correct answers in a
// row clear a word from the queue and award a bonus star.
export default function DojoScreen({ save, onSaveUpdated, onExitMap }) {
  const initialQueueRef = useRef(null);
  if (initialQueueRef.current === null) {
    initialQueueRef.current = getWeakWordIds(save).filter((id) =>
      getWordById(id)
    );
  }
  const [queue, setQueue] = useState(initialQueueRef.current);
  const [clearedCount, setClearedCount] = useState(0);
  const [bonusEarned, setBonusEarned] = useState(0);
  const [question, setQuestion] = useState(() =>
    initialQueueRef.current.length
      ? buildDojoQuestion(initialQueueRef.current[0], save.wordStats)
      : null
  );
  const [pickedIndex, setPickedIndex] = useState(null);
  const [locked, setLocked] = useState(false);
  const [status, setStatus] = useState(
    initialQueueRef.current.length
      ? 'မှန်အောင် ၂ ကြိမ်ဆက်တိုက် ဖြေရင် စကားလုံး ရှင်းသွားပြီး ⭐ bonus ရမယ်'
      : 'အားနည်းစကားလုံး မရှိသေးပါ — Battle မှာ မှားထားတဲ့ စကားလုံးတွေ ဒီမှာ ပေါ်လာမယ်'
  );
  const timersRef = useRef([]);
  const total = initialQueueRef.current.length;
  const currentEntry = question ? save.mistakes?.[question.wordId] : null;
  const masteryHits = currentEntry?.masteryHits ?? 0;

  const nextQuestion = useCallback(
    (nextQueue) => {
      if (!nextQueue.length) {
        setQuestion(null);
        setStatus('🎉 Dojo ရှင်းသွားပြီ! အားနည်းစကားလုံး အကုန် ကျွမ်းသွားပြီ');
        return;
      }
      setQuestion(buildDojoQuestion(nextQueue[0], save.wordStats));
      setPickedIndex(null);
      setLocked(false);
    },
    [save.wordStats]
  );

  const handleAnswer = (idx) => {
    if (locked || !question) return;
    soundEngine.unlock();
    const isCorrect = idx === question.correctIndex;
    const result = recordMistakeAnswer(question.wordId, isCorrect);
    onSaveUpdated(result.save);
    setLocked(true);
    setPickedIndex(idx);

    let nextQueue;
    if (isCorrect) {
      soundEngine.correct(1);
      if (result.cleared) {
        soundEngine.victory();
        setClearedCount((n) => n + 1);
        setBonusEarned((n) => n + result.bonusStarsAwarded);
        setStatus(
          `⭐ ရှင်းသွားပြီ! ${formatWordPair(question.word)} ကျွမ်းသွားပြီ · Bonus ⭐ +${result.bonusStarsAwarded}`
        );
        nextQueue = queue.filter((id) => id !== question.wordId);
      } else {
        setStatus('မှန်တယ် — နောက်တစ်ကြိမ် မှန်ရင် ရှင်းသွားမယ် ●○');
        // Rotate to the back so the confirming hit is spaced, not instant.
        nextQueue = [...queue.slice(1), queue[0]];
        if (nextQueue.length === 1) nextQueue = queue;
      }
    } else {
      soundEngine.wrong();
      setStatus(
        `မှားတယ် — ${formatWordPair(question.word)} = ${question.word.meaningMy}`
      );
      nextQueue = queue.length > 1 ? [...queue.slice(1), queue[0]] : queue;
    }
    setQueue(nextQueue);
    const id = window.setTimeout(
      () => nextQuestion(nextQueue),
      isCorrect ? 1050 : 1600
    );
    timersRef.current.push(id);
  };

  const progressPct = useMemo(
    () => (total ? Math.round((clearedCount / total) * 100) : 100),
    [clearedCount, total]
  );

  return (
    <div className="kb-dojo-layout">
      <div className="kb-dojo-head">
        <h2>🔁 Weak-Word Dojo</h2>
        <span className="kb-dojo-badge">
          Review ({queue.length}) · ⭐ {save.bonusStars ?? 0}
        </span>
      </div>
      <div className="kb-dojo-progress" aria-label={`Cleared ${clearedCount} of ${total}`}>
        <div className="kb-dojo-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>
      <p className="kb-dojo-meta">
        ရှင်းပြီး {clearedCount}/{total} · ဒီ session bonus ⭐ {bonusEarned}
      </p>

      <div className="kb-status-bar neutral" role="status" aria-live="polite">
        {status}
      </div>

      {question ? (
        <>
          <div className="kb-question-card">
            <div className="kb-q-head">
              <span className="kb-q-type-pill">{question.typeLabelMy}</span>
              <span className="kb-dojo-mastery" aria-label={`Mastery ${masteryHits} of 2`}>
                {masteryHits >= 1 ? '●' : '○'}○ Lesson {question.word.lesson}
              </span>
            </div>
            <div className="kb-q-body">
              {question.promptFurigana && question.type === 'meaning' ? (
                <div className="kb-q-furigana">{question.promptFurigana}</div>
              ) : null}
              <div className={`kb-q-prompt ${question.type === 'reverse' ? 'mm' : 'jp'}`}>
                {question.prompt}
              </div>
              <p className="kb-q-instruction">{question.instructionMy}</p>
            </div>
          </div>

          <div className="kb-options-grid">
            {question.choices.map((choiceText, idx) => {
              const isCorrectChoice = idx === question.correctIndex;
              const isWrongPick = locked && idx === pickedIndex && !isCorrectChoice;
              let stateClass = '';
              if (locked) {
                if (isCorrectChoice) stateClass = 'correct';
                else if (isWrongPick) stateClass = 'wrong';
              }
              const furigana = question.choiceFurigana?.[idx];
              return (
                <button
                  key={`${question.wordId}-${idx}-${choiceText}`}
                  type="button"
                  disabled={locked}
                  className={`kb-option-btn tone-${idx} ${stateClass}`}
                  onClick={() => handleAnswer(idx)}
                >
                  <span className="kb-option-badge">
                    {locked && isCorrectChoice ? '✓' : isWrongPick ? '✕' : OPTION_LETTERS[idx]}
                  </span>
                  <span className="kb-option-content">
                    {furigana ? <span className="kb-option-ruby">{furigana}</span> : null}
                    <span className="kb-option-text">{choiceText}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="kb-dojo-empty">
          <div className="kb-dojo-empty-icon">🥋</div>
          <p>
            {total
              ? `စကားလုံး ${clearedCount} လုံး ရှင်းပြီး bonus ⭐ ${bonusEarned} ရပြီ!`
              : 'Review လုပ်စရာ မရှိသေးပါ။ Battle ဆော့ရင်း မှားထားတဲ့ စကားလုံးတွေ ဒီ Dojo မှာ စုလာမယ်။'}
          </p>
        </div>
      )}

      <button type="button" className="kb-play-pill kb-dojo-exit" onClick={onExitMap}>
        ← Map ပြန်မယ်
      </button>
    </div>
  );
}
