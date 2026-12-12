import React, { useState, useRef } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Hero from '../components/Hero';
import Tabs from '../components/Tabs';
import Gallery from '../components/Gallery';
import NominalRoll from '../components/NominalRoll';
import AchievementsSection from '../components/AchievementsSection';
import BlogCard from '../components/BlogCard';
import StudyMaterials from '../components/StudyMaterials';
import { airWingInfo } from '../data/airWingData';
import { activitiesData } from '../data/activities';
import { blogPostsData } from '../data/blogPosts';

export default function AirWing() {
  const [simModal, setSimModal] = useState(false);
  const [flightModal, setFlightModal] = useState(false);
  const blogScrollRef = useRef(null);

  const scrollBlogLeft = () => {
    if (blogScrollRef.current) {
      blogScrollRef.current.scrollBy({ left: -360, behavior: 'smooth' });
    }
  };

  const scrollBlogRight = () => {
    if (blogScrollRef.current) {
      blogScrollRef.current.scrollBy({ left: 360, behavior: 'smooth' });
    }
  };

  return (
    <div>
      <Breadcrumb />

      {/* Hero Section */}
      <Hero
        title={airWingInfo.title}
        subtitle={airWingInfo.heroSubtitle}
        imagePlaceholder={airWingInfo.heroImagePlaceholder}
        isAirWing={true}
      />

      {/* About Air Wing Section */}
      <section id="about" className="section">
        <div className="container">
          <div style={{ marginBottom: '24px' }}>
            <h2 className="golden-heading">
              About NCC Air Wing Squadron
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7, maxWidth: '900px' }}>
              Providing cadets with military aviation exposure, flight simulator training, aeromodelling, and UAV operations alongside core NCC discipline.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', alignItems: 'start' }} className="responsive-about-grid">
            {/* Ribbon List Points Format */}
            <ul className="ribbon-list">
              <li className="ribbon-list-item">
                <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
                <span>{airWingInfo.about.introduction}</span>
              </li>
              <li className="ribbon-list-item">
                <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
                <span><strong>Aviation Training:</strong> {airWingInfo.about.airWingTraining}</span>
              </li>
              <li className="ribbon-list-item">
                <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
                <span><strong>Flight Exposure:</strong> {airWingInfo.about.aviationExposure}</span>
              </li>
              <li className="ribbon-list-item">
                <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="7"></circle>
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                </svg>
                <span><strong>Technical Learning:</strong> {airWingInfo.about.technicalLearning}</span>
              </li>
            </ul>

            {/* Official Information Box */}
            <div className="official-card" style={{ backgroundColor: '#f8fafc', borderLeft: '4px solid #041836' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#041836', marginBottom: '16px', borderBottom: '2px solid #e07b00', paddingBottom: '6px' }}>
                AIR WING UNIT DETAILS
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
                <div>
                  <div className="info-label">Coordinator</div>
                  <div className="info-value">{airWingInfo.officialUnitInfo.coordinator}</div>
                </div>
                <div>
                  <div className="info-label">Unit Squadron</div>
                  <div className="info-value">{airWingInfo.officialUnitInfo.unit}</div>
                </div>
                <div>
                  <div className="info-label">Base Location</div>
                  <div className="info-value">{airWingInfo.officialUnitInfo.location}</div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Aim & Objectives */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="golden-heading" style={{ textAlign: 'center', marginBottom: '8px' }}>
            Air Wing Aims & Objectives
          </h2>
          <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '30px' }}>
            Core operational, technical, and aviation milestones for Air Wing Cadets.
          </p>

          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <ul className="ribbon-list">
              {airWingInfo.aimAndObjectives.map((obj, idx) => (
                <li key={idx} className="ribbon-list-item">
                  <svg className="ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span><strong>{obj.title}:</strong> {obj.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Achievements Section - Year Wise & Clickable Details */}
      <AchievementsSection />

      {/* Activities Section */}
      <section id="activities" className="section section-alt">
        <div className="container">
          <h2 className="golden-heading" style={{ marginBottom: '20px' }}>
            Air Wing Operational Training & Activities
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px' }} className="responsive-about-grid">
            {/* Drill Card */}
            <div className="official-card" style={{ borderLeft: '4px solid #041836' }}>

              <h3 style={{ color: '#041836', fontSize: '1.25rem', marginBottom: '8px' }}>
                {activitiesData.drill.title}
              </h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '12px' }}>{activitiesData.drill.description}</p>
              <ul className="ribbon-list" style={{ gap: '8px' }}>
                {activitiesData.drill.highlights.map((h, i) => (
                  <li key={i} className="ribbon-list-item" style={{ fontSize: '0.85rem' }}>
                    <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="7"></circle>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                    </svg>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Firing Card */}
            <div className="official-card" style={{ borderLeft: '4px solid #e07b00' }}>

              <h3 style={{ color: '#041836', fontSize: '1.25rem', marginBottom: '8px' }}>
                {activitiesData.firing.title}
              </h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '10px' }}>{activitiesData.firing.description}</p>
              <div style={{ backgroundColor: '#fffbe6', border: '1px solid #ffe58f', padding: '8px 12px', borderRadius: '4px', fontSize: '0.8rem', color: '#873800', marginBottom: '10px' }}>
                ⚠️ {activitiesData.firing.disclaimer}
              </div>
              <ul className="ribbon-list" style={{ gap: '8px' }}>
                {activitiesData.firing.rules.map((r, i) => (
                  <li key={i} className="ribbon-list-item" style={{ fontSize: '0.85rem' }}>
                    <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="8" r="7"></circle>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                    </svg>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Aeromodelling Technical Disciplines Tabs */}
          <div style={{ marginTop: '30px' }}>
            <h3 style={{ fontSize: '1.4rem', color: '#041836', fontWeight: 800, marginBottom: '16px' }}>
              Aeromodelling
            </h3>
            <Tabs />
          </div>
        </div>
      </section>

      {/* DRONE TRAINING SECTION (Redesigned to fit exact Light Institutional Theme) */}
      <section id="drone-training" className="section" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 className="golden-heading" style={{ fontSize: '2.2rem', marginBottom: '6px' }}>
              Drone Training Program
            </h2>
            <p style={{ color: '#64748b', fontSize: '1rem' }}>
              Simulation → Training → Real Flying
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px' }} className="responsive-about-grid">
            {/* Simulation Card */}
            <div className="official-card" style={{ borderTop: '4px solid #0066cc', backgroundColor: '#ffffff' }}>

              <h3 style={{ color: '#041836', fontSize: '1.35rem', marginBottom: '10px' }}> Drone Simulation</h3>
              <p style={{ color: '#475569', fontSize: '0.925rem', marginBottom: '14px' }}>
                Virtual flight training environment where cadets master transmitter stick sensitivity, airspace navigation, and emergency recovery before operating physical drones.
              </p>
              <ul className="ribbon-list" style={{ gap: '8px', marginBottom: '20px' }}>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Virtual Flight Simulator Training</span>
                </li>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Flight Planning & Navigation</span>
                </li>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Stick Control & Emergency Failsafe Practice</span>
                </li>
              </ul>
              <div className="placeholder-box" style={{ height: '140px', marginBottom: '16px', backgroundColor: '#f1f5f9' }}>
                <div className="placeholder-tag">[UPLOAD DRONE SIMULATION PHOTO]</div>
              </div>
              <button
                className="btn btn-air-blue"
                onClick={() => setSimModal(true)}
                style={{ width: '100%' }}
              >
                VIEW SIMULATION MODULE DETAILS →
              </button>
            </div>

            {/* Real Flying Card */}
            <div className="official-card" style={{ borderTop: '4px solid #e07b00', backgroundColor: '#ffffff' }}>

              <h3 style={{ color: '#041836', fontSize: '1.35rem', marginBottom: '10px' }}> Real Flying</h3>
              <p style={{ color: '#475569', fontSize: '0.925rem', marginBottom: '14px' }}>
                Supervised airfield drone operations where cadets execute physical pre-flight checks, manual hovering, box pattern navigation, and safe landings.
              </p>
              <ul className="ribbon-list" style={{ gap: '8px', marginBottom: '20px' }}>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Pre-Flight Physical Inspections & Binding</span>
                </li>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Supervised Take-off & Hovering Trials</span>
                </li>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Precision Box Pattern Flying & Landing</span>
                </li>
              </ul>
              <div className="placeholder-box" style={{ height: '140px', marginBottom: '16px', backgroundColor: '#f1f5f9' }}>
                <div className="placeholder-tag">[UPLOAD REAL FLIGHT PHOTO]</div>
              </div>
              <button
                className="btn btn-orange"
                onClick={() => setFlightModal(true)}
                style={{ width: '100%' }}
              >
                VIEW REAL FLYING MODULE DETAILS →
              </button>
            </div>
          </div>

          {/* Drone Training Progression Timeline */}
          <div>

          </div>
        </div>
      </section>

      {/* Simulator Modal - Full Details & Photo */}
      {simModal && (
        <div className="lightbox-modal" onClick={() => setSimModal(false)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '650px' }}>
            <button className="lightbox-close" onClick={() => setSimModal(false)}>&times;</button>

            {/* Image Placeholder */}
            <div className="placeholder-box" style={{ minHeight: '260px', borderRadius: '0', backgroundColor: '#0f172a', color: '#ffffff', border: 'none' }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              <div className="placeholder-tag" style={{ marginTop: '12px' }}>
                [UPLOAD DRONE SIMULATION PHOTO]
              </div>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '6px' }}>
                High-Resolution Flight Simulator Workstation Photo
              </span>
            </div>

            {/* Detailed Description */}
            <div style={{ padding: '24px' }}>

              <h3 style={{ color: '#041836', fontSize: '1.4rem', fontWeight: 800, marginBottom: '10px' }}>
                Drone Simulation Training Module
              </h3>
              <p style={{ color: '#334155', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '16px' }}>
                The Drone Simulation Module provides cadets with a safe, virtual flight environment to master transmitter stick sensitivities, yaw/pitch/roll dynamics, aerodynamic wind compensation, and emergency fail-safe recoveries before operating physical quadcopters.
              </p>
              <h4 style={{ fontSize: '0.95rem', color: '#041836', fontWeight: 700, marginBottom: '8px' }}>
                Core Operational Training Topics:
              </h4>
              <ul className="ribbon-list" style={{ gap: '8px', marginBottom: '20px' }}>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Virtual Flight Simulator Cockpit & HUD Calibration</span>
                </li>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Aeronautical Chart Navigation & Airspace Planning</span>
                </li>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Transmitter Stick Control, Trim Setup & Emergency Return-to-Home</span>
                </li>
              </ul>
              <button className="btn btn-navy" onClick={() => setSimModal(false)} style={{ width: '100%' }}>
                CLOSE MODULE DETAILS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Flight Activities Modal - Full Details & Photo */}
      {flightModal && (
        <div className="lightbox-modal" onClick={() => setFlightModal(false)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '650px' }}>
            <button className="lightbox-close" onClick={() => setFlightModal(false)}>&times;</button>

            {/* Image Placeholder */}
            <div className="placeholder-box" style={{ minHeight: '260px', borderRadius: '0', backgroundColor: '#0f172a', color: '#ffffff', border: 'none' }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              <div className="placeholder-tag" style={{ marginTop: '12px' }}>
                [UPLOAD REAL FLIGHT PHOTO]
              </div>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '6px' }}>
                High-Resolution Supervised Field Flight Photograph
              </span>
            </div>

            {/* Detailed Description */}
            <div style={{ padding: '24px' }}>

              <h3 style={{ color: '#041836', fontSize: '1.4rem', fontWeight: 800, marginBottom: '10px' }}>
                Real Flying Training Module
              </h3>
              <p style={{ color: '#334155', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '16px' }}>
                The Real Flying Module equips cadets with hands-on airfield flight experience under qualified officer supervision. Cadets perform physical pre-flight checks, compass calibration, quadcopter binding, manual hovering, box pattern navigation, and safe landings.
              </p>
              <h4 style={{ fontSize: '0.95rem', color: '#041836', fontWeight: 700, marginBottom: '8px' }}>
                Field Operation Procedures:
              </h4>
              <ul className="ribbon-list" style={{ gap: '8px', marginBottom: '20px' }}>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Pre-Flight Frame Inspection, ESC & Compass Binding</span>
                </li>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Supervised Field Take-off, Altitude Hover & Box Pattern Flying</span>
                </li>
                <li className="ribbon-list-item" style={{ fontSize: '0.875rem' }}>
                  <svg className="ribbon-icon" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                  <span>Post-Flight Telemetry Logging, Maintenance Review & Safety Audits</span>
                </li>
              </ul>
              <button className="btn btn-orange" onClick={() => setFlightModal(false)} style={{ width: '100%' }}>
                CLOSE MODULE DETAILS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Horizontally Rollable Gallery */}
      <Gallery />

      {/* Nominal Roll - Year-wise & Downloadable */}
      <NominalRoll />

      {/* Horizontally Scrollable Blogger Section */}
      <section id="blogger" className="section section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <h2 className="golden-heading" style={{ fontSize: '2.2rem', marginBottom: '6px' }}>
              NCC Air Wing Blogger & News
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
              Read latest cadet training write-ups, aeromodelling experiences, and squadron logs
            </p>
          </div>

          {/* Horizontally Rollable Blog Track */}
          <div style={{ position: 'relative', marginTop: '20px' }}>
            <button
              onClick={scrollBlogLeft}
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

            <div
              ref={blogScrollRef}
              style={{
                display: 'flex',
                gap: '20px',
                overflowX: 'auto',
                scrollBehavior: 'smooth',
                padding: '10px 4px 20px 4px',
                scrollbarWidth: 'thin',
              }}
            >
              {blogPostsData.map(post => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            <button
              onClick={scrollBlogRight}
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
        </div>
      </section>

      {/* Study Materials Section (File column removed) */}
      <StudyMaterials />
    </div>
  );
}
