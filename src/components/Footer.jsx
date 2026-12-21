import React from 'react';
import { ANDROID_APK_URL } from '../utils/appRelease';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-badge">JLPT N5 · 初級</div>
        <div className="footer-powered">
          <span>Developed by</span>
          <strong className="author-name">Ken Nebula</strong>
        </div>
        <p className="footer-sub">
          Japanese Self-Study Platform &bull; JLPT N5 &bull; Minna no Nihongo Syllabus
        </p>
        <div className="footer-download-row">
          <a
            href={ANDROID_APK_URL}
            rel="noopener noreferrer"
            className="footer-download-link"
          >
            Download App (Android APK)
          </a>
        </div>
      </div>
    </footer>
  );
}
