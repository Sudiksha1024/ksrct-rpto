import React from 'react';

export default function SectionHeader({ title, subtitle, badge, center = false }) {
  return (
    <div
      style={{
        marginBottom: '32px',
        textAlign: center ? 'center' : 'left',
      }}
    >
      {badge && <span className="badge badge-navy" style={{ marginBottom: '8px' }}>{badge}</span>}
      <h2
        style={{
          fontSize: '2rem',
          fontWeight: 800,
          color: 'var(--color-navy)',
          letterSpacing: '0.5px',
          margin: '4px 0 8px 0',
          position: 'relative',
          display: 'inline-block',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: '1rem',
            color: 'var(--color-text-muted)',
            maxWidth: center ? '700px' : '100%',
            margin: center ? '0 auto' : '0',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
