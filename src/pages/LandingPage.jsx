import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const TRACKS = [
  {
    id: 'n5',
    cardClass: 'n5-card',
    pillClass: 'n5-pill',
    statusClass: 'n5-status',
    btnClass: 'n5-btn',
    watermark: '五',
    pill: 'JLPT N5 · 初級 1',
    status: '100% Ready',
    title: 'Minna no Nihongo I',
    subtitle: 'Beginner Foundation · Lessons 1–25',
    desc: 'Master fundamental sentence patterns, Hiragana, Katakana, daily conversations, and 1,523 essential vocabulary words.',
    mobileMeta: ['25 Lessons', '1,523 Vocab', '780 Ruby', 'Native Audio'],
    stats: [
      { value: '25', label: 'Lessons' },
      { value: '1,523', label: 'Kotoba' },
      { value: '780', label: 'Ruby Map' },
      { value: '100%', label: 'Native Audio' },
    ],
    enterTo: '/n5/lessons',
    enterLabel: 'Enter N5 Track',
    quickLinks: [
      { to: '/n5/lessons', label: '課 L1–25' },
      { to: '/n5/kotoba', label: '語 Vocab' },
      { to: '/n5/quiz', label: '問 Quiz' },
      { to: '/n5/hiragana', label: 'あ Kana' },
    ],
  },
  {
    id: 'n4',
    cardClass: 'n4-card',
    pillClass: 'n4-pill',
    statusClass: 'n4-status',
    btnClass: 'n4-btn',
    watermark: '四',
    pill: 'JLPT N4 · 初級 2',
    status: '100% Ready',
    title: 'Minna no Nihongo II',
    subtitle: 'Pre-Intermediate · Lessons 26–50',
    desc: 'Advance into potential verbs, conditionals (〜たら・〜ば), giving & receiving favors, passive, causation, and keigo.',
    mobileMeta: ['25 Lessons', '918 Vocab', 'Grammar Guide', 'Audio'],
    stats: [
      { value: '25', label: 'Lessons' },
      { value: '918', label: 'Kotoba' },
      { value: 'Full', label: 'Coursework' },
      { value: '100%', label: 'Drills & Key' },
    ],
    enterTo: '/n4/lessons',
    enterLabel: 'Enter N4 Track',
    quickLinks: [
      { to: '/n4/lessons', label: '課 L26–50' },
      { to: '/n4/kotoba', label: '語 Vocab' },
      { to: '/n4/quiz', label: '問 Quiz' },
      { to: '/n5/basics', label: '基 Basics' },
    ],
  },
];

const HIGHLIGHTS = [
  {
    icon: '💎',
    title: 'Strict Dataset Isolation',
    desc: 'N5 and N4 vocabulary and lessons never mix or clutter your workspace.',
  },
  {
    icon: '🌸',
    title: 'Authentic Japanese Ruby',
    desc: '780+ Kanji entries rendered with native furigana annotations directly above.',
  },
  {
    icon: '🔊',
    title: 'Native Audio Speech',
    desc: 'Instant Web Speech API pronunciation for all vocabulary and quiz sentences.',
  },
];

export default function LandingPage() {
  const [showHighlightsMobile, setShowHighlightsMobile] = useState(false);

  return (
    <div className="landing-page-container">
      {/* Compact Hero Banner */}
      <section className="portal-hero">
        <span className="portal-kanji-tag">日本語学習ポータル · JLPT TRACKS</span>
        <h1 className="portal-title">Master Japanese with Clarity &amp; Purpose</h1>
        <p className="portal-desc">
          Choose your target JLPT level to enter your dedicated coursework, vocabulary lexicon, and interactive drills with authentic furigana and native audio.
        </p>
      </section>

      {/* Track Selection Section */}
      <section className="portal-tracks-section">
        <div className="portal-section-header">
          <span className="section-title-label">Select Your Learning Track (コースを選択)</span>
        </div>

        <div className="portal-tracks-grid">
          {TRACKS.map(track => (
            <div key={track.id} className={`portal-track-card ${track.cardClass}`}>
              <div className="portal-watermark" aria-hidden="true">{track.watermark}</div>
              <div className="card-header-row">
                <div className={`track-level-pill ${track.pillClass}`}>{track.pill}</div>
                <span className={`track-status-badge ${track.statusClass}`}>{track.status}</span>
              </div>

              <h2 className="track-card-title">{track.title}</h2>
              <div className="track-card-subtitle">{track.subtitle}</div>
              <p className="track-card-desc">{track.desc}</p>

              {/* Mobile Compact Meta Line */}
              <div className="track-mobile-meta" aria-label={`${track.title} highlights`}>
                {track.mobileMeta.map(meta => (
                  <span key={meta} className="track-meta-chip">{meta}</span>
                ))}
              </div>

              {/* Desktop / Tablet 4-Column Stats */}
              <div className="track-stats-grid">
                {track.stats.map(stat => (
                  <div key={stat.label} className="stat-box">
                    <span className="stat-number">{stat.value}</span>
                    <span className="stat-caption">{stat.label}</span>
                  </div>
                ))}
              </div>

              <Link to={track.enterTo} className={`portal-enter-btn ${track.btnClass}`}>
                <span>{track.enterLabel}</span>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>

              <div className="track-quick-links">
                {track.quickLinks.map(ql => (
                  <Link key={ql.to} to={ql.to} className="quick-chip">{ql.label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Future Expansion Roadmap Strip */}
        <div className="portal-roadmap-card">
          <div className="roadmap-left">
            <span className="roadmap-pill">JLPT N3 · N2 · N1</span>
            <div>
              <h3 className="roadmap-title">Intermediate &amp; Advanced Tracks</h3>
              <p className="roadmap-sub">Chukyu Coursework, Authentic Reading &amp; Advanced Grammar Roadmap</p>
            </div>
          </div>
          <span className="roadmap-badge">Upcoming</span>
        </div>
      </section>

      {/* Mobile Toggle for Highlights */}
      <div className="portal-highlights-toggle-row">
        <button
          type="button"
          className="portal-highlights-toggle-btn"
          aria-expanded={showHighlightsMobile}
          onClick={() => setShowHighlightsMobile(prev => !prev)}
        >
          <span>Portal Features · Isolated Tracks, Ruby &amp; Audio</span>
          <span>{showHighlightsMobile ? '▴' : '▾'}</span>
        </button>
      </div>

      {/* Architecture Highlights Strip */}
      <section className={`portal-highlights-strip ${showHighlightsMobile ? 'mobile-open' : ''}`}>
        {HIGHLIGHTS.map(h => (
          <div key={h.title} className="highlight-item">
            <div className="highlight-icon" aria-hidden="true">{h.icon}</div>
            <div className="highlight-text">
              <strong>{h.title}</strong>
              <span>{h.desc}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

