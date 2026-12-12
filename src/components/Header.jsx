import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isAirWingActive = location.pathname.includes('/air-wing');

  return (
    <header>
      {/* Top Dark Header Bar (Reference Match) */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-left">
            <span>K.S.RANGASAMY COLLEGE OF TECHNOLOGY</span>
          </div>

          <div className="top-bar-ticker">
            <span className="badge-new">NEW</span>
            <span style={{ fontSize: '0.8rem' }}>
              Official Air Wing Squadron Cadet Enrollment & Exam Circular
            </span>
          </div>

          <div className="top-bar-socials">
            <a href="#facebook" title="Facebook" aria-label="Facebook">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
            </a>
            <a href="#twitter" title="Twitter" aria-label="Twitter">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z" /></svg>
            </a>
            <a href="#instagram" title="Instagram" aria-label="Instagram">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
            </a>
            <a href="#youtube" title="YouTube" aria-label="YouTube">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
            </a>
            <a href="#linkedin" title="LinkedIn" aria-label="LinkedIn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </a>
            <a href="#whatsapp" title="WhatsApp" aria-label="WhatsApp">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" /></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main White Header Bar (Reference Match) */}
      <div className="main-header">
        <div className="container header-container">
          <Link to="/ncc" className="header-brand">
            <div className="logo-placeholder">
              <span>NCC</span>
              <span style={{ fontSize: '0.45rem', color: '#ff9800' }}>AIRWING</span>
            </div>
            <div className="header-titles">
              <span className="header-title-main">K.S.RANGASAMY COLLEGE OF TECHNOLOGY</span>
              <span className="header-title-sub">
                NATIONAL CADET CORPS (NCC)
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav">
            <ul className="header-nav-list">
              <li className="header-nav-item">
                <Link
                  to="/ncc"
                  className={`header-nav-link ${location.pathname === '/ncc' ? 'active' : ''
                    }`}
                >
                  Home
                </Link>
              </li>
              <li className="header-nav-item">
                <Link
                  to="/ncc/air-wing"
                  className={`header-nav-link air-wing-link ${isAirWingActive ? 'active' : ''
                    }`}
                >
                  NCC Air Wing <span className="dropdown-arrow">▾</span>
                </Link>
              </li>
              <li className="header-nav-item">
                <a href="NCC ARMY WING" className="header-nav-link">
                  NCC ARMY WING <span className="dropdown-arrow">▾</span>
                </a>
              </li>
              <li className="header-nav-item">
                <a href="RPTO" className="header-nav-link">
                  RPTO <span className="dropdown-arrow">▾</span>
                </a>
              </li>

            </ul>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="drawer-overlay"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
          <div className="mobile-nav-drawer open">
            <div className="drawer-header">
              <span className="drawer-title">NCC MENU</span>
              <button
                className="drawer-close"
                onClick={() => setMobileMenuOpen(false)}
              >
                &times;
              </button>
            </div>
            <ul className="mobile-nav-list">
              <li>
                <Link
                  to="/ncc"
                  className={`mobile-nav-link ${location.pathname === '/ncc' ? 'active' : ''
                    }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  NCC Home
                </Link>
              </li>
              <li>
                <Link
                  to="/ncc/air-wing"
                  className={`mobile-nav-link ${isAirWingActive ? 'active' : ''
                    }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  NCC Air Wing
                </Link>
              </li>
              <li>
                <a
                  href="NCC ARMY WING"
                  className="mobile-nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  NCC ARMY WING
                </a>
              </li>
            </ul>
          </div>
        </>
      )}
    </header>
  );
}
