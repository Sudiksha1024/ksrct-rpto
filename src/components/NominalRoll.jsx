import React, { useState } from 'react';
import { nominalRollData, nominalRollYears } from '../data/nominalRoll';

export default function NominalRoll() {
  const [selectedYear, setSelectedYear] = useState('2024-2027');
  const [searchTerm, setSearchTerm] = useState('');
  const [downloadMsg, setDownloadMsg] = useState(false);

  const yearTabs = nominalRollYears.filter(y => y !== 'ALL YEARS');

  const filteredCadets = nominalRollData.filter(cadet => {
    const matchesYear = cadet.year === selectedYear;
    const matchesSearch = cadet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cadet.rank.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cadet.certificate.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesYear && matchesSearch;
  });

  const handleDownloadPDF = () => {
    setDownloadMsg(true);
    setTimeout(() => setDownloadMsg(false), 4000);
    window.print();
  };

  return (
    <section id="nominal-roll" className="section">
      <div className="container">
        {/* Year Wise Selector Section Header (Matching Reference Image 2) */}
        <div className="year-wise-wrapper">
          <h2 className="year-wise-title">Year wise</h2>
          <div className="year-tabs-container">
            {yearTabs.map(yr => (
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

        {/* Nominal Roll Content - Shown when a Year is selected */}
        {selectedYear ? (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', padding: '24px', boxShadow: '0 4px 14px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
              <div>
                <span className="badge badge-navy" style={{ marginBottom: '6px' }}>
                  CADET ROLL ({selectedYear})
                </span>
                <h3 style={{ fontSize: '1.6rem', color: '#041836', fontWeight: 800 }}>
                  AIR WING NOMINAL ROLL - {selectedYear}
                </h3>
              </div>

              {/* Downloadable Nominal Roll Button */}
              <button className="btn btn-navy" onClick={handleDownloadPDF}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                DOWNLOAD NOMINAL ROLL PDF ({selectedYear})
              </button>
            </div>

            {downloadMsg && (
              <div style={{ backgroundColor: '#dcfce7', border: '1px solid #86efac', color: '#166534', padding: '12px 16px', borderRadius: '4px', marginBottom: '16px', fontSize: '0.9rem' }}>
                ✓ Download triggered for {selectedYear} Nominal Roll PDF document.
              </div>
            )}

            {/* Controls Bar */}
            <div className="nominal-controls">
              <div className="search-filter-group">
                <input
                  type="text"
                  className="input-search"
                  placeholder={`Search ${selectedYear} Cadets by Name, Rank, or Certificate...`}
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="cadet-count">
                Total Cadets in {selectedYear}: {filteredCadets.length}
              </div>
            </div>

            {/* Table Responsive Container (Matching Reference Image 3) */}
            <div className="table-responsive">
              <table className="official-table">
                <thead>
                  <tr>
                    <th style={{ width: '80px' }}>S.No</th>
                    <th>Name</th>
                    <th>Rank</th>
                    <th>Certificate</th>
                    <th>Year</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCadets.length > 0 ? (
                    filteredCadets.map((cadet, idx) => (
                      <tr key={idx}>
                        <td style={{ fontWeight: 'bold' }}>{idx + 1}</td>
                        <td style={{ fontWeight: 600, color: '#041836' }}>{cadet.name}</td>
                        <td><span className="badge badge-outline">{cadet.rank}</span></td>
                        <td>{cadet.certificate}</td>
                        <td>{cadet.year}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5">
                        <div className="empty-state">
                          <strong>No cadets match your search query for {selectedYear}.</strong>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="empty-state" style={{ padding: '40px', textAlign: 'center' }}>
            <p>Select an Academic Year above to view and download the Nominal Roll.</p>
          </div>
        )}
      </div>
    </section>
  );
}
