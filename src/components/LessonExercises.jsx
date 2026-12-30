import React, { useEffect, useMemo, useState } from 'react';
import { speakJapanese } from '../utils/speech';
import RubyText from '../utils/RubyText';
import { loadLessonExercises } from '../utils/lessonDataLoader';

function normalizeA(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList.map((item, idx) => ({
    id: String(item?.id || item?.patternNo || idx + 1),
    pattern: String(item?.pattern || item?.titleJp || item?.title || ''),
    descMy: item?.descMy || item?.titleMy || item?.desc || '',
    descEn: item?.descEn || '',
    examples: Array.isArray(item?.examples) ? item.examples : [],
    patterns: Array.isArray(item?.patterns) ? item.patterns : [],
  }));
}

function normalizeB(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList.map((drill, idx) => {
    const no = Number(drill?.no ?? drill?.drillNum ?? drill?.drillNo ?? idx + 1);
    const rawEx = drill?.example;
    const example = rawEx
      ? {
          prompt: rawEx.prompt || '',
          jp: rawEx.answer || rawEx.jp || '',
          rd: rawEx.answerRd || rawEx.rd || rawEx.promptRd || '',
          rom: rawEx.rom || '',
          my: rawEx.answerMy || rawEx.my || rawEx.promptMy || '',
        }
      : null;

    const rawItems = Array.isArray(drill?.items)
      ? drill.items
      : Array.isArray(drill?.questions)
        ? drill.questions
        : [];

    const items = rawItems.map((it, i) => ({
      num: Number(it?.num ?? it?.no ?? i + 1),
      prompt: String(it?.prompt || it?.q || ''),
      promptRd: it?.promptRd || '',
      answerJp: String(it?.answerJp || it?.answer || it?.jp || it?.solution || ''),
      answerRd: it?.answerRd || it?.rd || '',
      rom: it?.rom || '',
      my: it?.my || it?.answerMy || it?.descMy || '',
    }));

    return {
      no,
      title: String(drill?.title || `Drill ${no}`),
      instruction: drill?.instructionMy || drill?.instruction || drill?.titleMy || '',
      example,
      items,
    };
  });
}

function normalizeC(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList.map((d, idx) => {
    const no = Number(d?.no ?? d?.num ?? d?.dialogueNo ?? idx + 1);
    const rawLines = Array.isArray(d?.dialogue)
      ? d.dialogue
      : Array.isArray(d?.lines)
        ? d.lines
        : [];
    const dialogue = rawLines.map(ln => ({
      speaker: String(ln?.role || ln?.speaker || ln?.sp || ''),
      jp: String(ln?.jp || ln?.line || ''),
      rd: ln?.rd || ln?.lineRd || '',
      rom: ln?.rom || '',
      my: ln?.my || ln?.lineMy || ln?.en || '',
    }));

    const rawSubs = Array.isArray(d?.substitutions) ? d.substitutions : [];
    const substitutions = rawSubs.map((sub, sIdx) => {
      if (typeof sub === 'string') {
        return { num: sIdx + 1, label: sub, descMy: '', lines: [] };
      }
      return {
        num: Number(sub?.num ?? sIdx + 1),
        label: String(sub?.label || `Variation ${sIdx + 1}`),
        descMy: sub?.descMy || '',
        lines: Array.isArray(sub?.lines)
          ? sub.lines.map(sl => ({
              speaker: String(sl?.role || sl?.speaker || ''),
              jp: String(sl?.jp || sl?.line || ''),
              rd: sl?.rd || sl?.lineRd || '',
              rom: sl?.rom || '',
            }))
          : [],
      };
    });

    return {
      no,
      title: String(d?.title || `Dialogue ${no}`),
      descMy: d?.descMy || d?.titleMy || '',
      dialogue,
      substitutions,
    };
  });
}

