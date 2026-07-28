import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Wrench, Package, MessageCircle, ArrowRight } from 'lucide-react';
import { SEO } from '../../hooks/useSEO';

const WA_NUMBER = '919811138504';

const pillars = [
  {
    id: 'sales',
    icon: ShoppingCart,
    label: 'Sales',
    heading: 'Buy Motors & Pumps',
    color: '#0066FF',
    bgColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    description:
      'We supply a wide range of industrial electric motors and pumps — single phase, three phase, submersible, monoblock, centrifugal, and more. All major brands, all power ratings.',
    points: [
      'Single Phase & Three Phase Motors',
      'Submersible & Monoblock Pumps',
      'Centrifugal, Chemical & Sewage Pumps',
      'Industrial Fans & Elevator Motors',
      'Pan-India delivery available',
    ],
    waMessage: 'Hello Mahalaxmi Electrical Industry, I want to buy a motor/pump. Please share the catalog and pricing.',
    ctaLabel: 'Request a Quote on WhatsApp',
  },
  {
    id: 'service',
    icon: Wrench,
    label: 'Service',
    heading: 'Repair & Maintenance',
    color: '#059669',
    bgColor: '#ECFDF5',
    borderColor: '#A7F3D0',
    description:
      'Our trained technicians handle complete motor and pump servicing — from routine maintenance to full rewinding and on-site breakdown repairs across Delhi NCR.',
    points: [
      'Motor rewinding & overhauling',
      'Pump servicing & impeller replacement',
      'On-site breakdown support',
      'Annual Maintenance Contracts (AMC)',
      'Preventive maintenance schedules',
    ],
    waMessage: 'Hello Mahalaxmi Electrical Industry, I need a service/repair for my motor or pump. Please help.',
    ctaLabel: 'Book a Service on WhatsApp',
  },
  {
    id: 'spare',
    icon: Package,
    label: 'Spare Parts',
    heading: 'Genuine Spare Parts',
    color: '#D97706',
    bgColor: '#FFFBEB',
    borderColor: '#FDE68A',
    description:
      'We stock original spare parts for all major motor and pump brands — bearings, capacitors, winding wire, impellers, mechanical seals, and more. Quick dispatch available.',
    points: [
      'Bearings & capacitors',
      'Winding wire & insulation kits',
      'Pump impellers & mechanical seals',
      'Starter & control panel components',
      'Same-day dispatch for in-stock items',
    ],
    waMessage: 'Hello Mahalaxmi Electrical Industry, I need spare parts. Please help me identify the right part.',
    ctaLabel: 'Order Spare Parts on WhatsApp',
  },
];

