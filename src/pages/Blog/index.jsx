import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, X, Clock, User, ArrowRight, Tag, Zap, Droplet, Wrench, Lightbulb, FileText } from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { SectionTitle, Badge } from '../../components/ui/index.jsx';
import { blogPosts, blogCategories } from '../../data/blog';

export default function Blog({ isSection }) {
  const [activeCategory, setActiveCategory] = React.useState('all');
  const [search, setSearch] = React.useState('');

  const featured = blogPosts.filter(p => p.featured);

  const filtered = React.useMemo(() => {
    return blogPosts.filter(p => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <>
      {!isSection && (
        <SEO
          title="Blog — Motors, Pumps & Industry Insights"
          description="Read expert articles on industrial motors, pumps, maintenance tips, energy efficiency, and industry news from Mahalaxmi Electrical Industry."
          keywords="electric motor blog, pump maintenance tips, industrial motor guide, energy efficiency motors india"
        />
      )}

      {/* All Posts */}
      <section className="section-pad" style={{ background: 'var(--color-gray-50)' }}>
        <div className="container-custom">
          {/* Filters & Search Toolbar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
            {/* Category pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {blogCategories.map(cat => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: '0.45rem 1.1rem', borderRadius: 'var(--radius-full)',
                    border: `2px solid ${activeCategory === cat.id ? 'var(--color-primary)' : 'var(--color-gray-200)'}`,
                    background: activeCategory === cat.id ? 'var(--color-primary)' : 'white',
                    color: activeCategory === cat.id ? 'white' : 'var(--color-gray-600)',
                    fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s',
                  }}>
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
              <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gray-400)' }} />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  width: '100%', padding: '0.55rem 1rem 0.55rem 2.5rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--color-gray-200)',
                  background: 'white',
                  fontSize: '0.85rem', outline: 'none',
                  boxShadow: 'var(--shadow-sm)',
                }}
              />
              {search && (
                <button onClick={() => setSearch('')} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-gray-400)' }}>
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {search && (
            <p style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--color-gray-500)' }}>
              {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "<strong>{search}</strong>"
            </p>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {filtered.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Link to={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                  <div
                    className="card"
                    style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'none'; }}
                  >
                    <div style={{
                      height: '140px',
                      background: 'linear-gradient(135deg, var(--color-gray-800) 0%, var(--color-primary) 100%)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
                      color: 'white',
                    }}>
                      {post.category === 'motors' && <Zap size={40} />}
                      {post.category === 'pumps' && <Droplet size={40} />}
                      {post.category === 'maintenance' && <Wrench size={40} />}
                      {post.category === 'energy-efficiency' && <Lightbulb size={40} />}
                      {post.category === 'industry-news' && <FileText size={40} />}
                      {post.category !== 'motors' && post.category !== 'pumps' && post.category !== 'maintenance' && post.category !== 'energy-efficiency' && post.category !== 'industry-news' && <Tag size={40} />}
                    </div>
                    <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                        <Badge color="#0066FF">{post.category}</Badge>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Clock size={11} /> {post.readTime}
                        </span>
                      </div>
                      <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-gray-900)', lineHeight: 1.4, marginBottom: '0.5rem', flex: 1 }}>{post.title}</h3>
                      <p style={{ fontSize: '0.825rem', color: 'var(--color-gray-500)', lineHeight: 1.6, marginBottom: '1rem' }}>{post.excerpt.slice(0, 100)}...</p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--color-gray-400)' }}>
                          <User size={11} /> {post.author}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3' , color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.82rem' }}>
                          Read <ArrowRight size={13} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-gray-400)' }}>
              <div style={{ marginBottom: '1rem', color: 'var(--color-gray-300)' }}><FileText size={48} style={{ margin: '0 auto' }} /></div>
              <p style={{ fontSize: '1.1rem' }}>No articles found.</p>
              <button onClick={() => { setSearch(''); setActiveCategory('all'); }} style={{ marginTop: '1rem', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
