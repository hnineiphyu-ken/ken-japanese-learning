import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { MINNA_META } from '../data/topicsData';
import { MINNA_META_N4 } from '../data/topicsDataN4';
import { MINNA } from '../data/wordsData';
import { MINNA_N4 } from '../data/wordsDataN4';
import { useActiveLevel } from '../utils/useActiveLevel';

const COMPLETED_STORAGE_KEY = 'ken_jp_completed_lessons_v1';
const PILOT_PDF_LESSONS = new Set([1, 10]);

export function loadCompletedLessons() {
  try {
    const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(n => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export function toggleCompletedLesson(lessonNum) {
  const current = loadCompletedLessons();
  const next = current.includes(lessonNum)
    ? current.filter(n => n !== lessonNum)
    : [...current, lessonNum].sort((a, b) => a - b);
  try {
    localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export default function LessonsPage({ level: propLevel }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isN4: hookIsN4 } = useActiveLevel();
  const isN4 = propLevel ? propLevel.toLowerCase() === 'n4' : hookIsN4;

  const activeMeta = isN4 ? MINNA_META_N4 : MINNA_META;
  const activeMinna = isN4 ? MINNA_N4 : MINNA;
  const minLesson = isN4 ? 26 : 1;
  const maxLesson = isN4 ? 50 : 25;
  const basePath = isN4 ? '/n4/lessons' : '/n5/lessons';

  const [query, setQuery] = useState('');
  const [completed, setCompleted] = useState(() => loadCompletedLessons());

  // Redirect legacy ?lesson=X links directly into the dedicated Study Room page
  useEffect(() => {
    const qLesson = searchParams.get('lesson');
    if (qLesson && !isNaN(Number(qLesson))) {
      const num = Number(qLesson);
      if (num >= minLesson && num <= maxLesson) {
        navigate(`${basePath}/${num}`, { replace: true });
      }
    }
  }, [searchParams, minLesson, maxLesson, basePath, navigate]);

  const wordsByLesson = useMemo(() => {
    const map = {};
    activeMinna.forEach(w => {
      if (!map[w.l]) map[w.l] = 0;
      map[w.l] += 1;
    });
    return map;
  }, [activeMinna]);

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activeMeta;
    return activeMeta.filter(m =>
      String(m.l).includes(q) ||
      (m.jp && m.jp.toLowerCase().includes(q)) ||
      (m.t && m.t.toLowerCase().includes(q)) ||
      (m.d && m.d.toLowerCase().includes(q))
    );
  }, [query, activeMeta]);

  const completedInLevel = useMemo(
    () => completed.filter(n => n >= minLesson && n <= maxLesson).length,
    [completed, minLesson, maxLesson]
  );

  function handleToggleDone(e, lessonNum) {
    e.preventDefault();
    e.stopPropagation();
    setCompleted(toggleCompletedLesson(lessonNum));
  }

  return (
    <div>
      {/* Clean Hero Header */}
      <div className="hero-card">
        <div className="hero-tag">
          {isN4 ? 'JLPT N4 · 初級 II (Lessons 26–50)' : 'JLPT N5 · 初級 I (Lessons 1–25)'}
        </div>
        <h1 className="hero-title">
          {isN4
            ? 'Minna no Nihongo II — Lesson Directory'
            : 'Minna no Nihongo I — Self-Study Lessons'}
        </h1>
        <p className="hero-desc">
          {isN4
            ? 'Choose a lesson card to open its dedicated 5-step study room (Words, Grammar, Examples, Dialogue & Practice).'
            : 'သင်ခန်းစာတစ်ခုချင်းစီကို နှိပ်ပြီး Step 1 → 5 (စကားလုံး → သဒ္ဒါ → နမူနာ → စကားပြော → လေ့ကျင့်ခန်း) အစဉ်လိုက် ရှင်းရှင်းလင်းလင်း လေ့လာပါ။'}
        </p>
      </div>

      {/* Search & Progress Toolbar */}
      <div className="lesson-dir-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder={`Search Lesson ${minLesson}–${maxLesson} or grammar topic...`}
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{ flex: '1 1 240px', minWidth: 0 }}
        />

        <div className="lesson-dir-progress">
          <div className="lesson-dir-progress-track">
            <div
              className="lesson-dir-progress-fill"
              style={{ width: `${Math.round((completedInLevel / 25) * 100)}%` }}
            />
          </div>
          <span style={{ fontSize: '12.5px', fontWeight: 800, color: 'var(--ink)', whiteSpace: 'nowrap' }}>
            {completedInLevel} / 25 Done
          </span>
        </div>
      </div>

      {/* Clean Responsive 1 / 2 / 3 Column Directory Grid */}
      <div className="lesson-dir-grid">
        {filteredLessons.map(meta => {
          const count = wordsByLesson[meta.l] || 0;
          const isDone = completed.includes(meta.l);
          const isPilotGuide = !isN4 && PILOT_PDF_LESSONS.has(meta.l);

          return (
            <Link
              key={meta.l}
              to={`${basePath}/${meta.l}`}
              className={`lesson-dir-card ${isDone ? 'done' : ''}`}
            >
              <div>
                <div className="lesson-dir-top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <span className="lesson-dir-badge">第{meta.l}課</span>
                    {isPilotGuide && (
                      <span
                        className="word-tag"
                        style={{
                          background: '#fffbeb',
                          color: '#b45309',
                          border: '1px solid #fcd34d',
                          fontWeight: 800
                        }}
                      >
                        PDF Guide ✨
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className={`lesson-done-toggle ${isDone ? 'active' : ''}`}
                    onClick={e => handleToggleDone(e, meta.l)}
                    aria-pressed={isDone}
                  >
                    {isDone ? '✓ Done' : 'Mark Done'}
                  </button>
                </div>

                <div className="lesson-dir-title jp">
                  {meta.t} · {meta.jp}
                </div>
                <div className="lesson-dir-sub">{meta.d}</div>
              </div>

              <div className="lesson-dir-foot">
                <span style={{ color: 'var(--muted)' }}>{count} words · 5 steps</span>
                <span style={{ color: 'var(--primary)' }}>Study →</span>
              </div>
            </Link>
          );
        })}
      </div>

      {filteredLessons.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '32px 20px', marginTop: '12px' }}>
          <p style={{ color: 'var(--muted)', fontWeight: 700, marginBottom: '12px' }}>
            No lessons matched "{query}".
          </p>
          <button type="button" className="btn-primary" onClick={() => setQuery('')}>
            Show All Lessons
          </button>
        </div>
      )}
    </div>
  );
}
