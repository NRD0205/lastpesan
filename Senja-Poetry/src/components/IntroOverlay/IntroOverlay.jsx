import React from 'react';
import './IntroOverlay.css';

/**
 * IntroOverlay — Warm sunset entrance modal for Kak Zee's letter.
 */
function IntroOverlay({ onEnter, isActive }) {
  return (
    <div className={`intro-overlay ${!isActive ? 'intro-overlay--hidden' : ''}`}>
      <div className="intro-card">
        <div className="intro-card__glow" />

        <button className="intro-button" onClick={onEnter} aria-label="Buka pesan untuk Kak Zee">
          <div className="intro-icon-wrapper">
            <span className="intro-sun-icon">🌅</span>
            <span className="icon-pulse-ring" />
          </div>
        </button>

        <h2 className="intro-title">Surat untuk Kak Zee</h2>
        <p className="intro-subtitle">Sebuah pesan hangat di bawah cahaya emas senja...</p>
        <span className="intro-prompt">Ketuk matahari untuk membaca</span>
      </div>
    </div>
  );
}

export default IntroOverlay;
