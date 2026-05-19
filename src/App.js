import React, { useEffect, useState } from 'react';
import './App.css';
import Navbar from './pages/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import HowItWorks from './components/Howitworks';
import CaseStudy from './components/Casestudy';
import Preloader from './components/Preloader';
import Team from './components/Team';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhyUs from './components/WhyUs';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && <Preloader />}
      <div className={`app-wrapper ${!loading ? 'loaded' : ''}`}>
        <Navbar />
        <Hero />
        <About />
        <Services />
        <HowItWorks />
        <CaseStudy />
        <WhyUs />
        <Team />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Blog />
        <Partners />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;