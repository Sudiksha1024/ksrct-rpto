
import React from 'react';
import '../styles/news.css';

export default function News() {
  const newsCategories = [
    {
      label: 'Latest Announcements',
      description: 'Important notices and updates from our RPTO.',
      id: 'announcements',
    },
    {
      label: 'Events & Activities',
      description: 'Training programmes, workshops and demonstrations.',
      id: 'events',
    },
    {
      label: 'Achievements & Highlights',
      description: 'Milestones and proud moments of our organisation.',
      id: 'highlights',
    },
    {
      label: 'Blogs',
      description: 'Insights and articles about drones and aviation.',
      id: 'blogs',
    },
  ];

  return (
    <main className="news-page">

      {/* Page Banner */}
      <section className="news-banner">
        <div className="container">
          
          <h1>News & Updates</h1>
          <p>Stories, announcements and insights from our RPTO.</p>
        </div>
      </section>

      {/* Category Navigation */}
      <nav className="news-subnav">
        <div className="container">
          {newsCategories.map((category) => (
            <a key={category.id} href={`#${category.id}`}>
              {category.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Category Introduction */}
      <section className="news-intro-section">
        <div className="container">
          <div className="news-section-heading">
            <span>STAY INFORMED</span>
            <h2>What's Happening at RPTO?</h2>
            <p>
              Explore our latest updates, activities and stories.
            </p>
          </div>
        </div>
      </section>

      {/* Latest Announcements */}
      <section id="announcements" className="news-content-section">
        <div className="container">
          <div className="news-section-heading">
            <span>STAY UPDATED</span>
            <h2>Latest Announcements</h2>
          </div>

          <div className="news-empty-state">
            <h3>Announcements Coming Soon</h3>
            <p>Important RPTO notices and updates will appear here.</p>
          </div>
        </div>
      </section>

      {/* Events and Activities */}
      <section id="events" className="news-content-section news-alt-section">
        <div className="container">
          <div className="news-section-heading">
            <span>OUR ACTIVITIES</span>
            <h2>Events & Activities</h2>
          </div>

          <div className="news-empty-state">
            <h3>Events Coming Soon</h3>
            <p>Training programmes, workshops and demonstrations will be featured here.</p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="highlights" className="news-content-section">
        <div className="container">
          <div className="news-section-heading">
            <span>OUR MILESTONES</span>
            <h2>Achievements & Highlights</h2>
          </div>

          <div className="news-empty-state">
            <h3>Highlights Coming Soon</h3>
            <p>Important milestones and achievements will be shared here.</p>
          </div>
        </div>
      </section>

      {/* Blogs */}
      <section id="blogs" className="news-content-section news-alt-section">
        <div className="container">
          <div className="news-section-heading">
            <span>READ & EXPLORE</span>
            <h2>RPTO Blogs</h2>
            <p>Short articles, useful insights and knowledge about drones.</p>
          </div>

          <div className="news-empty-state">
            <h3>Blogs Coming Soon</h3>
            <p>Interesting articles about drone technology and aviation will appear here.</p>
          </div>
        </div>
      </section>

    </main>
  );
}
