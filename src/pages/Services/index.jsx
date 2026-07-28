import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Settings2, Shield, Wrench, FileText, Lightbulb, Zap,
  ArrowRight, CheckCircle, Phone, ChevronRight
} from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { SectionTitle } from '../../components/ui/index.jsx';
import { services, serviceProcess } from '../../data/services';

const iconMap = { Tool: Settings2, Shield, Wrench, FileText, Lightbulb, Zap };

export default function Services({ isSection }) {
  return (
    <>
      {!isSection && (
        <SEO
          title="Services — Installation, Maintenance & Repair"
          description="MEI offers professional motor and pump installation, preventive maintenance, repair, annual maintenance contracts, and 24/7 emergency support across India."
          keywords="motor installation service, pump repair delhi, electrical motor maintenance, AMC contract motors"
        />
      )}

      {/* ─── HERO BAND ─────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(135deg, #0A0A0A 0%, #0D1B3E 50%, #003A99 100%)',
        padding: '4.5rem 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative glow */}
        <div style={{
          position: 'absolute', top: '-20%', right: '-5%',
          width: '500px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(0,102,255,0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="container-custom" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              style={{ maxWidth: '600px' }}
            >
              <span style={{
                display: 'inline-block',
                background: 'rgba(0,102,255,0.25)', color: '#60A5FA',
                fontSize: '0.78rem', fontWeight: 700, padding: '0.4rem 1rem',
                borderRadius: '99px', letterSpacing: '0.08em', textTransform: 'uppercase',
                marginBottom: '1rem',
              }}>
                Lifecycle Support
              </span>
              <h1 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 4.5vw, 3rem)',
                fontWeight: 900, color: 'white', lineHeight: 1.15,
                marginBottom: '1rem',
              }}>
                Comprehensive Motor &{' '}
                <span style={{
                  background: 'linear-gradient(135deg, #60A5FA, #0066FF)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>Pump Services</span>
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                From installation to emergency repair — MEI's certified technicians cover every aspect of motor and pump lifecycle management across India.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/enquiry" className="btn-primary" style={{ padding: '0.85rem 1.75rem' }}>
                  Book a Service <ArrowRight size={16} />
                </Link>
                <a
                  href="tel:+919811138502"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    background: 'rgba(255,255,255,0.1)', color: 'white',
                    border: '1px solid rgba(255,255,255,0.2)',
                    padding: '0.85rem 1.5rem', borderRadius: '99px',
                    fontWeight: 600, fontSize: '0.95rem', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                >
                  <Phone size={16} /> Emergency: 24/7
                </a>
              </div>
            </motion.div>

            {/* Service stats */}
            <motion.div
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}
            >
              {[
                { val: '50+', label: 'Technicians' },
                { val: '4hr', label: 'Response Time' },
                { val: '28',  label: 'States Covered' },
              ].map(({ val, label }) => (
                <div key={label} style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem 2rem',
                  textAlign: 'center',
                }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>
                    {val}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500, marginTop: '0.35rem' }}>
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── SERVICE CARDS ─────────────────────────────────── */}
      <section className="section-pad" style={{ background: 'var(--color-gray-50)' }}>
        <div className="container-custom">
          <SectionTitle
            tag="What We Offer"
            title="Our Service"
            highlight="Portfolio"
            subtitle="Six comprehensive service categories covering every aspect of motor and pump lifecycle management."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Zap;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  style={{
                    background: 'white', borderRadius: 'var(--radius-xl)',
                    padding: '2rem',
                    border: '1px solid var(--color-gray-100)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = `0 12px 40px ${service.color}22`;
                    e.currentTarget.style.borderColor = service.color + '44';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.borderColor = 'var(--color-gray-100)';
                  }}
                >
                  <div style={{
                    width: 56, height: 56, borderRadius: '16px',
                    background: service.color + '18',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: '1.25rem',
                  }}>
                    <Icon size={26} color={service.color} />
                  </div>
                  <h3
                    className="transition-colors duration-300 text-[var(--color-gray-900)] hover:text-[var(--color-primary)] cursor-pointer"
                    style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.6rem' }}
                  >
                    {service.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-500)', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                    {service.desc}
                  </p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {service.features.map(f => (
                      <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--color-gray-700)' }}>
                        <CheckCircle size={14} color={service.color} style={{ flexShrink: 0 }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SERVICE PROCESS ───────────────────────────────── */}
      <section className="section-pad" style={{ background: 'white' }}>
        <div className="container-custom">
          <SectionTitle
            tag="How It Works"
            title="Our"
            highlight="Service Process"
            subtitle="A transparent, six-step process designed to deliver maximum value with minimum downtime for your operations."
          />
          <div style={{ position: 'relative' }}>
            {/* Connecting line */}
            <div style={{
              position: 'absolute', top: 28, left: '8.33%', right: '8.33%',
              height: 2,
              background: 'linear-gradient(to right, var(--color-primary), transparent)',
              zIndex: 0,
            }} className="hide-mobile" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem', position: 'relative', zIndex: 1 }}>
              {serviceProcess.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  style={{ textAlign: 'center' }}
                >
                  {/* Step number */}
                  <div style={{
                    width: 56, height: 56, borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--color-primary) 0%, #00AAFF 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 900, fontSize: '1.15rem',
                    margin: '0 auto 1.25rem',
                    boxShadow: '0 4px 16px rgba(0,102,255,0.35)',
                  }}>
                    {step.step}
                  </div>
                  <h3
                    className="transition-colors duration-300 text-[var(--color-gray-900)] hover:text-[var(--color-primary)] cursor-pointer"
                    style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--color-gray-500)', lineHeight: 1.7 }}>
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES CTA BAND ─────────────────────────────── */}
      <section style={{
        background: '#0A0A0A',
        padding: '4rem 0',
        textAlign: 'center',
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
              fontWeight: 900, color: 'white',
              marginBottom: '1rem', lineHeight: 1.2,
            }}>
              Need a Service or Repair?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', maxWidth: '480px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
              Our certified engineers are ready to help. Emergency support available 24/7 across North India.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/enquiry" className="btn-primary" style={{ padding: '0.9rem 2.25rem', fontSize: '1rem' }}>
                Book a Service <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+919811138502"
                className="btn-outline"
                style={{ padding: '0.9rem 2.25rem', fontSize: '1rem', borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}
              >
                <Phone size={16} /> Call Emergency Line
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
