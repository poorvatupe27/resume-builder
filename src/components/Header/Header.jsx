import React from 'react';
import './Header.css';

/**
 * Application header with brand logo, title, and Digital Heroes CTA button.
 * Sticky-positioned with glassmorphism background.
 */
const Header = () => {
  return (
    <header className="header">
      <div className="header-inner">
        {/* Brand */}
        <div className="header-brand">
          <div className="header-logo" aria-hidden="true">R</div>
          <div>
            <h1 className="header-title">
              Resume<span>Builder</span>
            </h1>
            <p className="header-subtitle">Free • Professional • Instant PDF</p>
          </div>
        </div>

        {/* Actions */}
        <div className="header-actions">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="digital-heroes-btn"
            id="built-for-digital-heroes"
          >
            <span className="dh-icon" aria-hidden="true">🚀</span>
            <span className="dh-text">Built for Digital Heroes</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
