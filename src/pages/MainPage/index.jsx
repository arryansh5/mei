import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SEO } from '../../hooks/useSEO';
import Home from '../Home';
import Products from '../Products';
import Services from '../Services';
import Contact from '../Contact';

const sections = ['home', 'products', 'services', 'contact'];

const seoData = {
  home: {
    title: "Industrial Motors & Pumps Manufacturer",
    description: "Mahalaxmi Electrical Industry — Delhi-based manufacturer of industrial motors and pumps. 30+ years of excellence. IE3 efficiency. Pan-India service.",
    keywords: "industrial motors, electric motors, submersible pumps, centrifugal pumps, Delhi, India, electrical manufacturer"
  },
  products: {
    title: "Products — Motors & Pumps",
    description: "Browse MEI's complete range of industrial electric motors and pumps. Single phase, three phase, submersible, centrifugal, and monoblock — all in one place.",
    keywords: "industrial motors, electric motors, submersible pumps, centrifugal pumps, monoblock pumps, buy motors india"
  },
  services: {
    title: "Services — Installation, Maintenance & Repair",
    description: "MEI offers professional motor and pump installation, preventive maintenance, repair, annual maintenance contracts, and 24/7 emergency support across India.",
    keywords: "motor installation service, pump repair delhi, electrical motor maintenance, AMC contract motors"
  },
  contact: {
    title: "Contact Us",
    description: "Get in touch with Mahalaxmi Electrical Industry. Call, email, or visit us at our Delhi factory. Emergency support available 24/7.",
    keywords: "contact mahalaxmi electrical, motor supplier delhi, pump manufacturer contact india"
  }
};

export default function MainPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const isScrollingRef = useRef(false);

  const currentHash = location.hash.replace('#', '') || 'home';
  const activeSEO = seoData[currentHash] || seoData.home;

  // Scroll to hash on load or hash change
  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      const id = hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        isScrollingRef.current = true;
        
        // Wait slightly for elements to render/settle
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
          
          // Re-enable observer once smooth scroll finishes (approx 800ms)
          const doneTimer = setTimeout(() => {
            isScrollingRef.current = false;
          }, 850);
          return () => clearTimeout(doneTimer);
        }, 100);
        
        return () => clearTimeout(timer);
      }
    } else {
      isScrollingRef.current = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const timer = setTimeout(() => {
        isScrollingRef.current = false;
      }, 850);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  // Set up Intersection Observer to track active section on scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -45% 0px', // Middle band to detect active section
      threshold: 0,
    };

    const observerCallback = (entries) => {
      if (isScrollingRef.current) return;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const currentSection = location.hash.replace('#', '') || 'home';
          if (id !== currentSection) {
            navigate('/#' + id, { replace: true });
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [location.hash, navigate]);

  const videoRef = useRef(null);

  // Force autoplay video on mount (helps bypass strict mobile/browser autoplay restrictions)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch((err) => {
        console.warn("Autoplay error:", err);
      });
    }
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', position: 'relative' }}>
      <SEO
        title={activeSEO.title}
        description={activeSEO.description}
        keywords={activeSEO.keywords}
      />
      
      {/* Fixed Full Page Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          zIndex: 0,
          opacity: 0.45,
          pointerEvents: 'none',
        }}
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <div id="home" style={{ scrollMarginTop: '0px' }}>
          <Home isSection={true} />
        </div>
        <div id="products" style={{ scrollMarginTop: '80px' }}>
          <Products isSection={true} />
        </div>
        <div id="services" style={{ scrollMarginTop: '80px' }}>
          <Services isSection={true} />
        </div>
        <div id="contact" style={{ scrollMarginTop: '80px' }}>
          <Contact isSection={true} />
        </div>
      </div>
    </div>
  );
}
