import React from 'react';
import { motion } from 'framer-motion';
import { Upload, Send, CheckCircle, AlertCircle, X, Check } from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { Badge } from '../../components/ui/index.jsx';

const productOptions = [
  'Industrial Motors', 'Single Phase Motors', 'Three Phase Motors',
  'Submersible Pumps', 'Centrifugal Pumps', 'Monoblock Pumps',
  'Flame-Proof Motors', 'Other / Custom',
];

const serviceOptions = [
  'New Purchase', 'Installation', 'Maintenance', 'Repair',
  'Annual Maintenance Contract (AMC)', 'Technical Consultation', 'Other',
];

const quantityOptions = ['1–5 units', '6–20 units', '21–50 units', '50–100 units', '100+ units', 'Custom / Project'];

export default function EnquiryForm() {
  const [form, setForm] = React.useState({
    name: '', company: '', email: '', phone: '', state: '',
    productInterest: [], serviceRequired: '',
    quantity: '', power: '', voltage: '', application: '',
    message: '', file: null,
  });
  const [status, setStatus] = React.useState('idle');
  const [errors, setErrors] = React.useState({});
  const fileInputRef = React.useRef();

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => { const ne = { ...e }; delete ne[name]; return ne; });
  };

  const handleCheckbox = (field, value) => {
    setForm(f => ({
      ...f,
      [field]: f[field].includes(value)
        ? f[field].filter(v => v !== value)
        : [...f[field], value],
    }));
  };

  const handleFile = e => {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      alert('File size must be under 5MB');
      return;
    }
    setForm(f => ({ ...f, file }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (form.productInterest.length === 0) e.productInterest = 'Select at least one product';
    if (!form.message.trim()) e.message = 'Please describe your requirement';
    return e;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setStatus('error');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Save enquiry to localStorage
    const enquiries = JSON.parse(localStorage.getItem('mei_enquiries') || '[]');
    const enquiry = {
      ...form, file: form.file ? form.file.name : null,
      id: Date.now(),
      date: new Date().toISOString(),
      status: 'New',
    };
    enquiries.unshift(enquiry);
    localStorage.setItem('mei_enquiries', JSON.stringify(enquiries));
    setStatus('success');

    // Create WhatsApp message body
    const waText = `Hello Mahalaxmi Electrical Industry,

I have submitted an enquiry with the following details:
*Name:* ${form.name}
${form.company ? `*Company:* ${form.company}` : ''}
*Phone:* ${form.phone}
*Email:* ${form.email}
${form.state ? `*Location:* ${form.state}` : ''}
*Product Interest:* ${form.productInterest.join(', ')}
${form.serviceRequired ? `*Service:* ${form.serviceRequired}` : ''}
${form.quantity ? `*Quantity:* ${form.quantity}` : ''}
${form.power ? `*Power:* ${form.power}` : ''}
*Application:* ${form.application || 'N/A'}
*Message:* ${form.message}`;

    const waLink = `https://wa.me/919811138504?text=${encodeURIComponent(waText)}`;
    window.open(waLink, '_blank');

    setForm({ name: '', company: '', email: '', phone: '', state: '', productInterest: [], serviceRequired: '', quantity: '', power: '', voltage: '', application: '', message: '', file: null });
  };

  return (
    <>
      <SEO
        title="Product Enquiry Form"
        description="Submit a product enquiry or service request to Mahalaxmi Electrical Industry. Our team responds within 24 hours with a detailed quote."
        keywords="motor enquiry, pump quotation, buy industrial motor india, electrical equipment quote"
      />

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #0D1B3E 100%)', padding: '5rem 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-30%', left: '50%', transform: 'translateX(-50%)', width: '500px', height: '400px', background: 'radial-gradient(ellipse, rgba(0,102,255,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container-custom" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge color="#0066FF">Get a Free Quote</Badge>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: 'white', margin: '1rem 0', lineHeight: 1.15 }}>
              Send Your{' '}
              <span style={{ background: 'linear-gradient(135deg, #0066FF, #00AAFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Enquiry</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
              Fill out the form below with your requirements. Our experts will respond with a detailed quote within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section style={{ background: 'var(--color-gray-50)', padding: '4rem 0' }}>
        <div className="container-custom" style={{ maxWidth: '800px' }}>
          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ background: '#ECFDF5', border: '1px solid #6EE7B7', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
            >
              <CheckCircle size={24} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 700, color: '#059669', fontSize: '1rem', marginBottom: '0.25rem' }}>Enquiry Submitted Successfully!</div>
                <div style={{ color: '#065F46', fontSize: '0.9rem' }}>Thank you for your enquiry. Our team will review it and contact you within 24 business hours with a detailed quote.</div>
              </div>
            </motion.div>
          )}

          {status === 'error' && Object.keys(errors).length > 0 && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginBottom: '2rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <AlertCircle size={20} color="#DC2626" style={{ flexShrink: 0 }} />
              <div style={{ color: '#DC2626', fontSize: '0.9rem', fontWeight: 500 }}>Please fix the highlighted fields before submitting.</div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <FormSection title="1. Your Information">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <FormField label="Full Name *" name="name" value={form.name} onChange={handleChange} placeholder="Rajendra Singh" error={errors.name} />
                <FormField label="Company Name" name="company" value={form.company} onChange={handleChange} placeholder="Singh Industries Pvt Ltd" />
                <FormField label="Phone Number *" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98111 38504" error={errors.phone} />
                <FormField label="Email Address *" name="email" type="email" value={form.email} onChange={handleChange} placeholder="rajendra@company.com" error={errors.email} />
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>State / Location</label>
                  <select name="state" value={form.state} onChange={handleChange}
                    style={{ width: '100%', padding: '0.72rem 1rem', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-gray-200)', fontSize: '0.9rem', outline: 'none', background: 'white', fontFamily: 'inherit' }}>
                    <option value="">Select your state</option>
                    {['Delhi', 'Haryana', 'Punjab', 'Uttar Pradesh', 'Rajasthan', 'Maharashtra', 'Gujarat', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Other'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </FormSection>

            <FormSection title="2. Product Interest *">
              {errors.productInterest && <p style={{ color: 'var(--color-error)', fontSize: '0.82rem', marginBottom: '0.75rem' }}>{errors.productInterest}</p>}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.6rem' }}>
                {productOptions.map(opt => (
                  <label key={opt} style={{
                    display: 'flex', alignItems: 'center', gap: '0.6rem',
                    padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${form.productInterest.includes(opt) ? 'var(--color-primary)' : 'var(--color-gray-200)'}`,
                    background: form.productInterest.includes(opt) ? 'var(--color-primary-light)' : 'white',
                    cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
                    color: form.productInterest.includes(opt) ? 'var(--color-primary)' : 'var(--color-gray-700)',
                    transition: 'all 0.2s',
                  }}>
                    <input type="checkbox" checked={form.productInterest.includes(opt)} onChange={() => handleCheckbox('productInterest', opt)} style={{ display: 'none' }} />
                    <span style={{ width: 18, height: 18, borderRadius: '4px', border: `2px solid ${form.productInterest.includes(opt) ? 'var(--color-primary)' : 'var(--color-gray-300)'}`, background: form.productInterest.includes(opt) ? 'var(--color-primary)' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {form.productInterest.includes(opt) && <Check size={12} color="white" strokeWidth={3} />}
                    </span>
                    {opt}
                  </label>
                ))}
              </div>
            </FormSection>

            <FormSection title="3. Service Requirement">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.6rem' }}>
                {serviceOptions.map(opt => (
                  <label key={opt} style={{
                    display: 'flex', alignItems: 'center', gap: '0.6rem',
                    padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${form.serviceRequired === opt ? 'var(--color-primary)' : 'var(--color-gray-200)'}`,
                    background: form.serviceRequired === opt ? 'var(--color-primary-light)' : 'white',
                    cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
                    color: form.serviceRequired === opt ? 'var(--color-primary)' : 'var(--color-gray-700)',
                    transition: 'all 0.2s',
                  }}>
                    <input type="radio" name="serviceRequired" value={opt} checked={form.serviceRequired === opt} onChange={handleChange} style={{ display: 'none' }} />
                    <span style={{ width: 18, height: 18, borderRadius: '50%', border: `2px solid ${form.serviceRequired === opt ? 'var(--color-primary)' : 'var(--color-gray-300)'}`, background: form.serviceRequired === opt ? 'var(--color-primary)' : 'white', flexShrink: 0 }} />
                    {opt}
                  </label>
                ))}
              </div>
            </FormSection>

            <FormSection title="4. Quantity & Technical Details">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.6rem', marginBottom: '1rem' }}>
                {quantityOptions.map(opt => (
                  <label key={opt} style={{
                    display: 'flex', alignItems: 'center', gap: '0.6rem',
                    padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${form.quantity === opt ? 'var(--color-primary)' : 'var(--color-gray-200)'}`,
                    background: form.quantity === opt ? 'var(--color-primary-light)' : 'white',
                    cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
                    color: form.quantity === opt ? 'var(--color-primary)' : 'var(--color-gray-700)',
                    transition: 'all 0.2s',
                  }}>
                    <input type="radio" name="quantity" value={opt} checked={form.quantity === opt} onChange={handleChange} style={{ display: 'none' }} />
                    <span style={{ width: 18, height: 18, borderRadius: '50%', border: `2px solid ${form.quantity === opt ? 'var(--color-primary)' : 'var(--color-gray-300)'}`, background: form.quantity === opt ? 'var(--color-primary)' : 'white', flexShrink: 0 }} />
                    {opt}
                  </label>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <FormField label="Power Requirement (HP/kW)" name="power" value={form.power} onChange={handleChange} placeholder="e.g. 5 HP" />
                <FormField label="Voltage" name="voltage" value={form.voltage} onChange={handleChange} placeholder="e.g. 415V 3-Phase" />
                <FormField label="Application / Use" name="application" value={form.application} onChange={handleChange} placeholder="e.g. Water pump" />
              </div>
            </FormSection>

            <FormSection title="5. Message & Attachments">
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>
                  Your Message / Requirements *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Please describe your requirement in detail — application, environment, operating conditions, expected duty cycle, etc."
                  style={{
                    width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${errors.message ? 'var(--color-error)' : 'var(--color-gray-200)'}`,
                    fontSize: '0.9rem', resize: 'vertical', outline: 'none', fontFamily: 'inherit',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
                  onBlur={e => e.target.style.borderColor = errors.message ? 'var(--color-error)' : 'var(--color-gray-200)'}
                />
                {errors.message && <p style={{ color: 'var(--color-error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.message}</p>}
              </div>

              {/* File Upload */}
              <div
                onClick={() => fileInputRef.current.click()}
                style={{
                  border: `2px dashed ${form.file ? 'var(--color-primary)' : 'var(--color-gray-200)'}`,
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: form.file ? 'var(--color-primary-light)' : 'white',
                  transition: 'all 0.2s',
                }}
              >
                <input ref={fileInputRef} type="file" onChange={handleFile} style={{ display: 'none' }} accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.xlsx" />
                {form.file ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <CheckCircle size={20} color="var(--color-primary)" />
                    <span style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '0.9rem' }}>{form.file.name}</span>
                    <button type="button" onClick={e => { e.stopPropagation(); setForm(f => ({ ...f, file: null })); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-gray-400)' }}>
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload size={24} color="var(--color-gray-400)" style={{ margin: '0 auto 0.5rem' }} />
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-500)', marginBottom: '0.25rem' }}>
                      <strong>Click to upload</strong> or drag & drop
                    </p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--color-gray-400)' }}>
                      PDF, DOC, JPG, PNG, Excel (max 5MB)
                    </p>
                  </>
                )}
              </div>
            </FormSection>

            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1rem', marginTop: '0.5rem' }}>
              <Send size={18} /> Submit Enquiry
            </button>
            <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--color-gray-400)', marginTop: '0.75rem' }}>
              We respond within 24 business hours. Your information is kept confidential.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}

function FormSection({ title, children }) {
  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '2rem', marginBottom: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--color-gray-100)' }}>
      <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-primary)', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--color-gray-100)' }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function FormField({ label, name, type = 'text', value, onChange, placeholder, error }) {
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
          border: `1.5px solid ${error ? 'var(--color-error)' : 'var(--color-gray-200)'}`,
          fontSize: '0.9rem', outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
        onBlur={e => e.target.style.borderColor = error ? 'var(--color-error)' : 'var(--color-gray-200)'}
      />
      {error && <p style={{ color: 'var(--color-error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{error}</p>}
    </div>
  );
}
