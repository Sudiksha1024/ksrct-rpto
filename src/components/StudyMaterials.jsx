import React, { useState } from 'react';
import { studyMaterialsData, studyMaterialCategories, studyMaterialYears } from '../data/studyMaterials';

export default function StudyMaterials() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL CATEGORIES');
  const [selectedYear, setSelectedYear] = useState('ALL YEARS');
  const [activeDownload, setActiveDownload] = useState(null);

  const filteredMaterials = studyMaterialsData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'ALL CATEGORIES' || item.category === selectedCategory;
    const matchesYear = selectedYear === 'ALL YEARS' || item.year === selectedYear;

    return matchesSearch && matchesCategory && matchesYear;
  });

  const handleDownload = (material) => {
    setActiveDownload(material.title);
    setTimeout(() => setActiveDownload(null), 3500);
  };

  return (
    <section id="study-materials" className="section section-alt">
      <div className="container">
        <div style={{ marginBottom: '24px' }}>
          <h2 className="golden-heading" style={{ fontSize: '2.2rem', marginBottom: '6px' }}>
            STUDY MATERIALS & SYLLABUS
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            Official examination syllabus, drill manuals, aviation theory, aeromodelling guides, and drone safety documents.
          </p>
        </div>

        {activeDownload && (
          <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', color: '#1e40af', padding: '12px 16px', borderRadius: '4px', marginBottom: '16px', fontSize: '0.9rem' }}>
            ✓ Simulated download triggered for document: <strong>{activeDownload}</strong>. High-resolution PDF file ready for cadet reference.
          </div>
        )}

        {/* Controls Bar */}
        <div className="nominal-controls">
          <div className="search-filter-group">
            <input
              type="text"
              className="input-search"
              placeholder="Search study material by title or category..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            <select
              className="select-filter"
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
            >
              {studyMaterialCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              className="select-filter"
              value={selectedYear}
              onChange={e => setSelectedYear(e.target.value)}
            >
              {studyMaterialYears.map(yr => (
                <option key={yr} value={yr}>{yr}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table Responsive Container (File column removed as requested) */}
        <div className="table-responsive">
          <table className="official-table">
            <thead>
              <tr>
                <th>Material</th>
                <th>Category</th>

                <th style={{ width: '160px', textAlign: 'center' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredMaterials.length > 0 ? (
                filteredMaterials.map(mat => (
                  <tr key={mat.id}>
                    <td style={{ fontWeight: 700, color: '#041836' }}>{mat.title}</td>
                    <td><span className="badge badge-navy">{mat.category}</span></td>
                    <td>{mat.date}</td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        className="btn btn-air-blue btn-sm"
                        onClick={() => handleDownload(mat)}
                      >
                        DOWNLOAD PDF
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">
                    <div className="empty-state">
                      <strong>No study materials match your search filter.</strong>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
