
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const collegeLinks = [
    'Home',
    'About',
    'Academics',
    'Accreditation',
    'Life@KSRCT',
    'Admission',
    'EmpowerU',
    'Innovation & Startups',
    'Research',
    'Collaboration',
    'Outreach',
    'Alumni',
  ];

  return (
    <header className="ksrct-header">

      {/* TOP INFORMATION BAR */}
      <div className="ksrct-topbar">
        <div className="ksrct-topbar-inner">

          <div className="ksrct-tnea">
            TNEA Code: <strong>2607</strong>
          </div>

          <div className="ksrct-announcement">
            <span className="ksrct-new">NEW</span>
            <span>
              KSRCT – NTTM Tender Date extended upto 29.12.2026.
            </span>
          </div>

          <div className="ksrct-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">♥</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>

        </div>
      </div>

      {/* MAIN COLLEGE HEADER */}
      <div className="ksrct-main-header">
        <div className="ksrct-header-inner">

            <Link to="/rpto" className="ksrct-brand">
  <img
    src="/ksrct-logo.png"
    alt="K.S. Rangasamy College of Technology"
    className="ksrct-logo"
  />
</Link>

          {/* DESKTOP COLLEGE NAVIGATION */}
          <nav className="ksrct-desktop-nav">
            <ul>
              {collegeLinks.map((item) => (
                <li key={item}>
                  <a href="#">
                    {item}
                    {item !== 'Home' && (
                      <span className="ksrct-dropdown-arrow">⌄</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            className="ksrct-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle college navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>

        </div>
      </div>

      {/* MOBILE COLLEGE NAVIGATION */}
      {mobileMenuOpen && (
        <nav className="ksrct-mobile-nav">
          {collegeLinks.map((item) => (
            <a
              href="#"
              key={item}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
      )}

    </header>
  );
}
