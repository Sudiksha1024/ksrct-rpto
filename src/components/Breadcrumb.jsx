import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Breadcrumb({ customTrail }) {
  const location = useLocation();

  let trail = [
    { label: 'Home', path: '/ncc' },
    { label: 'NCC', path: '/ncc' }
  ];

  if (customTrail) {
    trail = customTrail;
  } else if (location.pathname.includes('/air-wing')) {
    trail = [
      { label: 'Home', path: '/ncc' },
      { label: 'NCC', path: '/ncc' },
      { label: 'Air Wing', path: '/ncc/air-wing' }
    ];
  } else if (location.pathname.includes('/blog/')) {
    trail = [
      { label: 'Home', path: '/ncc' },
      { label: 'NCC', path: '/ncc' },
      { label: 'Air Wing', path: '/ncc/air-wing' },
      { label: 'Blog Article', path: location.pathname }
    ];
  }

  return (
    <nav className="breadcrumb-section" aria-label="Breadcrumb">
      <div className="container">
        <ol className="breadcrumb-list">
          {trail.map((item, idx) => {
            const isLast = idx === trail.length - 1;
            return (
              <li
                key={idx}
                className={`breadcrumb-item ${isLast ? 'active' : ''}`}
              >
                {!isLast ? (
                  <>
                    <Link to={item.path}>{item.label}</Link>
                    <span className="breadcrumb-separator">/</span>
                  </>
                ) : (
                  <span>{item.label}</span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
