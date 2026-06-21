import React from 'react';
import './Footer.css';

/**
 * Application footer with creator credits and Digital Heroes CTA.
 *
 * @param {object} props
 * @param {string} props.creatorName - Creator's full name
 * @param {string} props.creatorEmail - Creator's email address
 */
const Footer = ({ creatorName, creatorEmail }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Creator Credits */}
        <div className="footer-creator">
          <p className="footer-creator-label">Created by</p>
          <p className="footer-creator-name">{creatorName}</p>
          <a
            href={`mailto:${creatorEmail}`}
            className="footer-creator-email"
          >
            {creatorEmail}
          </a>
        </div>

        <div className="footer-divider" aria-hidden="true" />

        {/* Bottom Row */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {currentYear} Resume Builder. All rights reserved.
          </p>

          {/* Digital Heroes Button */}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-dh-btn"
            id="built-for-digital-heroes-footer"
          >
            <span className="dh-icon" aria-hidden="true">⚡</span>
            Built for Digital Heroes
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
