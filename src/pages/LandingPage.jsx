import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ANDROID_APK_URL, ANDROID_APK_VERSION } from '../utils/appRelease';
import RubyText from '../utils/RubyText';

const TRACKS = [
  {
    id: 'n5',
    cardClass: 'n5-card',
    pillClass: 'n5-pill',
    statusClass: 'n5-status',
    btnClass: 'n5-btn',
    watermark: '五',
    pill: 'JLPT N5 · 初級 1',
    status: 'Ready',
    title: 'Minna no Nihongo I',
    subtitle: 'အခြေခံအဆင့် · Lessons 1–25',
    desc: 'ဂျပန်စာ သုညမှ စတင်လေ့လာသူများအတွက် — ဟိရဂန/ခတခန၊ နေ့စဉ်သုံး စကားပြော၊ အခြေခံ သဒ္ဒါ နှင့် မရှိမဖြစ် ဝေါဟာရ ၁,၅၂၃ လုံး။',
    mobileMeta: ['25 Lessons', '1,523 Vocab', 'Kana & Audio'],
    stats: [
      { value: '25', label: 'Lessons' },
      { value: '1,523', label: 'Vocab' },
      { value: 'Audio', label: 'Kana & Quiz' },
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
    status: 'Ready',
    title: 'Minna no Nihongo II',
    subtitle: 'အခြေခံတတ်ပြီးသူများ · Lessons 26–50',
    desc: 'N5 ပြီးသူများအတွက် နောက်တစ်ဆင့် — လုပ်နိုင်စွမ်းပြဝါကျ၊ အခြေအနေပြ (~たら・~ば)၊ အပေးအယူ နှင့် ယဉ်ကျေးမှုအသုံး (Keigo) များ။',
    mobileMeta: ['25 Lessons', '918 Vocab', 'Quiz & Audio'],
    stats: [
      { value: '25', label: 'Lessons' },
      { value: '918', label: 'Vocab' },
      { value: 'Audio', label: 'Drills & Quiz' },
    ],
    enterTo: '/n4/lessons',
    enterLabel: 'Enter N4 Track',
    quickLinks: [
      { to: '/n4/lessons', label: '課 L26–50' },
      { to: '/n4/kotoba', label: '語 Vocab' },
      { to: '/n4/quiz', label: '問 Quiz' },
    ],
  },
];

const HIGHLIGHTS = [
  {
    icon: '📚',
    title: 'N5 နှင့် N4 သီးသန့်ခွဲထားခြင်း',
    desc: 'သင်ခန်းစာနှင့် ဝေါဟာရများ မရောထွေးဘဲ အဆင့်အလိုက် စနစ်တကျ လေ့လာနိုင်ပါတယ်။',
  },
  {
    icon: 'あ',
    title: 'Kanji ဖတ်ရလွယ်သော Furigana',
    desc: 'ခန်းဂျိစာလုံးများအပေါ်တွင် ဖတ်ရမည့် ဟိရဂန (Furigana) ကို အလွယ်တကူ ကြည့်ရှုနိုင်ပါတယ်။',
  },
  {
    icon: '🔊',
    title: 'အသံထွက်နှင့် လေ့ကျင့်ခန်းများ',
    desc: 'ဝေါဟာရနှင့် စာကြောင်းများကို အသံထွက်နားထောင်ပြီး Quiz / 練習 များဖြင့် စစ်ဆေးနိုင်ပါတယ်။',
  },
];

export default function LandingPage() {
  const [showHighlightsMobile, setShowHighlightsMobile] = useState(false);

  return (
    <div className="landing-page-container">
      {/* Compact Hero Banner */}
      <section className="portal-hero">
        <span className="portal-kanji-tag"><RubyText text="日本語学習" className="ruby-compact" />ポータル · JLPT TRACKS</span>
        <h1 className="portal-title">Master Japanese Step by Step</h1>
        <p className="portal-desc">
          မိမိလေ့လာလိုသော JLPT အဆင့်ကို ရွေးချယ်ပြီး သင်ခန်းစာ၊ ဝေါဟာရ၊ အသံထွက် နှင့် လေ့ကျင့်ခန်းများကို အစဉ်လိုက် Self-Study လုပ်နိုင်ပါတယ်။
        </p>
      </section>

      {/* Track Selection Section */}
      <section className="portal-tracks-section">
        <div className="portal-section-header">
          <span className="section-title-label">သင်ယူမည့်အဆင့် ရွေးချယ်ပါ (Select Track)</span>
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
                  <Link key={ql.to} to={ql.to} className="quick-chip"><RubyText text={ql.label} className="ruby-compact" /></Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Kotoba Battle Featured Game Strip */}
        <div className="portal-game-card">
          <div className="portal-game-left">
            <div className="portal-game-avatar" aria-hidden="true">
              <img
                src="/kotoba-battle/assets/characters/nebby-front.webp"
                alt=""
                width="44"
                height="44"
                loading="lazy"
              />
            </div>
            <div className="portal-game-copy">
              <div className="portal-game-badge-row">
                <span className="portal-game-pill">N5 KOTOBA GAME · 25 PLANETS</span>
                <span className="portal-game-status">Playable</span>
              </div>
              <h3 className="portal-game-title">Kotoba Battle · Space Odyssey</h3>
              <p className="portal-game-sub">
                Nebby နဲ့အတူ ဂြိုဟ် ၂၅ ခုကို ဖြတ်ကျော်ပြီး N5 ဝေါဟာရများကို Game ကစားရင်း အလွတ်ကျက်မယ်။
              </p>
            </div>
          </div>
          <a href="/kotoba-battle/" className="portal-game-btn">
            <span>Play Kotoba Battle</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          </a>
        </div>

        {/* Future Expansion Roadmap Strip */}
        <div className="portal-roadmap-card">
          <div className="roadmap-left">
            <span className="roadmap-pill">JLPT N3 · N2 · N1</span>
            <div>
              <h3 className="roadmap-title">Intermediate &amp; Advanced Tracks</h3>
              <p className="roadmap-sub">အလယ်အလတ်နှင့် အဆင့်မြင့် သင်ခန်းစာများ ထပ်မံဖြည့်သွင်းပေးသွားပါမည်။</p>
            </div>
          </div>
          <span className="roadmap-badge">Upcoming</span>
        </div>

        {/* Android Mobile App Download Strip */}
        <div className="portal-app-download-card">
          <div className="portal-download-left">
            <span className="portal-download-pill">ANDROID APK · {ANDROID_APK_VERSION}</span>
            <div>
              <h3 className="roadmap-title">Ken Japanese Learning App</h3>
              <p className="roadmap-sub">ဖုန်းထဲတွင် Offline အသုံးပြုနိုင်ရန် Android APK ကို တိုက်ရိုက်ဒေါင်းလုဒ်ဆွဲနိုင်ပါတယ်။</p>
            </div>
          </div>
          <a
            href={ANDROID_APK_URL}
            rel="noopener noreferrer"
            className="portal-download-btn"
          >
            <span>Download App</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>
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
          <span>အသုံးပြုနိုင်သော Features များ ကြည့်ရန်</span>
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

