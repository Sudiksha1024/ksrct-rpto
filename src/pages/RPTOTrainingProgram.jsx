
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/training-program.css';
import '../styles/rpto-home.css';

export default function TrainingProgram() {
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
  const courses = [
  {
    title: 'Small Category',
    duration: '5 Days',
    description:
      'Training programme covering theory, simulator training and practical small drone flying.',
    scheduleId: 'small-schedule',
  },
  {
    title: 'Medium Category',
    duration: '5 Days',
    description:
      'Training programme covering theory, simulator training and practical medium drone flying.',
    scheduleId: 'medium-schedule',
  },
  {
    title: 'Small + Medium Category',
    duration: '7 Days',
    description:
      'Combined training programme covering small and medium drone operations.',
    scheduleId: 'combined-schedule',
  },
];

  return (
    <main className="training-program-page">

      <section className="training-page-banner">
        <div className="container">
          
          <h1>RPTO Training Programs</h1>
          <p>
            Develop your knowledge and practical skills
            in Remote Pilot Aircraft Systems.
          </p>
        </div>
      </section>

      <section className="training-courses-section">
        <div className="container">

          <div className="training-page-heading">
            <h2>Our Training Categories</h2>
            <p>
              Choose the training category that suits your requirements.
            </p>
          </div>

          <div className="training-course-grid">
            {courses.map((course) => (
              <a
  href={`#${course.scheduleId}`}
  className="training-course-card"
  key={course.title}
>
  <h3>{course.title}</h3>

  <div className="training-course-duration">
    {course.duration}
  </div>

  <p>{course.description}</p>

  <span className="training-course-link">
    View Training Schedule →
  </span>
</a>
            ))}
          </div>

        </div>
      </section>

      

<section className="training-schedule-section">
  <div className="container">

    <div className="training-page-heading">
      <h2>Day-wise Training Schedule</h2>
      <p>Explore the schedule for each training category.</p>
    </div>

    {/* Small Category */}
    <div id="small-schedule" className="training-schedule-group">
      <h3>Small Category Training – 5 Days</h3>
      <ul>
        <li><strong>Days 1 & 2:</strong> Theory Classes</li>
        <li><strong>Day 3:</strong> Theory Examination, Simulator Training and Simulator Examination</li>
        <li><strong>Days 4 & 5:</strong> Small Drone Flying and Flying Test</li>
      </ul>
    </div>

    {/* Medium Category */}
    <div id="medium-schedule" className="training-schedule-group">
      <h3>Medium Category Training – 5 Days</h3>
      <ul>
        <li><strong>Days 1 & 2:</strong> Theory Classes</li>
        <li><strong>Day 3:</strong> Theory Examination, Simulator Training and Simulator Examination</li>
        <li><strong>Days 4 & 5:</strong> Medium Drone Flying and Flying Test</li>
      </ul>
    </div>

    {/* Combined Category */}
    <div id="combined-schedule" className="training-schedule-group">
      <h3>Small + Medium Category Training – 7 Days</h3>
      <ul>
        <li><strong>Days 1 & 2:</strong> Theory Classes</li>
        <li><strong>Day 3:</strong> Theory Examination, Simulator Training and Simulator Examination</li>
        <li><strong>Days 4 & 5:</strong> Small Drone Flying and Flying Test</li>
        <li><strong>Days 6 & 7:</strong> Medium Drone Flying and Flying Test</li>
      </ul>
    </div>

    <div className="training-syllabus-note">
      <strong>Syllabus Reference:</strong> DTA 2 – 2022
    </div>

  </div>
</section>

<section className="rpto-why-section">
  <div className="container">

    <div className="rpto-why-heading">
      <h2>Why Choose Our RPTO?</h2>
      <p>Building practical knowledge and responsible drone pilots.</p>
    </div>

    <div className="rpto-feature-grid">
      {features.map((feature) => (
        <div className="rpto-feature-card" key={feature.title}>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </div>

  </div>
</section>



      <section className="training-enroll-section">
        <div className="container">
          <h2>Ready to Begin Your Training?</h2>
          <p>Explore the enrolment process for our RPTO courses.</p>
          <Link to="/rpto/enroll">
            Enroll Now →
          </Link>
        </div>
      </section>

    </main>
  );
}
