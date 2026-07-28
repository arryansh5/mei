import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Award, Calendar, Users, Briefcase, Target, Lightbulb, Globe, Scale, TrendingUp } from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { SectionTitle, StatCounter, Badge } from '../../components/ui/index.jsx';

// ─── Typing Stat (existing pattern preserved) ─────────────────
const TypingStat = ({ text, delay = 150 }) => {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setStarted(true); observer.disconnect(); }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let isDeleting = false;
    let i = 0;
    let timer;

    const tick = () => {
      if (!isDeleting) {
        if (i <= text.length) {
          setDisplayed(text.substring(0, i));
          i++;
          timer = setTimeout(tick, delay);
        } else {
          isDeleting = true;
          timer = setTimeout(tick, 1000); // Hold the stat number for 1 second
        }
      } else {
        if (i >= 0) {
          setDisplayed(text.substring(0, i));
          i--;
          timer = setTimeout(tick, delay / 2); // Deleting is twice as fast
        } else {
          isDeleting = false;
          timer = setTimeout(tick, 1000); // Pause for 1 second before retyping
        }
      }
    };

    tick();
    return () => clearTimeout(timer);
  }, [started, text, delay]);

  return <span ref={ref} style={{ display: 'inline-block' }}>{displayed || '\u00A0'}</span>;
};

// ─── Looping Stat Card Component ──────────────────────────────
function LoopingStatCard({ stats }) {
  const [index, setIndex] = useState(0);
  const [displayedNum, setDisplayedNum] = useState('');
  const [started, setStarted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);

  const currentStat = stats[index];
  const Icon = currentStat.icon;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setStarted(true); observer.disconnect(); }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let isDeleting = false;
    const targetText = currentStat.value + currentStat.suffix;
    let i = 0;
    let timer;

    const tick = () => {
      if (!isDeleting) {
        if (i <= targetText.length) {
          setDisplayedNum(targetText.substring(0, i));
          i++;
          timer = setTimeout(tick, 120);
        } else {
          isDeleting = true;
          timer = setTimeout(tick, 1500); // Hold for 1.5 seconds
        }
      } else {
        if (i >= 0) {
          setDisplayedNum(targetText.substring(0, i));
          i--;
          timer = setTimeout(tick, 60); // Delete twice as fast
        } else {
          isDeleting = false;
          // Swap to the next statistic when number is completely erased
          setIndex((prev) => (prev + 1) % stats.length);
        }
      }
    };

    tick();
    return () => clearTimeout(timer);
  }, [started, index, stats]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? '#1a1a1a' : '#111111',
        borderRadius: 'var(--radius-xl)',
        padding: '3rem 2rem',
        border: '1px solid',
        borderColor: hovered ? currentStat.color : (currentStat.color + '44'),
        textAlign: 'center',
        width: '100%',
        maxWidth: '380px',
        margin: '0 auto',
        boxShadow: hovered 
          ? `0 30px 60px rgba(0,0,0,0.4), 0 0 25px ${currentStat.color}1a` 
          : '0 20px 40px rgba(0,0,0,0.2)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '260px',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'default',
      }}
    >
      <div style={{
        width: 60, height: 60, borderRadius: '18px',
        background: currentStat.color + '15',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '1.5rem',
        transition: 'background 0.4s ease',
      }}>
        <Icon size={28} color={currentStat.color} style={{ transition: 'color 0.4s ease' }} />
      </div>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.1rem', lineHeight: 1, justifyContent: 'center' }}>
        <span style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2.4rem, 5.5vw, 3.2rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #FFFFFF 20%, #A5C2F4 60%, #FDE047 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          lineHeight: 1,
        }}>
          {displayedNum}
        </span>
        <span className="mei-cursor" style={{
          fontFamily: 'monospace', fontSize: 'clamp(1.8rem, 4.5vw, 2.4rem)',
          color: '#9CA3AF', opacity: 0.35, fontWeight: 200, marginLeft: 4,
        }}>|</span>
      </div>
      <div style={{
        fontSize: '1.1rem',
        color: 'rgba(255,255,255,0.7)',
        marginTop: '0.8rem',
        fontWeight: 600,
        letterSpacing: '0.02em',
        transition: 'color 0.4s ease',
      }}>
        {currentStat.label}
      </div>
    </div>
  );
}

// ─── Static Data ───────────────────────────────────────────────

const tickerItems = [
  'Agriculture',
  'Industry',
  'Domestic',
  'Mahalaxmi Electrical Industry',
];

const values = [
  { icon: Target, title: 'Quality Assurance',    desc: 'Every motor and pump undergoes multi-stage testing aligned with BIS and IEC standards prior to delivery.' },
  { icon: Users, title: 'Customer Priority',   desc: 'We prioritize customer requirements with dedicated technical consultation and responsive after-sales support.' },
  { icon: Lightbulb, title: 'Technical Innovation',       desc: 'Continuously refining motor engineering to meet demanding industrial environments and efficiency standards.' },
  { icon: Globe, title: 'Energy Efficiency',   desc: 'Committed to supplying IE3 premium efficiency motors that reduce operational energy consumption.' },
  { icon: Scale, title: 'Integrity & Transparency',        desc: 'Transparent pricing, accurate specifications, and dependable execution on every commercial engagement.' },
  { icon: TrendingUp, title: 'Continuous Growth',  desc: 'Expanding testing facilities, technical capabilities, and distribution channels to serve clients across India.' },
];