function normalizeMondai(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList.map((m, idx) => {
    const no = Number(m?.no ?? m?.qNo ?? idx + 1);
    const title = m?.titleMy ? `${m.title} (${m.titleMy})` : String(m?.title || `Question ${no}`);
    const rawItems = Array.isArray(m?.items)
      ? m.items
      : Array.isArray(m?.questions)
        ? m.questions
        : [];

    const items = rawItems.map((it, i) => {
      const answerText = it?.symbol
        ? `${it.symbol} (${it.isCorrect ? 'မှန်ပါသည်' : 'မှားယွင်းပါသည်'})`
        : String(it?.ans || it?.answer || it?.sampleAns || it?.correctOption || '');

      return {
        num: Number(it?.num ?? it?.no ?? i + 1),
        prompt: String(it?.q || it?.dialogue || it?.prompt || ''),
        promptRd: it?.qRd || it?.dialogueRd || '',
        statement: it?.statement || '',
        statementRd: it?.statementRd || '',
        meaning: it?.meaningMy || it?.qMy || it?.statementMy || (!it?.ans && !it?.answer && !it?.sampleAns ? it?.my : ''),
        options: Array.isArray(it?.options) ? it.options : [],
        answerText,
        answerRd: it?.sampleAnsRd || it?.answerRd || it?.ans || it?.answer || it?.sampleAns || '',
        explanation: it?.reasonMy || it?.answerMy || it?.sampleAnsMy || it?.explanation || (it?.ans || it?.sampleAns ? it?.my : ''),
        isCorrect: typeof it?.isCorrect === 'boolean' ? it.isCorrect : undefined,
      };
    });

    return {
      no,
      title,
      instruction: m?.instruction || '',
      passage: m?.passage || '',
      passageRd: m?.passageRd || '',
      passageMy: m?.passageMy || '',
      answerKey: m?.answerKey || '',
      items,
      template: Array.isArray(m?.template) ? m.template : [],
    };
  });
}

function normalizeToken(val) {
  return String(val || '').replace(/\s+/g, ' ').trim();
}

