import React, { useState } from 'react';
import './common.css';

/**
 * Collapsible section wrapper with icon and title.
 * Used to organize form sections into an accordion-like layout.
 *
 * @param {object} props
 * @param {string} props.title - Section heading text
 * @param {string} [props.icon] - Emoji/icon for the section
 * @param {React.ReactNode} props.children - Section content
 * @param {boolean} [props.defaultOpen=true] - Start expanded
 */
const SectionWrapper = ({ title, icon, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="section-wrapper">
      <div
        className="section-header"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen(!isOpen);
          }
        }}
      >
        <div className="section-header-left">
          {icon && <div className="section-icon">{icon}</div>}
          <h3 className="section-title">{title}</h3>
        </div>
        <div className={`section-chevron ${isOpen ? 'open' : ''}`}>
          ▼
        </div>
      </div>
      <div className={`section-content ${isOpen ? '' : 'collapsed'}`}>
        {children}
      </div>
    </div>
  );
};

export default SectionWrapper;
