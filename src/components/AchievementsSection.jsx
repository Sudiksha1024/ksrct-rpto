import React, { useState } from 'react';
import { achievementYears, achievementsData } from '../data/achievements';

export default function AchievementsSection() {
  const [selectedYear, setSelectedYear] = useState('2025-2026');
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  const yearAchievements = achievementsData.filter(a => a.year === selectedYear);

  return (
    <section id="achievements" className="section">
      <div className="container">
        {/* Year Wise Header (Matching Reference Image 5) */}
        <div className="year-wise-wrapper">
          <h2 className="year-wise-title">Year wise</h2>
          <div className="year-tabs-container">
            {achievementYears.map(yr => (
              <button
                key={yr}
                className={`year-tab-btn ${selectedYear === yr ? 'active' : ''}`}
                onClick={() => setSelectedYear(yr)}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>

        {/* Accolades / Achievements Table for Selected Year (Matching Reference Image 5) */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ backgroundColor: '#041836', color: '#ffffff', padding: '14px 20px', fontSize: '1.1rem', fontWeight: 700 }}>
            Details of Accolades & Cadet Achievements ({selectedYear})
          </div>

          <table className="official-table">
            <thead>
              <tr>
                <th style={{ width: '30%' }}>Achievement Title</th>
                <th style={{ width: '55%' }}>Description / Event Highlights</th>
                <th style={{ width: '15%', textAlign: 'center' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {yearAchievements.length > 0 ? (
                yearAchievements.map(ach => (
                  <tr
                    key={ach.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedAchievement(ach)}
                  >
                    <td style={{ fontWeight: 700, color: '#0066cc' }}>
                      {ach.title}
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, color: '#0f172a', marginBottom: '4px' }}>
                        Cadet: {ach.cadet} | Event: {ach.event}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#475569' }}>
                        {ach.shortDesc}
                      </div>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        className="btn btn-navy btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAchievement(ach);
                        }}
                      >
                        VIEW DETAILS →
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', padding: '30px', color: '#64748b' }}>
                    No achievement records uploaded for {selectedYear}.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Achievement Detail Modal (Clicking into achievement shows photo & detailed description) */}
        {selectedAchievement && (
          <div className="lightbox-modal" onClick={() => setSelectedAchievement(null)}>
            <div className="lightbox-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '650px' }}>
              <button className="lightbox-close" onClick={() => setSelectedAchievement(null)}>
                &times;
              </button>

              {/* Photo of Achievement */}
              <div className="placeholder-box" style={{ minHeight: '260px', borderRadius: '0', backgroundColor: '#0f172a', color: '#ffffff', border: 'none' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
                <div className="placeholder-tag" style={{ marginTop: '12px' }}>
                  {selectedAchievement.imagePlaceholder}
                </div>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '6px' }}>
                  Official High-Resolution Award / Certificate Photograph
                </span>
              </div>

              {/* Detailed Description */}
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>

                </div>

                <h3 style={{ color: '#041836', fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>
                  {selectedAchievement.title}
                </h3>

                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0066cc', marginBottom: '14px' }}>
                  Cadet Name: {selectedAchievement.cadet} | Event: {selectedAchievement.event}
                </div>

                <div style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.7, marginBottom: '20px' }}>
                  <strong>Detailed Description:</strong>
                  <p style={{ marginTop: '4px' }}>{selectedAchievement.description}</p>
                </div>

                <button className="btn btn-navy" onClick={() => setSelectedAchievement(null)} style={{ width: '100%' }}>
                  CLOSE ACHIEVEMENT DETAILS
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
