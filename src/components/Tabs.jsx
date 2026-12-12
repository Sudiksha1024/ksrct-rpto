import React, { useState } from 'react';
import { activitiesData } from '../data/activities';

export default function Tabs() {
  const tabs = activitiesData.aeromodelling.tabs;
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);

  const activeTab = tabs.find(tab => tab.id === activeTabId) || tabs[0];

  return (
    <div className="aeromodelling-container">
      {/* Aeromodelling Rollable / Selectable Tab Bar */}
      <div className="year-wise-wrapper" style={{ marginBottom: '20px' }}>
        <div className="year-tabs-container" style={{ gap: '10px' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`year-tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTabId(tab.id)}
              style={{
                padding: '10px 20px',
                borderRadius: '6px',
                fontSize: '0.9rem',
              }}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active Tab Panel Content */}
      <div className="tab-content-panel" style={{ padding: '10px 0 0 0' }}>
        <div className="aeromodelling-detail">
          <div className="aeromodelling-text">
            <span className="badge badge-navy" style={{ marginBottom: '8px' }}>
              AEROMODELLING DISCIPLINE
            </span>
            <h3 style={{ fontSize: '1.6rem', color: '#041836', fontWeight: 800, marginBottom: '8px' }}>
              {activeTab.title}
            </h3>
            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '16px' }}>
              {activeTab.description}
            </p>
            
            <h4 style={{ fontSize: '0.95rem', color: '#041836', marginTop: '16px', marginBottom: '8px', fontWeight: 700 }}>
              Key Technical & Operational Aspects:
            </h4>
            <ul className="ribbon-list" style={{ gap: '8px' }}>
              {activeTab.features.map((feature, idx) => (
                <li key={idx} className="ribbon-list-item" style={{ fontSize: '0.9rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="placeholder-box" style={{ minHeight: '260px', backgroundColor: '#f8fafc' }}>
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.7 5.2c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z"></path>
            </svg>
            <div className="placeholder-tag" style={{ marginTop: '12px' }}>
              {activeTab.imagePlaceholder}
            </div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '6px' }}>
              High-resolution photo to be inserted by unit admin
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
