import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Zap, CheckCircle2, ShieldCheck, ArrowRight, Phone, MessageSquare, 
  Layers, MapPin, Sparkles, Building2, Image as ImageIcon, Sliders, 
  HelpCircle, ChevronRight, ChevronLeft, ChevronDown, ChevronUp, X, ExternalLink, Award, Cpu, Flame, Wind, Droplet, Info, PieChart, Video, Play
} from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { SectionTitle, Badge, Modal, SuitabilityDonutChart } from '../../components/ui/index.jsx';
import { 
  singlePhaseMotorBrands, 
  singlePhasePhotos, 
  singlePhaseLocationsAndConditions, 
  singlePhaseTechnicalSpecs 
} from '../../data/singlePhaseData';

export default function SinglePhaseMotors() {
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'gallery'
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedBrandForQuote, setSelectedBrandForQuote] = useState(null);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showOperatingConditions, setShowOperatingConditions] = useState(false);
  const [showVibeChart, setShowVibeChart] = useState(false);
  const [showVibeExplanationModal, setShowVibeExplanationModal] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  
  // WhatsApp form state
  const [whatsappForm, setWhatsappForm] = useState({
    name: '',
    phone: '',
    location: '',
    hp: '1.0 HP',
    brand: 'Any Available Brand',
    quantity: '1',
    notes: ''
  });
  const [whatsappErrors, setWhatsappErrors] = useState({});

  // Keyboard navigation for Photo Viewer Lightbox
  React.useEffect(() => {
    if (!selectedPhoto) return;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
      if (e.key === 'ArrowLeft') {
        setSelectedPhoto(prev => {
          if (!prev) return null;
          const idx = singlePhasePhotos.findIndex(p => p.id === prev.id);
          return singlePhasePhotos[(idx - 1 + singlePhasePhotos.length) % singlePhasePhotos.length];
        });
      }
      if (e.key === 'ArrowRight') {
        setSelectedPhoto(prev => {
          if (!prev) return null;
          const idx = singlePhasePhotos.findIndex(p => p.id === prev.id);
          return singlePhasePhotos[(idx + 1) % singlePhasePhotos.length];
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhoto]);

  const handleOpenQuoteModal = (brandName = 'Single Phase Motor') => {
    setSelectedBrandForQuote(brandName);
    setWhatsappForm(prev => ({
      ...prev,
      brand: brandName
    }));
  };

  const handleSendWhatsapp = (e) => {
    e.preventDefault();
    if (!whatsappForm.name.trim()) {
      setWhatsappErrors({ name: 'Please enter your name' });
      return;
    }
    const message = `Hello Mahalaxmi Electrical Industry,

I am interested in buying a Single Phase Motor:
*Product:* Single Phase Electric Motor (230V)
*Preferred Brand:* ${whatsappForm.brand}
*Required Power:* ${whatsappForm.hp}
*Quantity:* ${whatsappForm.quantity}
*Customer Name:* ${whatsappForm.name}
${whatsappForm.phone ? `*Contact Number:* ${whatsappForm.phone}` : ''}
${whatsappForm.location ? `*Location:* ${whatsappForm.location}` : ''}
${whatsappForm.notes ? `*Requirements/Notes:* ${whatsappForm.notes}` : ''}`;

    const link = `https://wa.me/919811138504?text=${encodeURIComponent(message)}`;
    window.open(link, '_blank');
    setSelectedBrandForQuote(null);
  };

  return (
    <>
      <SEO 
        title="Single Phase Electric Motors (230V) — Available Brands, Photos & Operating Guide"
        description="Explore single phase motors from Crompton Greaves and Siemens at Mahalaxmi Electrical Industry. View photos gallery and optimal operating conditions."
        keywords="single phase motors, Crompton single phase motor, Bharat Bijlee 1-phase motor, Havells single phase, green electric motor 230V, agricultural motor, single phase motor price Delhi"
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
            <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Single Phase Motors</span>
          </div>

          {/* Header Title & CTAs */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ maxWidth: '720px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-primary-light)', border: '1px solid rgba(85, 82, 255, 0.25)', padding: '0.35rem 0.85rem', borderRadius: '50px', color: 'var(--color-primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.85rem' }}>
                <Sparkles size={15} /> 230V Single-Phase Industrial & Agricultural Motors
              </div>
              <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: '0.75rem', color: 'var(--color-gray-900)' }}>
                Single Phase <span style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, #3835D8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Electric Motors</span>
              </h1>
              <p style={{ fontSize: '1.02rem', color: 'var(--color-gray-600)', lineHeight: 1.6, margin: 0 }}>
                High starting torque, continuous duty 1-phase motors (0.25 HP to 3.0 HP). Stocked in top authorized brands: <strong>Crompton Greaves & Siemens</strong> with ready delivery across India.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => handleOpenQuoteModal('Single Phase Motor')}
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
              {(showAllPhotos ? singlePhasePhotos : singlePhasePhotos.slice(0, 3)).map((photo) => (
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
                  <div style={{ height: '240px', width: '100%', overflow: 'hidden', background: '#F8FAFC', position: 'relative' }}>
                    <img
                      src={photo.image}
                      alt={photo.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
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
                      title="View Technical Specifications (0.25-3.0 HP, 230V, 1440/2880 RPM, IP55)"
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
                        src="/single-phase-motor-green.png"
                        alt="Single Phase Motor Green"
                        style={{
                          maxHeight: '100%', maxWidth: '100%', objectFit: 'contain',
                          filter: 'drop-shadow(0 15px 25px rgba(0, 0, 0, 0.14))'
                        }}
                      />
                    </div>

                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-gray-900)', marginTop: '0.25rem', marginBottom: '0.2rem' }}>
                      Heavy Duty Single Phase Motor (Cast Iron)
                    </h3>
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-gray-500)', fontWeight: 600 }}>
                      Continuous Duty 230V Single Phase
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
                    { label: 'Voltage Rating', val: '230V AC (50Hz Single Phase)' },
                    { label: 'Power Range', val: '0.25 HP – 3.0 HP (0.18–2.2 kW)' },
                    { label: 'Insulation Rating', val: 'Class B / Class F Winding' },
                    { label: 'Enclosure Protection', val: 'IP55 Water & Dust Sealed' },
                    { label: 'Winding Material', val: '100% Electrolytic Copper' },
                    { label: 'Operating Duty', val: 'Continuous S1 Heavy Duty' },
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
                        Operating Condition Vibe Chart
                      </h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)', fontWeight: 500 }}>Usage distribution across sectors</span>
                    </div>
                    <button
                      onClick={() => setShowVibeExplanationModal(true)}
                      title="View Detailed Operating Condition Breakdown"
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
                      { label: 'Home / Residential', percentage: 75, color: '#F59E0B', desc: 'Domestic water tanks & household pump sets' },
                      { label: 'Agriculture & Farm', percentage: 15, color: '#8B5CF6', desc: 'Borewells, irrigation & farm machinery' },
                      { label: 'Workshops & MSME', percentage: 10, color: '#EC4899', desc: 'Air compressors, lathes & flour mills' },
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
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)', fontWeight: 500 }}>Ready stock for dispatch</span>
                    </div>
                    <Badge color="#10B981">In Stock</Badge>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                    {/* Brand 1: Crompton */}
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
                  </div>
                </div>

              </div>

            </div>

            {/* 2. TECHNICAL GUIDES & OPERATING INFORMATION LINKS LIST (Ultra Minimalist Text List) */}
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
                {/* Link Item 1 */}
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
                  <ArrowRight size={14} style={{ flexShrink: 0 }} /> Operating Condition Vibe Chart Breakdown {showVibeChart ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>

                {/* Link Item 2 */}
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
                  <ArrowRight size={14} style={{ flexShrink: 0 }} /> In Which Locations & Conditions Single Phase Motors Work Best {showOperatingConditions ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>

                {/* Link Item 3 */}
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
                  <ArrowRight size={14} style={{ flexShrink: 0 }} /> Single Phase Motor Full Specification Sheet & Performance Guide
                </div>

                {/* Link Item 4 */}
                <div
                  onClick={() => handleOpenQuoteModal('Single Phase Motor')}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                    color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.95rem',
                    cursor: 'pointer', transition: 'all 0.2s ease', width: 'fit-content'
                  }}
                  onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                  onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                >
                  <ArrowRight size={14} style={{ flexShrink: 0 }} /> Request Authorized Brand Quotation (Crompton Greaves & Siemens)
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
                      {/* Donut Chart Card */}
                      <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <SuitabilityDonutChart
                          title="Operating Condition Vibe Chart"
                          data={[
                            { label: 'Home / Residential', percentage: 75, color: '#F59E0B', desc: 'Domestic water tanks & household pump sets' },
                            { label: 'Agriculture & Farm', percentage: 15, color: '#8B5CF6', desc: 'Borewells, irrigation & farm machinery' },
                            { label: 'Workshops & MSME', percentage: 10, color: '#EC4899', desc: 'Air compressors, lathes & flour mills' },
                          ]}
                          darkTheme={false}
                          onExplanationClick={() => setShowVibeExplanationModal(true)}
                          style={{ maxWidth: '380px', width: '100%' }}
                        />
                      </div>

                      {/* Key Insights Highlights */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div style={{ background: '#FFFBEB', border: '1.5px solid #FCD34D', borderRadius: '18px', padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#F59E0B', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>
                            75%
                          </div>
                          <div>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#92400E', marginBottom: '0.25rem' }}>
                              Domestic & Home Water Supply
                            </h4>
                            <p style={{ fontSize: '0.86rem', color: '#78350F', lineHeight: 1.5, margin: 0 }}>
                              Powered directly from standard 230V residential meters for overhead tanks, monoblock pumps & sump water lifting without requiring 3-phase power.
                            </p>
                          </div>
                        </div>

                        <div style={{ background: '#F5F3FF', border: '1.5px solid #DDD6FE', borderRadius: '18px', padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#8B5CF6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>
                            15%
                          </div>
                          <div>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#5B21B6', marginBottom: '0.25rem' }}>
                              Agriculture & Farm Borewells
                            </h4>
                            <p style={{ fontSize: '0.86rem', color: '#4C1D95', lineHeight: 1.5, margin: 0 }}>
                              High starting torque capacitors allow smooth pump operation in rural areas with single-phase agricultural power connections.
                            </p>
                          </div>
                        </div>

                        <div style={{ background: '#FDF2F8', border: '1.5px solid #FBCFE8', borderRadius: '18px', padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#EC4899', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>
                            10%
                          </div>
                          <div>
                            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#9D174D', marginBottom: '0.25rem' }}>
                              Workshops & Small MSMEs
                            </h4>
                            <p style={{ fontSize: '0.86rem', color: '#831843', lineHeight: 1.5, margin: 0 }}>
                              Ideal for small air compressors, flour mills (chakki), lathes & light manufacturing machinery.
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
                      {singlePhaseLocationsAndConditions.map((item) => (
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
                            <div style={{ fontSize: '1.4rem' }}>{item.title.split(' ')[0]}</div>
                            <Badge color="#0066FF">{item.tag}</Badge>
                          </div>

                          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-gray-900)', marginBottom: '0.4rem' }}>
                            {item.title.substring(item.title.indexOf(' ') + 1)}
                          </h4>

                          <p style={{ fontSize: '0.82rem', color: 'var(--color-gray-500)', fontWeight: 600, marginBottom: '0.65rem' }}>
                            <strong>Optimal Environment:</strong> {item.condition}
                          </p>

                          <p style={{ fontSize: '0.84rem', color: 'var(--color-gray-700)', lineHeight: 1.5, marginBottom: '0.85rem' }}>
                            <strong>Why Single Phase Works Best:</strong> {item.whyBest}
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

      {/* ─── BOTTOM INQUIRY CTA BANNER ──────────────────────────────── */}
      <section style={{ padding: '4rem 0', background: 'linear-gradient(135deg, #0066FF 0%, #0044B3 100%)', color: 'white' }}>
        <div className="container-custom" style={{ textAlign: 'center', maxWidth: '850px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '1rem', color: 'white' }}>
            Need Expert Assistance Selecting the Right Single Phase Motor?
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '2rem', lineHeight: 1.6 }}>
            Our electrical engineering specialists at Mahalaxmi Electrical Industry will recommend the exact HP, brand, and capacitor configuration for your application.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => handleOpenQuoteModal('Single Phase Motor')}
              style={{
                padding: '0.9rem 2rem', borderRadius: '10px', background: '#25D366', color: 'white',
                fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem', boxShadow: '0 10px 25px rgba(37, 211, 102, 0.4)'
              }}
            >
              <MessageSquare size={20} /> Chat & Get Quote on WhatsApp
            </button>
            <a
              href="tel:+919811138504"
              style={{
                padding: '0.9rem 2rem', borderRadius: '10px', background: 'white', color: 'var(--color-primary)',
                fontWeight: 700, fontSize: '1rem', textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem'
              }}
            >
              <Phone size={18} /> Call Sales Desk (+91-9811138504)
            </a>
          </div>
        </div>
      </section>

      {/* ─── CLEAN FULL-SCREEN PHOTO VIEWER LIGHTBOX ───────────────────── */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedPhoto(null)}
            style={{
              position: 'fixed',
              top: 0, left: 0, right: 0, bottom: 0,
              zIndex: 99999,
              backgroundColor: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              display: 'grid',
              gridTemplateRows: 'auto 1fr auto',
              padding: '1.25rem 1.5rem',
              boxSizing: 'border-box',
              userSelect: 'none'
            }}
          >
            {/* Lightbox Top Header */}
            <div
              onClick={e => e.stopPropagation()}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                maxWidth: '1300px',
                margin: '0 auto',
                color: '#FFFFFF',
                paddingBottom: '0.75rem'
              }}
            >
              <div style={{
                background: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                padding: '0.35rem 0.85rem',
                borderRadius: '50px',
                fontSize: '0.82rem',
                color: '#F1F5F9',
                fontWeight: 600
              }}>
                Photo {singlePhasePhotos.findIndex(p => p.id === selectedPhoto.id) + 1} of {singlePhasePhotos.length}
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                title="Close Viewer (Esc)"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#FFFFFF',
                  padding: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, opacity 0.2s ease',
                  opacity: 0.85,
                  flexShrink: 0
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.opacity = '1';
                  e.currentTarget.style.transform = 'scale(1.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.opacity = '0.85';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <X size={28} />
              </button>
            </div>

            {/* Lightbox Center Image & Controls Grid */}
            <div
              onClick={e => e.stopPropagation()}
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr 60px',
                alignItems: 'center',
                justifyItems: 'center',
                width: '100%',
                maxWidth: '1300px',
                height: '100%',
                margin: '0 auto',
                gap: '1rem',
                overflow: 'hidden'
              }}
            >
              {/* Previous Arrow Button */}
              <button
                onClick={() => {
                  const idx = singlePhasePhotos.findIndex(p => p.id === selectedPhoto.id);
                  const prevIdx = (idx - 1 + singlePhasePhotos.length) % singlePhasePhotos.length;
                  setSelectedPhoto(singlePhasePhotos[prevIdx]);
                }}
                title="Previous Photo (Left Arrow)"
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backdropFilter: 'blur(6px)',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.35)';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <ChevronLeft size={32} />
              </button>

              {/* Centered Image Container */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', overflow: 'hidden' }}>
                <motion.img
                  key={selectedPhoto.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  style={{
                    maxHeight: 'calc(78vh - 40px)',
                    maxWidth: '100%',
                    objectFit: 'contain',
                    borderRadius: '16px',
                    boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.12)'
                  }}
                />
              </div>

              {/* Next Arrow Button */}
              <button
                onClick={() => {
                  const idx = singlePhasePhotos.findIndex(p => p.id === selectedPhoto.id);
                  const nextIdx = (idx + 1) % singlePhasePhotos.length;
                  setSelectedPhoto(singlePhasePhotos[nextIdx]);
                }}
                title="Next Photo (Right Arrow)"
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backdropFilter: 'blur(6px)',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.35)';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <ChevronRight size={32} />
              </button>
            </div>

            {/* Lightbox Footer Thumbnail Dots Indicator */}
            <div
              onClick={e => e.stopPropagation()}
              style={{
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                gap: '0.5rem',
                width: '100%',
                paddingTop: '0.5rem'
              }}
            >
              {singlePhasePhotos.map((photo) => {
                const isActive = photo.id === selectedPhoto.id;
                return (
                  <div
                    key={photo.id}
                    onClick={() => setSelectedPhoto(photo)}
                    style={{
                      width: isActive ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '50px',
                      background: isActive ? '#38BDF8' : 'rgba(255, 255, 255, 0.3)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    title={photo.title}
                  />
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── WHATSAPP QUOTE MODAL ────────────────────────────────────── */}
      <Modal
        isOpen={!!selectedBrandForQuote}
        onClose={() => setSelectedBrandForQuote(null)}
        title={`Inquire / Get Quote — ${selectedBrandForQuote}`}
        maxWidth="520px"
      >
        <form onSubmit={handleSendWhatsapp}>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)', marginBottom: '1.25rem' }}>
            Fill in your details below and we will prepare a personalized price quote sent directly via WhatsApp.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.3rem' }}>
                Your Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Ramesh Sharma"
                value={whatsappForm.name}
                onChange={e => {
                  setWhatsappForm(prev => ({ ...prev, name: e.target.value }));
                  if (whatsappErrors.name) setWhatsappErrors({});
                }}
                style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '8px', border: `1.5px solid ${whatsappErrors.name ? 'var(--color-error)' : 'var(--color-gray-200)'}`, fontSize: '0.9rem', outline: 'none' }}
              />
              {whatsappErrors.name && <span style={{ color: 'var(--color-error)', fontSize: '0.78rem' }}>{whatsappErrors.name}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.3rem' }}>
                  Required Power (HP)
                </label>
                <select
                  value={whatsappForm.hp}
                  onChange={e => setWhatsappForm(prev => ({ ...prev, hp: e.target.value }))}
                  style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '8px', border: '1.5px solid var(--color-gray-200)', fontSize: '0.9rem', outline: 'none', background: 'white' }}
                >
                  <option value="0.25 HP">0.25 HP</option>
                  <option value="0.5 HP">0.5 HP</option>
                  <option value="1.0 HP">1.0 HP</option>
                  <option value="1.5 HP">1.5 HP</option>
                  <option value="2.0 HP">2.0 HP</option>
                  <option value="3.0 HP">3.0 HP</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.3rem' }}>
                  Quantity
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1 or 5"
                  value={whatsappForm.quantity}
                  onChange={e => setWhatsappForm(prev => ({ ...prev, quantity: e.target.value }))}
                  style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '8px', border: '1.5px solid var(--color-gray-200)', fontSize: '0.9rem', outline: 'none' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.3rem' }}>
                Preferred Brand
              </label>
              <input
                type="text"
                value={whatsappForm.brand}
                onChange={e => setWhatsappForm(prev => ({ ...prev, brand: e.target.value }))}
                style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '8px', border: '1.5px solid var(--color-gray-200)', fontSize: '0.9rem', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.3rem' }}>
                Your City / Location
              </label>
              <input
                type="text"
                placeholder="e.g. Delhi NCR, Jaipur, Ludhiana"
                value={whatsappForm.location}
                onChange={e => setWhatsappForm(prev => ({ ...prev, location: e.target.value }))}
                style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '8px', border: '1.5px solid var(--color-gray-200)', fontSize: '0.9rem', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.3rem' }}>
                Additional Notes / Application Details
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Need for agricultural pump set with wide voltage operating range."
                value={whatsappForm.notes}
                onChange={e => setWhatsappForm(prev => ({ ...prev, notes: e.target.value }))}
                style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: '8px', border: '1.5px solid var(--color-gray-200)', fontSize: '0.9rem', outline: 'none', fontFamily: 'inherit' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => setSelectedBrandForQuote(null)}
              className="btn-outline"
              style={{ flex: 1, justifyContent: 'center', cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              style={{ flex: 1, justifyContent: 'center', background: '#25D366', borderColor: '#25D366', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <MessageSquare size={16} /> Send via WhatsApp
            </button>
          </div>
        </form>
      </Modal>

      {/* ─── TECHNICAL INFORMATION MODAL ────────────────────────────── */}
      <Modal
        isOpen={showInfoModal}
        onClose={() => setShowInfoModal(false)}
        title="Single Phase Motor — Detailed Information & Specs"
        maxWidth="620px"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
            Comprehensive technical information for 230V single-phase electric motors available at Mahalaxmi Electrical Industry.
          </p>

          {/* 4 Key Specs Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {[
              { title: 'POWER RANGE', val: '0.25 HP – 3.0 HP' },
              { title: 'VOLTAGE RATING', val: '230V ±10%, 50Hz' },
              { title: 'SPEED / RPM', val: '1440 & 2880 RPM' },
              { title: 'PROTECTION CLASS', val: 'IP44 & IP55 Dustproof' },
            ].map((item, idx) => (
              <div key={idx} style={{ background: 'var(--color-gray-50)', border: '1px solid var(--color-gray-200)', padding: '0.75rem 1rem', borderRadius: '10px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--color-gray-400)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{item.title}</div>
                <div style={{ fontSize: '0.95rem', color: 'var(--color-gray-900)', fontWeight: 700, marginTop: '0.2rem' }}>{item.val}</div>
              </div>
            ))}
          </div>

          {/* Additional Features */}
          <div style={{ background: 'var(--color-primary-light)', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid rgba(85,82,255,0.2)' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Zap size={16} /> Extended Technical Features
            </h4>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-700)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={13} style={{ color: 'var(--color-primary)', flexShrink: 0 }} /> 100% Electrolytic Copper</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={13} style={{ color: 'var(--color-primary)', flexShrink: 0 }} /> Continuous S1 Duty Cycle</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={13} style={{ color: 'var(--color-primary)', flexShrink: 0 }} /> Capacitor Start & Run</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={13} style={{ color: 'var(--color-primary)', flexShrink: 0 }} /> Thermal Overload Protection</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={13} style={{ color: 'var(--color-primary)', flexShrink: 0 }} /> Class B / Class F Insulation</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={13} style={{ color: 'var(--color-primary)', flexShrink: 0 }} /> Cast Iron & Aluminium Frame</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button
              type="button"
              onClick={() => setShowInfoModal(false)}
              className="btn-outline"
              style={{ flex: 1, justifyContent: 'center', cursor: 'pointer', padding: '0.7rem' }}
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => { setShowInfoModal(false); handleOpenQuoteModal('Single Phase Motor'); }}
              className="btn-primary"
              style={{ flex: 1.2, justifyContent: 'center', cursor: 'pointer', padding: '0.7rem' }}
            >
              <MessageSquare size={16} /> Request Quote Now
            </button>
          </div>
        </div>
      </Modal>

      {/* ─── VIBE CHART EXPLANATION BREAKDOWN MODAL ────────────────── */}
      <Modal
        isOpen={showVibeExplanationModal}
        onClose={() => setShowVibeExplanationModal(false)}
        title="Why Single Phase Motors Excel in Domestic (75%) & Agricultural (15%) Setups"
        maxWidth="680px"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-gray-600)', lineHeight: 1.6 }}>
            Single-phase electric motors (230V AC) are specially designed for applications where standard domestic power is available. Here is why the usage breakdown is distributed across these 3 key operating conditions:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* 75% Home / Domestic */}
            <div style={{ background: '#FFFBEB', border: '1.5px solid #FCD34D', borderRadius: '14px', padding: '1.15rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#92400E', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  75% — Residential & Domestic Water Supply
                </h4>
                <Badge color="#F59E0B">75% Usage Share</Badge>
              </div>
              <p style={{ fontSize: '0.86rem', color: '#78350F', lineHeight: 1.5, margin: 0 }}>
                <strong>Why 75%?</strong> Standard electrical power supplied to residential properties in India is 230V Single Phase. Single-phase motors power overhead tank pumps, sumps, and domestic water systems without requiring commercial 3-phase infrastructure.
              </p>
            </div>

            {/* 15% Agriculture & Farm */}
            <div style={{ background: '#F5F3FF', border: '1.5px solid #DDD6FE', borderRadius: '14px', padding: '1.15rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#5B21B6', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  15% — Agriculture & Borewells
                </h4>
                <Badge color="#8B5CF6">15% Usage Share</Badge>
              </div>
              <p style={{ fontSize: '0.86rem', color: '#4C1D95', lineHeight: 1.5, margin: 0 }}>
                <strong>Why 15%?</strong> Small rural agricultural landholdings and farm borewells (0.5 HP to 2.0 HP) operate on single-phase supply lines. High-torque start capacitors enable motors to lift groundwater reliably during voltage variations.
              </p>
            </div>

            {/* 10% Workshops & MSME */}
            <div style={{ background: '#FDF2F8', border: '1.5px solid #FBCFE8', borderRadius: '14px', padding: '1.15rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#9D174D', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  10% — Small Workshops & Commercial MSMEs
                </h4>
                <Badge color="#EC4899">10% Usage Share</Badge>
              </div>
              <p style={{ fontSize: '0.86rem', color: '#831843', lineHeight: 1.5, margin: 0 }}>
                <strong>Why 10%?</strong> Essential for commercial air compressors, local grain processing, woodworking machinery, and light workshop tools running on standard 230V single-phase commercial lines.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowVibeExplanationModal(false)}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', cursor: 'pointer', padding: '0.75rem', marginTop: '0.5rem' }}
          >
            Got It! Close Breakdown
          </button>
        </div>
      </Modal>
    </>
  );
}
