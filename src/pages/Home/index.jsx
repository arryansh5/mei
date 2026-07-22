import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Zap, MapPin, ShoppingCart, Wrench, Settings } from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { productCategories } from '../../data/products';


// ─── Interactive Motor Component ──────────────────────────────
const motorImages = [
  '/motor-.png',
  '/m4.png',
  '/m3.png',
  '/images-removebg-preview.png',
  '/61U9uB9gB5L-removebg-preview.png',
];

const brandImages = [
  '/abb-logo-png_seeklogo-1844.png',
  '/BellGossett.webp',
  '/bharat-bijlee-electric-motor-business-abb-group-business-thumbnail.jpg',
  '/cri.png',
  '/crompton-greaves7677.logowik.com.webp',
  '/flygt-logo-png-transparent.png',
  '/Grundfos-logo.png',
  '/Havells_Logo.svg.png',
  '/kirlosker.png',
  '/ksb_tech_pvt_ltd_logo-removebg-preview.png',
  '/lowara-logo-png_seeklogo-85885.png',
  '/spx-flow-logo-vector.png',
  '/wilo-20132635.logowik.com-removebg-preview.png',
  '/xylem-logo-png_seeklogo-252498.png',
];

const leftColumnBrands = [
  { name: 'ABB', logo: '/abb-logo-png_seeklogo-1844.png' },
  { name: 'BellGossett', logo: '/BellGossett.webp' },
  { name: 'Crompton', logo: '/crompton-greaves7677.logowik.com-removebg-preview.png' },
  { name: 'Flygt', logo: '/flygt-logo-png-transparent.png' },
  { name: 'Grundfos', logo: '/Grundfos-logo.png' },
  { name: 'Havells', logo: '/Havells_Logo.svg.png' },
  { name: 'C.R.I.', logo: '/cri.png' }
];

const rightColumnBrands = [
  { name: 'Kirloskar', logo: '/kirlosker.png' },
  { name: 'KSB', logo: '/ksb_tech_pvt_ltd_logo-removebg-preview.png' },
  { name: 'Lowara', logo: '/lowara-logo-png_seeklogo-85885.png' },
  { name: 'SPX Flow', logo: '/spx-flow-logo-vector.png' },
  { name: 'Wilo', logo: '/wilo-20132635.logowik.com-removebg-preview.png' },
  { name: 'Xylem', logo: '/xylem-logo-png_seeklogo-252498.png' },
  { name: 'Bharat Bijlee', logo: '/bharat-bijlee-electric-motor-business-abb-group-business-thumbnail.jpg' }
];

const leftColumnRepeated = [...leftColumnBrands, ...leftColumnBrands];
const rightColumnRepeated = [...rightColumnBrands, ...rightColumnBrands];

const thirdColumnBrands = [
  { name: 'ABB', logo: '/abb-logo-png_seeklogo-1844.png' },
  { name: 'Wilo', logo: '/wilo-20132635.logowik.com-removebg-preview.png' },
  { name: 'Grundfos', logo: '/Grundfos-logo.png' },
  { name: 'KSB', logo: '/ksb_tech_pvt_ltd_logo-removebg-preview.png' },
  { name: 'Crompton', logo: '/crompton-greaves7677.logowik.com-removebg-preview.png' },
  { name: 'SPX Flow', logo: '/spx-flow-logo-vector.png' },
  { name: 'Havells', logo: '/Havells_Logo.svg.png' },
];
const thirdColumnRepeated = [...thirdColumnBrands, ...thirdColumnBrands];

// Brand accent colors
const brandColors = {
  'ABB':           '#FF000F',
  'BellGossett':   '#003087',
  'Crompton':      '#E31837',
  'Flygt':         '#1B3A6B',
  'Grundfos':      '#002B5C',
  'Havells':       '#E31837',
  'C.R.I.':        '#00539B',
  'Kirloskar':     '#C8102E',
  'KSB':           '#003087',
  'Lowara':        '#0072CE',
  'SPX Flow':      '#005EB8',
  'Wilo':          '#D50032',
  'Xylem':         '#0096D6',
  'Bharat Bijlee': '#003087',
};

