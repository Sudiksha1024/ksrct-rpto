
import React from 'react';
import { Link } from 'react-router-dom';

export default function NCCHome() {
  const features = [
    {
      title: 'Professional Drone Training',
      description:
        'Structured training to develop the knowledge and practical skills required for remote pilot operations.',
    },
    {
      title: 'Experienced Instructors',
      description:
        'Learn under the guidance of qualified instructors and experienced aviation professionals.',
    },
    {
      title: 'Practical Learning',
      description:
        'Understand drone operations through practical exposure, demonstrations and structured learning.',
    },
    {
      title: 'NCC Initiative',
      description:
        'An initiative of 5 TN Air Sqn Tech NCC at K.S. Rangasamy College of Technology.',
    },
  ];

  const trainingHighlights = [
    'Introduction to Remotely Piloted Aircraft Systems',
    'Drone components and operating principles',
    'Flight safety and operational procedures',
    'Practical drone handling and flying',
  ];

  return (
    <div>
      {/* RPTO Hero Banner */}

      {/* Homepage Section Navigation */}
      <div
        style={{
          background: '#f1f5f9',
          padding: '14px 20px',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          {[
            ['About RPTO', 'about-rpto'],
            ['Why Choose Us', 'why-choose-us'],
            ['Enroll', 'enroll'],
            ['Training Program', 'training-overview'],
            ['Why We Get License', 'why-license'],
            ['Help Desk', 'help-desk'],
          ].map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              style={{
                color: '#123d68',
                fontWeight: '600',
                textDecoration: 'none',
                fontSize: '0.9rem',
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* About RPTO */}
      <section id="about-rpto" className="section">
        <div className="container">
          <h2 className="golden-heading">About RPTO</h2>

          <p
            style={{
              fontSize: '1.05rem',
              color: '#475569',
              lineHeight: 1.8,
              maxWidth: '950px',
            }}
          >
            The Remote Pilot Training Organisation (RPTO) is an initiative
            of 5 TN Air Sqn Tech NCC at K.S. Rangasamy College of Technology.
            It aims to provide structured training in remotely piloted
            aircraft systems and develop knowledge, practical skills and
            awareness of safe drone operations.
          </p>

          <Link
            to="/rpto/about"
            className="btn btn-navy"
            style={{ display: 'inline-block', marginTop: '20px' }}
          >
            Know More About Us
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        id="why-choose-us"
        className="section section-alt"
      >
        <div className="container">
          <h2
            className="golden-heading"
            style={{ textAlign: 'center' }}
          >
            Why Choose Our RPTO?
          </h2>

          <p
            style={{
              textAlign: 'center',
              color: '#64748b',
              marginBottom: '35px',
            }}
          >
            Building practical knowledge and responsible drone pilots.
          </p>

          <div className="card-grid">
            {features.map((feature) => (
              <div className="official-card" key={feature.title}>
                <h3
                  style={{
                    color: '#041836',
                    fontSize: '1.15rem',
                    marginBottom: '12px',
                  }}
                >
                  {feature.title}
                </h3>

                <p
                  style={{
                    color: '#64748b',
                    lineHeight: 1.7,
                  }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <Link
              to="/rpto/training-program"
              className="btn btn-navy"
            >
              Explore Training Program
            </Link>
          </div>
        </div>
      </section>

      {/* Enroll */}
      <section id="enroll" className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="golden-heading">Start Your Drone Training Journey</h2>

          <p
            style={{
              color: '#475569',
              maxWidth: '750px',
              margin: '15px auto 25px',
              lineHeight: 1.8,
            }}
          >
            Interested in learning about drone technology and remote pilot
            operations? Explore our training opportunities and enrolment
            process.
          </p>

          <Link
            to="/rpto/enroll"
            className="btn btn-navy"
          >
            Enroll Now
          </Link>
        </div>
      </section>

      {/* Training Overview */}
      <section
        id="training-overview"
        className="section section-alt"
      >
        <div className="container">
          <h2 className="golden-heading">About Our Training Program</h2>

          <p
            style={{
              color: '#475569',
              lineHeight: 1.8,
              maxWidth: '900px',
            }}
          >
            Our training program introduces participants to remotely
            piloted aircraft systems, drone technology, operational
            procedures and practical flying skills. Detailed course
            information will be available on the Training Program page.
          </p>

          <ul className="ribbon-list">
            {trainingHighlights.map((item) => (
              <li className="ribbon-list-item" key={item}>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/rpto/training-program"
            className="btn btn-navy"
            style={{ display: 'inline-block', marginTop: '20px' }}
          >
            View Full Training Program
          </Link>
        </div>
      </section>

      {/* Why We Get License */}
      <section id="why-license" className="section">
        <div className="container">
          <h2 className="golden-heading">
            Why We Get License
          </h2>

          <p
            style={{
              color: '#475569',
              lineHeight: 1.8,
              maxWidth: '950px',
            }}
          >
            Licensing and regulatory compliance are important for
            ensuring safe, responsible and authorised drone operations.
            This section will present the official RPTO licensing
            information and the supporting details provided by the
            organisation.
          </p>
        </div>
      </section>

      {/* Help Desk */}
      <section
        id="help-desk"
        className="section section-alt"
      >
        <div className="container">
          <h2
            className="golden-heading"
            style={{ textAlign: 'center' }}
          >
            Help Desk
          </h2>

          <p
            style={{
              textAlign: 'center',
              color: '#64748b',
              marginBottom: '30px',
            }}
          >
            Have questions about our training programs or enrolment?
            Contact our RPTO team.
          </p>

          <div
            className="card-grid"
            style={{ maxWidth: '900px', margin: '0 auto' }}
          >
            <div className="official-card">
              <h3 style={{ color: '#041836' }}>Contact Information</h3>

              <p style={{ color: '#475569', lineHeight: 1.9 }}>
                <strong>Unit:</strong> 5 TN Air Sqn Tech NCC, Salem
                <br />
                <strong>Institution:</strong> K.S. Rangasamy College of Technology
                <br />
                <strong>Location:</strong> Tiruchengode, Namakkal, Tamil Nadu
                <br />
                <strong>Email:</strong>{' '}
                <a href="mailto:airnccksrct@gmail.com">
                  airnccksrct@gmail.com
                </a>
              </p>
            </div>

            <div className="official-card">
              <h3 style={{ color: '#041836' }}>Need Assistance?</h3>

              <p
                style={{
                  color: '#64748b',
                  lineHeight: 1.8,
                  marginBottom: '20px',
                }}
              >
                For enquiries regarding training, eligibility and
                enrolment, send your questions to the RPTO team.
              </p>

              <a
                href="mailto:airnccksrct@gmail.com?subject=RPTO%20Enquiry"
                className="btn btn-navy"
              >
                Contact RPTO
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
