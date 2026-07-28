import { Link } from 'react-router-dom';
import { Zap, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const footerLinks = {
  company: [
    { label: 'About Us', path: '/#about' },
    { label: 'Our Team', path: '/#about' },
    { label: 'Certifications', path: '/#about' },
    { label: 'Admin Panel', path: '/admin' },
  ],
  products: [
    { label: 'Industrial Motors', path: '/industrial-motors' },
    { label: 'Single Phase Motors', path: '/single-phase-motors' },
    { label: 'Three Phase Motors', path: '/three-phase-motors' },
    { label: 'Flange Mounted Motors', path: '/flange-mounted-motors' },
    { label: 'Brake Motors', path: '/brake-motors' },
    { label: 'Elevator Motors', path: '/elevator-motors' },
    { label: 'Submersible Pumps', path: '/submersible-pumps' },
    { label: 'Centrifugal Pumps', path: '/centrifugal-pumps' },
    { label: 'Monoblock Pumps', path: '/monoblock-pumps' },
    { label: 'Chemical Pumps', path: '/chemical-pumps' },
    { label: 'Hot Water Pumps', path: '/hot-water-pumps' },
    { label: 'Sewage Pumps', path: '/sewage-pumps' },
    { label: 'Industrial Fans', path: '/industrial-fans' },
  ],
  services: [
    { label: 'Installation', path: '/#services' },
    { label: 'Maintenance', path: '/#services' },
    { label: 'Repair Services', path: '/#services' },
    { label: 'AMC Contracts', path: '/#services' },
    { label: 'Consultation', path: '/#services' },
    { label: 'Emergency Support', path: '/#services' },
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-gray-900)', color: 'var(--color-gray-400)' }}>
      {/* Main footer */}
      <div className="container-custom" style={{ padding: '4rem 1.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem' }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                width: 40, height: 40,
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #00AAFF 100%)',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Zap size={22} color="white" fill="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.05rem', color: 'white' }}>Mahalaxmi</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--color-primary)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Electrical Industry</div>
              </div>
            </Link>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              Delhi-based manufacturer of premium electrical motors and pumps, serving industries across India since 1993.
            </p>
            {/* Contact info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.875rem' }}>
              <a href="tel:+919811138504" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-gray-400)', transition: 'color 0.2s' }}>
                <Phone size={14} color="var(--color-primary)" /> +91 98111 38504
              </a>
              <a href="mailto:mahalaxmi2872@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-gray-400)', transition: 'color 0.2s' }}>
                <Mail size={14} color="var(--color-primary)" /> mahalaxmi2872@gmail.com
              </a>
              <span style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <MapPin size={14} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                WZ-57C, Basai Dara Pur, Moti Nagar, New Delhi
              </span>
              <a
                href="https://jsdl.in/DT-23ELX96YNLT"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: '#FF6A00',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  marginTop: '0.2rem'
                }}
              >
                <span style={{ background: '#FF6A00', color: 'white', borderRadius: '4px', padding: '0.1rem 0.35rem', fontSize: '0.7rem', fontWeight: 900 }}>jd</span> Find us on Justdial
              </a>
            </div>
            {/* Social */}
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem' }}>
              {[
                { href: '#', label: 'LinkedIn',   color: '#0A66C2', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
                { href: '#', label: 'Instagram',  color: '#E1306C', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z' },
                { href: '#', label: 'YouTube',    color: '#FF0000', path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
                { href: '#', label: 'Facebook',   color: '#1877F2', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
              ].map(({ href, label, path }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  aria-label={label}
                  style={{
                    width: 34, height: 34, background: 'rgba(255,255,255,0.07)', borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--color-gray-400)', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-primary)'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'var(--color-gray-400)'; }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <FooterLinkGroup title="Company" links={footerLinks.company} />
          {/* Products Links */}
          <FooterLinkGroup title="Products" links={footerLinks.products} />
          {/* Services Links */}
          <FooterLinkGroup title="Services" links={footerLinks.services} />

          {/* Newsletter */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, marginBottom: '0.75rem', fontSize: '1rem' }}>Stay Updated</h4>
            <p style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>Get product updates, maintenance tips, and industry news.</p>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  padding: '0.65rem 1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(255,255,255,0.06)', color: 'white', fontSize: '0.875rem', outline: 'none',
                }}
              />
              <button type="submit" className="btn-primary" style={{ justifyContent: 'center', fontSize: '0.875rem', padding: '0.65rem' }}>
                Subscribe <ArrowRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '1.25rem 1.5rem' }}>
        <div className="container-custom" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
          <p>© 2024 Mahalaxmi Electrical Industry. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/contact" style={{ color: 'var(--color-gray-400)' }}>Privacy Policy</Link>
            <Link to="/contact" style={{ color: 'var(--color-gray-400)' }}>Terms of Use</Link>
            <Link to="/contact" style={{ color: 'var(--color-gray-400)' }}>Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({ title, links }) {
  return (
    <div>
      <h4 style={{ color: 'white', fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>{title}</h4>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {links.map(({ label, path }) => (
          <li key={label}>
            <Link
              to={path}
              style={{ fontSize: '0.875rem', color: 'var(--color-gray-400)', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--color-primary)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-gray-400)'}
            >
              <ArrowRight size={12} /> {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
