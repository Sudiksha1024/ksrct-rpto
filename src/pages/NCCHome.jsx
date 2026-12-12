import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Hero from '../components/Hero';
import { nccInfo } from '../data/nccData';

export default function NCCHome() {
  return (
    <div>
      <Breadcrumb />

      {/* Hero Section */}
      <Hero
        title={nccInfo.title}
        subtitle={nccInfo.heroSubtitle}
        imagePlaceholder={nccInfo.heroImagePlaceholder}
        isAirWing={false}
      />

      {/* About NCC Section */}
      <section id="about" className="section">
        <div className="container">
          <div style={{ marginBottom: '24px' }}>
            <h2 className="golden-heading">
              National Cadet Corps (NCC) Overview
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7, maxWidth: '900px' }}>
              The National Cadet Corps, initiated by the Ministry of Defence, grooms the youth of the country into disciplined, patriotic, and responsible citizens through structured training, leadership, and national integration.
            </p>
          </div>

          {/* Ribbon / Medal Icon Points List (Matching Reference Image 4) */}
          <ul className="ribbon-list">
            <li className="ribbon-list-item">
              <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
              <span>{nccInfo.about.introduction}</span>
            </li>
            <li className="ribbon-list-item">
              <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
              <span><strong>Core Purpose:</strong> {nccInfo.about.purpose}</span>
            </li>
            <li className="ribbon-list-item">
              <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
              <span><strong>Cadet Training & Leadership:</strong> {nccInfo.about.training}</span>
            </li>
            <li className="ribbon-list-item">
              <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7"></circle>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
              </svg>
              <span><strong>National Integration & Discipline:</strong> {nccInfo.about.nationalIntegration}</span>
            </li>
          </ul>


        </div>
      </section>

      {/* Motto Visual Banner */}
      <section id="motto" className="motto-banner">
        <div className="container">
          <div className="motto-heading">OFFICIAL NCC MOTTO</div>
          <div className="motto-text">UNITY AND DISCIPLINE</div>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '0.95rem', color: '#cbd5e1' }}>
            Uniting cadets across all states, cultures, and backgrounds under one supreme pledge of selfless service and unyielding discipline.
          </p>
        </div>
      </section>

      {/* Aim & Objectives with Golden Heading & Ribbon Icons (Reference Image 4 Match) */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="golden-heading" style={{ textAlign: 'center', marginBottom: '8px' }}>
            Aim & Objectives of NCC
          </h2>
          <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '30px' }}>
            Core character building and leadership parameters instilled in every cadet.
          </p>

          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <ul className="ribbon-list">
              {nccInfo.aimAndObjectives.map((obj, idx) => (
                <li key={idx} className="ribbon-list-item">
                  <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span><strong>{obj.title}:</strong> {obj.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Resources Links */}
      <section id="resources" className="section">
        <div className="container">
          <h2 className="golden-heading" style={{ marginBottom: '16px' }}>
            NCC Resources & Documents
          </h2>

          <div className="card-grid">
            {nccInfo.resources.map((res, idx) => (
              <div key={idx} className="official-card">
                <span className="badge badge-navy" style={{ marginBottom: '8px' }}>{res.category}</span>
                <h3 style={{ fontSize: '1.15rem', color: '#041836', margin: '8px 0' }}>{res.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '16px' }}>{res.description}</p>
                <a href="#study-materials" className="btn btn-outline btn-sm">
                  {res.linkText} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NCC Portal Quick Access */}
      <section id="portal" className="section section-alt">
        <div className="container">
          <h2 className="golden-heading" style={{ textAlign: 'center', marginBottom: '20px' }}>
            NCC Portal Quick Access
          </h2>

          <div className="portal-grid">
            {nccInfo.portalAccess.map((item, idx) => (
              <div key={idx} className="portal-card">
                <div className="portal-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.1rem', color: '#041836' }}>{item.title}</h3>
                <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{item.desc}</p>
                <a href={item.path} className="btn btn-navy btn-sm" style={{ width: '100%' }}>
                  ACCESS PORTAL
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
