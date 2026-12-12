
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-navy-dark)',
        color: '#94a3b8',
        paddingTop: '50px',
        paddingBottom: '20px',
        borderTop: '4px solid var(--color-orange)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '30px',
          marginBottom: '40px',
        }}
      >
        {/* Section 1: RPTO */}
        <div>
          <h3 style={headingStyle}>
            RPTO
          </h3>
          <ul style={listStyle}>
            <li><Link to="/rpto" style={linkStyle}>Home</Link></li>
            <li><Link to="/rpto/about" style={linkStyle}>About RPTO</Link></li>
            <li><Link to="/rpto/training-program" style={linkStyle}>Training Program</Link></li>
            <li><Link to="/rpto/organization-chart" style={linkStyle}>Organization Chart</Link></li>
          </ul>
        </div>

        {/* Section 2: TRAINING */}
        <div>
          <h3 style={headingStyle}>
            TRAINING & ENROLLMENT
          </h3>
          <ul style={listStyle}>
            <li><Link to="/rpto/training-program" style={linkStyle}>Training Details</Link></li>
            <li><Link to="/rpto/enroll" style={linkStyle}>Enroll Now</Link></li>
            <li><Link to="/rpto/student-login" style={linkStyle}>Student Login</Link></li>
            <li><Link to="/rpto/news" style={linkStyle}>News & Updates</Link></li>
          </ul>
        </div>

        {/* Section 3: ORGANISATION */}
        <div>
          <h3 style={headingStyle}>
            ORGANISATION
          </h3>
          <div style={contactStyle}>
            <p><strong>Unit:</strong> 5 TN Air Sqn Tech NCC, Salem</p>
            <p><strong>Organisation:</strong> Remote Pilot Training Organisation</p>
            <p><strong>Institution:</strong> K.S.Rangasamy College of Technology</p>
            <p><strong>Location:</strong> Tiruchengode, Namakkal, Tamil Nadu</p>
          </div>
        </div>

        {/* Section 4: CONTACT */}
        <div>
          <h3 style={headingStyle}>
            CONTACT US
          </h3>
          <div style={contactStyle}>
            <p><strong>RPI:</strong> Details to be confirmed</p>
            <p><strong>Phone:</strong> To be updated</p>
            <p><strong>Email:</strong> airnccksrct@gmail.com</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div
        className="container"
        style={{
          borderTop: '1px solid #334155',
          paddingTop: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          fontSize: '0.825rem',
        }}
      >
        <div>
          © {new Date().getFullYear()} Remote Pilot Training Organisation (RPTO).
        </div>

        <div style={{ color: '#94a3b8' }}>
          5 TN Air Sqn Tech NCC | India's First NCC RPTO
        </div>
      </div>
    </footer>
  );
}

const headingStyle = {
  color: 'var(--color-white)',
  fontSize: '1.1rem',
  marginBottom: '16px',
  borderBottom: '2px solid var(--color-orange)',
  paddingBottom: '6px',
  display: 'inline-block',
};

const listStyle = {
  listStyle: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
};

const linkStyle = {
  color: '#cbd5e1',
};

const contactStyle = {
  fontSize: '0.9rem',
  color: '#e2e8f0',
  lineHeight: 1.6,
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};
