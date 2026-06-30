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
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [isBrandsHovered, setIsBrandsHovered] = useState(false);

  // Motor slideshow state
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

  const typewriterText = useTypewriter(["Sales", "Services", "Spares"]);

  return (
    <>
      {!isSection && (
        <SEO
          title="Industrial Motors & Pumps Manufacturer"
          description="Mahalaxmi Electrical Industry — Delhi-based manufacturer of industrial motors and pumps. 30+ years of excellence. IE3 efficiency. Pan-India service."
          keywords="industrial motors, electric motors, submersible pumps, centrifugal pumps, Delhi, India, electrical manufacturer"
        />
      )}

      {/* ─── HERO ───────────────────────────────────────────── */}
      <section style={{
        background: '#FFFFFF',
        minHeight: '93vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Animated grid background */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.75 }}>
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#E2E8F0" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          {/* Gradient blob behind motor area */}
          <div className="animate-blob" style={{
            position: 'absolute', top: '5%', right: '-8%',
            width: '650px', height: '550px',
            background: 'radial-gradient(ellipse, rgba(0,102,255,0.1) 0%, transparent 70%)',
          }} />
          <div style={{
            position: 'absolute', bottom: '0', left: '0',
            width: '40%', height: '60%',
            background: 'radial-gradient(ellipse at bottom left, rgba(0,170,255,0.06) 0%, transparent 65%)',
          }} />
        </div>

        {/* ── Category Strip (Inside Hero) ────────────────────── */}
        <div className="mei-category-strip" style={{
          padding: '1.5rem 0 0.5rem',
          overflowX: 'auto',
          whiteSpace: 'nowrap',
          WebkitOverflowScrolling: 'touch',
          width: '100%',
          position: 'relative',
          zIndex: 10
        }}>
          <div style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: '0 2rem',
            display: 'flex',
            gap: '0.75rem',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {productCategories.filter(c => c.id !== 'all').map((cat, idx) => {
              const colors = ['#0066FF', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#EC4899', '#14B8A6'];
              const color = colors[idx % colors.length];
              return (
                <Link
                  key={cat.id}
                  to={`/?category=${cat.id}#products`}
                  style={{
                    padding: '0.35rem 1rem',
                    borderRadius: '9999px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: color,
                    background: 'white',
                    border: `1.5px solid ${color}`,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 4px 12px ${color}30`;
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {cat.label}
                </Link>
              );
            })}
          </div>
        </div>
        <style>{`
          .mei-category-strip::-webkit-scrollbar {
            height: 4px;
          }
          .mei-category-strip::-webkit-scrollbar-track {
            background: transparent;
          }
          .mei-category-strip::-webkit-scrollbar-thumb {
            background: #D1D5DB;
            border-radius: 4px;
          }
        `}</style>

        {/* TWO-COLUMN HERO LAYOUT */}
        <div
          ref={heroRef}
          className="hero-layout-container container-custom"
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '4rem',
            padding: '5rem 1.5rem 2rem',
            position: 'relative',
            zIndex: 1,
            width: '100%',
          }}
        >
          {/* Left Column: Heading, Subtitle & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="hero-content-left"
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              textAlign: 'left',
              maxWidth: '640px',
            }}
          >
            <div
              onMouseEnter={() => setIsHeaderHovered(true)}
              onMouseLeave={() => setIsHeaderHovered(false)}
              style={{ position: 'relative', width: '100%', marginBottom: '1.5rem', cursor: 'pointer' }}
            >
              {/* Normal Title (Black + Gradient) */}
              <h1 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.5rem, 4.5vw, 4.2rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                color: '#0A0A0A',
                opacity: isHeaderHovered ? 0 : 1,
                transition: 'opacity 0.4s ease-in-out',
              }}>
                Mahalaxmi<br />
                <span className="bg-gradient-to-r from-[#0066FF] to-[#00AAFF] bg-clip-text text-transparent">
                  Electrical Industry
                </span>
              </h1>

              {/* Hovered Title (Electric Blue + Black) */}
              <h1 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.5rem, 4.5vw, 4.2rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                color: '#0066FF',
                opacity: isHeaderHovered ? 1 : 0,
                transition: 'opacity 0.4s ease-in-out',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}>
                Mahalaxmi<br />
                <span style={{ color: '#0A0A0A' }}>
                  Electrical Industry
                </span>
              </h1>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <a href="#products" className="btn-primary">
                Explore Products
              </a>
              <a href="#services" className="btn-outline">
                Explore Services
              </a>
            </div>

            {/* Trust Badges */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              marginTop: '3.5rem',
              flexWrap: 'wrap',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={18} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-gray-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  30+ Years Trust
                </span>
              </div>
              <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--color-gray-300)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Zap size={18} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-gray-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  IE3 Certified
                </span>
              </div>
              <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--color-gray-300)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={18} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-gray-600)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  Pan-India Delivery
                </span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Hero Product & Brands Showcase */}
          <div className="hero-center-motor" style={{ flexShrink: 0, width: 550, height: 550, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <InnovativeBrandsShowcase brands={brandImages} />
          </div>
        </div>

        {/* ROW 2: Sales, Services & Spares Layout */}
        <div
          className="brands-layout-container container-custom"
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '4rem',
            padding: '2rem 1.5rem 6rem',
            position: 'relative',
            zIndex: 1,
            width: '100%',
          }}
        >
          {/* Bottom Left: Motor Image in Circular Frame */}
          <div style={{ flexShrink: 0, width: 520, height: 520, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              style={{
                position: 'relative',
                width: '450px',
                height: '450px',
                borderRadius: '50%',
                background: 'white',
                border: '1.5px solid rgba(0, 102, 255, 0.15)',
                boxShadow: '0 20px 50px rgba(0, 102, 255, 0.08), inset 0 0 50px rgba(0,102,255,0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}
            >
              {/* Background Grid Pattern inside circle */}
              <div style={{ position: 'absolute', inset: 0, opacity: 0.4, zIndex: 0 }}>
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id="circle-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0066FF" strokeWidth="0.5" opacity="0.3"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#circle-grid)" />
                </svg>
              </div>

              {/* Decorative Concentric Rings */}
              <div style={{ position: 'absolute', inset: '1rem', borderRadius: '50%', border: '1px solid rgba(0, 102, 255, 0.08)', zIndex: 0 }} />
              <div style={{ position: 'absolute', inset: '3.5rem', borderRadius: '50%', border: '1px dashed rgba(0, 102, 255, 0.12)', zIndex: 0 }} />

              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentMotorIndex}
                  src={motorImages[currentMotorIndex]} 
                  alt="Industrial Motor"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    maxWidth: '88%',
                    maxHeight: '88%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 25px 35px rgba(0,0,0,0.2))',
                    position: 'relative',
                    zIndex: 2,
                    transform: 'translateY(10px)'
                  }}
                />
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bottom Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              textAlign: 'left',
              maxWidth: '540px',
            }}
          >
            <style>{`
              @keyframes blink-cursor {
                0%, 100% { border-color: transparent; }
                50% { border-color: #0066FF; }
              }
            `}</style>
            <div
              onMouseEnter={() => setIsBrandsHovered(true)}
              onMouseLeave={() => setIsBrandsHovered(false)}
              style={{ position: 'relative', width: '100%', marginBottom: '1.5rem', cursor: 'pointer' }}
            >
              {/* Normal Title */}
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: '#0A0A0A',
                opacity: isBrandsHovered ? 0 : 1,
                transition: 'opacity 0.4s ease-in-out',
                display: 'flex',
                alignItems: 'center'
              }}>
                We Provide{' '}
                <span className="bg-gradient-to-r from-[#0066FF] to-[#00AAFF] bg-clip-text text-transparent" style={{ marginLeft: '12px' }}>
                  {typewriterText}
                </span>
                <span style={{ 
                  display: 'inline-block',
                  height: '1em',
                  borderRight: '4px solid #0066FF',
                  animation: 'blink-cursor 1s step-end infinite',
                  marginLeft: '4px'
                }}></span>
              </h2>

              {/* Hovered Title */}
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 3.5vw, 3.2rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: '#0066FF',
                opacity: isBrandsHovered ? 1 : 0,
                transition: 'opacity 0.4s ease-in-out',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center'
              }}>
                We Provide{' '}
                <span style={{ color: '#0A0A0A', marginLeft: '12px' }}>
                  {typewriterText}
                </span>
                <span style={{ 
                  display: 'inline-block',
                  height: '1em',
                  borderRight: '4px solid #0A0A0A',
                  animation: 'blink-cursor 1s step-end infinite',
                  marginLeft: '4px'
                }}></span>
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ background: 'rgba(0, 102, 255, 0.1)', color: '#0066FF', padding: '0.6rem', borderRadius: '50%' }}>
                  <ShoppingCart size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '1.1rem', color: '#0A0A0A', marginBottom: '0.2rem' }}>New Equipment Sales</h4>
                  <p style={{ color: 'var(--color-gray-500)', fontSize: '0.95rem', lineHeight: 1.5 }}>Delivering high-quality, energy-efficient industrial motors and pumps tailored to your operational needs.</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '0.6rem', borderRadius: '50%' }}>
                  <Wrench size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '1.1rem', color: '#0A0A0A', marginBottom: '0.2rem' }}>Expert Services & Repairs</h4>
                  <p style={{ color: 'var(--color-gray-500)', fontSize: '0.95rem', lineHeight: 1.5 }}>Providing professional maintenance, rewinding, and repair services to keep your machinery running seamlessly.</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B', padding: '0.6rem', borderRadius: '50%' }}>
                  <Settings size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '1.1rem', color: '#0A0A0A', marginBottom: '0.2rem' }}>Genuine Spare Parts</h4>
                  <p style={{ color: 'var(--color-gray-500)', fontSize: '0.95rem', lineHeight: 1.5 }}>Supplying authentic and durable spares to ensure the longevity and reliability of your equipment.</p>
                </div>
              </div>
            </div>
            <a href="#services" className="btn-primary" style={{ padding: '0.75rem 2rem' }}>
              Explore Services
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div 
          onClick={() => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          style={{
            position: 'absolute',
            bottom: '4rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            cursor: 'pointer',
            zIndex: 10,
            opacity: 0.7,
            transition: 'opacity 0.3s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.7'; }}
        >
          <span style={{
            fontSize: '0.68rem',
            fontWeight: 600,
            color: 'var(--color-gray-500)',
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
              border: '1.5px solid var(--color-gray-400)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '5px',
            }}
          >
            <div style={{
              width: '3px',
              height: '7px',
              backgroundColor: 'var(--color-primary)',
              borderRadius: '1.5px',
            }} />
          </motion.div>
        </div>


        {/* Mobile responsive */}
        <style>{`
          @media (max-width: 992px) {
            .hero-layout-container, .brands-layout-container {
              flex-direction: column !important;
              gap: 3rem !important;
              padding: 4rem 1.5rem 2rem !important;
              text-align: center !important;
            }
            .brands-layout-container {
               padding: 2rem 1.5rem 5rem !important;
            }
            .hero-content-left {
              align-items: center !important;
              text-align: center !important;
              max-width: 100% !important;
            }
            .hero-content-left h1 {
              font-size: clamp(2.2rem, 8vw, 3.2rem) !important;
              margin-bottom: 1.2rem !important;
            }
            .hero-content-left p {
              max-width: 100% !important;
              margin-bottom: 2rem !important;
            }
            .hero-content-left div {
              justify-content: center !important;
            }
            .hero-center-motor {
              width: 100% !important;
              max-width: 440px !important;
              height: auto !important;
              aspect-ratio: 1 / 1 !important;
            }
          }
        `}</style>
      </section>
    </>
  );
}
