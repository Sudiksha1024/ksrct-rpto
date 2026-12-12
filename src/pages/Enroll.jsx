
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/enroll.css';

export default function Enroll() {
    const GOOGLE_FORM_URL = '';
  
const courses = [
  {
    number: '01',
    title: 'Small Category Drone Pilot Course',
    category: 'SMALL CATEGORY',
    duration: '5 Days',
    subtitle:
      'Professional training in small category remotely piloted aircraft operations.',
    curriculum: [
      'Theory Classes',
      'Theory Examination',
      'Simulator Training',
      'Simulator Examination',
      'Small Drone Flying',
      'Small Drone Flying Test',
    ],
    fees: {
      general: 'TBC',
      students: 'TBC',
    },
  },
  {
    number: '02',
    title: 'Medium Category Drone Pilot Course',
    category: 'MEDIUM CATEGORY',
    duration: '5 Days',
    subtitle:
      'Professional training in medium category remotely piloted aircraft operations.',
    curriculum: [
      'Theory Classes',
      'Theory Examination',
      'Simulator Training',
      'Simulator Examination',
      'Medium Drone Flying',
      'Medium Drone Flying Test',
    ],
    fees: {
      general: 'TBC',
      students: 'TBC',
    },
  },
  {
    number: '03',
    title: 'Small + Medium Category Drone Pilot Course',
    category: 'COMBINED CATEGORY',
    duration: '7 Days',
    subtitle:
      'Combined training programme covering small and medium drone operations.',
    curriculum: [
      'Theory Classes',
      'Theory Examination',
      'Simulator Training',
      'Simulator Examination',
      'Small Drone Flying and Test',
      'Medium Drone Flying and Test',
    ],
    fees: {
      general: 'TBC',
      students: 'TBC',
    },
  },
];


  return (
    <main className="enroll-page">

      {/* Page Banner */}
      <section className="enroll-banner">
        <div className="container">
          
          <h1>Enrol in RPTO Training</h1>
          <p>
            Take the next step towards learning remotely piloted
            aircraft operations.
          </p>
        </div>
      </section>

{/* Eligibility Criteria */}
<section className="enroll-eligibility-section">
  <div className="container">
    <div className="enroll-heading">
      <h2>Eligibility Criteria</h2>
      <p>
        Eligibility details for candidates interested in RPTO training.
      </p>
    </div>

    <div className="enroll-notice">
      <strong>Eligibility Information</strong>
      <p>
        Official eligibility criteria will be updated here
        after confirmation by the RPTO.
      </p>
    </div>
  </div>
</section>

{/* Requirements */}
<section className="enroll-requirements-section">
  <div className="container">
    <div className="enroll-heading">
      <h2>Requirements for Registration</h2>
      <p>
        Details of the documents and other requirements
        will be published here.
      </p>
    </div>

    <div className="enroll-notice">
      <strong>Registration Requirements</strong>
      <p>
        The official list of required documents and
        registration details will be updated soon.
      </p>
    </div>
  </div>
</section>

      
{/* Course Selection */}
<section className="enroll-courses-section">
  <div className="container">

    <div className="enroll-heading">
      <span className="enroll-section-label">OUR TRAINING PROGRAMMES</span>
      <h2>Choose Your Training Category</h2>
      <p>
        Explore our training programmes, curriculum and fee structure.
      </p>
    </div>

    <div className="enroll-course-grid">
      {courses.map((course) => (
        <article className="enroll-course-card" key={course.number}>

          {/* Course Header */}
          <div className="enroll-card-header">
            <div className="enroll-card-topline">
              <span className="enroll-course-number">
                {course.number}
              </span>

              <span className="enroll-course-category">
                {course.category}
              </span>
            </div>

            <h3>{course.title}</h3>

            <p>{course.subtitle}</p>

            <span className="enroll-duration">
              {course.duration} Programme
            </span>
          </div>

          {/* Course Curriculum */}
          <div className="enroll-card-body">
            <h4>Training Curriculum</h4>

            <ul className="enroll-curriculum-list">
              {course.curriculum.map((item, index) => (
                <li key={index}>
                  <span className="enroll-curriculum-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Course Fees */}
            <div className="enroll-fee-section">
              <h4>Course Fee</h4>

              <div className="enroll-fee-grid">
                <div className="enroll-fee-box">
                  <span>General</span>
                  <strong>{course.fees.general}</strong>
                </div>

                <div className="enroll-fee-box">
                  <span>Students</span>
                  <strong>{course.fees.students}</strong>
                </div>
              </div>

              <p className="enroll-fee-note">
                Official fee details will be updated after confirmation.
              </p>
            </div>

            {/* Registration Button */}
            <a
              href={GOOGLE_FORM_URL || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className={`enroll-register-button ${!GOOGLE_FORM_URL ? 'disabled' : ''}`}
              onClick={(event) => {
                if (!GOOGLE_FORM_URL) event.preventDefault();
              }}
            >
              Register for This Course →
            </a>

          </div>
        </article>
      ))}
    </div>

  </div>
</section>


    </main>
  );
}