const shouldScaleBrand = (logo) => {
  return [
    '/cri.png',
    '/kirlosker.png',
    '/flygt-logo-png-transparent.png',
    '/BellGossett.webp',
    '/bharat-bijlee-electric-motor-business-abb-group-business-thumbnail.jpg',
    '/lowara-logo-png_seeklogo-85885.png'
  ].includes(logo);
};

const getBrandPadding = (logo) => {
  if (logo === '/bharat-bijlee-electric-motor-business-abb-group-business-thumbnail.jpg') {
    return '0.2rem';
  }
  if (shouldScaleBrand(logo)) {
    return '0.4rem';
  }
  return '1.6rem';
};

const getBrandImageSize = (logo) => {
  if (logo === '/bharat-bijlee-electric-motor-business-abb-group-business-thumbnail.jpg') {
    return '98%';
  }
  if (shouldScaleBrand(logo)) {
    return '96%';
  }
  return '90%';
};

function InteractiveCircle({ images, altText }) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000); // Cross-fade every 4 seconds
    return () => clearInterval(timer);
  }, [images.length]);

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: -dy * 14, y: dx * 14 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}
    >
      {/* Outer orbit ring */}
      <div style={{
        position: 'absolute',
        width: 520, height: 520,
        borderRadius: '50%',
        border: hovered ? '2.5px dashed rgba(0,102,255,0.45)' : '1.5px dashed rgba(0,102,255,0.15)',
        animation: 'spin 18s linear infinite',
        pointerEvents: 'none',
        transition: 'border 0.4s ease-in-out',
      }} />
      {/* Middle ring */}
      <div style={{
        position: 'absolute',
        width: 380, height: 380,
        borderRadius: '50%',
        border: hovered ? '2px solid rgba(0,102,255,0.35)' : '1px solid rgba(0,102,255,0.1)',
        animation: 'spin 12s linear infinite reverse',
        pointerEvents: 'none',
        transition: 'border 0.4s ease-in-out',
      }} />

      {/* Motor 3D container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          width: 370, height: 370,
          position: 'relative',
          cursor: 'grab',
          perspective: '900px',
          zIndex: 3,
        }}
      >
        {/* Electric glow pulse */}
        <div style={{
          position: 'absolute', inset: '-30px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(0,102,255,0.18) 0%, transparent 70%)',
          animation: 'pulse-ring 2.5s ease-out infinite',
          pointerEvents: 'none',
        }} />
        {/* Second glow pulse (offset) */}
        <div style={{
          position: 'absolute', inset: '-15px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(0,170,255,0.1) 0%, transparent 70%)',
          animation: 'pulse-ring 2.5s ease-out infinite',
          animationDelay: '1.25s',
          pointerEvents: 'none',
        }} />

        {/* The Motor Image — 3D tilt */}
        <div style={{
          width: '100%', height: '100%',
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: hovered ? 'transform 0.1s ease' : 'transform 0.6s cubic-bezier(0.4,0,0.2,1)',
          transformStyle: 'preserve-3d',
          borderRadius: '50%',
          overflow: 'hidden',
          background: 'radial-gradient(circle at center, #ffffff 65%, #f2f7fc 100%)',
          border: '5px solid #ffffff',
          boxShadow: hovered
            ? '0 25px 50px -12px rgba(0, 102, 255, 0.28), 0 0 30px rgba(0, 102, 255, 0.12), inset 0 0 12px rgba(0, 0, 0, 0.02)'
            : '0 16px 32px -12px rgba(0, 0, 0, 0.15), 0 4px 12px rgba(0, 0, 0, 0.05), inset 0 0 12px rgba(0, 0, 0, 0.01)',
          padding: '0.5rem',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}>
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={images[currentImageIndex]}
              alt={altText}
              draggable={false}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              style={{
                width: 'calc(100% - 1rem)',
                height: 'calc(100% - 1rem)',
                objectFit: 'contain',
                filter: hovered
                  ? 'drop-shadow(0 15px 25px rgba(0,102,255,0.3)) drop-shadow(0 0 10px rgba(0,170,255,0.15)) brightness(1.04)'
                  : 'drop-shadow(0 10px 18px rgba(0,0,0,0.12))',
                transition: 'filter 0.4s ease',
                userSelect: 'none',
                position: 'absolute',
                inset: '0.5rem',
              }}
            />
          </AnimatePresence>
        </div>

        {/* Shimmer overlay on hover */}
        {hovered && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%, rgba(0,102,255,0.05) 100%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }} />
        )}
      </div>

      {/* Tooltip hint */}
      <div style={{
        position: 'absolute',
        bottom: -32,
        left: '50%', transform: 'translateX(-50%)',
        fontSize: '0.75rem',
        color: 'var(--color-gray-400)',
        fontWeight: 500,
        letterSpacing: '0.04em',
        textAlign: 'center',
        whiteSpace: 'nowrap',
        opacity: hovered ? 0 : 0.8,
        transition: 'opacity 0.3s',
      }}>
        ↕ Move mouse to interact
      </div>

      {/* Slideshow Dots */}
      <div style={{
        position: 'absolute',
        bottom: -56,
        display: 'flex',
        gap: '0.6rem',
        zIndex: 10,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentImageIndex(idx)}
            aria-label={`Go to image ${idx + 1}`}
            style={{
              width: currentImageIndex === idx ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              backgroundColor: currentImageIndex === idx ? 'var(--color-primary)' : 'rgba(0,102,255,0.2)',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            onMouseEnter={(e) => {
              if (currentImageIndex !== idx) {
                e.currentTarget.style.backgroundColor = 'rgba(0,102,255,0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (currentImageIndex !== idx) {
                e.currentTarget.style.backgroundColor = 'rgba(0,102,255,0.2)';
              }
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// ─── Innovative 3D Brand Showcase ──────────────────────────────
function CyclingBrand({ images, interval }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <AnimatePresence mode="wait">
      <motion.img
        key={currentIndex}
        src={images[currentIndex]}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        style={{ width: '100%', height: '100%', objectFit: 'contain', position: 'absolute', inset: 0, userSelect: 'none' }}
        draggable={false}
      />
    </AnimatePresence>
  );
}

function InnovativeBrandsShowcase({ brands }) {
  const group1 = brands.slice(0, 5);
  const group2 = brands.slice(5, 10);
  const group3 = brands.slice(10);

  return (
    <div
      style={{
        width: 550, height: 550, position: 'relative',
        perspective: '1200px', display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}
    >
      {/* Background abstract tech ring */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', width: 480, height: 480, borderRadius: '50%',
          border: '1.5px dashed rgba(0,102,255,0.2)', pointerEvents: 'none'
        }}
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', width: 340, height: 340, borderRadius: '50%',
          border: '1px solid rgba(0,102,255,0.1)', pointerEvents: 'none'
        }}
      />

      {/* Core Glowing Hub */}
      <div style={{
         position: 'absolute', width: 140, height: 140, borderRadius: '50%',
         background: 'radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 70%)',
         animation: 'pulse-ring 3s infinite alternate', zIndex: 0
      }} />



      {/* Circle 1 */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '3%', left: '5%',
          width: 220, height: 220, borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.65)', backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.8)',
          boxShadow: '0 25px 50px rgba(0,102,255,0.15), inset 0 0 20px rgba(255,255,255,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '2.5rem', zIndex: 3, transformStyle: 'preserve-3d'
        }}
      >
        <motion.div animate={{ translateZ: 40 }} style={{ width: '100%', height: '100%', position: 'relative' }}>
           <CyclingBrand images={group1} interval={3200} />
        </motion.div>
      </motion.div>

      {/* Circle 2 */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', bottom: '5%', left: '25%',
          width: 260, height: 260, borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.75)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.9)',
          boxShadow: '0 35px 70px rgba(0,102,255,0.2), inset 0 0 25px rgba(255,255,255,0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '3rem', zIndex: 4, transformStyle: 'preserve-3d'
        }}
      >
        <motion.div animate={{ translateZ: 60 }} style={{ width: '100%', height: '100%', position: 'relative' }}>
           <CyclingBrand images={group2} interval={3600} />
        </motion.div>
      </motion.div>

      {/* Circle 3 */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '15%', right: '2%',
          width: 200, height: 200, borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.55)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.6)',
          boxShadow: '0 20px 40px rgba(0,102,255,0.1), inset 0 0 15px rgba(255,255,255,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '2.2rem', zIndex: 2, transformStyle: 'preserve-3d'
        }}
      >
        <motion.div animate={{ translateZ: 30 }} style={{ width: '100%', height: '100%', position: 'relative' }}>
           <CyclingBrand images={group3} interval={2900} />
        </motion.div>
      </motion.div>
    </div>
  );
}

