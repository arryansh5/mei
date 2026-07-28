import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageSquare } from 'lucide-react';

const navLinks = [
  { path: '/#home',     label: 'Home',     hash: '#home' },
  { path: '/#products', label: 'Products', hash: '#products' },
  { path: '/about',     label: 'About',    hash: null },
  { path: '/#services', label: 'Services', hash: '#services' },
  { path: '/#contact',  label: 'Contact',  hash: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => { setIsOpen(false); }, [location]);

  React.useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 900) setIsOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: scrolled
            ? 'rgba(53, 49, 210, 0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none',
          transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease',
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: '0 2.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '72px',
          }}
        >
          {/* ── Logo ─────────────────────────────────────── */}
          <Link to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '1.5rem',
                color: scrolled ? '#FFFFFF' : '#0F172A',
                letterSpacing: '-0.03em',
                lineHeight: 1,
                transition: 'color 0.3s ease',
              }}
            >
              MEI
            </span>
          </Link>

          {/* ── Desktop Nav Links ─────────────────────────── */}
          <div
            className="mei-nav-links"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              marginLeft: 'auto',
              marginRight: '0',
            }}
          >
            {navLinks.map(({ path, label, hash }) => {
              const currentHash = location.hash || '#home';
              const active =
                hash === null
                  ? location.pathname === '/about'
                  : location.pathname === '/' && hash === currentHash;
              const linkColor = scrolled
                ? (active ? '#FFFFFF' : 'rgba(255,255,255,0.72)')
                : (active ? '#5552FF' : '#475569');
              const linkBg = scrolled
                ? (active ? 'rgba(255,255,255,0.12)' : 'transparent')
                : (active ? 'rgba(85,82,255,0.08)' : 'transparent');

              return (
                <Link
                  key={path}
                  to={path}
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: '6px',
                    fontSize: '0.875rem',
                    fontWeight: active ? 700 : 500,
                    letterSpacing: '0.04em',
                    color: linkColor,
                    background: linkBg,
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.18s ease, background 0.18s ease',
                    position: 'relative',
                  }}
                  onMouseEnter={e => {
                    if (!active) {
                      e.currentTarget.style.color = scrolled ? '#FFFFFF' : '#5552FF';
                      e.currentTarget.style.background = scrolled ? 'rgba(255,255,255,0.1)' : 'rgba(85,82,255,0.08)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!active) {
                      e.currentTarget.style.color = scrolled ? 'rgba(255,255,255,0.72)' : '#475569';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      style={{
                        position: 'absolute',
                        bottom: '-2px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 4,
                        height: 4,
                        borderRadius: '50%',
                        background: scrolled ? '#FFFFFF' : '#5552FF',
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Right: Justdial Button + Get Quote CTA + Hamburger ─────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginLeft: '1.5rem' }}>
            <a
              href="https://jsdl.in/DT-23ELX96YNLT"
              target="_blank"
              rel="noopener noreferrer"
              title="Mahalaxmi Electrical Industry on Justdial"
              className="mei-justdial-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: '#FF6A00',
                color: '#FFFFFF',
                padding: '0.5rem 1.1rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 700,
                fontSize: '0.82rem',
                letterSpacing: '0.03em',
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(255, 106, 0, 0.28)',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.background = '#E55F00';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(255, 106, 0, 0.38)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = '#FF6A00';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(255, 106, 0, 0.28)';
              }}
            >
              <span style={{
                background: '#FFFFFF',
                color: '#FF6A00',
                borderRadius: '4px',
                padding: '0.1rem 0.35rem',
                fontSize: '0.72rem',
                fontWeight: 900,
                lineHeight: 1
              }}>jd</span>
              Justdial
            </a>

            <a
              href={`https://wa.me/919811138504?text=${encodeURIComponent('Hello Mahalaxmi Electrical Industry, I would like to get a quote for your products.')}`}
              target="_blank"
              rel="noreferrer"
              className="mei-get-quote"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                border: scrolled ? '1.5px solid #FFFFFF' : '1.5px solid #5552FF',
                background: scrolled ? '#FFFFFF' : '#5552FF',
                color: scrolled ? '#5552FF' : 'white',
                padding: '0.5rem 1.4rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: '0.85rem',
                letterSpacing: '0.04em',
                textDecoration: 'none',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = scrolled ? '#5552FF' : '#FFFFFF';
                e.currentTarget.style.color = scrolled ? '#FFFFFF' : '#5552FF';
                e.currentTarget.style.borderColor = scrolled ? '#FFFFFF' : '#5552FF';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = scrolled ? '#FFFFFF' : '#5552FF';
                e.currentTarget.style.color = scrolled ? '#5552FF' : 'white';
                e.currentTarget.style.borderColor = scrolled ? '#FFFFFF' : '#5552FF';
              }}
            >
              <MessageSquare size={14} /> Get Quote
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="mei-hamburger"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              style={{
                display: 'none',
                background: scrolled ? 'rgba(255,255,255,0.1)' : 'rgba(85,82,255,0.08)',
                border: scrolled ? '1px solid rgba(255,255,255,0.25)' : '1px solid rgba(85,82,255,0.2)',
                borderRadius: '8px',
                padding: '0.45rem',
                cursor: 'pointer',
                color: scrolled ? '#FFFFFF' : '#0F172A',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? 'x' : 'menu'}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.15 }}
                  style={{ display: 'flex' }}
                >
                  {isOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* ── Mobile Menu Dropdown ─────────────────────────────── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              style={{
                overflow: 'hidden',
                background: '#0F172A',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{ padding: '0.75rem 1.5rem 1.25rem' }}>
                {navLinks.map(({ path, label, hash }) => {
                  const currentHash = location.hash || '#home';
                  const active =
                    hash === null
                      ? location.pathname === '/about'
                      : location.pathname === '/' && hash === currentHash;
                  return (
                    <Link
                      key={path}
                      to={path}
                      onClick={() => setIsOpen(false)}
                      style={{
                        display: 'block',
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        fontSize: '0.95rem',
                        fontWeight: active ? 700 : 500,
                        color: active ? '#FFFFFF' : 'rgba(255,255,255,0.75)',
                        background: active ? 'rgba(255,255,255,0.12)' : 'transparent',
                        textDecoration: 'none',
                        marginBottom: '0.15rem',
                        transition: 'background 0.15s',
                      }}
                    >
                      {label}
                    </Link>
                  );
                })}
                <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <a
                    href="https://jsdl.in/DT-23ELX96YNLT"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      background: '#FF6A00',
                      color: 'white',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      textDecoration: 'none'
                    }}
                  >
                    <span style={{ background: '#FFFFFF', color: '#FF6A00', borderRadius: '4px', padding: '0.1rem 0.35rem', fontSize: '0.75rem', fontWeight: 900 }}>jd</span> Find us on Justdial
                  </a>

                  <a
                    href={`https://wa.me/919811138504?text=${encodeURIComponent('Hello Mahalaxmi Electrical Industry, I would like to get a quote for your products.')}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="btn-outline"
                    style={{ width: '100%', justifyContent: 'center', padding: '0.75rem 1rem', borderRadius: '10px', textDecoration: 'none' }}
                  >
                    <MessageSquare size={16} /> Send Enquiry
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <style>{`
        @media (max-width: 900px) {
          .mei-nav-links { display: none !important; }
          .mei-hamburger { display: flex !important; }
          .mei-get-quote { display: none !important; }
        }
        @media (min-width: 901px) {
          .mei-hamburger { display: none !important; }
          .mei-nav-links { display: flex !important; }
          .mei-get-quote { display: inline-flex !important; }
        }
      `}</style>
    </>
  );
}
