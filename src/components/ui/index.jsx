import React from 'react';
import { motion } from 'framer-motion';

// ─── SectionTitle ─────────────────────────────────────────────
export function SectionTitle({ tag, title, highlight, subtitle, center = true, theme = 'light' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{ textAlign: center ? 'center' : 'left', marginBottom: '3rem' }}
    >
      {tag && (
        <span style={{
          display: 'inline-block',
          background: theme === 'dark' ? 'rgba(0,102,255,0.15)' : 'var(--color-primary-light)',
          color: theme === 'dark' ? '#60A5FA' : 'var(--color-primary)',
          fontSize: '0.78rem',
          fontWeight: 700,
          padding: '0.35rem 1rem',
          borderRadius: 'var(--radius-full)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: '0.75rem',
        }}>
          {tag}
        </span>
      )}
      <h2
        className="transition-colors duration-300 hover:text-[var(--color-primary)] cursor-pointer"
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
          fontWeight: 800,
          lineHeight: 1.15,
          marginBottom: subtitle ? '1rem' : 0,
          color: theme === 'dark' ? '#FFFFFF' : 'var(--color-gray-900)',
        }}
      >
        {title}{' '}
        {highlight && <span className={theme === 'dark' ? 'gradient-text-light' : 'gradient-text'}>{highlight}</span>}
      </h2>
      {subtitle && (
        <p style={{
          fontSize: '1.05rem',
          color: theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'var(--color-gray-500)',
          maxWidth: '600px',
          margin: center ? '0 auto' : 0,
          lineHeight: 1.7,
        }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

// ─── Badge ────────────────────────────────────────────────────
export function Badge({ children, color = 'var(--color-primary)', bgOpacity = 0.12 }) {
  const bg = color.startsWith('#') ? hexToRgba(color, bgOpacity) : 'var(--color-primary-light)';
  return (
    <span style={{
      display: 'inline-block',
      background: bg,
      color: color,
      fontSize: '0.72rem',
      fontWeight: 700,
      padding: '0.2rem 0.65rem',
      borderRadius: 'var(--radius-full)',
      letterSpacing: '0.05em',
    }}>
      {children}
    </span>
  );
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ─── Loader ───────────────────────────────────────────────────
export function Loader() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: 48, height: 48,
          border: '4px solid var(--color-primary-light)',
          borderTopColor: 'var(--color-primary)',
          borderRadius: '50%',
          margin: '0 auto 1rem',
          animation: 'spin 0.8s linear infinite',
        }} />
        <p style={{ color: 'var(--color-gray-500)', fontSize: '0.9rem' }}>Loading...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────
export function Modal({ isOpen, onClose, children, title, maxWidth = '600px' }) {
  React.useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <motion.div
        onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.25 }}
        style={{
          background: 'white',
          borderRadius: 'var(--radius-xl)',
          width: '100%',
          maxWidth,
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: 'var(--shadow-xl)',
        }}
      >
        {title && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '1.5rem 1.75rem',
            borderBottom: '1px solid var(--color-gray-100)',
          }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--color-gray-900)' }}>{title}</h3>
            <button
              onClick={onClose}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-gray-400)', fontSize: '1.5rem', lineHeight: 1 }}
              aria-label="Close modal"
            >
              ×
            </button>
          </div>
        )}
        <div style={{ padding: '1.75rem' }}>{children}</div>
      </motion.div>
    </div>
  );
}

// ─── StatCounter ──────────────────────────────────────────────
export function StatCounter({ value, suffix, label, color, labelColor }) {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  const [started, setStarted] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  React.useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <div ref={ref} style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(2rem, 5vw, 3rem)',
        fontWeight: 800,
        color: color || 'var(--color-primary)',
        lineHeight: 1,
      }}>
        {count}{suffix}
      </div>
      <div style={{
        fontSize: '0.9rem',
        color: labelColor || 'var(--color-gray-600)',
        marginTop: '0.4rem',
        fontWeight: 500,
      }}>
        {label}
      </div>
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────
export function Card({ children, style = {}, className = '', onClick }) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,102,255,0.15)' }}
      transition={{ duration: 0.25 }}
      className={`card ${className}`}
      style={style}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

export { default as SuitabilityDonutChart } from './SuitabilityDonutChart';