// ─── Scroll Reveal Hook ────────────────────────────────────────
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

function useTypewriter(words, typingSpeed = 100, deletingSpeed = 50, pauseTime = 1500) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer;
    const current = loopNum % words.length;
    const fullText = words[current];

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(fullText.substring(0, text.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setText(fullText.substring(0, text.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && text === fullText) {
      timer = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}

export default function Home({ isSection }) {
  const [heroRef, heroVisible] = useReveal();
  const [isBrandsHovered, setIsBrandsHovered] = useState(false);

  // Motor slideshow state (used in bottom section)
  const motorImages = [
    '/61U9uB9gB5L-removebg-preview.png',
    '/images-removebg-preview.png',
    '/m3.png',
    '/m4.png',
    '/motor-.png'
  ];
  const [currentMotorIndex, setCurrentMotorIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentMotorIndex(prev => (prev + 1) % motorImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Cycling words for the section heading
  const cycleWords = ['Service', 'Spare', 'Sales'];
  const [cycleIndex, setCycleIndex] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);
  const [headingHovered, setHeadingHovered] = useState(false);
  const [heroHeadingHovered, setHeroHeadingHovered] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setWordVisible(false);
      setTimeout(() => {
        setCycleIndex(prev => (prev + 1) % cycleWords.length);
        setWordVisible(true);
      }, 350);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {!isSection && (
        <SEO
          title="Industrial Motors & Pumps Manufacturer"
          description="Mahalaxmi Electrical Industry — Delhi-based manufacturer of industrial motors and pumps. 30+ years of excellence. IE3 efficiency. Pan-India service."
          keywords="industrial motors, electric motors, submersible pumps, centrifugal pumps, Delhi, India, electrical manufacturer"
        />
      )}

      {/* ─── NEW HERO ───────────────────────────────────────────── */}
      <section 
        style={{
          background: '#FFFFFF',
          height: '100vh',
          display: 'flex',
          alignItems: 'stretch',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '68px',
        }}
      >
        {/* Animated grid background */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.8, pointerEvents: 'none', mixBlendMode: 'multiply' }}>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <defs>
              <pattern id="hero-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#F1F5F9" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>
        </div>

        {/* Ambient lighting blobs */}
        <div style={{
          position: 'absolute', top: '10%', left: '15%',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(94, 82, 246, 0.05) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }} />

        <div style={{
          position: 'absolute', top: '20%', right: '10%',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(94, 82, 246, 0.04) 0%, rgba(56, 189, 248, 0.04) 50%, transparent 80%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }} />

        {/* Columns Layout Container */}
        <div 
          className="hero-columns-layout" 
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            width: '100%',
            maxWidth: '100%',
            padding: '0 8%',
            height: '100%',
          }}
        >
          {/* Left Side: Columns Wrapper (2 vertical marquees side-by-side) */}
          <div 
            className="hero-left-columns"
            style={{
              display: 'flex',
              gap: '1.5rem',
              width: '540px',
              height: '100%',
              overflow: 'hidden',
              position: 'relative',
              marginLeft: '4rem',
            }}
          >
            {/* Column 1: Scrolling Up */}
            <div 
              className="hero-scroll-column-left"
              style={{
                width: '260px',
                height: '100%',
                overflow: 'hidden',
              }}
            >
              <div 
                className="scroll-column-up"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2.2rem',
                  animation: 'scroll-up 28s linear infinite',
                }}
              >
                {leftColumnRepeated.map((item, idx) => (
                  <div
                    key={`${item.name}-left-${idx}`}
                    style={{
                      width: '240px',
                      height: '180px',
                      background: 'rgba(255, 255, 255, 0.18)',
                      border: 'none',
                      borderRadius: '16px',
                      boxShadow: `0 4px 18px rgba(0,0,0,0.02), inset 0 2px 4px rgba(255, 255, 255, 0.35)`,
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: getBrandPadding(item.logo),
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={item.logo}
                      alt={`${item.name} logo`}
                      style={{
                        width: getBrandImageSize(item.logo),
                        height: getBrandImageSize(item.logo),
                        objectFit: 'contain',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Scrolling Down */}
            <div 
              className="hero-scroll-column-right"
              style={{
                width: '260px',
                height: '100%',
                overflow: 'hidden',
              }}
            >
              <div 
                className="scroll-column-down"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2.2rem',
                  animation: 'scroll-down 28s linear infinite',
                }}
              >
                {rightColumnRepeated.map((item, idx) => (
                  <div
                    key={`${item.name}-right-${idx}`}
                    style={{
                      width: '240px',
                      height: '180px',
                      background: 'rgba(255, 255, 255, 0.18)',
                      border: 'none',
                      borderRadius: '16px',
                      boxShadow: `0 4px 18px rgba(0,0,0,0.02), inset 0 2px 4px rgba(255, 255, 255, 0.35)`,
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: getBrandPadding(item.logo),
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={item.logo}
                      alt={`${item.name} logo`}
                      style={{
                        width: getBrandImageSize(item.logo),
                        height: getBrandImageSize(item.logo),
                        objectFit: 'contain',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Vertical Divider Line */}
          <div 
            className="hero-vertical-divider"
            style={{
              width: '1px',
              height: '60%',
              background: 'linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.06) 15%, rgba(0, 0, 0, 0.06) 85%, transparent)',
              marginLeft: '4rem',
            }} 
          />

          {/* Right Side: Center/Right Text Area */}
          <div 
            className="hero-right-content"
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              maxWidth: '550px',
              textAlign: 'left',
              paddingLeft: '4rem',
            }}
          >
            <style>{`
              @keyframes hero-blink {
                0%, 100% { border-color: transparent; }
                50% { border-color: #3F33D7; }
              }
              .hero-cursor {
                display: inline-block;
                height: 0.85em;
                border-right: 6px solid #3F33D7;
                animation: hero-blink 0.8s step-end infinite;
                margin-left: 4px;
              }
              @keyframes scroll-up {
                0% { transform: translateY(0); }
                100% { transform: translateY(-50%); }
              }
              @keyframes scroll-down {
                0% { transform: translateY(-50%); }
                100% { transform: translateY(0); }
              }
              @media (max-width: 992px) {
                .hero-left-columns, .hero-vertical-divider {
                  display: none !important;
                }
                .hero-right-content {
                  max-width: 100% !important;
                  align-items: center !important;
                  text-align: center !important;
                  padding: 0 1rem !important;
                }
              }
            `}</style>
            


            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', marginBottom: '1.8rem' }}>
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                onMouseEnter={() => setHeroHeadingHovered(true)}
                onMouseLeave={() => setHeroHeadingHovered(false)}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(3rem, 7.5vw, 6.5rem)',
                  fontWeight: 900,
                  lineHeight: 1.0,
                  letterSpacing: '-0.04em',
                  marginBottom: '0.5rem',
                  userSelect: 'none',
                  cursor: 'default',
                  transform: heroHeadingHovered ? 'translateY(-3px)' : 'translateY(0)',
                  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <span style={{
                  color: heroHeadingHovered ? 'var(--color-primary)' : '#0F172A',
                  transition: 'color 0.3s ease',
                }}>
                  Mahalaxmi Electrical{' '}
                </span>
                <span style={{
                  color: heroHeadingHovered ? '#0F172A' : 'var(--color-primary)',
                  transition: 'color 0.3s ease',
                }}>
                  Industry
                </span>
              </motion.h1>
              

            </div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              style={{
                fontSize: 'clamp(0.95rem, 1.2vw, 1.1rem)',
                color: '#475569',
                lineHeight: '1.6',
                marginBottom: '2.5rem',
                maxWidth: '480px',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Delivering world-class sales, expert repair services, and authentic spares for top industrial pump and motor brands across industries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <a
                href="#products"
                style={{
                  borderRadius: '9999px',
                  padding: '0.85rem 2.5rem',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  background: '#3F33D7',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 4px 20px rgba(63, 51, 215, 0.25)',
                  display: 'inline-block',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#201594';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(63, 51, 215, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#3F33D7';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(63, 51, 215, 0.25)';
                }}
              >
                Explore Products
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div 
          onClick={() => {
            const overviewSection = document.getElementById('services-overview');
            if (overviewSection) {
              overviewSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          style={{
            position: 'absolute',
            bottom: '2.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            cursor: 'pointer',
            zIndex: 10,
            opacity: 0.8,
            transition: 'opacity 0.3s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.8'; }}
        >
          <span style={{
            fontSize: '0.68rem',
            fontWeight: 600,
            color: '#475569',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            userSelect: 'none',
          }}>
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '20px',
              height: '32px',
              borderRadius: '10px',
              border: '1.5px solid rgba(0,0,0,0.25)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '5px',
            }}
          >
            <div style={{
              width: '3px',
              height: '7px',
              backgroundColor: '#3F33D7',
              borderRadius: '1.5px',
            }} />
          </motion.div>
        </div>
      </section>

      {/* ─── ROW 2 SECTION (SPLIT TO WHITE BACKGROUND) ───────────────── */}
      <section
        id="services-overview"
        style={{
          background: '#FFFFFF',
          padding: '5rem 0 0 0',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid #F3F4F6'
        }}
      >
        <div
          ref={heroRef}
          className="brands-layout-container container-custom"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4rem',
            position: 'relative',
            zIndex: 1,
            width: '100%',
          }}
        >
          {/* Top: Text & Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              width: '100%',
              maxWidth: '800px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <h2
              onMouseEnter={() => setHeadingHovered(true)}
              onMouseLeave={() => setHeadingHovered(false)}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '18px',
                flexWrap: 'wrap',
                cursor: 'default',
                transform: headingHovered ? 'translateY(-3px)' : 'translateY(0)',
                transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <span style={{
                color: headingHovered ? 'var(--color-primary)' : '#0A0A0A',
                transition: 'color 0.3s ease',
              }}>
                We Provide
              </span>
              <span
                style={{
                  background: headingHovered
                    ? 'none'
                    : 'linear-gradient(135deg, #0066FF, #00AAFF)',
                  WebkitBackgroundClip: headingHovered ? 'unset' : 'text',
                  WebkitTextFillColor: headingHovered ? '#0A0A0A' : 'transparent',
                  backgroundClip: headingHovered ? 'unset' : 'text',
                  color: headingHovered ? '#0A0A0A' : 'transparent',
                  opacity: wordVisible ? 1 : 0,
                  transform: wordVisible ? 'translateY(0)' : 'translateY(-8px)',
                  transition: 'opacity 0.35s ease, transform 0.35s ease, color 0.3s ease, -webkit-text-fill-color 0.3s ease',
                  display: 'inline-block',
                  minWidth: '140px',
                  textAlign: 'left',
                }}
              >
                {cycleWords[cycleIndex]}
              </span>
            </h2>

            <div style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', maxWidth: '220px', textAlign: 'left' }}>
                <div style={{ background: 'rgba(0,102,255,0.1)', color: '#0066FF', padding: '0.6rem', borderRadius: '50%', flexShrink: 0 }}>
                  <ShoppingCart size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '1rem', color: '#0A0A0A', marginBottom: '0.2rem' }}>Sales</h4>
                  <p style={{ color: 'var(--color-gray-500)', fontSize: '0.875rem', lineHeight: 1.5 }}>Dealing in all types of brands — ABB, Grundfos, Kirloskar, KSB, Wilo, Crompton & more.</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', maxWidth: '220px', textAlign: 'left' }}>
                <div style={{ background: 'rgba(16,185,129,0.1)', color: '#10B981', padding: '0.6rem', borderRadius: '50%', flexShrink: 0 }}>
                  <Wrench size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '1rem', color: '#0A0A0A', marginBottom: '0.2rem' }}>Service & Repair</h4>
                  <p style={{ color: 'var(--color-gray-500)', fontSize: '0.875rem', lineHeight: 1.5 }}>Motor rewinding, pump repair, on-site maintenance & 24/7 emergency breakdown support.</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', maxWidth: '220px', textAlign: 'left' }}>
                <div style={{ background: 'rgba(245,158,11,0.1)', color: '#F59E0B', padding: '0.6rem', borderRadius: '50%', flexShrink: 0 }}>
                  <Settings size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '1rem', color: '#0A0A0A', marginBottom: '0.2rem' }}>Spare Parts</h4>
                  <p style={{ color: 'var(--color-gray-500)', fontSize: '0.875rem', lineHeight: 1.5 }}>Genuine spare parts for motors & pumps — bearings, capacitors, impellers, seals & more.</p>
                </div>
              </div>
            </div>
            <a href="#services" className="btn-primary" style={{ padding: '0.75rem 2rem' }}>Explore Services</a>
          </motion.div>

          {/* Bottom: Full-width 3-Column Brand Marquee */}
          <div style={{
            width: '100vw',
            marginLeft: 'calc(-50vw + 50%)',
            height: '400px',
            display: 'flex',
            gap: '1.5rem',
            overflow: 'hidden',
            position: 'relative',
            maskImage: 'linear-gradient(to bottom, transparent, white 6%, white 94%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, white 6%, white 94%, transparent)',
            padding: '0 1.5rem',
          }}>
            {/* Col A — scroll up */}
            <div style={{ width: '260px', height: '100%', overflow: 'hidden' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', animation: 'scroll-up 26s linear infinite' }}>
                {leftColumnRepeated.map((item, idx) => (
                  <div key={`svc-left-${idx}`} style={{
                    width: '240px', height: '170px',
                    background: 'rgba(255, 255, 255, 0.18)',
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: `0 4px 18px rgba(0,0,0,0.02), inset 0 2px 4px rgba(255, 255, 255, 0.35)`,
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: getBrandPadding(item.logo), flexShrink: 0,
                    transition: 'box-shadow 0.3s ease',
                  }}>
                    <img src={item.logo} alt={item.name} style={{ width: getBrandImageSize(item.logo), height: getBrandImageSize(item.logo), objectFit: 'contain' }} />
                  </div>
                ))}
              </div>
            </div>
            {/* Col B — scroll down */}
            <div style={{ width: '260px', height: '100%', overflow: 'hidden' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', animation: 'scroll-down 30s linear infinite' }}>
                {rightColumnRepeated.map((item, idx) => (
                  <div key={`svc-right-${idx}`} style={{
                    width: '240px', height: '170px',
                    background: 'rgba(255, 255, 255, 0.18)',
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: `0 4px 18px rgba(0,0,0,0.02), inset 0 2px 4px rgba(255, 255, 255, 0.35)`,
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: getBrandPadding(item.logo), flexShrink: 0,
                    transition: 'box-shadow 0.3s ease',
                  }}>
                    <img src={item.logo} alt={item.name} style={{ width: getBrandImageSize(item.logo), height: getBrandImageSize(item.logo), objectFit: 'contain' }} />
                  </div>
                ))}
              </div>
            </div>
            {/* Col C — scroll up (slower) */}
            <div style={{ width: '260px', height: '100%', overflow: 'hidden' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', animation: 'scroll-up 22s linear infinite' }}>
                {thirdColumnRepeated.map((item, idx) => (
                  <div key={`svc-third-${idx}`} style={{
                    width: '240px', height: '170px',
                    background: 'rgba(255, 255, 255, 0.18)',
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: `0 4px 18px rgba(0,0,0,0.02), inset 0 2px 4px rgba(255, 255, 255, 0.35)`,
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: getBrandPadding(item.logo), flexShrink: 0,
                    transition: 'box-shadow 0.3s ease',
                  }}>
                    <img src={item.logo} alt={item.name} style={{ width: getBrandImageSize(item.logo), height: getBrandImageSize(item.logo), objectFit: 'contain' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Mobile responsive styles */}
        <style>{`
          @media (max-width: 992px) {
            .brands-layout-container {
              flex-direction: column !important;
              gap: 3rem !important;
              padding: 4rem 1.5rem 2rem !important;
              text-align: center !important;
            }
            .brands-layout-container > div {
              width: 100% !important;
              max-width: 440px !important;
              height: auto !important;
              aspect-ratio: 1 / 1 !important;
            }
            .brands-layout-container > div:last-child {
              align-items: center !important;
              text-align: center !important;
            }
          }
          @media (max-width: 768px) {
            .floating-brand-chip-Havells, .floating-brand-chip-Wilo, .floating-brand-chip-KSB {
              display: none !important;
            }
            .floating-brand-chip {
              transform: scale(0.7) !important;
            }
          }
        `}</style>
      </section>
    </>
  );
}
