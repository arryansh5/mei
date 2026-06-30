import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, User, Tag, ArrowRight, Zap, Droplet, Wrench, Lightbulb, FileText, Search } from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { Badge } from '../../components/ui/index.jsx';
import { blogPosts } from '../../data/blog';

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div style={{ textAlign: 'center', padding: '8rem 2rem' }}>
        <div style={{ marginBottom: '1rem', color: 'var(--color-gray-300)' }}><Search size={48} style={{ margin: '0 auto' }} /></div>
        <h2 style={{ fontWeight: 700, marginBottom: '1rem' }}>Article Not Found</h2>
        <Link to="/#blog" className="btn-primary">Back to Blog</Link>
      </div>
    );
  }

  const related = blogPosts.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);

  return (
    <>
      <SEO title={post.title} description={post.excerpt} keywords={post.tags.join(', ')} />

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0A0A0A 0%, #0D1B3E 100%)',
        padding: '5rem 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '-30%', right: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div className="container-custom" style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.6)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '1.5rem', fontSize: '0.875rem', fontWeight: 500 }}>
              <ArrowLeft size={16} /> Back to Blog
            </button>
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Badge color="#0066FF">{post.category}</Badge>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Clock size={13} /> {post.readTime}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem' }}>{new Date(post.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', fontWeight: 800, color: 'white', lineHeight: 1.2, marginBottom: '1rem' }}>
              {post.title}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{post.excerpt}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary), #00AAFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.9rem' }}>
                {post.author.split(' ').map(w => w[0]).join('').slice(0, 2)}
              </div>
              <div>
                <div style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>{post.author}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem' }}>Mahalaxmi Electrical Industry</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section style={{ background: 'white', padding: '4rem 0' }}>
        <div className="container-custom" style={{ maxWidth: '800px' }}>
          {/* Icon header */}
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{
              width: 80, height: 80, borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, var(--color-primary) 0%, #00AAFF 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', margin: '0 auto',
            }}>
              {post.category === 'motors' && <Zap size={36} />}
              {post.category === 'pumps' && <Droplet size={36} />}
              {post.category === 'maintenance' && <Wrench size={36} />}
              {post.category === 'energy-efficiency' && <Lightbulb size={36} />}
              {post.category === 'industry-news' && <FileText size={36} />}
              {post.category !== 'motors' && post.category !== 'pumps' && post.category !== 'maintenance' && post.category !== 'energy-efficiency' && post.category !== 'industry-news' && <Tag size={36} />}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: '1rem',
              color: 'var(--color-gray-700)',
              lineHeight: 1.9,
            }}
          >
            {post.content.split('\n\n').map((para, i) => {
              if (para.startsWith('**') || para.includes('**')) {
                // Simple bold parsing
                const parts = para.split('**');
                return (
                  <p key={i} style={{ marginBottom: '1.5rem' }}>
                    {parts.map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
                  </p>
                );
              }
              if (para.match(/^\d+\./m)) {
                const lines = para.split('\n');
                return (
                  <div key={i} style={{ marginBottom: '1.5rem' }}>
                    {lines.map((line, j) => (
                      <p key={j} style={{ marginBottom: '0.5rem' }}>{line}</p>
                    ))}
                  </div>
                );
              }
              return <p key={i} style={{ marginBottom: '1.5rem' }}>{para}</p>;
            })}
          </motion.div>

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--color-gray-100)' }}>
            <Tag size={14} color="var(--color-gray-400)" />
            {post.tags.map(tag => (
              <span key={tag} style={{ background: 'var(--color-gray-100)', color: 'var(--color-gray-600)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.78rem', fontWeight: 500 }}>
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, #003A99 100%)', borderRadius: 'var(--radius-xl)', padding: '2rem', marginTop: '3rem', textAlign: 'center' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.2rem', color: 'white', marginBottom: '0.5rem' }}>Need Expert Advice?</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>Contact our engineering team for personalized recommendations.</p>
            <Link to="/enquiry" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'white', color: 'var(--color-primary)', padding: '0.7rem 1.5rem', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>
              Send Enquiry <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section style={{ background: 'var(--color-gray-50)', padding: '4rem 0' }}>
          <div className="container-custom">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--color-gray-900)' }}>Related Articles</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {related.map(p => (
                <Link key={p.id} to={`/blog/${p.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ padding: '1.25rem' }}>
                    <Badge color="#0066FF">{p.category}</Badge>
                    <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-gray-900)', margin: '0.75rem 0 0.5rem', lineHeight: 1.4 }}>{p.title}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.82rem' }}>
                      Read <ArrowRight size={13} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
