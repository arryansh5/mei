import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronDown, ArrowRight, Droplet, Zap, Wrench, Settings, Wind } from 'lucide-react';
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

export default function Products({ isSection }) {
  const [activeCategory, setActiveCategory] = React.useState('all');
  const [search, setSearch] = React.useState('');
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const location = useLocation();

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    if (cat) {
      setActiveCategory(cat);
    }
  }, [location.search]);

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
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="card"
                  style={{ padding: '1.5rem', cursor: 'pointer' }}
                  onClick={() => setSelectedProduct(product)}
                >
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
                  <h3
                    className="transition-colors duration-300 text-[var(--color-gray-900)] hover:text-[var(--color-primary)] cursor-pointer"
                    style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.35rem' }}
                  >
                    {product.name}
                  </h3>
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

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button
                      onClick={e => { e.stopPropagation(); setSelectedProduct(product); }}
                      style={{ flex: 1, padding: '0.6rem', borderRadius: '8px', border: '1.5px solid var(--color-primary)', background: 'transparent', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}
                    >
                      <ChevronDown size={14} /> Details
                    </button>
                    <Link
                      to="/enquiry"
                      onClick={e => e.stopPropagation()}
                      className="btn-primary"
                      style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem', padding: '0.6rem' }}
                    >
                      Get Quote
                    </Link>
                  </div>
                </motion.div>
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
                  <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>✓</span> {f}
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
              <Link to="/enquiry" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setSelectedProduct(null)}>
                Request a Quote <ArrowRight size={16} />
              </Link>
              <button onClick={() => setSelectedProduct(null)} className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>


    </>
  );
}
