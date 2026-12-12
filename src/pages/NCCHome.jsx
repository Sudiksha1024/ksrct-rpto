
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/rpto-home.css';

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
    <div className="rpto-home">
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
<section id="about-rpto" className="rpto-about-section">
  <div className="container rpto-about-container">

    <div className="rpto-about-content">
      <h2 className="rpto-section-heading">About RPTO</h2>

      <p className="rpto-about-text">
        The Remote Pilot Training Organisation (RPTO) is an initiative of 5 TN Air Sqn Tech NCC at K.S. Rangasamy College of Technology. It aims to provide structured training in remotely piloted aircraft systems and develop knowledge, practical skills and awareness of safe drone operations.
      </p>

      <Link to="/rpto/about" className="rpto-ksrct-button">
        Know More About Us
      </Link>
    </div>

    <div className="rpto-about-image">
      {/* Add your drone training image here */}
      <img
        src="/images/drone-training.jpg"
        alt="Drone training at RPTO"
      />
    </div>

  </div>
</section>



      {/* Why Choose Us */}
<section id="why-choose-us" className="rpto-why-section">
  <div className="container">

    <div className="rpto-why-heading">
      <h2>Why Choose Our RPTO?</h2>
      <p>Building practical knowledge and responsible drone pilots.</p>
    </div>

    
<div className="rpto-feature-grid">
  {features.map((feature, index) => (
    <Link
      to="/rpto/training-program"
      className="rpto-feature-card"
      key={feature.title}
    >
      

      <h3>{feature.title}</h3>

      <p>{feature.description}</p>

      <span className="rpto-feature-link">
        Explore Training Program →
      </span>
    </Link>
  ))}
</div>


    <div className="rpto-why-action">
      <Link to="/rpto/training-program" className="rpto-ksrct-button">
        Explore Training Program
      </Link>
    </div>

  </div>
</section>


{/* Enroll */}
<section id="enroll" className="rpto-enroll-section">
  <div className="container">
    <div className="rpto-enroll-content">

      <span className="rpto-enroll-label">
        REMOTE PILOT TRAINING
      </span>

      <h2>Start Your Drone Training Journey</h2>

      <p>
        Interested in learning about drone technology and remote pilot operations? Explore our training opportunities and enrolment process.
      </p>

      <Link to="/rpto/enroll" className="rpto-enroll-button">
        Enroll Now <span>→</span>
      </Link>

    </div>

    <div className="rpto-enroll-decoration">
      <div className="rpto-enroll-circle">
        <span>RPTO</span>
        <strong>DRONE<br />TRAINING</strong>
        <small>5 TN AIR SQN TECH NCC</small>
      </div>
    </div>
  </div>
</section>


      
{/* Training Overview */}
<section id="training-overview" className="rpto-training-section">
  <div className="container">

    <div className="rpto-training-header">
      <span>SMALL &amp; MEDIUM CATEGORY DRONE</span>
      <h2>About <strong>Training Program</strong></h2>
    </div>

    <div className="rpto-timeline">

      <div className="rpto-timeline-item">
        <div className="rpto-timeline-marker">1</div>

        <div className="rpto-timeline-content">
          <h3>Theory Classes</h3>
          <p>
            DGCA Rules and Regulations, Basic principles of flight,
            Fixed wing / Rotary wing Operation and Aerodynamics,
            Basic UAS Introduction...
          </p>

          <Link to="/rpto/training-program">
            Look more <span>→</span>
          </Link>
        </div>
      </div>

      <div className="rpto-timeline-item">
        <div className="rpto-timeline-marker">2</div>

        <div className="rpto-timeline-content">
          <h3>Simulator Training</h3>
          <p>
            Identical UAS Flight training, Multiple Modes,
            Various atmospheric conditions, Dynamic wind conditions...
          </p>

          <Link to="/rpto/training-program">
            Look more <span>→</span>
          </Link>
        </div>
      </div>

      <div className="rpto-timeline-item">
        <div className="rpto-timeline-marker">3</div>

        <div className="rpto-timeline-content">
          <h3>UAS Training</h3>
          <p>
            Pre flight training, Flying Training accompanied by
            Instructor (Dual transmitters), UAS Flight maneuvers,
            Take-off and Landing...
          </p>

          <Link to="/rpto/training-program">
            Look more <span>→</span>
          </Link>
        </div>
      </div>

    </div>
  </div>
</section>


      
{/* Why We Get License */}
<section id="why-license" className="rpto-license-section">
  <div className="container">

    <div className="rpto-license-heading">
      <span>KNOW THE IMPORTANCE</span>
      <h2>Why We Get <strong>License</strong></h2>
      <p>
        Understanding the importance of licensing in safe and
        responsible drone operations.
      </p>
    </div>

    <div className="rpto-license-grid">

      <div className="rpto-license-card license-card-one">
        <div className="rpto-license-icon">⚖</div>
        <span className="rpto-license-number">01</span>
        <h3>Regulatory Compliance</h3>
        <p>
          Licensing helps ensure compliance with applicable
          drone regulations and requirements.
        </p>
      </div>

      <div className="rpto-license-card license-card-two">
        <div className="rpto-license-icon">✓</div>
        <span className="rpto-license-number">02</span>
        <h3>Safe Operations</h3>
        <p>
          Promotes safe and responsible practices during
          drone operations.
        </p>
      </div>

      <div className="rpto-license-card license-card-three">
        <div className="rpto-license-icon">✈</div>
        <span className="rpto-license-number">03</span>
        <h3>Responsible Piloting</h3>
        <p>
          Supports awareness of responsible remote pilot
          operations.
        </p>
      </div>

      <div className="rpto-license-card license-card-four">
        <div className="rpto-license-icon">▣</div>
        <span className="rpto-license-number">04</span>
        <h3>Authorised Operations</h3>
        <p>
          Licensing is important for ensuring authorised
          drone operations.
        </p>
      </div>

      <div className="rpto-license-card license-card-five">
        <div className="rpto-license-icon">◎</div>
        <span className="rpto-license-number">05</span>
        <h3>Official Information</h3>
        <p>
          Refer to official RPTO licensing information and
          supporting regulatory details.
        </p>
      </div>

    </div>

  </div>
</section>


      


    </div>
  );
}