function isOptionCorrect(opt, item) {
  const cleanOpt = normalizeToken(opt);
  const cleanAns = normalizeToken(item?.answerText);
  if (!cleanOpt || !cleanAns) return false;
  if (cleanOpt === cleanAns) return true;
  // Support answers that prefix/suffix the chosen option like "は (Topic)"
  const firstWord = cleanAns.split(/[（(\s]/)[0];
  return Boolean(firstWord && firstWord === cleanOpt);
}

function hasDeterministicMatch(item) {
  if (!Array.isArray(item?.options) || item.options.length < 2) return false;
  return item.options.some(opt => isOptionCorrect(opt, item));
}

function SmallAudioButton({ text }) {
  if (!text) return null;
  return (
    <button
      type="button"
      className="audio-btn"
      onClick={() => speakJapanese(text)}
      title="Listen Pronunciation"
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M11 5L6 9H2v6h4l5 4V5z" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      </svg>
    </button>
  );
}

export default function LessonExercises({ lessonNum, exercisesData, showRomaji = true, showMeaning = true }) {
  const [loadedData, setLoadedData] = useState(exercisesData || null);
  const [loading, setLoading] = useState(!exercisesData);

  const [activeSubTab, setActiveSubTab] = useState('renshuuA');
  const [selectedDrillIdx, setSelectedDrillIdx] = useState(0);
  const [selectedDialogueIdx, setSelectedDialogueIdx] = useState('all');
  const [selectedMondaiIdx, setSelectedMondaiIdx] = useState(0);
  const [revealedKeys, setRevealedKeys] = useState({});
  const [selectedChoices, setSelectedChoices] = useState({});

  useEffect(() => {
    setSelectedDrillIdx(0);
    setSelectedDialogueIdx('all');
    setSelectedMondaiIdx(0);
    setRevealedKeys({});
    setSelectedChoices({});
  }, [lessonNum]);

  useEffect(() => {
    if (exercisesData) {
      setLoadedData(exercisesData);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    loadLessonExercises(lessonNum)
      .then(res => {
        if (!cancelled) {
          setLoadedData(res || null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedData(null);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [lessonNum, exercisesData]);

  const data = exercisesData || loadedData;
  const renshuuA = useMemo(() => normalizeA(data?.renshuuA), [data]);
  const renshuuB = useMemo(() => normalizeB(data?.renshuuB), [data]);
  const renshuuC = useMemo(() => normalizeC(data?.renshuuC), [data]);
  const mondai = useMemo(() => normalizeMondai(data?.mondai), [data]);
  const characters = Array.isArray(data?.characters) ? data.characters : [];

  function toggleReveal(key) {
    setRevealedKeys(prev => ({ ...prev, [key]: !prev[key] }));
  }

  function setBatchReveal(prefix, count, val) {
    setRevealedKeys(prev => {
      const next = { ...prev };
      for (let i = 1; i <= count; i++) {
        next[`${prefix}-${i}`] = val;
      }
      return next;
    });
  }

  if (loading) {
    return (
      <div className="card" style={{ textAlign: 'center', color: 'var(--muted)', fontWeight: 700 }}>
        Loading Lesson {lessonNum} Exercises...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="coming-soon-card">
        <h4 style={{ fontSize: '16px', fontWeight: 800, margin: '0 0 6px', color: 'var(--ink)' }}>
          Lesson {lessonNum} Exercises (<RubyText text="練習・問題" />)
        </h4>
        <p style={{ color: 'var(--muted)', fontSize: '13.5px', maxWidth: '480px', margin: '0 auto 14px' }}>
          Textbook exercises for Lesson {lessonNum} will be added soon.
        </p>
      </div>
    );
  }

  function chooseMondaiOption(key, value) {
    setSelectedChoices(prev => ({ ...prev, [key]: value }));
    setRevealedKeys(prev => ({ ...prev, [key]: true }));
  }

  function resetMondaiCard(prefix, count) {
    setSelectedChoices(prev => {
      const next = { ...prev };
      for (let i = 1; i <= count; i++) delete next[`${prefix}-${i}`];
      return next;
    });
    setRevealedKeys(prev => {
      const next = { ...prev };
      for (let i = 1; i <= count; i++) delete next[`${prefix}-${i}`];
      return next;
    });
  }

  const activeDrill = renshuuB[selectedDrillIdx] || renshuuB[0];
  const activeMondai = mondai[selectedMondaiIdx] || mondai[0];

  const subTabs = [
    { id: 'renshuuA', title: '練習 A', sub: `Patterns (${renshuuA.length})` },
    { id: 'renshuuB', title: '練習 B', sub: `Drills (${renshuuB.length})` },
    { id: 'renshuuC', title: '練習 C', sub: `Speak (${renshuuC.length})` },
    { id: 'mondai', title: '問題', sub: `Mondai (${mondai.length})` },
  ];

  return (
    <div>
      {/* Compact 4-Column Exercise Switcher (Mobile-friendly) */}
      <div className="ex-pill-bar" role="tablist" aria-label="Exercise Parts">
        {subTabs.map(t => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeSubTab === t.id}
            className="ex-pill-btn"
            onClick={() => setActiveSubTab(t.id)}
          >
            <span className="ex-pill-title jp"><RubyText text={t.title} /></span>
            <span className="ex-pill-sub">{t.sub}</span>
          </button>
        ))}
      </div>

      {/* PART A: GRAMMAR PATTERNS */}
      {activeSubTab === 'renshuuA' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {renshuuA.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="grammar-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="study-soft-badge">A-{idx + 1}</span>
                <span className="jp" style={{ fontSize: '16px', fontWeight: 800, color: 'var(--ink)' }}>
                  <RubyText text={item.pattern} />
                </span>
              </div>

              {showMeaning && item.descMy && (
                <div style={{ fontSize: '13px', color: 'var(--ink-secondary)', lineHeight: '1.55' }}>
                  {item.descMy}
                </div>
              )}
              {item.descEn && (
                <div style={{ fontSize: '12px', color: 'var(--faint)' }}>{item.descEn}</div>
              )}

              {item.examples.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {item.examples.map((ex, eIdx) => (
                    <div key={eIdx} className="grammar-example-row" style={{ background: 'var(--bg-card-subtle)' }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="jp ruby-text" style={{ fontSize: '15px', fontWeight: 800 }}>
                          <RubyText text={ex.jp} reading={ex.rd || ''} />
                        </div>
                        {showRomaji && ex.rom && <div className="lesson-romaji">{ex.rom}</div>}
                        {showMeaning && ex.my && (
                          <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '2px' }}>{ex.my}</div>
                        )}
                      </div>
                      <SmallAudioButton text={ex.rd || ex.jp} />
                    </div>
                  ))}
                </div>
              )}

              {item.patterns.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {item.patterns.map((p, pIdx) => (
                    <div key={pIdx} className="grammar-example-row" style={{ background: 'var(--bg-card-subtle)' }}>
                      <span className="jp" style={{ fontSize: '14px', fontWeight: 700 }}><RubyText text={p.pattern} /></span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* PART B: SUBSTITUTION DRILLS */}
      {activeSubTab === 'renshuuB' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {characters.length > 0 && (
            <details key={`chars-${lessonNum}`} className="char-profiles-details">
              <summary className="char-profiles-summary">
                <span>👥 Character Profiles (ဇာတ်ကောင်များ · {characters.length})</span>
                <span className="char-profiles-chevron" aria-hidden="true" />
              </summary>
              <div className="char-profiles-grid">
                {characters.map(c => (
                  <div
                    key={c.id || c.name}
                    style={{
                      padding: '8px 10px',
                      background: 'var(--bg-card-subtle)',
                      borderRadius: '8px',
                      border: '1px solid var(--line-soft)',
                      fontSize: '12px'
                    }}
                  >
                    <div style={{ fontWeight: 800 }}>{c.flag} <RubyText text={c.name} /> {c.age ? <>({c.age}<RubyText text="歳" />)</> : ''}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '11px' }}>{[c.country, c.job].filter(Boolean).join(' · ')}</div>
                  </div>
                ))}
              </div>
            </details>
          )}

          {renshuuB.length > 1 && (
            <div className="ex-num-chips">
              {renshuuB.map((d, i) => (
                <button
                  key={d.no}
                  type="button"
                  className={`ex-num-chip ${selectedDrillIdx === i ? 'active' : ''}`}
                  onClick={() => setSelectedDrillIdx(i)}
                >
                  Drill {d.no}
                </button>
              ))}
            </div>
          )}

          {activeDrill && (
            <div className="grammar-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <h3 style={{ fontSize: '15.5px', fontWeight: 900, margin: 0, color: 'var(--ink)' }}>
                  <RubyText text={activeDrill.title} />
                </h3>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="ex-num-chip"
                    onClick={() => setBatchReveal(`B${activeDrill.no}`, activeDrill.items.length, true)}
                  >
                    Show All
                  </button>
                  <button
                    type="button"
                    className="ex-num-chip"
                    onClick={() => setBatchReveal(`B${activeDrill.no}`, activeDrill.items.length, false)}
                  >
                    Hide All
                  </button>
                </div>
              </div>

              {activeDrill.instruction && (
                <p style={{ fontSize: '13px', color: 'var(--muted)', margin: 0 }}>{activeDrill.instruction}</p>
              )}

              {activeDrill.example && (
                <div className="grammar-formula-box" style={{ color: 'var(--ink)', background: 'var(--bg-card-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '11.5px', color: 'var(--primary)', fontWeight: 900 }}>
                      例 (Example){activeDrill.example.prompt ? <> — <RubyText text={activeDrill.example.prompt} /></> : ''}
                    </span>
                    <SmallAudioButton text={activeDrill.example.rd || activeDrill.example.jp} />
                  </div>
                  <div className="jp ruby-text" style={{ marginTop: '4px', fontSize: '15px' }}>
                    <RubyText text={activeDrill.example.jp} reading={activeDrill.example.rd} />
                  </div>
                  {showRomaji && activeDrill.example.rom && <div className="lesson-romaji">{activeDrill.example.rom}</div>}
                  {showMeaning && activeDrill.example.my && (
                    <div style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 600, marginTop: '2px' }}>
                      {activeDrill.example.my}
                    </div>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {activeDrill.items.map((it, idx) => {
                  const key = `B${activeDrill.no}-${idx + 1}`;
                  const isRevealed = Boolean(revealedKeys[key]);
                  return (
                    <div key={key} style={{ border: '1px solid var(--line-soft)', borderRadius: '10px', padding: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flex: '1 1 200px' }}>
                          <span style={{ fontWeight: 800, color: 'var(--muted)', fontSize: '13px' }}>{it.num})</span>
                          <span className="jp ruby-text" style={{ fontWeight: 800, fontSize: '15px' }}>
                            <RubyText text={it.prompt} reading={it.promptRd} />
                          </span>
                        </div>

                        {it.answerJp || it.my ? (
                          <button
                            type="button"
                            className={`lesson-action-btn ${isRevealed ? 'primary' : ''}`}
                            onClick={() => toggleReveal(key)}
                            style={{ fontSize: '12px', padding: '5px 11px' }}
                          >
                            {isRevealed ? 'Hide ▴' : 'Check Answer ▾'}
                          </button>
                        ) : null}
                      </div>

                      {isRevealed && (
                        <div
                          style={{
                            marginTop: '10px',
                            padding: '10px 12px',
                            background: 'var(--bg-card-subtle)',
                            borderRadius: '8px',
                            borderLeft: '4px solid var(--ink)'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                            <div style={{ flex: 1 }}>
                              <div className="jp ruby-text" style={{ fontSize: '15px', fontWeight: 800 }}>
                                <RubyText text={it.answerJp} reading={it.answerRd} />
                              </div>
                              {showRomaji && it.rom && <div className="lesson-romaji">{it.rom}</div>}
                              {showMeaning && it.my && (
                                <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '2px' }}>{it.my}</div>
                              )}
                            </div>
                            <SmallAudioButton text={it.answerRd || it.answerJp} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* PART C: SITUATIONAL DIALOGUES */}
      {activeSubTab === 'renshuuC' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {renshuuC.length > 1 && (
            <div className="ex-num-chips">
              <button
                type="button"
                className={`ex-num-chip ${selectedDialogueIdx === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedDialogueIdx('all')}
              >
                All ({renshuuC.length})
              </button>
              {renshuuC.map((d, i) => (
                <button
                  key={d.no}
                  type="button"
                  className={`ex-num-chip ${selectedDialogueIdx === i ? 'active' : ''}`}
                  onClick={() => setSelectedDialogueIdx(i)}
                >
                  Dialogue {d.no}
                </button>
              ))}
            </div>
          )}

          {renshuuC
            .filter((_, i) => selectedDialogueIdx === 'all' || selectedDialogueIdx === i)
            .map(item => (
              <div key={item.no} className="grammar-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="study-soft-badge">Dialogue {item.no}</span>
                  <span style={{ fontSize: '15px', fontWeight: 800, color: 'var(--ink)' }}><RubyText text={item.title} /></span>
                </div>
                {showMeaning && item.descMy && (
                  <p style={{ fontSize: '12.5px', color: 'var(--muted)', margin: 0 }}>{item.descMy}</p>
                )}

                <div className="kaiwa-bubbles">
                  {item.dialogue.map((ln, lIdx) => (
                    <div key={lIdx} className={`kaiwa-bubble ${lIdx % 2 === 1 ? 'alt' : ''}`}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1 }}>
                        <span className={`study-soft-badge ${lIdx % 2 === 0 ? 'neutral' : 'alt'}`}>
                          <RubyText text={ln.speaker} />
                        </span>
                        <div style={{ flex: 1 }}>
                          <div className="jp ruby-text" style={{ fontSize: '15px', fontWeight: 800 }}>
                            <RubyText text={ln.jp} reading={ln.rd} />
                          </div>
                          {showRomaji && ln.rom && <div className="lesson-romaji">{ln.rom}</div>}
                          {showMeaning && ln.my && (
                            <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '2px' }}>{ln.my}</div>
                          )}
                        </div>
                      </div>
                      <SmallAudioButton text={ln.rd || ln.jp} />
                    </div>
                  ))}
                </div>

                {item.substitutions.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--muted)' }}>
                      အစားထိုးလေ့ကျင့်ရန် (Variations):
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px' }}>
                      {item.substitutions.map(sub => (
                        <div
                          key={sub.num}
                          style={{
                            border: '1.5px dashed var(--line)',
                            borderRadius: '10px',
                            padding: '10px 12px',
                            background: '#ffffff'
                          }}
                        >
                          <div style={{ fontWeight: 800, fontSize: '12.5px', marginBottom: '6px' }}>
                            {sub.num}) {sub.label}
                          </div>
                          {sub.descMy && <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{sub.descMy}</div>}
                          {sub.lines.map((sl, sIdx) => (
                            <div key={sIdx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', marginTop: '4px' }}>
                              <div style={{ fontSize: '13.5px', fontWeight: 700 }} className="jp ruby-text">
                                <span style={{ color: 'var(--muted)', marginRight: '4px' }}><RubyText text={sl.speaker} />:</span>
                                <RubyText text={sl.jp} reading={sl.rd} />
                              </div>
                              <SmallAudioButton text={sl.rd || sl.jp} />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
        </div>
      )}

      {/* PART D: MONDAI REVIEW */}
      {activeSubTab === 'mondai' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {mondai.length > 1 && (
            <div className="ex-num-chips">
              {mondai.map((m, i) => (
                <button
                  key={m.no}
                  type="button"
                  className={`ex-num-chip ${selectedMondaiIdx === i ? 'active' : ''}`}
                  onClick={() => setSelectedMondaiIdx(i)}
                >
                  Q{m.no}
                </button>
              ))}
            </div>
          )}

          {activeMondai && (
            <div className="grammar-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <h3 style={{ fontSize: '15.5px', fontWeight: 900, margin: 0 }}><RubyText text={activeMondai.title} /></h3>
                {activeMondai.items.length > 0 && (
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="ex-num-chip"
                      onClick={() => setBatchReveal(`M${activeMondai.no}`, activeMondai.items.length, true)}
                    >
                      Show Answers
                    </button>
                    <button
                      type="button"
                      className="ex-num-chip"
                      onClick={() => resetMondaiCard(`M${activeMondai.no}`, activeMondai.items.length)}
                    >
                      Reset
                    </button>
                  </div>
                )}
              </div>

              {activeMondai.instruction && (
                <p style={{ fontSize: '13px', color: 'var(--muted)', margin: 0 }}>{activeMondai.instruction}</p>
              )}

              {activeMondai.passage && (
                <div className="grammar-subrule">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="grammar-subrule-label">Reading Passage (<RubyText text="読解" />)</span>
                    <SmallAudioButton text={activeMondai.passageRd || activeMondai.passage} />
                  </div>
                  <div className="jp ruby-text" style={{ fontSize: '15px', fontWeight: 800, whiteSpace: 'pre-line' }}>
                    <RubyText text={activeMondai.passage} reading={activeMondai.passageRd} />
                  </div>
                  {showMeaning && activeMondai.passageMy && (
                    <div style={{ fontSize: '12.5px', color: 'var(--muted)' }}>{activeMondai.passageMy}</div>
                  )}
                </div>
              )}

              {activeMondai.items.map((it, idx) => {
                const key = `M${activeMondai.no}-${idx + 1}`;
                const isRevealed = Boolean(revealedKeys[key]);
                const picked = selectedChoices[key];
                const interactiveMcq = hasDeterministicMatch(it);
                const interactiveTf = typeof it.isCorrect === 'boolean' && it.options.length === 0;

                return (
                  <div key={key} style={{ border: '1px solid var(--line-soft)', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', flexWrap: 'wrap' }}>
                      <div style={{ flex: '1 1 220px' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                          <span style={{ fontWeight: 800, color: 'var(--muted)', fontSize: '13px' }}>{it.num})</span>
                          <div className="jp ruby-text" style={{ fontWeight: 800, fontSize: '14.5px', whiteSpace: 'pre-line' }}>
                            <RubyText text={it.prompt} reading={it.promptRd} />
                          </div>
                        </div>
                        {it.statement && (
                          <div className="jp ruby-text" style={{ fontWeight: 800, fontSize: '14.5px', marginTop: '6px' }}>
                            <RubyText text={it.statement} reading={it.statementRd} />
                          </div>
                        )}
                        {showMeaning && it.meaning && (
                          <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>{it.meaning}</div>
                        )}

                        {/* Interactive Multiple Choice Options */}
                        {it.options.length > 0 && (
                          <div className="mondai-opts-row">
                            {it.options.map((opt, oIdx) => {
                              if (!interactiveMcq) {
                                return (
                                  <span key={oIdx} className="word-tag" style={{ fontSize: '12px' }}><RubyText text={opt} /></span>
                                );
                              }
                              const isPicked = picked === opt;
                              const isRight = isOptionCorrect(opt, it);
                              let cls = 'mondai-opt-btn jp';
                              if (picked) {
                                if (isPicked && isRight) cls += ' selected-correct';
                                else if (isPicked && !isRight) cls += ' selected-wrong';
                                else if (isRight) cls += ' reveal-correct';
                              } else if (isRevealed && isRight) {
                                cls += ' reveal-correct';
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  className={cls}
                                  onClick={() => chooseMondaiOption(key, opt)}
                                >
                                  <RubyText text={opt} />
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Interactive True (◯) / False (✕) Quick Check */}
                        {interactiveTf && (
                          <div className="mondai-opts-row">
                            {[
                              { val: true, label: '◯ မှန် (True)' },
                              { val: false, label: '✕ မှား (False)' },
                            ].map(btn => {
                              const isPicked = picked === btn.val;
                              const isRight = it.isCorrect === btn.val;
                              let cls = 'mondai-opt-btn';
                              if (typeof picked === 'boolean') {
                                if (isPicked && isRight) cls += ' selected-correct';
                                else if (isPicked && !isRight) cls += ' selected-wrong';
                                else if (isRight) cls += ' reveal-correct';
                              } else if (isRevealed && isRight) {
                                cls += ' reveal-correct';
                              }
                              return (
                                <button
                                  key={String(btn.val)}
                                  type="button"
                                  className={cls}
                                  onClick={() => chooseMondaiOption(key, btn.val)}
                                >
                                  {btn.label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <SmallAudioButton text={it.promptRd || it.prompt} />
                        {(it.answerText || it.explanation) && (
                          <button
                            type="button"
                            className={`lesson-action-btn ${isRevealed ? 'primary' : ''}`}
                            onClick={() => toggleReveal(key)}
                            style={{ fontSize: '11.5px', padding: '4px 10px' }}
                          >
                            {isRevealed ? 'Hide' : 'Answer'}
                          </button>
                        )}
                      </div>
                    </div>

                    {isRevealed && (
                      <div
                        style={{
                          marginTop: '10px',
                          padding: '10px 12px',
                          background: 'var(--bg-card-subtle)',
                          borderRadius: '8px',
                          borderLeft: `4px solid ${typeof it.isCorrect === 'boolean' ? (it.isCorrect ? 'var(--ok)' : 'var(--bad)') : 'var(--ink)'}`
                        }}
                      >
                        {picked !== undefined && (interactiveMcq || interactiveTf) && (
                          <div
                            style={{
                              fontSize: '12px',
                              fontWeight: 900,
                              marginBottom: '4px',
                              color: (interactiveTf ? picked === it.isCorrect : isOptionCorrect(picked, it)) ? 'var(--ok)' : 'var(--bad)'
                            }}
                          >
                            {(interactiveTf ? picked === it.isCorrect : isOptionCorrect(picked, it))
                              ? '✓ မှန်ပါသည်!'
                              : '✕ မမှန်သေးပါ — အဖြေမှန်ကို ကြည့်ပါ'}
                          </div>
                        )}
                        {it.answerText && (
                          <div className="jp ruby-text" style={{ fontWeight: 900, fontSize: '14.5px', color: typeof it.isCorrect === 'boolean' ? (it.isCorrect ? 'var(--ok)' : 'var(--bad)') : 'var(--ink)' }}>
                            <RubyText text={it.answerText} reading={it.answerRd} />
                          </div>
                        )}
                        {showMeaning && it.explanation && (
                          <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '3px' }}>{it.explanation}</div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {activeMondai.answerKey && (
                <div className="grammar-subrule">
                  <div className="grammar-subrule-label">Answer Key</div>
                  <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: '12.5px', fontFamily: 'inherit', color: 'var(--ink-secondary)' }}>
                    {activeMondai.answerKey}
                  </pre>
                </div>
              )}

              {activeMondai.template.length > 0 && (
                <div className="grammar-subrule">
                  {activeMondai.template.map((row, rIdx) => (
                    <div key={rIdx} className="grammar-example-row">
                      <div>
                        <div className="jp ruby-text" style={{ fontWeight: 800, fontSize: '15px' }}>
                          <RubyText text={row.jp} reading={row.rd} />
                        </div>
                        {showMeaning && <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{row.my}</div>}
                      </div>
                      <SmallAudioButton text={row.rd || row.jp} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
