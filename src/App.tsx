import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Contact from './components/Contact';

// Helper to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// 404 Component
const NotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] pt-32 text-center px-6 bg-zenith-black">
    <h1 className="font-serif text-6xl text-white mb-4">404</h1>
    <p className="text-gray-400 mb-8">The page you are looking for does not exist.</p>
    <Link to="/" className="px-8 py-3 bg-zenith-gold text-zenith-black font-bold uppercase tracking-widest hover:bg-white transition-colors">
      Return Home
    </Link>
  </div>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="bg-zenith-black min-h-screen text-white selection:bg-zenith-gold selection:text-black font-sans flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Portfolio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<div className="pt-20"><Contact /></div>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        {/* 
            Footer Logic:
            The Contact component serves as the site Footer.
            We want to show it on every page EXCEPT the dedicated Contact page 
            (because the contact page already renders it in the main block above).
        */}
        <Routes>
           <Route path="/contact" element={<></>} /> 
           {/* Render footer on all other routes, including 404 */}
           <Route path="*" element={<Contact />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;