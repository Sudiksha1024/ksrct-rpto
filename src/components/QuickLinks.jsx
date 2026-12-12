import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function QuickLinks() {
  const [open, setOpen] = useState(false);

  return (
    <div className="quick-links-widget">
      {open && (
        <div className="quick-links-menu">
          <div style={{ backgroundColor: 'var(--color-navy)', color: '#fff', padding: '8px 12px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.5px' }}>
            QUICK PORTAL NAVIGATION
          </div>
          <Link to="/ncc" onClick={() => setOpen(false)}>
            📌 NCC Home
          </Link>
          <Link to="/ncc/air-wing" onClick={() => setOpen(false)}>
            ✈ Air Wing Main
          </Link>
          <a href="#nominal-roll" onClick={() => setOpen(false)}>
            📋 Nominal Roll
          </a>
          <a href="#study-materials" onClick={() => setOpen(false)}>
            📚 Study Materials
          </a>
          <a href="#blogger" onClick={() => setOpen(false)}>
            📰 Blogger / News
          </a>
        </div>
      )}
      <button
        className="quick-links-toggle"
        onClick={() => setOpen(!open)}
        title="Quick Access Portal Navigation"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        QUICK LINKS
      </button>
    </div>
  );
}