export default function Services({ isSection }) {
  return (
    <>
      {!isSection && (
        <SEO
          title="Sales, Service & Spare Parts — Mahalaxmi Electrical Industry"
          description="MEI offers complete motor and pump solutions — new equipment sales, on-site repair & servicing, and genuine spare parts. Contact us on WhatsApp."
          keywords="motor sales delhi, pump repair service, motor spare parts, electrical motor service india"
        />
      )}

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, #0A0A0A 0%, #0D1B3E 60%, #003A99 100%)',
        padding: 'clamp(3rem, 8vw, 5rem) 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
          width: '700px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(0,102,255,0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="container-custom" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span style={{
              display: 'inline-block',
              background: 'rgba(0,102,255,0.25)', color: '#93C5FD',
              fontSize: '0.78rem', fontWeight: 700, padding: '0.4rem 1.1rem',
              borderRadius: '99px', letterSpacing: '0.1em', textTransform: 'uppercase',
              marginBottom: '1.25rem',
            }}>
              Mahalaxmi Electrical Industry
            </span>

            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
              fontWeight: 900, color: 'white', lineHeight: 1.12,
              marginBottom: '1.1rem',
            }}>
              Everything You Need —{' '}
              <span style={{
                background: 'linear-gradient(135deg, #60A5FA, #0066FF)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                Sales · Service · Spare
              </span>
            </h1>

            <p style={{
              color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', maxWidth: '560px',
              margin: '0 auto 2.25rem', lineHeight: 1.8,
            }}>
              One trusted partner for buying new equipment, repairing existing machines, and sourcing genuine spare parts.
            </p>

            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hello Mahalaxmi Electrical Industry, I need help with my motors/pumps.')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                background: '#25D366', color: 'white',
                padding: '0.9rem 2rem', borderRadius: '99px',
                fontWeight: 700, fontSize: '1rem', textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(37,211,102,0.35)',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#1DAE55'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <MessageCircle size={20} fill="white" />
              Chat with Us on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─── 3 PILLARS ────────────────────────────────────────── */}
      <section style={{ background: '#F8FAFC', padding: 'clamp(3rem, 7vw, 5rem) 0' }}>
        <div className="container-custom">

          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64748B', marginBottom: '0.6rem' }}>
              What We Do
            </p>
            <h2 style={{
              fontFamily: 'var(--font-heading)', fontWeight: 900,
              fontSize: 'clamp(1.75rem, 4vw, 2.6rem)', color: '#0F172A', lineHeight: 1.15,
            }}>
              Three ways we can help you
            </h2>
          </motion.div>

          {/* Pillar cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.75rem',
          }}>
            {pillars.map(({ id, icon: Icon, label, heading, color, bgColor, borderColor, description, points, waMessage, ctaLabel }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  border: `1.5px solid ${borderColor}`,
                  overflow: 'hidden',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Card header */}
                <div style={{
                  background: bgColor,
                  padding: '2rem 2rem 1.5rem',
                  borderBottom: `1.5px solid ${borderColor}`,
                }}>
                  <div style={{
                    width: 60, height: 60, borderRadius: '16px',
                    background: color + '20',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '1.1rem',
                    border: `1.5px solid ${color}30`,
                  }}>
                    <Icon size={28} color={color} strokeWidth={2} />
                  </div>

                  <span style={{
                    display: 'inline-block',
                    background: color + '15', color: color,
                    fontSize: '0.72rem', fontWeight: 800, padding: '0.25rem 0.8rem',
                    borderRadius: '99px', letterSpacing: '0.1em', textTransform: 'uppercase',
                    marginBottom: '0.5rem',
                  }}>
                    {label}
                  </span>

                  <h3 style={{
                    fontFamily: 'var(--font-heading)', fontWeight: 800,
                    fontSize: '1.4rem', color: '#0F172A', lineHeight: 1.2, margin: 0,
                  }}>
                    {heading}
                  </h3>
                </div>

                {/* Card body */}
                <div style={{ padding: '1.75rem 2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                    {description}
                  </p>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem', flex: 1 }}>
                    {points.map(pt => (
                      <li key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.875rem', color: '#1E293B' }}>
                        <span style={{
                          width: 7, height: 7, borderRadius: '50%',
                          background: color, flexShrink: 0, marginTop: '0.45rem',
                        }} />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  {/* WhatsApp CTA */}
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.55rem',
                      background: '#25D366', color: 'white',
                      padding: '0.85rem 1.25rem', borderRadius: '12px',
                      fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none',
                      boxShadow: '0 4px 14px rgba(37,211,102,0.28)',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#1DAE55'; e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(37,211,102,0.4)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(37,211,102,0.28)'; }}
                  >
                    <MessageCircle size={17} fill="white" strokeWidth={0} />
                    {ctaLabel}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOTTOM CTA ───────────────────────────────────────── */}
      <section style={{
        background: '#0A0A0A', padding: '4rem 0', textAlign: 'center',
      }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 900, color: 'white', marginBottom: '0.85rem', lineHeight: 1.2,
            }}>
              Not sure what you need?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', maxWidth: '480px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
              Just drop us a WhatsApp message and our team will guide you within minutes.
            </p>

            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Hello Mahalaxmi Electrical Industry, I need some help with motors/pumps.')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                background: '#25D366', color: 'white',
                padding: '0.95rem 2.25rem', borderRadius: '99px',
                fontWeight: 700, fontSize: '1rem', textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(37,211,102,0.3)',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#1DAE55'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <MessageCircle size={20} fill="white" strokeWidth={0} />
              WhatsApp Us Now
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
