import React from 'react';
import './Footer.css';

/**
 * Footer — Gentle, peaceful ending section for Kak Zee's letter.
 */
function Footer() {
  return (
    <footer id="about" className="footer">
      {/* Decorative top divider */}
      <div className="footer__divider">
        <span className="footer__divider-sun">🌅</span>
        <span className="footer__divider-line" />
        <span className="footer__divider-sun">🌅</span>
      </div>

      <div className="footer__content">
        <p className="footer__quote">
          "Every sunset reminds us that even the most quiet, subtle care leaves memories worth cherishing."
        </p>

        <div className="footer__decor">
          <span className="footer__decor-item">🕊️</span>
          <span className="footer__decor-item">🌸</span>
          <span className="footer__decor-item">🕊️</span>
        </div>

        <p className="footer__copyright">
          Dibuat dengan penuh kehangatan &bull; Senja untuk Kak Zee
        </p>
      </div>
    </footer>
  );
}

export default Footer;
