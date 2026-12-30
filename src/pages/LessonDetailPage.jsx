import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { MINNA_META } from '../data/topicsData';
import { MINNA_META_N4 } from '../data/topicsDataN4';
import { MINNA } from '../data/wordsData';
import { MINNA_N4 } from '../data/wordsDataN4';
import { speakJapanese, stopSpeaking, shuffle } from '../utils/speech';
import { useActiveLevel } from '../utils/useActiveLevel';
import Pagination from '../components/Pagination';
import LessonExercises from '../components/LessonExercises';
import ShadowingAudio from '../components/ShadowingAudio';
import RubyText from '../utils/RubyText';
import { loadLessonContent, loadLessonExercises } from '../utils/lessonDataLoader';
import { loadCompletedLessons, toggleCompletedLesson } from './LessonsPage';

const STEPS = [
  { id: 'words', num: 1, jp: '単語', label: 'Words', shortLabel: 'Words' },
  { id: 'grammar', num: 2, jp: '文法', label: 'Grammar', shortLabel: 'Grammar' },
  { id: 'examples', num: 3, jp: '例文', label: 'Examples', shortLabel: 'Rei' },
  { id: 'dialogue', num: 4, jp: '会話', label: 'Dialogue', shortLabel: 'Kaiwa' },
  { id: 'practice', num: 5, jp: '練習', label: 'Practice・問題', shortLabel: 'Practice' },
];

function AudioIconButton({ text, title = 'Listen Audio' }) {
  if (!text) return null;
  return (
    <button
      type="button"
      className="audio-btn"
      onClick={() => speakJapanese(text)}
      title={title}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M11 5L6 9H2v6h4l5 4V5z" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      </svg>
    </button>
  );
}

