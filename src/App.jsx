
import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';

import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import TrainingProgram from './pages/RPTOTrainingProgram';
import NCCHome from './pages/NCCHome';
import HelpDesk from './components/HelpDesk';
import Enroll from './pages/Enroll';
import About from './pages/About';
import OrganizationChart from './pages/OrganizationChart';
import News from './pages/News';

// Styles
import './styles/global.css';
import './styles/header.css';
import './styles/navigation.css';
import './styles/ncc.css';
import './styles/airWing.css';
import './styles/responsive.css';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);

      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function ComingSoon({ title }) {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 className="golden-heading">{title}</h1>
        <p style={{ color: '#64748b', margin: '20px 0' }}>
          This page is currently under development.
        </p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
        }}
      >
        {/* KSRCT Header */}
        <Header />

        {/* RPTO Department Banner */}
        <Hero />

        {/* RPTO Main Navigation */}
        <Navbar />

        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/rpto" replace />}
            />

            <Route
              path="/rpto"
              element={<NCCHome />}
            />

            <Route
  path="/rpto/training-program"
  element={<TrainingProgram />}
/>

            <Route
  path="/rpto/enroll"
  element={<Enroll />}
/>
            <Route
  path="/rpto/about"
  element={<About />}
/>

            <Route
  path="/rpto/organization-chart"
  element={<OrganizationChart />}
/>

            <Route
              path="/rpto/student-login"
              element={<ComingSoon title="Student Login" />}
            />

            <Route
  path="/rpto/news"
  element={<News />}
/>

            <Route
              path="*"
              element={<Navigate to="/rpto" replace />}
            />
          </Routes>
        </main>
<HelpDesk />
        <Footer />
      </div>
    </BrowserRouter>
  );
}
