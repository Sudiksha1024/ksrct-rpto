import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuickLinks from './components/QuickLinks';
import ChatAssistant from './components/ChatAssistant';

import NCCHome from './pages/NCCHome';
import AirWing from './pages/AirWing';
import BlogDetail from './pages/BlogDetail';

// Styles
import './styles/global.css';
import './styles/header.css';
import './styles/navigation.css';
import './styles/ncc.css';
import './styles/airWing.css';
import './styles/responsive.css';

// Scroll to top helper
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

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <Navbar />

        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/ncc" replace />} />
            <Route path="/ncc" element={<NCCHome />} />
            <Route path="/ncc/air-wing" element={<AirWing />} />
            <Route path="/ncc/blog/:slug" element={<BlogDetail />} />
            <Route path="*" element={<Navigate to="/ncc" replace />} />
          </Routes>
        </main>

        <QuickLinks />
        <ChatAssistant />
        <Footer />
      </div>
    </BrowserRouter>
  );
}