export default function LessonDetailPage({ level: propLevel }) {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { isN4: hookIsN4 } = useActiveLevel();
  const isN4 = propLevel ? propLevel.toLowerCase() === 'n4' : hookIsN4;

  const activeMeta = isN4 ? MINNA_META_N4 : MINNA_META;
  const activeMinna = isN4 ? MINNA_N4 : MINNA;
  const minLesson = isN4 ? 26 : 1;
  const maxLesson = isN4 ? 50 : 25;
  const basePath = isN4 ? '/n4/lessons' : '/n5/lessons';

  const parsedId = Number(lessonId);
  const currentLessonNum =
    Number.isFinite(parsedId) && parsedId >= minLesson && parsedId <= maxLesson
      ? parsedId
      : minLesson;

  const [activeStep, setActiveStep] = useState('words');
  const [showRomaji, setShowRomaji] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);
  const [peekedWordIdx, setPeekedWordIdx] = useState({});
  const [wordPage, setWordPage] = useState(1);
  const WORDS_PER_PAGE = 20;

  const [completed, setCompleted] = useState(() => loadCompletedLessons());
  const [playingLineIdx, setPlayingLineIdx] = useState(-1);
  const [activeContent, setActiveContent] = useState({});
  const [activeExercises, setActiveExercises] = useState({});
  const [inlineQuiz, setInlineQuiz] = useState(null);

  const tabRefs = useRef({});
  const dialogueAbortRef = useRef(null);

  function stopDialogueSequence() {
    if (dialogueAbortRef.current) {
      dialogueAbortRef.current.cancelled = true;
      if (dialogueAbortRef.current.timerId) {
        clearTimeout(dialogueAbortRef.current.timerId);
      }
      dialogueAbortRef.current = null;
    }
    stopSpeaking();
    setPlayingLineIdx(-1);
  }

  // Reset per-lesson transient UI & stop any audio playback when switching lessons
  useEffect(() => {
    stopDialogueSequence();
    setActiveStep('words');
    setWordPage(1);
    setPeekedWordIdx({});
    setInlineQuiz(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentLessonNum, isN4]);

  // Stop sequential dialogue playback on unmount or step switch
  useEffect(() => {
    if (activeStep !== 'dialogue') {
      stopDialogueSequence();
    }
    return () => stopDialogueSequence();
  }, [activeStep]);

  // Keep active mobile/tablet step scrolled smoothly into view
  useEffect(() => {
    const el = tabRefs.current[activeStep];
    if (el && typeof el.scrollIntoView === 'function') {
      try {
        el.scrollIntoView({ block: 'nearest', inline: 'nearest', container: 'nearest' });
      } catch {
        el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }
  }, [activeStep]);

  // Lazy-load active lesson content
  useEffect(() => {
    let cancelled = false;
    loadLessonContent(isN4, currentLessonNum)
      .then(data => {
        if (!cancelled) {
          setActiveContent(prev => ({
            ...prev,
            [currentLessonNum]: data || {},
          }));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setActiveContent(prev => ({
            ...prev,
            [currentLessonNum]: {},
          }));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isN4, currentLessonNum]);

  // Lazy-load exercises for active lesson when Step 5 (practice) is active
  useEffect(() => {
    if (activeStep !== 'practice') return;
    let cancelled = false;
    loadLessonExercises(currentLessonNum)
      .then(data => {
        if (!cancelled) {
          setActiveExercises(prev => ({
            ...prev,
            [currentLessonNum]: data || null,
          }));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setActiveExercises(prev => ({
            ...prev,
            [currentLessonNum]: null,
          }));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isN4, activeStep, currentLessonNum]);

  const meta = useMemo(
    () => activeMeta.find(m => m.l === currentLessonNum) || activeMeta[0],
    [activeMeta, currentLessonNum]
  );

  const lessonWords = useMemo(
    () => activeMinna.filter(w => w.l === currentLessonNum),
    [activeMinna, currentLessonNum]
  );

  const totalWordPages = Math.max(1, Math.ceil(lessonWords.length / WORDS_PER_PAGE));
  const paginatedWords = lessonWords.slice(
    (wordPage - 1) * WORDS_PER_PAGE,
    wordPage * WORDS_PER_PAGE
  );

  const content = activeContent[currentLessonNum] || activeContent[String(currentLessonNum)] || {};
  const bunkei = Array.isArray(content.bunkei) ? content.bunkei : [];
  const reibun = Array.isArray(content.reibun) ? content.reibun : [];
  const grammarList = Array.isArray(content.grammar) ? content.grammar : [];
  const referenceNotes = Array.isArray(content.referenceNotes) ? content.referenceNotes : [];
  const kaiwa = content.kaiwa || null;
  const isDone = completed.includes(currentLessonNum);

  function playFullDialogue() {
    const lines = kaiwa?.lines || [];
    if (!lines.length) return;
    if (playingLineIdx >= 0) {
      stopDialogueSequence();
      return;
    }

    stopDialogueSequence();
    const token = { cancelled: false, timerId: null };
    dialogueAbortRef.current = token;

    const playNext = idx => {
      if (token.cancelled || idx >= lines.length) {
        if (!token.cancelled) {
          setPlayingLineIdx(-1);
          dialogueAbortRef.current = null;
        }
        return;
      }
      setPlayingLineIdx(idx);
      const line = lines[idx];
      speakJapanese(line.rd || line.jp, {
        onEnd: () => {
          if (token.cancelled) return;
          token.timerId = setTimeout(() => playNext(idx + 1), 350);
        },
        onError: () => {
          if (!token.cancelled) {
            setPlayingLineIdx(-1);
            dialogueAbortRef.current = null;
          }
        },
      });
    };

    playNext(0);
  }

  const stepIndex = STEPS.findIndex(s => s.id === activeStep);
  const prevStep = stepIndex > 0 ? STEPS[stepIndex - 1] : null;
  const nextStep = stepIndex < STEPS.length - 1 ? STEPS[stepIndex + 1] : null;

  function goStep(stepId) {
    setActiveStep(stepId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleMarkDoneAndNext() {
    if (!isDone) {
      setCompleted(toggleCompletedLesson(currentLessonNum));
    }
    if (currentLessonNum < maxLesson) {
      navigate(`${basePath}/${currentLessonNum + 1}`);
    } else {
      navigate(basePath);
    }
  }

  function startMiniQuiz() {
    if (lessonWords.length < 4) {
      navigate(`/${isN4 ? 'n4' : 'n5'}/quiz?type=kotoba&lesson=${currentLessonNum}`);
      return;
    }
    const shuffled = shuffle(lessonWords);
    const count = Math.min(10, shuffled.length);
    const questions = [];

    for (let i = 0; i < count; i++) {
      const target = shuffled[i];
      const others = lessonWords.filter(w => w.en !== target.en);
      const wrong = shuffle(others).slice(0, 3);
      questions.push({
        jp: target.jp,
        rd: target.rd,
        rom: target.rom,
        speakText: target.rd || target.jp,
        options: shuffle([
          { text: `${target.en} · ${target.my}`, isCorrect: true },
          ...wrong.map(w => ({ text: `${w.en} · ${w.my}`, isCorrect: false })),
        ]),
      });
    }

    setInlineQuiz({
      questions,
      curIndex: 0,
      score: 0,
      answered: false,
      selectedOpt: null,
      finished: false,
    });
    if (questions[0]) speakJapanese(questions[0].speakText);
  }

  function selectQuizOpt(opt, idx) {
    if (!inlineQuiz || inlineQuiz.answered) return;
    setInlineQuiz(prev => ({
      ...prev,
      answered: true,
      selectedOpt: idx,
      score: opt.isCorrect ? prev.score + 1 : prev.score,
    }));
  }

  function nextQuizQ() {
    if (!inlineQuiz) return;
    if (inlineQuiz.curIndex + 1 < inlineQuiz.questions.length) {
      const next = inlineQuiz.curIndex + 1;
      setInlineQuiz(prev => ({ ...prev, curIndex: next, answered: false, selectedOpt: null }));
      speakJapanese(inlineQuiz.questions[next].speakText);
    } else {
      setInlineQuiz(prev => ({ ...prev, finished: true }));
    }
  }

  return (
    <div>
      {/* Clean Study Header + Unmistakable Current / Prev / Next Switcher */}
      <div className="study-topbar">
        <div className="study-topbar-row1">
          <Link to={basePath} className="study-ghost-link">
            ← Lessons
          </Link>

          <button
            type="button"
            className={`lesson-done-toggle ${isDone ? 'active' : ''}`}
            onClick={() => setCompleted(toggleCompletedLesson(currentLessonNum))}
          >
            {isDone ? '✓ Done' : 'Mark Done'}
          </button>
        </div>

        <div className="study-topbar-body">
          <div className="study-topbar-row2">
            <div className="study-kicker">
              {isN4 ? 'JLPT N4' : 'JLPT N5'} · LESSON {currentLessonNum} OF {maxLesson}
            </div>
            <div className="study-topbar-title jp ruby-text">
              <RubyText text={`第${currentLessonNum}課`} /> · <RubyText text={meta?.jp || meta?.t} />
            </div>
            {meta?.d && <div className="study-topbar-sub">{meta.d}</div>}
          </div>

          <div className="study-lesson-pager" role="group" aria-label="Lesson switcher">
            <button
              type="button"
              className="study-pager-btn"
              disabled={currentLessonNum <= minLesson}
              onClick={() => navigate(`${basePath}/${currentLessonNum - 1}`)}
              title={`Previous: Lesson ${Math.max(minLesson, currentLessonNum - 1)}`}
              aria-label="Previous lesson"
            >
              ◀ Prev
            </button>
            <select
              className="study-lesson-select"
              aria-label="Current lesson"
              value={currentLessonNum}
              onChange={e => navigate(`${basePath}/${e.target.value}`)}
            >
              {activeMeta.map(m => (
                <option key={m.l} value={m.l}>
                  Lesson {m.l}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="study-pager-btn"
              disabled={currentLessonNum >= maxLesson}
              onClick={() => navigate(`${basePath}/${currentLessonNum + 1}`)}
              title={`Next: Lesson ${Math.min(maxLesson, currentLessonNum + 1)}`}
              aria-label="Next lesson"
            >
              Next ▶
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Sticky Current Lesson Bar + Equal 5-Step Segmented Stepper */}
      <div className="study-stepper-wrap">
        <div className="study-sticky-lesson">
          <div className="study-sticky-lesson-info">
            <span className="study-sticky-pill">
              {isN4 ? 'N4' : 'N5'} · Lesson {currentLessonNum}
            </span>
            <span className="study-sticky-title jp">
              <RubyText text={`第${currentLessonNum}課`} /> · <RubyText text={meta?.jp || meta?.t} />
            </span>
          </div>
          <div className="study-sticky-arrows">
            <button
              type="button"
              className="study-sticky-btn"
              disabled={currentLessonNum <= minLesson}
              onClick={() => navigate(`${basePath}/${currentLessonNum - 1}`)}
              title={`Previous: Lesson ${Math.max(minLesson, currentLessonNum - 1)}`}
              aria-label="Previous lesson"
            >
              ◀
            </button>
            <button
              type="button"
              className="study-sticky-btn"
              disabled={currentLessonNum >= maxLesson}
              onClick={() => navigate(`${basePath}/${currentLessonNum + 1}`)}
              title={`Next: Lesson ${Math.min(maxLesson, currentLessonNum + 1)}`}
              aria-label="Next lesson"
            >
              ▶
            </button>
          </div>
        </div>

        <div className="study-stepper" role="tablist" aria-label="Lesson Study Steps">
          {STEPS.map(s => (
            <button
              key={s.id}
              ref={el => { tabRefs.current[s.id] = el; }}
              type="button"
              role="tab"
              aria-selected={activeStep === s.id}
              className="study-step-tab"
              onClick={() => goStep(s.id)}
            >
              <span className="study-step-jp jp"><RubyText text={s.jp} /></span>
              <span className="study-step-sub">{s.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Study Room Shell (Left Sticky Rail on Laptop + Centered Reading Column) */}
      <div className="study-room-shell">
        <aside className="study-rail" aria-label="Lesson Study Navigation">
          <div className="study-rail-lesson">
            <div className="study-rail-lesson-badge">
              {isN4 ? 'JLPT N4' : 'JLPT N5'} · LESSON {currentLessonNum}
            </div>
            <div className="study-rail-lesson-title jp ruby-text">
              <RubyText text={`第${currentLessonNum}課`} /> · <RubyText text={meta?.jp || meta?.t} />
            </div>
            <div className="study-rail-lesson-nav">
              <button
                type="button"
                className="study-rail-nav-btn"
                disabled={currentLessonNum <= minLesson}
                onClick={() => navigate(`${basePath}/${currentLessonNum - 1}`)}
              >
                ◀ Prev
              </button>
              <button
                type="button"
                className="study-rail-nav-btn"
                disabled={currentLessonNum >= maxLesson}
                onClick={() => navigate(`${basePath}/${currentLessonNum + 1}`)}
              >
                Next ▶
              </button>
            </div>
          </div>

          <div style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', color: 'var(--faint)', letterSpacing: '0.06em' }}>
            5-Step Self-Study
          </div>
          <div role="tablist" aria-orientation="vertical" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {STEPS.map(s => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={activeStep === s.id}
                className="study-rail-item"
                onClick={() => goStep(s.id)}
              >
                <span className="study-rail-num">{s.num}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 800 }}>{s.label}</div>
                  <div className="jp" style={{ fontSize: '11px', opacity: 0.78 }}><RubyText text={s.jp} /></div>
                </div>
              </button>
            ))}
          </div>

          {/* Quick Jump to Grammar Points when inside Step 2 */}
          {activeStep === 'grammar' && grammarList.length > 0 && (
            <div style={{ marginTop: '8px', paddingTop: '10px', borderTop: '1px solid var(--line-soft)' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--muted)', marginBottom: '6px' }}>
                Grammar Points ({grammarList.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {grammarList.map((g, idx) => (
                  <a
                    key={idx}
                    href={`#grammar-pt-${idx + 1}`}
                    style={{
                      fontSize: '12px',
                      color: 'var(--ink-secondary)',
                      textDecoration: 'none',
                      padding: '4px 6px',
                      borderRadius: '6px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {g.no || idx + 1}. <RubyText text={g.title || g.point} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>

        <main className="study-main-col">
          {/* Slim Inline Helper Row (Romaji & Myanmar Toggles) */}
          <div className="study-helper-bar">
            <span className="study-step-meta">
              <span>Lesson {currentLessonNum} · Step {stepIndex + 1}/5</span>
              <span>·</span>
              <span className="jp"><RubyText text={STEPS[stepIndex]?.jp} /></span>
            </span>

            <div className="study-toggle-group">
              <button
                type="button"
                className={`study-toggle-pill ${showRomaji ? 'active' : ''}`}
                onClick={() => setShowRomaji(r => !r)}
                aria-pressed={showRomaji}
              >
                <span className="toggle-dot" aria-hidden="true" />
                Romaji
              </button>
              <button
                type="button"
                className={`study-toggle-pill ${showMeaning ? 'active' : ''}`}
                onClick={() => {
                  setShowMeaning(m => !m);
                  setPeekedWordIdx({});
                }}
                aria-pressed={showMeaning}
              >
                <span className="toggle-dot" aria-hidden="true" />
                မြန်မာ
              </button>
            </div>
          </div>

          {/* ======================================================== */}
          {/* STEP 1: WORDS (単語)                                      */}
          {/* ======================================================== */}
          {activeStep === 'words' && (
            <div className="grammar-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <h2 style={{ fontSize: '17px', fontWeight: 900, margin: 0 }}>
                    Step 1 · Lesson {currentLessonNum} Vocabulary ({lessonWords.length} words)
                  </h2>
                  <p style={{ fontSize: '12.5px', color: 'var(--muted)', margin: '3px 0 0' }}>
                    {showMeaning
                      ? 'သဒ္ဒါမဖတ်မီ စပီကာပုံကို နှိပ်ပြီး ဝေါဟာရအသံထွက်များကို နားထောင်လေ့ကျင့်ပါ။'
                      : 'အဓိပ္ပာယ်ကို ဖျောက်ထားပါတယ် — စကားလုံးအတန်းကို နှိပ်ပြီး English/Myanmar အဓိပ္ပာယ် ကြည့်နိုင်ပါတယ်။'}
                  </p>
                </div>
                <span style={{ fontSize: '12px', color: 'var(--faint)', fontWeight: 700 }}>
                  Page {wordPage} / {totalWordPages}
                </span>
              </div>

              <div className="rt-table">
                {paginatedWords.map((w, idx) => {
                  const absIdx = (wordPage - 1) * WORDS_PER_PAGE + idx;
                  const canSeeMeaning = showMeaning || Boolean(peekedWordIdx[absIdx]);

                  return (
                    <div
                      key={absIdx}
                      className="rt-row"
                      onClick={() => {
                        if (!showMeaning) {
                          setPeekedWordIdx(prev => ({ ...prev, [absIdx]: !prev[absIdx] }));
                        }
                      }}
                      style={{ cursor: showMeaning ? 'default' : 'pointer' }}
                    >
                      <span className="rt-n">{absIdx + 1}.</span>
                      <span className="rt-j jp ruby-text">
                        <RubyText text={w.jp} reading={w.rd || ''} />
                      </span>
                      <span className="rt-r">{showRomaji ? w.rom : '—'}</span>
                      <span className="rt-m">
                        {canSeeMeaning ? (
                          <>
                            <span style={{ fontWeight: 700 }}>{w.en}</span>
                            <br />
                            <span style={{ color: 'var(--muted)', fontSize: '12.5px' }}>{w.my}</span>
                          </>
                        ) : (
                          <span style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: 700 }}>
                            နှိပ်ပြီး အဓိပ္ပာယ်ကြည့်ပါ
                          </span>
                        )}
                      </span>
                      <div onClick={e => e.stopPropagation()}>
                        <AudioIconButton text={w.rd || w.jp} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {totalWordPages > 1 && (
                <Pagination totalPages={totalWordPages} currentPage={wordPage} onPageChange={setWordPage} />
              )}

              {/* PDF Reference Notes / Useful Charts (参考語彙と情報) */}
              {referenceNotes.length > 0 && (
                <section className="grammar-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="study-soft-badge alt">📚 Reference</span>
                    <h3 style={{ fontSize: '16px', fontWeight: 900, margin: 0 }}>
                      <RubyText text="参考語彙と情報" /> (Useful Charts &amp; Reference Notes)
                    </h3>
                  </div>

                  {referenceNotes.map((refBlock, rIdx) => (
                    <div key={rIdx} className="grammar-subrule">
                      <div className="grammar-subrule-label">
                        <RubyText text={refBlock.title} />{showMeaning && refBlock.titleMy ? ` — ${refBlock.titleMy}` : ''}
                      </div>
                      {showMeaning && refBlock.noteMy && (
                        <div className="grammar-subrule-text">{refBlock.noteMy}</div>
                      )}
                      {Array.isArray(refBlock.items) && refBlock.items.length > 0 && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '6px' }}>
                          {refBlock.items.map((item, iIdx) => (
                            <div key={iIdx} className="grammar-example-row" style={{ padding: '8px 10px' }}>
                              <div style={{ minWidth: 0, flex: 1 }}>
                                <div className="jp ruby-text" style={{ fontSize: '14px', fontWeight: 800 }}>
                                  <RubyText text={item.jp} reading={item.rd || ''} />
                                </div>
                                {showRomaji && item.rom && <div className="lesson-romaji">{item.rom}</div>}
                                {showMeaning && item.my && (
                                  <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{item.my}</div>
                                )}
                              </div>
                              <AudioIconButton text={item.rd || item.jp} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </section>
              )}
            </div>
          )}

          {/* ======================================================== */}
          {/* STEP 2: GRAMMAR GUIDE (文法解説 — PDF ALIGNED)            */}
          {/* ======================================================== */}
          {activeStep === 'grammar' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {grammarList.length === 0 ? (
                <div className="coming-soon-card">
                  <h4>Lesson {currentLessonNum} Grammar Notes</h4>
                  <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Grammar notes are being prepared.</p>
                </div>
              ) : (
                grammarList.map((g, idx) => {
                  const ptNo = g.no || idx + 1;
                  const heading = g.title || g.point || `Grammar Point ${ptNo}`;
                  const subHeading = g.titleMy || g.myTitle || '';
                  const explanations = Array.isArray(g.explanationMy)
                    ? g.explanationMy
                    : g.descMy
                      ? [g.descMy]
                      : g.explanation && g.explanation !== 'explanation'
                        ? [g.explanation]
                        : [];
                  const subRules = Array.isArray(g.subRules) ? g.subRules : [];
                  const subPoints = Array.isArray(g.subPoints) ? g.subPoints : [];
                  const notes = Array.isArray(g.notes) ? g.notes : [];
                  const standaloneExamples = !subRules.length && Array.isArray(g.examples) ? g.examples : [];

                  return (
                    <section key={idx} id={`grammar-pt-${idx + 1}`} className="grammar-card">
                      {/* Header */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span className="study-soft-badge">Point {ptNo}</span>
                        <h3 className="jp ruby-text" style={{ fontSize: '16.5px', fontWeight: 900, margin: 0, color: 'var(--ink)' }}>
                          <RubyText text={heading} />
                        </h3>
                      </div>

                      {showMeaning && subHeading && (
                        <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--muted)' }}>
                          {subHeading}
                        </div>
                      )}

                      {/* Formula Box */}
                      {g.formula && (
                        <div className="grammar-formula-box ruby-text">
                          📐 ပုံသေနည်း (Formula): <RubyText text={g.formula} />
                        </div>
                      )}

                      {/* Plain Myanmar Summary */}
                      {showMeaning && explanations.length > 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13.5px', color: 'var(--ink)', lineHeight: '1.65' }}>
                          {explanations.map((exp, eIdx) => (
                            <div key={eIdx} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                              <span style={{ color: 'var(--primary)', fontWeight: 900 }}>•</span>
                              <span>{exp}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Sub-Rules (၁), (၂) with inline examples directly beneath each rule */}
                      {subRules.length > 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          {subRules.map((sr, srIdx) => (
                            <div key={srIdx} className="grammar-subrule">
                              <div className="grammar-subrule-label">{sr.label}</div>
                              {showMeaning && sr.textMy && (
                                <div className="grammar-subrule-text">{sr.textMy}</div>
                              )}
                              {Array.isArray(sr.examples) && sr.examples.length > 0 && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '2px' }}>
                                  {sr.examples.map((ex, exIdx) => (
                                    <div key={exIdx} className="grammar-example-row">
                                      <div style={{ flex: 1, minWidth: 0 }}>
                                        <div className="jp ruby-text" style={{ fontSize: '15px', fontWeight: 800 }}>
                                          <RubyText text={ex.jp} reading={ex.rd || ''} />
                                        </div>
                                        {showRomaji && ex.rom && <div className="lesson-romaji">{ex.rom}</div>}
                                        {showMeaning && ex.my && (
                                          <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '2px' }}>{ex.my}</div>
                                        )}
                                        {ex.ans && (
                                          <div style={{ fontSize: '12.5px', color: 'var(--primary)', fontWeight: 700, marginTop: '2px' }}>
                                            ➔ <RubyText text={ex.ans} />
                                          </div>
                                        )}
                                      </div>
                                      <AudioIconButton text={ex.rd || ex.jp} />
                                    </div>
                                  ))}
                                </div>
                              )}
                              {showMeaning && sr.note && (
                                <div className="grammar-note-callout" style={{ marginTop: '2px' }}>
                                  <strong>⚠️ မှတ်ချက်:</strong> {sr.note}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Legacy SubPoints (for L11–25) */}
                      {subPoints.length > 0 && (
                        <div className="grammar-subrule">
                          {subPoints.map((sp, spIdx) => (
                            <div key={spIdx} style={{ fontSize: '13px', color: 'var(--ink-secondary)', lineHeight: '1.55' }}>
                              • {sp}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Standalone Examples (for lessons without subRules) */}
                      {standaloneExamples.length > 0 && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase' }}>
                            နမူနာဝါကျများ (Examples)
                          </div>
                          {standaloneExamples.map((ex, exIdx) => (
                            <div key={exIdx} className="grammar-example-row" style={{ background: 'var(--bg-card-subtle)' }}>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div className="jp ruby-text" style={{ fontSize: '15px', fontWeight: 800 }}>
                                  <RubyText text={ex.jp} reading={ex.rd || ''} />
                                </div>
                                {showRomaji && ex.rom && <div className="lesson-romaji">{ex.rom}</div>}
                                {showMeaning && ex.my && (
                                  <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '2px' }}>{ex.my}</div>
                                )}
                                {ex.ans && (
                                  <div style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: 700, marginTop: '2px' }}>
                                    ➔ <RubyText text={ex.ans} />
                                  </div>
                                )}
                              </div>
                              <AudioIconButton text={ex.rd || ex.jp} />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* ⚠️ မှတ်ချက် (Common Mistakes / Important Notes) */}
                      {showMeaning && notes.length > 0 && (
                        <div className="grammar-note-callout">
                          <div style={{ fontWeight: 900 }}>⚠️ မှတ်ချက် (Common Mistake &amp; Usage Tip)</div>
                          {notes.map((n, nIdx) => (
                            <div key={nIdx}>{n}</div>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })
              )}

              {/* PDF Reference Notes / Useful Charts (参考語彙と情報) */}
              {referenceNotes.length > 0 && (
                <section className="grammar-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="study-soft-badge alt">📚 Reference</span>
                    <h3 style={{ fontSize: '16px', fontWeight: 900, margin: 0 }}>
                      <RubyText text="参考語彙と情報" /> (Useful Charts &amp; Reference Notes)
                    </h3>
                  </div>

                  {referenceNotes.map((refBlock, rIdx) => (
                    <div key={rIdx} className="grammar-subrule">
                      <div className="grammar-subrule-label">
                        <RubyText text={refBlock.title} />{showMeaning && refBlock.titleMy ? ` — ${refBlock.titleMy}` : ''}
                      </div>
                      {showMeaning && refBlock.noteMy && (
                        <div className="grammar-subrule-text">{refBlock.noteMy}</div>
                      )}
                      {Array.isArray(refBlock.items) && refBlock.items.length > 0 && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '6px' }}>
                          {refBlock.items.map((item, iIdx) => (
                            <div key={iIdx} className="grammar-example-row" style={{ padding: '8px 10px' }}>
                              <div style={{ minWidth: 0, flex: 1 }}>
                                <div className="jp ruby-text" style={{ fontSize: '14px', fontWeight: 800 }}>
                                  <RubyText text={item.jp} reading={item.rd || ''} />
                                </div>
                                {showRomaji && item.rom && <div className="lesson-romaji">{item.rom}</div>}
                                {showMeaning && item.my && (
                                  <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{item.my}</div>
                                )}
                              </div>
                              <AudioIconButton text={item.rd || item.jp} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </section>
              )}
            </div>
          )}

          {/* ======================================================== */}
          {/* STEP 3: EXAMPLES (文型 & 例文)                            */}
          {/* ======================================================== */}
          {activeStep === 'examples' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <ShadowingAudio lessonNum={currentLessonNum} />

              {bunkei.length > 0 && (
                <div className="grammar-card">
                  <div>
                    <h2 style={{ fontSize: '16.5px', fontWeight: 900, margin: 0 }}>
                      <RubyText text={`第${currentLessonNum}課 文型`} /> (Core Sentence Patterns)
                    </h2>
                    <p style={{ fontSize: '12.5px', color: 'var(--muted)', margin: '3px 0 0' }}>
                      ဒီသင်ခန်းစာအတွက် အဓိကဝါကျတည်ဆောက်ပုံများ။
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {bunkei.map(b => (
                      <div key={b.no} className="grammar-example-row" style={{ background: 'var(--bg-card-subtle)' }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                            <span className="study-soft-badge">Pattern {b.no}</span>
                            {b.pattern && <span className="word-tag" style={{ fontSize: '11px', fontWeight: 800 }}><RubyText text={b.pattern} /></span>}
                          </div>
                          <div className="jp ruby-text" style={{ fontSize: '16px', fontWeight: 800 }}>
                            <RubyText text={b.jp} reading={b.rd || ''} />
                            {b.altJp && <span style={{ fontSize: '13px', color: 'var(--muted)', marginLeft: '6px' }}>{b.altJp}</span>}
                          </div>
                          {showRomaji && b.rom && <div className="lesson-romaji">{b.rom}</div>}
                          {showMeaning && b.my && (
                            <div style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '4px', fontWeight: 600 }}>{b.my}</div>
                          )}
                        </div>
                        <AudioIconButton text={b.rd || b.jp} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {reibun.length > 0 && (
                <div className="grammar-card">
                  <div>
                    <h2 style={{ fontSize: '16.5px', fontWeight: 900, margin: 0 }}>
                      <RubyText text={`第${currentLessonNum}課 例文`} /> (Example Q&amp;A Dialogues)
                    </h2>
                    <p style={{ fontSize: '12.5px', color: 'var(--muted)', margin: '3px 0 0' }}>
                      နေ့စဉ်သုံး အမေး/အဖြေ နမူနာစာကြောင်းတွဲများ။
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {reibun.map(r => (
                      <div key={r.no} style={{ border: '1px solid var(--line-soft)', borderRadius: '10px', padding: '14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                              <span style={{ fontWeight: 800, color: 'var(--muted)', fontSize: '13px' }}>{r.no})</span>
                              <span className="jp ruby-text" style={{ fontSize: '15.5px', fontWeight: 800 }}>
                                <RubyText text={r.q} reading={r.qRd || ''} />
                              </span>
                            </div>
                            {showRomaji && r.qRom && <div className="lesson-romaji" style={{ paddingLeft: '18px' }}>{r.qRom}</div>}
                            {showMeaning && r.qMy && (
                              <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '3px', paddingLeft: '18px' }}>{r.qMy}</div>
                            )}
                          </div>
                          <AudioIconButton text={r.qRd || r.q} />
                        </div>

                        <div
                          style={{
                            marginTop: '8px',
                            padding: '10px 12px',
                            background: 'var(--bg-card-subtle)',
                            borderRadius: '8px',
                            borderLeft: '4px solid var(--primary)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '10px'
                          }}
                        >
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className="jp ruby-text" style={{ fontSize: '15px', fontWeight: 800 }}>
                              <RubyText text={r.a} reading={r.aRd || ''} />
                            </div>
                            {showRomaji && r.aRom && <div className="lesson-romaji">{r.aRom}</div>}
                            {showMeaning && r.aMy && (
                              <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '3px' }}>{r.aMy}</div>
                            )}
                          </div>
                          <AudioIconButton text={r.aRd || r.a} />
                        </div>

                        {r.followUp && (
                          <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px dashed var(--line-soft)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                              <div style={{ flex: 1 }}>
                                <div className="jp ruby-text" style={{ fontSize: '15px', fontWeight: 800 }}>
                                  <RubyText text={r.followUp.q} reading={r.followUp.qRd || ''} />
                                </div>
                                {showRomaji && r.followUp.qRom && <div className="lesson-romaji">{r.followUp.qRom}</div>}
                                {showMeaning && r.followUp.qMy && (
                                  <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '3px' }}>{r.followUp.qMy}</div>
                                )}
                              </div>
                              <AudioIconButton text={r.followUp.qRd || r.followUp.q} />
                            </div>
                            <div
                              style={{
                                marginTop: '6px',
                                padding: '8px 12px',
                                background: 'var(--bg-card-subtle)',
                                borderRadius: '6px',
                                borderLeft: '4px solid var(--primary)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '10px'
                              }}
                            >
                              <div>
                                <div className="jp ruby-text" style={{ fontSize: '15px', fontWeight: 800 }}>
                                  <RubyText text={r.followUp.a} reading={r.followUp.aRd || ''} />
                                </div>
                                {showRomaji && r.followUp.aRom && <div className="lesson-romaji">{r.followUp.aRom}</div>}
                                {showMeaning && r.followUp.aMy && (
                                  <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '3px' }}>{r.followUp.aMy}</div>
                                )}
                              </div>
                              <AudioIconButton text={r.followUp.aRd || r.followUp.a} />
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================================================== */}
          {/* STEP 4: DIALOGUE (会話 — CHAT BUBBLES)                    */}
          {/* ======================================================== */}
          {activeStep === 'dialogue' && (
            kaiwa ? (
              <div className="grammar-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', flexWrap: 'wrap' }}>
                  <div style={{ flex: '1 1 220px' }}>
                    {(kaiwa.cd || kaiwa.page) && (
                      <div style={{ display: 'flex', gap: '6px', marginBottom: '6px', flexWrap: 'wrap' }}>
                        {kaiwa.cd && <span className="study-soft-badge neutral">{kaiwa.cd}</span>}
                        {kaiwa.page && <span className="word-tag">Textbook P.{kaiwa.page}</span>}
                      </div>
                    )}
                    <h2 className="jp ruby-text" style={{ fontSize: '17px', fontWeight: 900, margin: 0 }}>
                      <RubyText text={`第${currentLessonNum}課`} /> <RubyText text="会話" />: <RubyText text={kaiwa.title} reading={kaiwa.titleRd || ''} />{kaiwa.titleMy ? ` (${kaiwa.titleMy})` : ''}
                    </h2>
                    {showMeaning && (kaiwa.settingMy || kaiwa.setting || kaiwa.situationMy) && (
                      <p style={{ fontSize: '13px', color: 'var(--muted)', margin: '4px 0 0' }}>
                        {kaiwa.settingMy || kaiwa.setting || kaiwa.situationMy}
                      </p>
                    )}
                  </div>

                  {Array.isArray(kaiwa.lines) && kaiwa.lines.length > 0 && (
                    <button
                      type="button"
                      className={`study-toggle-pill ${playingLineIdx >= 0 ? 'active' : ''}`}
                      onClick={playFullDialogue}
                      style={{ padding: '7px 12px' }}
                    >
                      <span className="toggle-dot" aria-hidden="true" />
                      {playingLineIdx >= 0 ? '⏹ Stop Audio' : '▶ Play Full Dialogue'}
                    </button>
                  )}
                </div>

                {Array.isArray(kaiwa.characters) && kaiwa.characters.length > 0 && (
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {kaiwa.characters.map((c, cIdx) => (
                      <div key={cIdx} style={{ padding: '6px 10px', background: 'var(--bg-card-subtle)', borderRadius: '8px', border: '1px solid var(--line-soft)', fontSize: '12px' }}>
                        <strong className="ruby-text"><RubyText text={c.name} />:</strong> <span style={{ color: 'var(--muted)' }}>{c.note}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="kaiwa-bubbles">
                  {(() => {
                    const speakerOrder = [];
                    (kaiwa.lines || []).forEach(ln => {
                      if (ln.speaker && !speakerOrder.includes(ln.speaker)) speakerOrder.push(ln.speaker);
                    });
                    return (kaiwa.lines || []).map((line, lIdx) => {
                      const roleLetter = line.role || ['A', 'B', 'C', 'D'][Math.max(0, speakerOrder.indexOf(line.speaker)) % 4];
                      const isAltBubble = roleLetter !== 'A';
                      const badgeTone = roleLetter === 'A' ? 'neutral' : roleLetter === 'B' ? 'alt' : '';
                      const lineJp = line.jp || line.line || '';
                      const lineRd = line.rd || line.lineRd || '';
                      const lineRom = line.rom || line.lineRom || '';
                      const lineMy = line.my || line.lineMy || '';

                      return (
                        <div
                          key={lIdx}
                          className={`kaiwa-bubble ${isAltBubble ? 'alt' : ''} ${playingLineIdx === lIdx ? 'speaking' : ''}`}
                        >
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1, minWidth: 0 }}>
                            <span
                              className={`study-soft-badge ${badgeTone} ruby-text`}
                              style={{ minWidth: '52px', justifyContent: 'center' }}
                            >
                              <RubyText text={line.speaker} />
                            </span>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div className="jp ruby-text" style={{ fontSize: '15.5px', fontWeight: 800 }}>
                                <RubyText text={lineJp} reading={lineRd} />
                              </div>
                              {showRomaji && lineRom && <div className="lesson-romaji">{lineRom}</div>}
                              {showMeaning && lineMy && (
                                <div style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '3px' }}>{lineMy}</div>
                              )}
                            </div>
                          </div>
                          <AudioIconButton text={lineRd || lineJp} />
                        </div>
                      );
                    });
                  })()}
                </div>

                {showMeaning && Array.isArray(kaiwa.culturalNotes) && kaiwa.culturalNotes.length > 0 && (
                  <div className="grammar-note-callout" style={{ background: 'var(--bg-card-subtle)', borderColor: 'var(--line-soft)', borderInlineStartColor: 'var(--primary)', color: 'var(--ink)' }}>
                    <div style={{ fontWeight: 900 }}>💡 ယဉ်ကျေးမှုမှတ်စုများ (Cultural Notes)</div>
                    {kaiwa.culturalNotes.map((note, nIdx) => (
                      <div key={nIdx} style={{ color: 'var(--muted)' }}>• {note}</div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="coming-soon-card">
                <h4>Lesson {currentLessonNum} Dialogue (<RubyText text="会話" />)</h4>
                <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Dialogue coming soon.</p>
              </div>
            )
          )}

          {/* ======================================================== */}
          {/* STEP 5: PRACTICE EXERCISES + MINI VOCAB QUIZ              */}
          {/* ======================================================== */}
          {activeStep === 'practice' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <LessonExercises
                lessonNum={currentLessonNum}
                exercisesData={activeExercises[currentLessonNum] || activeExercises[String(currentLessonNum)]}
                showRomaji={showRomaji}
                showMeaning={showMeaning}
              />

              {/* Quick 10Q Lesson Vocabulary Quiz */}
              <div className="grammar-card">
                {!inlineQuiz ? (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: 900, margin: 0 }}>
                        🎯 Lesson {currentLessonNum} Quick Vocab Check (10 Questions)
                      </h3>
                      <p style={{ fontSize: '12.5px', color: 'var(--muted)', margin: '3px 0 0' }}>
                        နောက်သင်ခန်းစာသို့ မကူးမီ ဒီသင်ခန်းစာမှ ဝေါဟာရများကို စစ်ဆေးလေ့ကျင့်ပါ။
                      </p>
                    </div>
                    <button type="button" className="btn-primary" onClick={startMiniQuiz}>
                      Start Mini Quiz →
                    </button>
                  </div>
                ) : !inlineQuiz.finished ? (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{ fontWeight: 800, fontSize: '13px', color: 'var(--muted)' }}>
                        Question {inlineQuiz.curIndex + 1} of {inlineQuiz.questions.length}
                      </span>
                      <span style={{ fontWeight: 800, fontSize: '13px', color: 'var(--primary)' }}>
                        Score: {inlineQuiz.score}
                      </span>
                    </div>

                    <div className="quiz-progress-track">
                      <div
                        className="quiz-progress-bar"
                        style={{ width: `${((inlineQuiz.curIndex + 1) / inlineQuiz.questions.length) * 100}%` }}
                      />
                    </div>

                    <div style={{ textAlign: 'center', margin: '20px 0' }}>
                      <div className="jp ruby-text" style={{ fontSize: '30px', fontWeight: 900 }}>
                        <RubyText text={inlineQuiz.questions[inlineQuiz.curIndex].jp} reading={inlineQuiz.questions[inlineQuiz.curIndex].rd || ''} />
                      </div>
                      {showRomaji && inlineQuiz.questions[inlineQuiz.curIndex].rom && (
                        <div className="lesson-romaji" style={{ textAlign: 'center' }}>
                          {inlineQuiz.questions[inlineQuiz.curIndex].rom}
                        </div>
                      )}
                      <div style={{ marginTop: '10px' }}>
                        <button
                          type="button"
                          className="audio-pill-btn"
                          onClick={() => speakJapanese(inlineQuiz.questions[inlineQuiz.curIndex].speakText)}
                        >
                          <span>🔊 Listen Pronunciation</span>
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                      {inlineQuiz.questions[inlineQuiz.curIndex].options.map((opt, oIdx) => {
                        let cls = 'quiz-opt-btn';
                        if (inlineQuiz.answered) {
                          if (opt.isCorrect) cls += ' correct';
                          else if (inlineQuiz.selectedOpt === oIdx) cls += ' wrong';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            className={cls}
                            disabled={inlineQuiz.answered}
                            onClick={() => selectQuizOpt(opt, oIdx)}
                            style={{ textAlign: 'left', padding: '12px 14px', fontSize: '13.5px', fontWeight: 800 }}
                          >
                            <RubyText text={opt.text} />
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <button
                        type="button"
                        onClick={() => setInlineQuiz(null)}
                        style={{ background: 'none', border: 'none', color: 'var(--faint)', fontWeight: 700, cursor: 'pointer' }}
                      >
                        ← Close Quiz
                      </button>
                      {inlineQuiz.answered && (
                        <button type="button" className="btn-primary" onClick={nextQuizQ}>
                          {inlineQuiz.curIndex + 1 < inlineQuiz.questions.length ? 'Next Question →' : 'View Result →'}
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '16px 0' }}>
                    <div style={{ fontSize: '36px', fontWeight: 900, color: 'var(--primary)' }}>
                      {inlineQuiz.score} / {inlineQuiz.questions.length}
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: 800, marginTop: '4px' }}>
                      Accuracy: {Math.round((inlineQuiz.score / inlineQuiz.questions.length) * 100)}%
                    </div>
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '14px' }}>
                      <button type="button" className="btn-primary" onClick={startMiniQuiz}>
                        Try Again ↺
                      </button>
                      <button type="button" className="lesson-action-btn" onClick={() => setInlineQuiz(null)}>
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Bottom Guided Prev / Next Step Footer */}
          <div className="study-step-footer">
            <button
              type="button"
              className="lesson-action-btn"
              disabled={!prevStep}
              onClick={() => prevStep && goStep(prevStep.id)}
              style={{ opacity: prevStep ? 1 : 0.45 }}
            >
              {prevStep ? `← ${prevStep.shortLabel}` : '← Start'}
            </button>

            {nextStep ? (
              <button
                type="button"
                className="btn-primary"
                onClick={() => goStep(nextStep.id)}
              >
                Next: {nextStep.num}. {nextStep.label} →
              </button>
            ) : (
              <button
                type="button"
                className="btn-primary"
                onClick={handleMarkDoneAndNext}
                style={{ background: 'var(--ok)' }}
              >
                {currentLessonNum < maxLesson
                  ? `✓ Done & Open Lesson ${currentLessonNum + 1} →`
                  : '✓ Complete & Back to Directory'}
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
