import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { blogPostsData } from '../data/blogPosts';

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const post = blogPostsData.find(p => p.slug === slug) || blogPostsData[0];
  const relatedPosts = blogPostsData.filter(p => p.slug !== post.slug).slice(0, 3);

  const customTrail = [
    { label: 'Home', path: '/ncc' },
    { label: 'NCC', path: '/ncc' },
    { label: 'Air Wing', path: '/ncc/air-wing' },
    { label: post.title, path: `/ncc/blog/${post.slug}` }
  ];

  return (
    <div>
      <Breadcrumb customTrail={customTrail} />

      <article className="section">
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <button
            onClick={() => navigate('/ncc/air-wing#blogger')}
            className="btn btn-outline btn-sm"
            style={{ marginBottom: '20px' }}
          >
            ← BACK TO BLOGGER
          </button>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
            <span className="badge badge-orange">{post.category}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              Official Date: {post.date}
            </span>
          </div>

          <h1 style={{ fontSize: '2.5rem', color: 'var(--color-navy)', fontWeight: 800, lineHeight: 1.2, marginBottom: '16px' }}>
            {post.title}
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '24px', fontStyle: 'italic' }}>
            {post.shortDesc}
          </p>

          {/* Hero Image Placeholder */}
          <div className="placeholder-box" style={{ minHeight: '320px', marginBottom: '32px', backgroundColor: '#f1f5f9' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10l5 5v11a2 2 0 0 1-2 2z"></path>
              <polyline points="14 3 14 8 19 8"></polyline>
            </svg>
            <div className="placeholder-tag" style={{ marginTop: '12px' }}>
              {post.imagePlaceholder}
            </div>
            <span style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '6px' }}>
              Official High-Resolution Article Photo to be Uploaded by Author
            </span>
          </div>

          {/* Article HTML Content */}
          <div
            style={{ fontSize: '1.05rem', lineHeight: 1.8, color: '#334155' }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid var(--color-border)' }}>
            <div style={{ backgroundColor: 'var(--color-light-gray)', padding: '16px', borderRadius: '4px', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              📌 <strong>Notice on Institutional Articles:</strong> This blog article is an editable cadet/unit report template. Official events and cadet entries are updated following verification by Unit Commanding Officers.
            </div>
          </div>

          {/* Related Articles */}
          <div style={{ marginTop: '50px' }}>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--color-navy)', fontWeight: 700, marginBottom: '20px' }}>
              RELATED AIR WING POSTS
            </h3>
            <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
              {relatedPosts.map(rel => (
                <div key={rel.slug} className="official-card">
                  <span className="badge badge-navy" style={{ fontSize: '0.7rem', marginBottom: '6px' }}>{rel.category}</span>
                  <h4 style={{ fontSize: '1rem', color: 'var(--color-navy)', margin: '4px 0 8px 0' }}>{rel.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '12px' }}>{rel.shortDesc.slice(0, 80)}...</p>
                  <Link to={`/ncc/blog/${rel.slug}`} className="btn btn-air-blue btn-sm">
                    READ ARTICLE →
                  </Link>
                </div>
              ))}
            </div>
          </div>

        </div>
      </article>
    </div>
  );
}
