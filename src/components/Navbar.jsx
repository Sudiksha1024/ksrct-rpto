
import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const navItems = [
    { name: 'Home', path: '/rpto', end: true },
    { name: 'Training Program', path: '/rpto/training-program' },
    { name: 'Enroll', path: '/rpto/enroll' },
    { name: 'About', path: '/rpto/about' },
    { name: 'Organization Chart', path: '/rpto/organization-chart' },
    { name: 'Student Login', path: '/rpto/student-login' },
    { name: 'News', path: '/rpto/news' },
  ];

  return (
    <nav className="main-nav">
      <div className="container nav-container">
        <ul className="nav-list">
          {navItems.map((item) => (
            <li className="nav-item" key={item.path}>
              <NavLink
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
