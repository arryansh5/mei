import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { SectionTitle, Badge } from '../../components/ui/index.jsx';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+91 98111 38504', href: 'tel:+919811138504', color: '#0066FF' },
  { icon: Mail, label: 'Email', value: 'mahalaxmi2872@gmail.com', href: 'mailto:mahalaxmi2872@gmail.com', color: '#10B981' },
  { icon: MapPin, label: 'Address', value: 'WZ-57C, Basai Dara Pur, Moti Nagar, New Delhi', href: '#map', color: '#F59E0B' },
];

export default function Contact({ isSection }) {
  const [form, setForm] = React.useState({ name: '', company: '', phone: '', email: '', subject: '', message: '' });
  const [status, setStatus] = React.useState('idle'); // idle | success | error

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      setStatus('error');
      return;
    }
    // Save to localStorage (demo)
    const contacts = JSON.parse(localStorage.getItem('mei_contacts') || '[]');
    contacts.unshift({ ...form, id: Date.now(), date: new Date().toISOString() });
    localStorage.setItem('mei_contacts', JSON.stringify(contacts));
    setStatus('success');
    setForm({ name: '', company: '', phone: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      {!isSection && (
        <SEO
          title="Contact Us"
          description="Get in touch with Mahalaxmi Electrical Industry. Call, email, or visit us at our Delhi factory. Emergency support available 24/7."
          keywords="contact mahalaxmi electrical, motor supplier delhi, pump manufacturer contact india"
        />
      )}


      {/* Contact Grid */}
      <section className="section-pad" style={{ background: 'var(--color-gray-50)' }}>
        <div className="container-custom" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '3rem' }}>

          {/* Left: Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--color-gray-900)' }}>
              Get in Touch
            </h2>

            {/* Contact cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                <a key={label} href={href}
                  style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem 1.25rem', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-100)', textDecoration: 'none', transition: 'all 0.25s' }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 4px 20px ${color}22`; e.currentTarget.style.borderColor = color + '44'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--color-gray-100)'; }}
                >
                  <div style={{ width: 42, height: 42, borderRadius: '10px', background: color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={18} color={color} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem' }}>{label}</div>
                    <div style={{ fontWeight: 600, color: 'var(--color-gray-900)', fontSize: '0.9rem' }}>{value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Justdial Verified Supplier Card */}
            <div style={{
              background: '#FFF7ED',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem 1.5rem',
              border: '1.5px solid #FFD8A8',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              boxShadow: '0 4px 14px rgba(255, 106, 0, 0.08)'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                  <span style={{ background: '#FF6A00', color: 'white', borderRadius: '4px', padding: '0.1rem 0.35rem', fontSize: '0.75rem', fontWeight: 900 }}>jd</span>
                  <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1E293B' }}>Verified on Justdial</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Check our customer ratings, reviews & business profile on Justdial</div>
              </div>

              <a
                href="https://jsdl.in/DT-23ELX96YNLT"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: '#FF6A00',
                  color: 'white',
                  padding: '0.6rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 4px 12px rgba(255, 106, 0, 0.25)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#E55F00'}
                onMouseLeave={e => e.currentTarget.style.background = '#FF6A00'}
              >
                View Profile
              </a>
            </div>


          </motion.div>

          {/* Right: Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '2.5rem', boxShadow: 'var(--shadow-md)', border: '1px solid var(--color-gray-100)' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.4rem', marginBottom: '0.5rem', color: 'var(--color-gray-900)' }}>Send us a Message</h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-500)', marginBottom: '2rem' }}>Fill out the form and we'll get back to you within 24 hours.</p>

              {status === 'success' && (
                <div style={{ background: '#ECFDF5', border: '1px solid #6EE7B7', borderRadius: '10px', padding: '1rem', marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <CheckCircle size={18} color="#059669" />
                  <span style={{ color: '#059669', fontWeight: 600, fontSize: '0.9rem' }}>Message sent successfully! We'll respond within 24 hours.</span>
                </div>
              )}
              {status === 'error' && (
                <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: '10px', padding: '1rem', marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <AlertCircle size={18} color="#DC2626" />
                  <span style={{ color: '#DC2626', fontWeight: 600, fontSize: '0.9rem' }}>Please fill in Name, Phone, and Message.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <FormField label="Your Name *" name="name" value={form.name} onChange={handleChange} placeholder="Rajendra Singh" />
                  <FormField label="Company Name" name="company" value={form.company} onChange={handleChange} placeholder="Singh Industries" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <FormField label="Phone Number *" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98111 38504" />
                  <FormField label="Email Address" name="email" type="email" value={form.email} onChange={handleChange} placeholder="rajendra@company.com" />
                </div>
                <FormField label="Subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Motor requirement for textile mill" />
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Please describe your requirement in detail..."
                    style={{
                      width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
                      border: '1.5px solid var(--color-gray-200)', fontSize: '0.9rem',
                      resize: 'vertical', outline: 'none', fontFamily: 'inherit',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--color-gray-200)'}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '0.9rem' }}>
                  <Send size={16} /> Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
        <style>{`@media (max-width: 768px) { .section-pad > div { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* Map placeholder */}
      <section id="map">
        <div style={{ height: '400px', background: 'var(--color-gray-200)', position: 'relative', overflow: 'hidden' }}>
          <iframe
            title="Mahalaxmi Electrical Industry Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754725782!3d28.52758200617607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

function FormField({ label, name, type = 'text', value, onChange, placeholder }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          width: '100%', padding: '0.72rem 1rem', borderRadius: 'var(--radius-md)',
          border: '1.5px solid var(--color-gray-200)', fontSize: '0.9rem',
          outline: 'none', transition: 'border-color 0.2s', fontFamily: 'inherit',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
        onBlur={e => e.target.style.borderColor = 'var(--color-gray-200)'}
      />
    </div>
  );
}
