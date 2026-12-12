import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--color-navy-dark)', color: '#94a3b8', paddingTop: '50px', paddingBottom: '20px', borderTop: '4px solid var(--color-orange)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px', marginBottom: '40px' }}>

        {/* Section 1: NCC */}
        <div>
          <h3 style={{ color: 'var(--color-white)', fontSize: '1.1rem', marginBottom: '16px', borderBottom: '2px solid var(--color-orange)', paddingBottom: '6px', display: 'inline-block' }}>
            NCC
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <Link to="/ncc" style={{ color: '#cbd5e1' }}>NCC Home</Link>
            </li>
            <li>
              <a href="#about" style={{ color: '#cbd5e1' }}>About NCC</a>
            </li>
            <li>
              <a href="#motto" style={{ color: '#cbd5e1' }}>Motto & Aims</a>
            </li>
            <li>
              <a href="#portal" style={{ color: '#cbd5e1' }}>NCC Portal Quick Links</a>
            </li>
          </ul>
        </div>

        {/* Section 2: AIR WING */}
        <div>
          <h3 style={{ color: 'var(--color-white)', fontSize: '1.1rem', marginBottom: '16px', borderBottom: '2px solid var(--color-air-blue)', paddingBottom: '6px', display: 'inline-block' }}>
            AIR WING
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <Link to="/ncc/air-wing" style={{ color: '#cbd5e1' }}>Air Wing Main Portal</Link>
            </li>
            <li>
              <a href="#activities" style={{ color: '#cbd5e1' }}>Air Wing Activities</a>
            </li>
            <li>
              <a href="#drone-training" style={{ color: '#cbd5e1' }}>Drone Training</a>
            </li>
            <li>
              <a href="#gallery" style={{ color: '#cbd5e1' }}>Air Wing Gallery</a>
            </li>
            <li>
              <a href="#achievements" style={{ color: '#cbd5e1' }}>Cadet Achievements</a>
            </li>
          </ul>
        </div>

        {/* Section 3: RESOURCES */}
        <div>
          <h3 style={{ color: 'var(--color-white)', fontSize: '1.1rem', marginBottom: '16px', borderBottom: '2px solid var(--color-orange)', paddingBottom: '6px', display: 'inline-block' }}>
            RESOURCES
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <a href="#nominal-roll" style={{ color: '#cbd5e1' }}>Nominal Roll</a>
            </li>
            <li>
              <a href="#study-materials" style={{ color: '#cbd5e1' }}>Study Materials & Syllabus</a>
            </li>
            <li>
              <a href="#blogger" style={{ color: '#cbd5e1' }}>Blogger / Articles</a>
            </li>
            <li>
              <a href="#resources" style={{ color: '#cbd5e1' }}>Circulars & Notices</a>
            </li>
          </ul>
        </div>

        {/* Section 4: CONTACT */}
        <div>
          <h3 style={{ color: 'var(--color-white)', fontSize: '1.1rem', marginBottom: '16px', borderBottom: '2px solid var(--color-air-blue)', paddingBottom: '6px', display: 'inline-block' }}>
            OFFICIAL CONTACT
          </h3>
          <div style={{ fontSize: '0.9rem', color: '#e2e8f0', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <p><strong>Unit:</strong> 5TN AIR SQUADRON TECH NCC , SALEM </p>
            <p><strong> ASSOCIATE NCC OFFICER :</strong> SQUADRON LEADER VR SADASIVAM</p>
            <p><strong>Location:</strong> K.S.RANGASAMY COLLEGE OF TECHNOLOGY , TIRUCHENGODE , NAMMAKAL</p>
            <p><strong>Phone:</strong> </p>
            <p><strong>Email:</strong>airnccksrct@gmail.com</p>
          </div>
        </div>

      </div>

      {/* Footer Bottom Copyright Bar */}
      <div className="container" style={{ borderTop: '1px solid #334155', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', fontSize: '0.825rem' }}>
        <div>
          © {new Date().getFullYear()} National Cadet Corps (NCC) • Air Wing Unit. Official Student & Unit Portal.
        </div>
        <div style={{ color: '#94a3b8' }}>
          Unity and Discipline • [ADD OFFICIAL INFORMATION]
        </div>
      </div>
    </footer>
  );
}
