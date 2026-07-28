import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, Sparkles, Sliders, MessageSquare, Info, ChevronDown, ChevronUp,
  ArrowRight, ExternalLink, CheckCircle2, Check
} from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { Badge, Modal } from '../../components/ui/index.jsx';
import SuitabilityDonutChart from '../../components/ui/SuitabilityDonutChart.jsx';
import {
  elevatorMotorBrands,
  elevatorPhotos,
  elevatorLocationsAndConditions
} from '../../data/elevatorMotorsData';

export default function ElevatorMotors() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [showVibeChart, setShowVibeChart] = useState(false);
  const [showOperatingConditions, setShowOperatingConditions] = useState(false);
  const [showVibeExplanationModal, setShowVibeExplanationModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedBrandForQuote, setSelectedBrandForQuote] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });

  const handleOpenQuoteModal = (brandName) => {
    setSelectedBrandForQuote(brandName);
    setQuoteSubmitted(false);
    setQuoteModalOpen(true);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteModalOpen(false);
      setQuoteSubmitted(false);
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 2500);
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', textRendering: 'optimizeLegibility' }}>
      <SEO
        title="Elevator Traction Motors & PM Gearless Machines (3.7 kW - 45 kW) | Authorized Dealer"
        description="Mahalaxmi Electrical Industry — Delhi's premier distributor of PM Gearless Elevator Traction Machines & Geared Lift Motors (3.7 kW to 45 kW). Stocked in Bharat Bijlee Greenstar, Siemens, Crompton & ABB."
        keywords="elevator motor, PM gearless traction machine, lift motor, Bharat Bijlee Greenstar, Siemens elevator drive, hospital lift motor, goods elevator motor, elevator motor price Delhi"
      />

      {/* ─── HERO BANNER & PHOTO GALLERY (PHOTOS FIRST) ──────────────── */}
      <section style={{ 
        backgroundColor: '#FFFFFF',
        backgroundImage: `
          linear-gradient(to right, rgba(85, 82, 255, 0.06) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(85, 82, 255, 0.06) 1px, transparent 1px)
        `,
        backgroundSize: '36px 36px',
        color: 'var(--color-gray-900)', 
        padding: '3.5rem 0 3.5rem', 
        position: 'relative', 
        overflow: 'hidden',
        borderBottom: '1px solid var(--color-gray-200)'
      }}>
        {/* Glow background blobs */}
        <div style={{
          position: 'absolute', top: '-10%', left: '15%',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(85, 82, 255, 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)', pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', bottom: '-10%', right: '10%',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
          filter: 'blur(70px)', pointerEvents: 'none'
        }} />

        <div className="container-custom" style={{ position: 'relative', zIndex: 2 }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-gray-500)', marginBottom: '1.25rem' }}>
            <Link to="/" style={{ color: 'var(--color-gray-500)', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={14} />
            <Link to="/products" style={{ color: 'var(--color-gray-500)', textDecoration: 'none' }}>Electric Motors</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Elevator Motors</span>
          </div>

          {/* Header Title & CTAs */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ maxWidth: '750px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-primary-light)', border: '1px solid rgba(85, 82, 255, 0.25)', padding: '0.35rem 0.85rem', borderRadius: '50px', color: 'var(--color-primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.85rem' }}>
                <Sparkles size={15} /> PM Gearless & Geared Elevator Traction Machines (3.7 kW – 45 kW)
              </div>
              <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: '0.75rem', color: 'var(--color-gray-900)' }}>
                Elevator Traction <span style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, #3835D8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Motors</span>
              </h1>
              <p style={{ fontSize: '1.02rem', color: 'var(--color-gray-600)', lineHeight: 1.6, margin: 0 }}>
                High-efficiency PM gearless & geared elevator traction machines (4 Passenger to 30 Passenger / Goods Lifts). Stocked in top authorized brands: <strong>Bharat Bijlee Greenstar, Siemens, Crompton Greaves & ABB</strong> with ready delivery across India.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => handleOpenQuoteModal('Elevator Traction Motor')}
                style={{
                  padding: '0.85rem 1.6rem', borderRadius: '12px',
                  background: 'linear-gradient(135deg, var(--color-primary) 0%, #3835D8 100%)',
                  color: 'white', fontWeight: 700, fontSize: '0.925rem', border: 'none',
                  cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  boxShadow: '0 8px 20px rgba(85, 82, 255, 0.3)', transition: 'all 0.3s ease'
                }}
              >
                <MessageSquare size={18} /> Request Price Quote
              </button>
              <button
                onClick={() => setShowInfoModal(true)}
                style={{
                  padding: '0.85rem 1.4rem', borderRadius: '12px',
                  background: '#FFFFFF', border: '1.5px solid var(--color-gray-300)',
                  color: 'var(--color-gray-800)', fontWeight: 600, fontSize: '0.925rem',
                  cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  transition: 'all 0.25s ease'
                }}
              >
                <Sliders size={18} /> Technical Specs
              </button>
            </div>
          </div>

          {/* ─── PHOTO GALLERY SECTION (DISPLAYED FIRST) ─── */}
          <div id="photo-gallery-section" style={{ width: '100%' }}>
            {/* Section Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: 600,
                fontFamily: 'serif, Georgia, var(--font-primary)',
                color: '#2D3748',
                marginBottom: '0.35rem',
                letterSpacing: '0.02em'
              }}>
                Photo Gallery
              </h2>
              <div style={{ width: '45px', height: '3px', background: '#C07D7B', margin: '0 auto', borderRadius: '2px' }} />
            </div>

            {/* Photo Cards Grid (3 Per Row, Rounded Corners, Clean Shadow) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.75rem' }}>
              {(showAllPhotos ? elevatorPhotos : elevatorPhotos.slice(0, 3)).map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setSelectedPhoto(photo)}
                  style={{
                    borderRadius: '24px',
                    overflow: 'hidden',
                    background: '#FFFFFF',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.07)',
                    border: '1px solid var(--color-gray-200)',
                    cursor: 'pointer',
                    transition: 'all 0.35s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = '0 18px 40px rgba(0, 0, 0, 0.12)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.07)';
                  }}
                >
                  <div style={{ height: '240px', width: '100%', overflow: 'hidden', background: '#F8FAFC', position: 'relative', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img
                      src={photo.image}
                      alt={photo.title}
                      style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', transition: 'transform 0.5s ease' }}
                      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* VIEW MORE / VIEW LESS Centered Dark Pill Button */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
              <button
                onClick={() => setShowAllPhotos(!showAllPhotos)}
                style={{
                  padding: '0.8rem 2.2rem',
                  borderRadius: '50px',
                  background: '#2D3748',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  fontSize: '0.82rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  boxShadow: '0 6px 20px rgba(45, 55, 72, 0.22)',
                  transition: 'all 0.3s ease'
                }}
              >
                {showAllPhotos ? (
                  <>VIEW LESS <ChevronUp size={16} /></>
                ) : (
                  <>VIEW MORE <ChevronDown size={16} /></>
                )}
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ─── MAIN CONTENT SECTION (PRODUCT HIGHLIGHTS & TECHNICAL CARDS JUST BELOW PHOTOS) ─── */}
      <section style={{ 
        padding: '3.5rem 0', 
        backgroundColor: '#FFFFFF',
        backgroundImage: `
          linear-gradient(to right, rgba(85, 82, 255, 0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(85, 82, 255, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: '36px 36px',
        minHeight: '60vh' 
      }}>
        <div className="container-custom">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>

            {/* ─── PRODUCT HIGHLIGHTS & TECHNICAL CARDS (PLACED JUST BELOW PHOTO GALLERY) ─── */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'flex-start' }}>
              
              {/* Left Column: Official Face Model & Specifications Grid */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Official Face Model Card */}
                <div style={{
                  borderRadius: '24px',
                  background: '#FFFFFF',
                  border: '1.5px solid var(--color-gray-200)',
                  padding: '1.25rem',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
                  textAlign: 'center'
                }}>
                  <div style={{
                    position: 'relative',
                    background: '#F8FAFC',
                    border: '1px solid var(--color-gray-200)',
                    borderRadius: '18px',
                    padding: '1.5rem 1.25rem 1.25rem',
                    marginBottom: '1rem'
                  }}>
                    <span style={{
                      position: 'absolute', top: '0.85rem', left: '0.85rem',
                      background: '#10B981', color: 'white', fontWeight: 700,
                      fontSize: '0.75rem', padding: '0.3rem 0.75rem', borderRadius: '50px',
                      boxShadow: '0 4px 12px rgba(16, 185, 129, 0.22)'
                    }}>
                      Official Face Model
                    </span>

                    <button
                      onClick={() => setShowInfoModal(true)}
                      title="View Technical Specifications (3.7-45 kW, 415V 3-Phase VVVF, Dual Brake)"
                      style={{
                        position: 'absolute', top: '0.85rem', right: '0.85rem',
                        width: '34px', height: '34px', borderRadius: '50%',
                        background: '#FFFFFF', border: '1.5px solid var(--color-primary)',
                        color: 'var(--color-primary)', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(85, 82, 255, 0.2)',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = 'var(--color-primary)';
                        e.currentTarget.style.color = '#FFFFFF';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = '#FFFFFF';
                        e.currentTarget.style.color = 'var(--color-primary)';
                      }}
                    >
                      <Info size={19} />
                    </button>

                    <div style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                      <img
                        src="/elevator motor/1-removebg-preview.png"
                        alt="PM Gearless & Geared Elevator Traction Machine"
                        style={{
                          maxHeight: '100%', maxWidth: '100%', objectFit: 'contain',
                          filter: 'drop-shadow(0 15px 25px rgba(0, 0, 0, 0.14))'
                        }}
                      />
                    </div>

                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-gray-900)', marginTop: '0.25rem', marginBottom: '0.2rem' }}>
                      PM Gearless & Geared Elevator Traction Machine
                    </h3>
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-gray-500)', fontWeight: 600 }}>
                      Continuous & Intermittent S3 Lift Duty 415V VVVF Rated
                    </div>
                  </div>
                </div>

                {/* Key Specifications Grid */}
                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem',
                  background: '#F8FAFC', padding: '1.25rem', borderRadius: '20px',
                  border: '1.5px solid var(--color-gray-200)'
                }}>
                  {[
                    { label: 'Traction Mechanism', val: 'PM Synchronous Gearless / Geared' },
                    { label: 'Voltage & Control', val: '415V 3-Ph (VVVF Inverter Driven)' },
                    { label: 'Power Range', val: '3.7 kW – 45 kW (4 - 30 Passenger)' },
                    { label: 'Braking Security', val: 'Dual Independent Safety Brakes' },
                    { label: 'Insulation Rating', val: 'Class F / Class H Winding' },
                    { label: 'Operating Duty', val: 'S3 40% Intermittent Elevator Duty' },
                  ].map((spec, i) => (
                    <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{spec.label}</span>
                      <span style={{ fontSize: '0.84rem', color: 'var(--color-gray-900)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <CheckCircle2 size={13} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                        {spec.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Vibe Chart Donut & Available Brands Card */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Operating Condition Vibe Chart Card */}
                <div style={{
                  background: '#F8FAFC',
                  padding: '1.25rem 1.25rem 1rem',
                  borderRadius: '24px',
                  border: '1.5px solid var(--color-gray-200)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-gray-900)', margin: 0 }}>
                        Elevator Sector Vibe Chart
                      </h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)', fontWeight: 500 }}>Sector deployment breakdown</span>
                    </div>
                    <button
                      onClick={() => setShowVibeExplanationModal(true)}
                      title="View Detailed Operating Breakdown"
                      style={{
                        width: '30px', height: '30px', borderRadius: '50%',
                        background: '#FFFFFF', border: '1.5px solid var(--color-primary)',
                        color: 'var(--color-primary)', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', cursor: 'pointer',
                        boxShadow: '0 3px 8px rgba(85, 82, 255, 0.18)',
                        transition: 'all 0.2s ease', flexShrink: 0
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = 'var(--color-primary)';
                        e.currentTarget.style.color = '#FFFFFF';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = '#FFFFFF';
                        e.currentTarget.style.color = 'var(--color-primary)';
                      }}
                    >
                      <Info size={16} />
                    </button>
                  </div>

                  <SuitabilityDonutChart
                    title=""
                    data={[
                      { label: 'Passenger Lifts & Towers', percentage: 50, color: '#0066FF', desc: 'Residential apartments & commercial towers' },
                      { label: 'Hospital Stretcher Lifts', percentage: 30, color: '#10B981', desc: 'Silent stretcher & bed elevators' },
                      { label: 'Freight & Goods Lifts', percentage: 20, color: '#F59E0B', desc: 'Industrial goods lifts & car parking' },
                    ]}
                    darkTheme={false}
                    compact={true}
                    onExplanationClick={() => setShowVibeExplanationModal(true)}
                  />
                </div>

                {/* Available In Brands Card */}
                <div style={{
                  background: '#F8FAFC',
                  border: '1.5px solid var(--color-gray-200)',
                  borderRadius: '24px',
                  padding: '1.25rem',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-gray-900)', margin: 0 }}>
                        Available Authorized Brands
                      </h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)', fontWeight: 500 }}>Ready factory stock</span>
                    </div>
                    <Badge color="#10B981">In Stock</Badge>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                    {/* Brand 1: Bharat Bijlee */}
                    <div
                      onClick={() => handleOpenQuoteModal('Bharat Bijlee Greenstar')}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '0.75rem 0.85rem', borderRadius: '14px', background: '#FFFFFF',
                        border: '1px solid var(--color-gray-200)', cursor: 'pointer', transition: 'all 0.25s ease',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--color-primary)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--color-gray-200)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'white', border: '1px solid var(--color-gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.2rem', flexShrink: 0 }}>
                          <img src="/bharat-bijlee-electric-motor-business-abb-group-business-thumbnail.jpg" alt="Bharat Bijlee" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-gray-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Bharat Bijlee</div>
                      </div>
                      <ExternalLink size={14} color="var(--color-gray-400)" />
                    </div>

                    {/* Brand 2: Siemens */}
                    <div
                      onClick={() => handleOpenQuoteModal('Siemens Motors')}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '0.75rem 0.85rem', borderRadius: '14px', background: '#FFFFFF',
                        border: '1px solid var(--color-gray-200)', cursor: 'pointer', transition: 'all 0.25s ease',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--color-primary)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--color-gray-200)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'white', border: '1px solid var(--color-gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.2rem', flexShrink: 0 }}>
                          <img src="/Siemens-Logo.png" alt="Siemens" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-gray-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Siemens</div>
                      </div>
                      <ExternalLink size={14} color="var(--color-gray-400)" />
                    </div>

                    {/* Brand 3: Crompton */}
                    <div
                      onClick={() => handleOpenQuoteModal('Crompton Greaves')}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '0.75rem 0.85rem', borderRadius: '14px', background: '#FFFFFF',
                        border: '1px solid var(--color-gray-200)', cursor: 'pointer', transition: 'all 0.25s ease',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--color-primary)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--color-gray-200)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'white', border: '1px solid var(--color-gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.2rem', flexShrink: 0 }}>
                          <img src="/crompton-greaves7677.logowik.com-removebg-preview.png" alt="Crompton" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-gray-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Crompton (CG)</div>
                      </div>
                      <ExternalLink size={14} color="var(--color-gray-400)" />
                    </div>

                    {/* Brand 4: ABB */}
                    <div
                      onClick={() => handleOpenQuoteModal('ABB Motors')}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '0.75rem 0.85rem', borderRadius: '14px', background: '#FFFFFF',
                        border: '1px solid var(--color-gray-200)', cursor: 'pointer', transition: 'all 0.25s ease',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--color-primary)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'var(--color-gray-200)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'white', border: '1px solid var(--color-gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.2rem', flexShrink: 0 }}>
                          <img src="/abb-logo-png_seeklogo-1844.png" alt="ABB" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-gray-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>ABB Group</div>
                      </div>
                      <ExternalLink size={14} color="var(--color-gray-400)" />
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* 2. TECHNICAL GUIDES & OPERATING INFORMATION LINKS LIST */}
            <div id="vibe-chart-link-section" style={{
              background: '#F8FAFC',
              border: '1.5px solid var(--color-gray-200)',
              borderRadius: '20px',
              padding: '1.75rem 2rem',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)'
            }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--color-gray-900)', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Quick Technical Guides & Operating Links
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div
                  onClick={() => setShowVibeChart(!showVibeChart)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                    color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.95rem',
                    cursor: 'pointer', transition: 'all 0.2s ease', width: 'fit-content'
                  }}
                  onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                  onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                >
                  <ArrowRight size={14} style={{ flexShrink: 0 }} /> Elevator Sector Vibe Chart Breakdown {showVibeChart ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>

                <div
                  onClick={() => setShowOperatingConditions(!showOperatingConditions)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                    color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.95rem',
                    cursor: 'pointer', transition: 'all 0.2s ease', width: 'fit-content'
                  }}
                  onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                  onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                >
                  <ArrowRight size={14} style={{ flexShrink: 0 }} /> Optimal Lift Applications & Safety Standards for Elevator Motors {showOperatingConditions ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>

                <div
                  onClick={() => setShowInfoModal(true)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                    color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.95rem',
                    cursor: 'pointer', transition: 'all 0.2s ease', width: 'fit-content'
                  }}
                  onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                  onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                >
                  <ArrowRight size={14} style={{ flexShrink: 0 }} /> Elevator Motor Full Specification Sheet & Performance Guide
                </div>

                <div
                  onClick={() => handleOpenQuoteModal('Elevator Motor')}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                    color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.95rem',
                    cursor: 'pointer', transition: 'all 0.2s ease', width: 'fit-content'
                  }}
                  onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                  onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                >
                  <ArrowRight size={14} style={{ flexShrink: 0 }} /> Request Authorized Brand Quotation (Bharat Bijlee, Siemens, Crompton, ABB)
                </div>
              </div>

              {/* Expandable Vibe Chart breakdown when toggled */}
              <AnimatePresence>
                {showVibeChart && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    style={{ overflow: 'hidden', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1.5px dashed var(--color-gray-200)' }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem', alignItems: 'center' }}>
                      <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <SuitabilityDonutChart
                          title="Elevator Sector Vibe Chart"
                          data={[
                            { label: 'Passenger Lifts & Towers', percentage: 50, color: '#0066FF', desc: 'Residential apartments & commercial towers' },
                            { label: 'Hospital Stretcher Lifts', percentage: 30, color: '#10B981', desc: 'Silent stretcher & bed elevators' },
                            { label: 'Freight & Goods Lifts', percentage: 20, color: '#F59E0B', desc: 'Industrial goods lifts & car parking' },
                          ]}
                          darkTheme={false}
                          onExplanationClick={() => setShowVibeExplanationModal(true)}
                          style={{ maxWidth: '380px', width: '100%' }}
                        />
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div style={{ background: '#EFF6FF', border: '1.5px solid #BFDBFE', borderRadius: '18px', padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#0066FF', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>
                            50%
                          </div>
                          <div>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1E40AF', marginBottom: '0.25rem' }}>
                              Passenger Lifts & Residential Towers
                            </h4>
                            <p style={{ fontSize: '0.86rem', color: '#1E3A8A', lineHeight: 1.5, margin: 0 }}>
                              PM gearless traction technology delivers up to 50% lower power bills and jerk-free travel across residential and commercial buildings.
                            </p>
                          </div>
                        </div>

                        <div style={{ background: '#ECFDF5', border: '1.5px solid #A7F3D0', borderRadius: '18px', padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#10B981', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>
                            30%
                          </div>
                          <div>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#065F46', marginBottom: '0.25rem' }}>
                              Hospital Bed & Stretcher Elevators
                            </h4>
                            <p style={{ fontSize: '0.86rem', color: '#064E3B', lineHeight: 1.5, margin: 0 }}>
                              Closed-loop rotary encoder feedback guarantees zero floor level discrepancy for smooth wheeling of medical stretchers and ICU beds.
                            </p>
                          </div>
                        </div>

                        <div style={{ background: '#FFFBEB', border: '1.5px solid #FCD34D', borderRadius: '18px', padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#F59E0B', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>
                            20%
                          </div>
                          <div>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#92400E', marginBottom: '0.25rem' }}>
                              Industrial Freight & Goods Lifts
                            </h4>
                            <p style={{ fontSize: '0.86rem', color: '#78350F', lineHeight: 1.5, margin: 0 }}>
                              Heavy starting torque geared traction machines easily lift heavy static loads (1000 kg – 3000 kg) across multi-level factory floors.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Expandable Locations & Conditions Grid when toggled */}
              <AnimatePresence>
                {showOperatingConditions && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    style={{ overflow: 'hidden', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1.5px dashed var(--color-gray-200)' }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
                      {elevatorLocationsAndConditions.map((item) => (
                        <div
                          key={item.id}
                          className="card"
                          style={{
                            padding: '1.5rem',
                            borderLeft: `5px solid var(--color-primary)`,
                            background: '#FFFFFF',
                            borderRadius: '16px',
                            border: '1px solid var(--color-gray-200)'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-gray-900)', margin: 0 }}>
                              {item.title}
                            </h4>
                            <Badge color="#0066FF">{item.tag}</Badge>
                          </div>

                          <p style={{ fontSize: '0.82rem', color: 'var(--color-gray-500)', fontWeight: 600, marginBottom: '0.65rem' }}>
                            <strong>Optimal Environment:</strong> {item.condition}
                          </p>

                          <p style={{ fontSize: '0.84rem', color: 'var(--color-gray-700)', lineHeight: 1.5, marginBottom: '0.85rem' }}>
                            <strong>Why Elevator Motors Work Best:</strong> {item.whyBest}
                          </p>

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                            {item.keyFeatures.map((kf, i) => (
                              <div key={i} style={{ background: '#F1F5F9', color: '#334155', padding: '0.25rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                <CheckCircle2 size={13} color="#10B981" /> {kf}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>
        </div>
      </section>

      {/* ─── MODALS ─── */}

      {/* 1. PHOTO PREVIEW MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <Modal isOpen={!!selectedPhoto} onClose={() => setSelectedPhoto(null)} title={selectedPhoto.title}>
            <div style={{ padding: '0.5rem' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', background: '#F8FAFC', marginBottom: '1.25rem', border: '1px solid var(--color-gray-200)', height: '320px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={selectedPhoto.image} alt={selectedPhoto.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
              </div>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-gray-700)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                {selectedPhoto.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {selectedPhoto.callouts.map((callout, idx) => (
                  <span key={idx} style={{ background: '#F1F5F9', color: '#334155', padding: '0.4rem 0.8rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <CheckCircle2 size={14} color="#10B981" /> {callout}
                  </span>
                ))}
              </div>
              <button
                onClick={() => {
                  const pName = selectedPhoto.title;
                  setSelectedPhoto(null);
                  handleOpenQuoteModal(pName);
                }}
                style={{
                  width: '100%', padding: '0.85rem', borderRadius: '12px',
                  background: 'linear-gradient(135deg, var(--color-primary) 0%, #3835D8 100%)',
                  color: 'white', fontWeight: 700, border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                }}
              >
                <MessageSquare size={18} /> Request Quotation For This Elevator Motor
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* 2. TECHNICAL SPECIFICATIONS MODAL */}
      <AnimatePresence>
        {showInfoModal && (
          <Modal isOpen={showInfoModal} onClose={() => setShowInfoModal(false)} title="Elevator Traction Motor Technical Specifications">
            <div style={{ padding: '0.5rem' }}>
              <div style={{ background: '#F8FAFC', borderRadius: '16px', padding: '1.25rem', border: '1px solid var(--color-gray-200)', marginBottom: '1.25rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-gray-900)', marginBottom: '0.85rem' }}>
                  Standard Technical Parameters
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.86rem' }}>
                  <div><strong>Traction Type:</strong> PM Synchronous Gearless / Geared</div>
                  <div><strong>Voltage & Control:</strong> 415V 3-Ph (VVVF Inverter Driven)</div>
                  <div><strong>Power Range:</strong> 3.7 kW to 45 kW (4 - 30 Passenger)</div>
                  <div><strong>Braking Safety:</strong> Dual Independent Shoe Brakes</div>
                  <div><strong>Speed (m/s):</strong> 0.5 m/s, 1.0 m/s, 1.5 m/s, 2.5 m/s</div>
                  <div><strong>Insulation:</strong> Class F / Class H Temperature</div>
                  <div><strong>Protection:</strong> IP40 / IP54 Silent Elevator Enclosure</div>
                  <div><strong>Duty Rating:</strong> S3 40% Intermittent Elevator Duty</div>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowInfoModal(false);
                  handleOpenQuoteModal('Elevator Motor Specs');
                }}
                style={{
                  width: '100%', padding: '0.85rem', borderRadius: '12px',
                  background: 'linear-gradient(135deg, var(--color-primary) 0%, #3835D8 100%)',
                  color: 'white', fontWeight: 700, border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                }}
              >
                <MessageSquare size={18} /> Request Official Specification & Price Quotation
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* 3. VIBE CHART EXPLANATION MODAL */}
      <AnimatePresence>
        {showVibeExplanationModal && (
          <Modal isOpen={showVibeExplanationModal} onClose={() => setShowVibeExplanationModal(false)} title="Elevator Motor Sector Deployment Analysis">
            <div style={{ padding: '0.5rem' }}>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-gray-700)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                Our PM Gearless and Geared Elevator Traction Machines deliver 100% rider safety and energy savings across all building types:
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem', color: 'var(--color-gray-800)', paddingLeft: '1.25rem' }}>
                <li><strong>50% Passenger Lifts & Towers:</strong> PM gearless machines delivering 50% power savings and smooth S-curve travel.</li>
                <li><strong>30% Hospital Stretcher Lifts:</strong> Closed-loop encoder feedback guaranteeing zero millimeter floor leveling error.</li>
                <li><strong>20% Industrial Freight & Goods Lifts:</strong> Heavy starting torque geared machines for 1000 kg – 3000 kg factory loads.</li>
              </ul>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* 4. PRICE QUOTE REQUEST MODAL */}
      <AnimatePresence>
        {quoteModalOpen && (
          <Modal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} title={`Request Quote: ${selectedBrandForQuote || 'Elevator Motor'}`}>
            <div style={{ padding: '0.5rem' }}>
              {quoteSubmitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#10B981', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                    <Check size={32} />
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-gray-900)', marginBottom: '0.5rem' }}>
                    Quotation Request Received!
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)', margin: 0 }}>
                    Our elevator drive sales team will contact you with official pricing and technical datasheets shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-gray-800)', marginBottom: '0.35rem' }}>Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Singhania"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1.5px solid var(--color-gray-300)', fontSize: '0.9rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-gray-800)', marginBottom: '0.35rem' }}>Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1.5px solid var(--color-gray-300)', fontSize: '0.9rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-gray-800)', marginBottom: '0.35rem' }}>Email Address</label>
                    <input
                      type="email"
                      placeholder="vikram@lifts.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1.5px solid var(--color-gray-300)', fontSize: '0.9rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-gray-800)', marginBottom: '0.35rem' }}>Required Motor Rating / Car Capacity</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Need price for 2 units of Bharat Bijlee Greenstar PM Gearless motor for 8 Passenger / 1.0 m/s lift"
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1.5px solid var(--color-gray-300)', fontSize: '0.9rem' }}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      padding: '0.85rem', borderRadius: '12px',
                      background: 'linear-gradient(135deg, var(--color-primary) 0%, #3835D8 100%)',
                      color: 'white', fontWeight: 700, border: 'none', cursor: 'pointer',
                      fontSize: '0.95rem', marginTop: '0.5rem'
                    }}
                  >
                    Submit Quotation Request
                  </button>
                </form>
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>

    </div>
  );
}
