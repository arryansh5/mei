import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronDown, ArrowRight, Droplet, Zap, Wrench, Settings, Wind, Camera, MessageSquare, CheckCircle } from 'lucide-react';
import { SEO } from '../../hooks/useSEO';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'pumps':
      return <Droplet size={24} color="var(--color-primary)" />;
    case 'pump-accessories':
      return <Wrench size={24} color="var(--color-primary)" />;
    case 'electrical-control-systems':
      return <Settings size={24} color="var(--color-primary)" />;
    case 'industrial-ventilation':
      return <Wind size={24} color="var(--color-primary)" />;
    case 'electric-motors':
    default:
      return <Zap size={24} color="var(--color-primary)" />;
  }
};
import { SectionTitle, Badge, Modal } from '../../components/ui/index.jsx';
import { products, productCategories } from '../../data/products';

function ProductCardItem({ product, i, setSelectedProduct, setWhatsappModalProduct }) {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: i * 0.04 }}
      className="card"
      style={{
        padding: '1.5rem',
        cursor: 'pointer',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'all 0.4s ease',
        borderColor: isHovered ? 'rgba(85, 82, 255, 0.35)' : 'var(--color-gray-200)',
        boxShadow: isHovered ? '0 14px 35px rgba(85, 82, 255, 0.12)' : 'var(--shadow-sm)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        if (product.link) {
          window.location.href = product.link;
        } else {
          setSelectedProduct(product);
        }
      }}
    >
      <div>
        {product.image ? (
          <div 
            style={{ 
              height: product.hideSpecs ? '240px' : '180px', 
              marginBottom: '1rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              padding: '0.5rem',
              position: 'relative',
            }}
          >
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ 
                maxHeight: '100%', 
                maxWidth: '100%', 
                objectFit: 'contain', 
                transition: 'all 0.45s ease', 
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                filter: isHovered 
                  ? 'drop-shadow(0 16px 32px rgba(85, 82, 255, 0.25))' 
                  : 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.12))',
              }}
            />
            {product.badge && (
              <div style={{ position: 'absolute', top: '0.2rem', right: '0.2rem' }}>
                <Badge color={product.badgeColor}>{product.badge}</Badge>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div style={{
              width: 52, height: 52, borderRadius: '14px',
              background: 'var(--color-primary-light)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {getCategoryIcon(product.category)}
            </div>
            {product.badge && <Badge color={product.badgeColor}>{product.badge}</Badge>}
          </div>
        )}

        <h3
          className="cursor-pointer"
          style={{ 
            fontWeight: 800, 
            fontSize: product.hideSpecs ? '1.4rem' : '1.05rem', 
            textAlign: product.hideSpecs ? 'center' : 'left',
            marginBottom: product.hideSpecs ? '1.5rem' : '0.35rem',
            color: isHovered ? 'var(--color-primary)' : 'var(--color-gray-900)',
            textShadow: isHovered ? '0 2px 12px rgba(85, 82, 255, 0.2)' : 'none',
            transition: 'all 0.4s ease',
            display: 'block',
          }}
        >
          {product.name}
        </h3>
        {!product.hideSpecs && (
          <>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)', marginBottom: '1rem', lineHeight: 1.5 }}>{product.tagline}</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.25rem' }}>
              {[
                { label: 'Power', value: product.power },
                { label: 'Voltage', value: product.voltage },
                { label: 'RPM', value: product.rpm },
                { label: 'Protection', value: product.protection },
              ].map(({ label, value }) => (
                <div key={label} style={{ background: 'var(--color-gray-50)', borderRadius: '8px', padding: '0.5rem 0.75rem' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--color-gray-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-800)', fontWeight: 600, marginTop: '0.1rem' }}>{value}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.65rem', marginTop: product.hideSpecs ? '0.5rem' : '0' }}>
        {product.link ? (
          <Link
            to={product.link}
            onClick={e => e.stopPropagation()}
            style={{ 
              flex: 1.1, 
              padding: '0.68rem 0.75rem', 
              borderRadius: 'var(--radius-full)', 
              background: 'linear-gradient(135deg, var(--color-primary) 0%, #3835D8 100%)', 
              color: 'white', 
              fontWeight: 700, 
              fontSize: '0.825rem', 
              textDecoration: 'none', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.4rem',
              boxShadow: isHovered ? '0 6px 20px rgba(85,82,255,0.45)' : '0 4px 14px rgba(85,82,255,0.3)',
              transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
              transition: 'all 0.4s ease',
              whiteSpace: 'nowrap'
            }}
          >
            <Camera size={14} />
            <span>{product.buttonText || 'Explore Photos'}</span>
            <ArrowRight size={13} />
          </Link>
        ) : (
          <button
            onClick={e => { e.stopPropagation(); setSelectedProduct(product); }}
            style={{ 
              flex: 1, 
              padding: '0.68rem 0.75rem', 
              borderRadius: 'var(--radius-full)', 
              border: '1.5px solid var(--color-primary)', 
              background: isHovered ? 'var(--color-primary-light)' : 'transparent', 
              color: 'var(--color-primary)', 
              fontWeight: 700, 
              fontSize: '0.825rem', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.35rem',
              transition: 'all 0.4s ease',
              whiteSpace: 'nowrap'
            }}
          >
            <ChevronDown size={14} /> Details
          </button>
        )}
        <button
          onClick={e => {
            e.stopPropagation();
            setWhatsappModalProduct(product);
          }}
          style={{ 
            flex: 0.9, 
            padding: '0.68rem 0.75rem', 
            borderRadius: 'var(--radius-full)', 
            border: isHovered ? '1.5px solid var(--color-primary)' : '1.5px solid rgba(85, 82, 255, 0.25)', 
            background: isHovered ? 'var(--color-primary)' : 'var(--color-gray-50)', 
            color: isHovered ? 'white' : 'var(--color-primary-dark)', 
            fontWeight: 700, 
            fontSize: '0.825rem', 
            cursor: 'pointer', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '0.4rem',
            boxShadow: isHovered ? '0 6px 18px rgba(85, 82, 255, 0.35)' : '0 2px 8px rgba(0,0,0,0.03)',
            transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
            transition: 'all 0.4s ease',
            whiteSpace: 'nowrap'
          }}
        >
          <MessageSquare size={14} /> Get Quote
        </button>
      </div>
    </motion.div>
  );
}

export default function Products({ isSection }) {
  const [activeCategory, setActiveCategory] = React.useState('all');
  const [search, setSearch] = React.useState('');
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [whatsappModalProduct, setWhatsappModalProduct] = React.useState(null);
  const [whatsappForm, setWhatsappForm] = React.useState({
    name: '',
    quantity: '1',
    specs: '',
    location: '',
    customMessage: '',
  });
  const [whatsappErrors, setWhatsappErrors] = React.useState({});
  const locationState = useLocation();

  React.useEffect(() => {
    const params = new URLSearchParams(locationState.search);
    const cat = params.get('category');
    if (cat) {
      setActiveCategory(cat);
    }
  }, [locationState.search]);

  React.useEffect(() => {
    if (whatsappModalProduct) {
      setWhatsappForm({
        name: '',
        quantity: '1',
        specs: `Power: ${whatsappModalProduct.power || 'N/A'}, Voltage: ${whatsappModalProduct.voltage || 'N/A'}`,
        location: '',
        customMessage: '',
      });
      setWhatsappErrors({});
    }
  }, [whatsappModalProduct]);

  const filtered = React.useMemo(() => {
    return products.filter(p => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.tagline.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <>
      {!isSection && (
        <SEO
          title="Products — Motors & Pumps"
          description="Browse MEI's complete range of industrial electric motors and pumps. Single phase, three phase, submersible, centrifugal, and monoblock — all in one place."
          keywords="industrial motors, electric motors, submersible pumps, centrifugal pumps, monoblock pumps, buy motors india"
        />
      )}



      {/* Filters + Products */}
      <section style={{ padding: '3rem 0', background: 'var(--color-gray-50)', minHeight: '70vh' }}>
        <div className="container-custom">
          {/* Toolbar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBottom: '2rem' }}>
            {/* Search */}
            <div style={{ position: 'relative', flex: '1', minWidth: '220px', maxWidth: '380px' }}>
              <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gray-400)' }} />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  width: '100%', padding: '0.7rem 1rem 0.7rem 2.5rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--color-gray-200)',
                  background: 'white',
                  fontSize: '0.9rem', outline: 'none',
                  boxShadow: 'var(--shadow-sm)',
                }}
              />
              {search && (
                <button onClick={() => setSearch('')} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-gray-400)' }}>
                  <X size={14} />
                </button>
              )}
            </div>
            {/* Result count */}
            <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-500)', marginLeft: 'auto' }}>
              Showing <strong>{filtered.length}</strong> of {products.length} products
            </div>
          </div>

          {/* Category pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
            {productCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '0.5rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  border: `2px solid ${activeCategory === cat.id ? 'var(--color-primary)' : 'var(--color-gray-200)'}`,
                  background: activeCategory === cat.id ? 'var(--color-primary)' : 'white',
                  color: activeCategory === cat.id ? 'white' : 'var(--color-gray-600)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <AnimatePresence>
              {filtered.map((product, i) => (
                <ProductCardItem
                  key={product.id}
                  product={product}
                  i={i}
                  setSelectedProduct={setSelectedProduct}
                  setWhatsappModalProduct={setWhatsappModalProduct}
                />
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-gray-400)' }}>
              <div style={{ marginBottom: '1rem', color: 'var(--color-gray-300)' }}><Search size={48} style={{ margin: '0 auto' }} /></div>
              <p style={{ fontSize: '1.1rem' }}>No products found for your search.</p>
              <button onClick={() => { setSearch(''); setActiveCategory('all'); }} style={{ marginTop: '1rem', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Product Detail Modal */}
      <Modal isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} title={selectedProduct?.name} maxWidth="700px">
        {selectedProduct && (
          <div>
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              {selectedProduct.badge && <Badge color={selectedProduct.badgeColor}>{selectedProduct.badge}</Badge>}
              <span style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)' }}>{selectedProduct.tagline}</span>
            </div>

            {/* Specs grid */}
            <h4 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.95rem', color: 'var(--color-gray-700)' }}>Technical Specifications</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '1.5rem' }}>
              {[
                { label: 'Power Range', value: selectedProduct.power },
                { label: 'Voltage', value: selectedProduct.voltage },
                { label: 'Speed (RPM)', value: selectedProduct.rpm },
                { label: 'Efficiency Class', value: selectedProduct.efficiency },
                { label: 'Insulation Class', value: selectedProduct.insulation },
                { label: 'Protection (IP)', value: selectedProduct.protection },
              ].map(({ label, value }) => (
                <div key={label} style={{ background: 'var(--color-gray-50)', borderRadius: '8px', padding: '0.75rem 1rem' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--color-gray-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>{label}</div>
                  <div style={{ fontWeight: 600, color: 'var(--color-gray-800)', fontSize: '0.9rem' }}>{value}</div>
                </div>
              ))}
            </div>

            {/* Features */}
            <h4 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.95rem', color: 'var(--color-gray-700)' }}>Key Features</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {selectedProduct.features.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--color-gray-700)' }}>
                  <CheckCircle size={15} style={{ color: 'var(--color-primary)', flexShrink: 0 }} /> {f}
                </div>
              ))}
            </div>

            {/* Applications */}
            <h4 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.95rem', color: 'var(--color-gray-700)' }}>Applications</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
              {selectedProduct.applications.map(app => (
                <span key={app} style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.3rem 0.85rem', borderRadius: 'var(--radius-full)', fontSize: '0.82rem', fontWeight: 500 }}>
                  {app}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center', border: 'none', cursor: 'pointer' }}
                onClick={() => {
                  const product = selectedProduct;
                  setSelectedProduct(null);
                  setWhatsappModalProduct(product);
                }}
              >
                Request a Quote <ArrowRight size={16} />
              </button>
              <button onClick={() => setSelectedProduct(null)} className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* WhatsApp Quote Builder Modal */}
      <Modal
        isOpen={!!whatsappModalProduct}
        onClose={() => setWhatsappModalProduct(null)}
        title={`WhatsApp Quote Builder — ${whatsappModalProduct?.name}`}
        maxWidth="550px"
      >
        {whatsappModalProduct && (
          <div>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)', marginBottom: '1.25rem' }}>
              Customize your quote request details. We will format a message for you to send directly via WhatsApp.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {/* Full Name */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>
                  Your Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rajendra Singh"
                  value={whatsappForm.name}
                  onChange={e => {
                    setWhatsappForm(prev => ({ ...prev, name: e.target.value }));
                    if (whatsappErrors.name) setWhatsappErrors(prev => ({ ...prev, name: '' }));
                  }}
                  style={{
                    width: '100%', padding: '0.72rem 1rem', borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${whatsappErrors.name ? 'var(--color-error)' : 'var(--color-gray-200)'}`,
                    fontSize: '0.9rem', outline: 'none', fontFamily: 'inherit'
                  }}
                />
                {whatsappErrors.name && (
                  <p style={{ color: 'var(--color-error)', fontSize: '0.78rem', marginTop: '0.25rem' }}>{whatsappErrors.name}</p>
                )}
              </div>

              {/* Location */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>
                  Your Location (City, State)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Noida, UP"
                  value={whatsappForm.location}
                  onChange={e => setWhatsappForm(prev => ({ ...prev, location: e.target.value }))}
                  style={{
                    width: '100%', padding: '0.72rem 1rem', borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-gray-200)',
                    fontSize: '0.9rem', outline: 'none', fontFamily: 'inherit'
                  }}
                />
              </div>

              {/* Quantity */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>
                  Quantity Required
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1 or 2"
                  value={whatsappForm.quantity}
                  onChange={e => setWhatsappForm(prev => ({ ...prev, quantity: e.target.value }))}
                  style={{
                    width: '100%', padding: '0.72rem 1rem', borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-gray-200)',
                    fontSize: '0.9rem', outline: 'none', fontFamily: 'inherit'
                  }}
                />
              </div>

              {/* Specs */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>
                  Specifications
                </label>
                <input
                  type="text"
                  value={whatsappForm.specs}
                  onChange={e => setWhatsappForm(prev => ({ ...prev, specs: e.target.value }))}
                  style={{
                    width: '100%', padding: '0.72rem 1rem', borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-gray-200)',
                    fontSize: '0.9rem', outline: 'none', fontFamily: 'inherit'
                  }}
                />
              </div>

              {/* Custom Message */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>
                  Additional Remarks / Requirements (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Please provide the lead time and delivery charges to Delhi NCR."
                  value={whatsappForm.customMessage}
                  onChange={e => setWhatsappForm(prev => ({ ...prev, customMessage: e.target.value }))}
                  style={{
                    width: '100%', padding: '0.72rem 1rem', borderRadius: 'var(--radius-md)',
                    border: '1.5px solid var(--color-gray-200)',
                    fontSize: '0.9rem', outline: 'none', resize: 'vertical', fontFamily: 'inherit'
                  }}
                />
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={() => setWhatsappModalProduct(null)}
                className="btn-outline"
                style={{ flex: 1, justifyContent: 'center', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!whatsappForm.name.trim()) {
                    setWhatsappErrors({ name: 'Name is required' });
                    return;
                  }
                  const message = `Hello Mahalaxmi Electrical Industry,

I would like to request a quote for the following product:
*Product:* ${whatsappModalProduct.name}
*From:* ${whatsappForm.name}
${whatsappForm.location ? `*Location:* ${whatsappForm.location}` : ''}
*Quantity:* ${whatsappForm.quantity}
*Specifications:* ${whatsappForm.specs}
${whatsappForm.customMessage ? `*Additional Remarks:* ${whatsappForm.customMessage}` : ''}`;

                  const link = `https://wa.me/919811138504?text=${encodeURIComponent(message)}`;
                  window.open(link, '_blank');
                  setWhatsappModalProduct(null);
                }}
                className="btn-primary"
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  background: '#25D366',
                  borderColor: '#25D366',
                  color: 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#20ba56'; e.currentTarget.style.borderColor = '#20ba56'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.borderColor = '#25D366'; }}
              >
                Send on WhatsApp
              </button>
            </div>
          </div>
        )}
      </Modal>

    </>
  );
}
