import React from 'react';
import { Link } from 'react-router-dom';

export default function BlogCard({ post }) {
  return (
    <div
      className="blog-card"
      style={{
        minWidth: '320px',
        maxWidth: '320px',
        flexShrink: 0,
        boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
        borderRadius: '8px',
        backgroundColor: '#ffffff',
      }}
    >
      <div className="blog-img-placeholder">
        <div style={{ textAlign: 'center', padding: '16px' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10l5 5v11a2 2 0 0 1-2 2z"></path>
            <polyline points="14 3 14 8 19 8"></polyline>
          </svg>
          <div className="placeholder-tag" style={{ marginTop: '8px', fontSize: '0.75rem' }}>
            {post.imagePlaceholder}
          </div>
        </div>
      </div>
      <div className="blog-card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="badge badge-orange">{post.category}</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{post.date}</span>
        </div>
        <h3 className="blog-title">{post.title}</h3>
        <p className="blog-desc">{post.shortDesc}</p>
        <Link to={`/ncc/blog/${post.slug}`} className="btn btn-air-blue btn-sm" style={{ alignSelf: 'flex-start' }}>
          READ MORE →
        </Link>
      </div>
    </div>
  );
}
