
import React from 'react';
import '../styles/organization-chart.css';

export default function OrganizationChart() {
  const instructors = [
  {
    name: 'Gp Capt Anil Kumar Tiwari',
    image: '/images/instructor-anil-kumar-tiwari.jpg',
  },
  {
    name: 'Fg Offr Sachithraa R',
    image: '/images/instructor-sachithraa.jpg',
  },
  {
    name: 'Aditi Gupta',
    image: '/images/instructor-aditi-gupta.jpg',
  },
];

  return (
    <main className="organization-page">

      <section className="organization-banner">
        <div className="container">
          
          <h1>Organization Chart</h1>
          <p>Remote Pilot Training Organisation</p>
        </div>
      </section>

      <section className="organization-section">
        <div className="container">

          <div className="organization-heading">
            <span>OUR LEADERSHIP</span>
            <h2>RPTO Organizational Structure</h2>
            <p>
              The organizational hierarchy of 5 TN Air Sqn NCC
              Remote Pilot Training Organisation.
            </p>
          </div>

          <div className="organization-tree">

            <div className="organization-root">
              <h2>5 TN AIR SQN NCC</h2>
              <h3>Remote Pilot Training Organisation (RPTO)</h3>
              <p>India's First NCC RPTO</p>
            </div>

            <div className="organization-connector"></div>

            <div className="organization-level">
  <img
    src="/images/director.jpg"
    alt="Wg Cdr Kalaiselvan M R"
    className="organization-person-photo"
  />
  <span>HEAD OF ORGANISATION (HOO) / DIRECTOR</span>
  <h3>Wg Cdr Kalaiselvan M R</h3>
</div>

            <div className="organization-level">
  <img
    src="/images/accountable-manager.jpg"
    alt="Hari Prasad Sekar"
    className="organization-person-photo"
  />
  <span>ACCOUNTABLE MANAGER</span>
  <h3>Hari Prasad Sekar</h3>
</div>

            <div className="organization-level">
  <img
    src="/images/admin-staff.jpg"
    alt="Sqn Ldr Sadasivam V R"
    className="organization-person-photo"
  />
  <span>ADMIN STAFF</span>
  <h3>Sqn Ldr Sadasivam V R</h3>
</div>

            <div className="organization-connector"></div>

            <div className="organization-rpi-heading">
              <h3>RPIs</h3>
              <p>REMOTE PILOT INSTRUCTORS</p>
            </div>

            <div className="organization-instructors">
             {instructors.map((instructor) => (
  <article
    className="organization-instructor-card"
    key={instructor.name}
  >
    <img
      src={instructor.image}
      alt={instructor.name}
      className="organization-person-photo"
    />
    <span>REMOTE PILOT INSTRUCTOR</span>
    <h3>{instructor.name}</h3>
  </article>
))}
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
