import React, { useState, useRef } from 'react';
import { galleryCategories, galleryData } from '../data/gallery';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [lightboxItem, setLightboxItem] = useState(null);
  const scrollContainerRef = useRef(null);

  const filteredItems = selectedCategory === 'ALL'
    ? galleryData
    : galleryData.filter(item => item.category === selectedCategory);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 340, behavior: 'smooth' });
    }
  };

  return (
    <section id="gallery" className="section section-alt">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 className="golden-heading" style={{ fontSize: '2.2rem', marginBottom: '6px' }}>
            Air Wing Events & Gallery
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
            Explore our amazing cadet events, parade drills, aeromodelling, and flight activities
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="gallery-filters">
          {galleryCategories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Horizontally Rollable Carousel Container (Matching Reference Image 1) */}
        <div style={{ position: 'relative', marginTop: '20px' }}>
          {/* Scroll Left Button */}
          <button
            onClick={scrollLeft}
            aria-label="Scroll Left"
            style={{
              position: 'absolute',
              left: '-16px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#0f172a',
              fontSize: '1.2rem',
            }}
          >
            ‹
          </button>

          {/* Horizontally Rollable Grid Track */}
          <div
            ref={scrollContainerRef}
            style={{
              display: 'flex',
              gap: '20px',
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              padding: '10px 4px 20px 4px',
              scrollbarWidth: 'thin',
            }}
          >
            {filteredItems.map(item => (
              <div
                key={item.id}
                className="gallery-item"
                style={{
                  minWidth: '300px',
                  maxWidth: '300px',
                  flexShrink: 0,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  borderRadius: '8px',
                }}
                onClick={() => setLightboxItem(item)}
              >
                <div className="gallery-placeholder-img" style={{ height: '210px' }}>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                  <div className="placeholder-tag" style={{ marginTop: '8px', fontSize: '0.75rem' }}>
                    {item.placeholder}
                  </div>
                </div>
                <div className="gallery-info" style={{ padding: '14px', textAlign: 'center', backgroundColor: '#ffffff' }}>
                  <div className="gallery-caption" style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a' }}>
                    {item.title}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Right Button */}
          <button
            onClick={scrollRight}
            aria-label="Scroll Right"
            style={{
              position: 'absolute',
              right: '-16px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#0f172a',
              fontSize: '1.2rem',
            }}
          >
            ›
          </button>
        </div>

        {/* Lightbox Modal */}
        {lightboxItem && (
          <div className="lightbox-modal" onClick={() => setLightboxItem(null)}>
            <div className="lightbox-content" onClick={e => e.stopPropagation()}>
              <button className="lightbox-close" onClick={() => setLightboxItem(null)}>
                &times;
              </button>
              <div style={{ backgroundColor: '#0f172a', padding: '40px 20px', textAlign: 'center', color: '#fff' }}>
                <div className="placeholder-box" style={{ backgroundColor: '#1e293b', borderColor: '#3b82f6', color: '#fff', minHeight: '260px' }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                  <div className="placeholder-tag" style={{ marginTop: '12px' }}>
                    {lightboxItem.placeholder}
                  </div>
                </div>
              </div>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h3 style={{ color: 'var(--color-navy)', fontSize: '1.25rem' }}>{lightboxItem.title}</h3>
                  <span className="badge badge-air-blue">{lightboxItem.category}</span>
                </div>
                <p style={{ color: 'var(--color-text)', fontSize: '0.95rem', marginBottom: '8px' }}>
                  {lightboxItem.caption}
                </p>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  Official Event Date: {lightboxItem.date}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
