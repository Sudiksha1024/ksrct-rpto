
import React from 'react';
import '../styles/about.css';

export default function About() {
  const sections = [
    { label: 'About RPTO', id: 'about-rpto' },
    { label: '5 TN Air Sqn NCC', id: 'about-ncc' },
    { label: 'Vision & Mission', id: 'vision-mission' },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Public Disclosure', id: 'public-disclosure' },
    { label: 'Training Approach', id: 'training-approach' },
  ];

  return (
    <main className="about-page">

      {/* Page Banner */}
      <section className="about-banner">
        <div className="container">
          
          <h1>About Our RPTO</h1>
          <p>
            Remote Pilot Training Organisation
          </p>
        </div>
      </section>

      {/* Secondary Section Navigation */}
      <nav className="about-subnav">
        <div className="container about-subnav-container">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </div>
      </nav>

      {/* About RPTO */}
      <section id="about-rpto" className="about-intro-section about-anchor">
        <div className="container">
          <span className="about-section-label">
            ABOUT THE ORGANISATION
          </span>

          <h2>Remote Pilot Training Organisation</h2>

          <p>
            The Remote Pilot Training Organisation (RPTO) is an
            initiative of 5 TN Air Sqn Tech NCC at K.S. Rangasamy
            College of Technology.
          </p>

          <p>
            It aims to provide structured training in remotely
            piloted aircraft systems and develop knowledge,
            practical skills and awareness of safe drone operations.
          </p>
        </div>
      </section>

      {/* About NCC */}
      <section id="about-ncc" className="about-ncc-section about-anchor">
        <div className="container">
          <span className="about-section-label">OUR NCC UNIT</span>
          <h2>5 TN Air Sqn Tech NCC</h2>

          <p>
            The RPTO initiative is associated with 5 TN Air Sqn
            Tech NCC, Salem, bringing together the NCC Air Wing
            and drone training activities.
          </p>
        </div>
      </section>

      {/* Vision Mission Objectives */}
      <section id="vision-mission" className="about-vision-section about-anchor">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-label">OUR DIRECTION</span>
            <h2>Vision, Mission & Objectives</h2>
          </div>

          <div className="about-vmo-grid">

            <article className="about-vmo-card">
              <span>01</span>
              <h3>Our Vision</h3>
              <p>
                To be updated with the officially approved
                vision statement of the RPTO.
              </p>
            </article>

            <article className="about-vmo-card">
              <span>02</span>
              <h3>Our Mission</h3>
              <p>
                To be updated with the officially approved
                mission statement of the RPTO.
              </p>
            </article>

            <article className="about-vmo-card">
              <span>03</span>
              <h3>Our Objectives</h3>
              <ul>
                <li>Develop knowledge of drone technology.</li>
                <li>Build practical remote pilot skills.</li>
                <li>Promote safe drone operations.</li>
              </ul>
            </article>

          </div>
        </div>
      </section>

      
      {/* Achievements */}
      <section id="achievements" className="about-achievements-section about-anchor">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-label">OUR PROGRESS</span>
            <h2>RPTO Achievements</h2>
            <p>
              Highlights, milestones and activities of our RPTO.
            </p>
          </div>

          <div className="about-achievement-list">

            <article className="about-achievement-item">
              <div className="about-achievement-image">
                <img src="/images/achievement-1.jpg" alt="Achievement 1" />
              </div>
              <div className="about-achievement-content">
                <span>ACHIEVEMENT 01</span>
                <h3>Our First Milestone</h3>
                <p>
                  A brief description of this achievement will be
                  added here. This section will highlight an important
                  milestone, event or accomplishment of our RPTO.
                </p>
              </div>
            </article>

            <article className="about-achievement-item reverse">
              <div className="about-achievement-image">
                <img src="/images/achievement-2.jpg" alt="Achievement 2" />
              </div>
              <div className="about-achievement-content">
                <span>ACHIEVEMENT 02</span>
                <h3>Another Proud Moment</h3>
                <p>
                  Details about this achievement will be added here,
                  along with the relevant event information and
                  photographs.
                </p>
              </div>
            </article>

            <article className="about-achievement-item">
              <div className="about-achievement-image">
                <img src="/images/achievement-3.jpg" alt="Achievement 3" />
              </div>
              <div className="about-achievement-content">
                <span>ACHIEVEMENT 03</span>
                <h3>Continuing Our Journey</h3>
                <p>
                  This space will describe another significant
                  achievement or activity of our RPTO.
                </p>
              </div>
            </article>

          </div>
        </div>
      </section>


      {/* Mandatory Public Disclosure */}
      <section id="public-disclosure" className="about-disclosure-section about-anchor">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-label">
              OFFICIAL DOCUMENT
            </span>
            <h2>Mandatory Public Disclosure</h2>
            <p>
              Reference disclosure document for viewing.
            </p>
          </div>

          <div className="about-pdf-container">
            <iframe
              src="/documents/Mandatory-Public-Disclosure.pdf"
              title="Mandatory Public Disclosure PDF"
              width="100%"
              height="700"
            />

            <a
              href="/documents/Mandatory-Public-Disclosure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="about-pdf-button"
            >
              Open PDF in New Tab →
            </a>
          </div>
        </div>
      </section>

      {/* Training Approach */}
      <section id="training-approach" className="about-training-section about-anchor">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-label">
              OUR TRAINING APPROACH
            </span>
            <h2>How We Train</h2>
            <p>
              A structured approach to developing remote pilot skills.
            </p>
          </div>

          <div className="about-training-grid">

            <article className="about-training-card">
              <span>01</span>
              <h3>Theory Classes</h3>
              <p>
                Classroom-based learning and theoretical
                understanding of drone operations.
              </p>
            </article>

            <article className="about-training-card">
              <span>02</span>
              <h3>Simulator Training</h3>
              <p>
                Simulator-based practice to develop
                familiarity with drone flight controls.
              </p>
            </article>

            <article className="about-training-card">
              <span>03</span>
              <h3>UAS Practical Training</h3>
              <p>
                Practical drone flying experience and
                flying assessments.
              </p>
            </article>

          </div>
        </div>
      </section>

    </main>
  );
}