export default function About({ isSection }) {
  const [headingHovered, setHeadingHovered] = useState(false);
  return (
    <div style={{
      position: 'relative',
      backgroundColor: '#0A0A0A',
      width: '100%',
      overflow: 'hidden',
    }}>
      {/* Repeating background grid overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url(/New_grid.webp)',
        backgroundRepeat: 'repeat',
        opacity: 0.08,
        filter: 'invert(1)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {!isSection && (
        <SEO
          title="About Us — Mahalaxmi Electrical Industry"
          description="Learn about Mahalaxmi Electrical Industry — 30+ years of manufacturing excellence in Delhi. Our history, mission, team, and certifications."
          keywords="about mahalaxmi electrical, company history, motor manufacturer delhi, electrical industry india"
        />
      )}

      {/* Marquee ticker strip */}
      <div style={{
        width: '100%',
        background: 'rgba(10, 10, 10, 0.82)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        padding: '0.5rem 0',
        position: 'relative', overflow: 'hidden',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        zIndex: 10,
      }}>
        <div className="marquee-track" style={{ display: 'flex', alignItems: 'center' }}>
          {Array(8).fill(tickerItems).flat().map((item, i) => (
            <React.Fragment key={i}>
              <span style={{
                whiteSpace: 'nowrap',
                color: item === 'Mahalaxmi Electrical Industry' ? '#60A5FA' : 'rgba(255,255,255,0.75)',
                fontSize: '0.74rem', fontWeight: 600,
                letterSpacing: '0.05em', padding: '0 2rem',
              }}>
                {item}
              </span>
              <span style={{
                color: '#0066FF',
                fontSize: '0.85rem',
                fontWeight: 900,
                userSelect: 'none',
              }}>
                •
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ─── OUR STORY ─────────────────────────────────────── */}
      <section className="section-pad" style={{ background: 'transparent', position: 'relative', zIndex: 1 }}>
        <div className="container-custom">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span style={{
                display: 'inline-block',
                background: 'rgba(0,102,255,0.15)', color: '#60A5FA',
                fontSize: '0.78rem', fontWeight: 700, padding: '0.35rem 1rem',
                borderRadius: 'var(--radius-full)', letterSpacing: '0.08em',
                textTransform: 'uppercase', marginBottom: '1rem',
              }}>
                Our Story
              </span>
              <h2
                onMouseEnter={() => setHeadingHovered(true)}
                onMouseLeave={() => setHeadingHovered(false)}
                className="cursor-pointer"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: '1.25rem',
                  transform: headingHovered ? 'translateY(-2px)' : 'translateY(0)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <span style={{
                  color: headingHovered ? 'var(--color-primary)' : '#FFFFFF',
                  transition: 'color 0.3s ease',
                }}>
                  Three Decades of{' '}
                </span>
                <span
                  className={headingHovered ? '' : 'gradient-text-light'}
                  style={{
                    color: headingHovered ? '#FFFFFF' : 'transparent',
                    WebkitTextFillColor: headingHovered ? '#FFFFFF' : 'transparent',
                    transition: 'color 0.3s ease, -webkit-text-fill-color 0.3s ease',
                  }}
                >
                  Manufacturing Excellence
                </span>
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--color-gray-400)', lineHeight: 1.9, marginBottom: '1rem' }}>
                Founded in 1993 by Mr. Suresh Gupta, Mahalaxmi Electrical Industry began as a small motor rewinding workshop in the heart of Delhi's industrial district. What started as a modest operation driven by a passion for quality engineering has grown into one of North India's most trusted names in industrial motors and pumps.
              </p>
              <p style={{ fontSize: '1rem', color: 'var(--color-gray-400)', lineHeight: 1.9, marginBottom: '2rem' }}>
                Over 30 years, we have built lasting relationships with clients across agriculture, textiles, construction, chemicals, and municipal sectors — serving 500+ businesses in 28 states with a commitment that has never wavered: deliver quality, or don't deliver at all.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/enquiry" className="btn-primary">
                  Partner With Us <ArrowRight size={16} />
                </Link>
                <Link to="/#contact" className="btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)' }}>
                  Contact Our Team
                </Link>
              </div>
            </motion.div>

            {/* Right: Looping Stat Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ display: 'flex', justifyContent: 'center', width: '100%' }}
            >
              <LoopingStatCard stats={[
                { value: 30,  suffix: '+', label: 'Years in Business', icon: Calendar, color: '#0066FF' },
                { value: 500, suffix: '+', label: 'Satisfied Clients',  icon: Users,    color: '#10B981' },
                { value: 28,  suffix: '',  label: 'States Served',      icon: Award,    color: '#F59E0B' },
                { value: 50,  suffix: '+', label: 'Service Engineers',  icon: Briefcase,color: '#8B5CF6' },
              ]} />
            </motion.div>
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .story-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          }
        `}</style>
      </section>


      {/* ─── OUR VALUES ───────────────────────────────────── */}
      <section className="section-pad" style={{ background: 'transparent', position: 'relative', zIndex: 1 }}>
        <div className="container-custom">
          <SectionTitle
            tag="Our Values"
            theme="dark"
            title="The Principles That"
            highlight="Drive Us"
            subtitle="Six core values that define every decision, every product, and every interaction at Mahalaxmi Electrical."
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                style={{
                  background: '#111111',
                  borderRadius: 'var(--radius-xl)',
                  padding: '2rem',
                  border: '1px solid #222222',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#1a1a1a';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,102,255,0.2)';
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.borderColor = 'var(--color-primary)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = '#111111';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = '#222222';
                }}
              >

                <div style={{
                  width: 44, height: 44, borderRadius: '12px',
                  background: 'rgba(0, 102, 255, 0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.25rem', color: 'var(--color-primary)'
                }}>
                  <val.icon size={22} />
                </div>
                <h3
                  className="transition-colors duration-300 hover:text-[var(--color-primary)] cursor-pointer"
                  style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.65rem', color: '#FFFFFF' }}
                >
                  {val.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-400)', lineHeight: 1.75 }}>
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
