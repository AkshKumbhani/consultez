import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Service from './components/Service/Service';
import Services from './components/Services/Services';
import Mission from './components/Mission/Mission';
import Growth from './components/Growth/Growth';
import Process from './components/Process/Process';
import CaseStudy from './components/CaseStudy/CaseStudy';
import Strategy from './components/Strategy/Strategy';
import Team from './components/Team/Team';
import Faq from './components/Faq/Faq';
import Testimonial from './components/Testimonial/Testimonial';
import Blog from './components/Blog/Blog';
import Footer from './components/Footer/Footer';
import Contact from './components/Contact/Contact';
import AboutPage from './components/AboutPage/AboutPage';
import NewsGrid from './components/NewsGrid/NewsGrid';
import ServiceDetails from './components/ServiceDetails/ServiceDetails';
import AdminPanel from './components/AdminPanel/AdminPanel';
import Pricing from './components/Pricing/Pricing';


const HomePage = () => (
  <>
    <Hero />
    <About />
    <Service />
    <Mission />
    <Growth />
    <Process />
    <CaseStudy />
    <Strategy />
    <Team />
    <Faq />
    <Testimonial />
    <Blog />
  </>
);

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="App">
      {!isAdmin && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetails />} />
        <Route path="/service-details" element={<ServiceDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/news-grid" element={<NewsGrid />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>
      {!isAdmin && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

export default App;

