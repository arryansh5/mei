import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageSquare } from 'lucide-react';

const navLinks = [
  { path: '/#home', label: 'Home', hash: '#home' },
  { path: '/#about', label: 'About', hash: '#about' },
  { path: '/#products', label: 'Products', hash: '#products' },
  { path: '/#services', label: 'Services', hash: '#services' },
  { path: '/#blog', label: 'Blog', hash: '#blog' },
  { path: '/#contact', label: 'Contact', hash: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Close mobile menu when resizing to desktop
  React.useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 900) setIsOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          background: 'white',
          borderBottom: scrolled ? '1px solid #EBEBEB' : '1px solid transparent',
          boxShadow: scrolled ? '0 2px 16px rgba(0,0,0,0.06)' : 'none',
          transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: '0 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '68px',
          }}
        >
          {/* ── Logo ─────────────────────────────────────── */}
          <Link
            to="/"
            style={{ textDecoration: 'none', flexShrink: 0 }}
          >
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 900,
                fontSize: '1.35rem',
                color: '#0A0A0A',
                letterSpacing: '-0.02em',
                lineHeight: 1,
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
              gap: '0.15rem',
              marginLeft: 'auto',
              marginRight: '0',
            }}
          >
            {navLinks.map(({ path, label, hash }) => {
              const currentHash = location.hash || '#home';
              const active = location.pathname === '/' && hash === currentHash;
              return (
                <Link
                  key={path}
                  to={path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.2rem',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '6px',
                    fontSize: '0.875rem',
                    fontWeight: active ? 700 : 500,
                    color: active ? '#0066FF' : '#1A1A1A',
                    background: 'transparent',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.18s ease, background 0.18s ease',
                    position: 'relative',
                  }}
                  onMouseEnter={e => {
                    if (!active) {
                      e.currentTarget.style.color = '#0066FF';
                      e.currentTarget.style.background = '#F0F5FF';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!active) {
                      e.currentTarget.style.color = '#1A1A1A';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {label}
                  {/* Active underline dot */}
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
                        background: '#0066FF',
                      }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Right: Get Quote CTA + Hamburger ─────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: '1rem' }}>
            {/* Desktop: Get Quote CTA */}
            <Link
              to="/enquiry"
              className="mei-get-quote btn-primary"
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem', gap: '0.4rem' }}
            >
              <MessageSquare size={15} /> Get Quote
            </Link>
            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="mei-hamburger"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              style={{
                display: 'none',
                background: 'none',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                padding: '0.45rem',
                cursor: 'pointer',
                color: '#1A1A1A',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.2s',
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

        {/* ── Mobile Drawer ────────────────────────────────── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              style={{
                borderTop: '1px solid #F3F4F6',
                background: 'white',
                overflow: 'hidden',
              }}
            >
              <div style={{ padding: '0.75rem 1.5rem 1.25rem' }}>
                {navLinks.map(({ path, label, hash }) => {
                  const currentHash = location.hash || '#home';
                  const active = location.pathname === '/' && hash === currentHash;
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
                        color: active ? '#0066FF' : '#1A1A1A',
                        background: active ? '#EFF6FF' : 'transparent',
                        textDecoration: 'none',
                        marginBottom: '0.15rem',
                        transition: 'background 0.15s',
                      }}
                    >
                      {label}
                    </Link>
                  );
                })}

                {/* Mobile: Enquiry CTA */}
                <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-gray-100)' }}>
                  <Link
                    to="/enquiry"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center', padding: '0.75rem 1rem', borderRadius: '10px' }}
                  >
                    <MessageSquare size={16} /> Send Enquiry
                  </Link>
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
