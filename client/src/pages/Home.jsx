import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Zap, Camera, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import './Home.css';

/* ─────────────────────────────────────────
   Word-by-word reveal animation
───────────────────────────────────────── */
const sentence = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.5 },
  },
};

const wordAnim = {
  hidden: { opacity: 0, y: 32, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const AnimatedWords = ({ text, highlight = false }) =>
  text.split(' ').map((w, i) => (
    <motion.span
      key={i}
      variants={wordAnim}
      className={highlight ? 'hero-word neon-highlight' : 'hero-word'}
    >
      {w}
    </motion.span>
  ));

/* ─────────────────────────────────────────
   Home Page
───────────────────────────────────────── */
const Home = () => (
  <div className="home-page">

    {/* ── HERO SECTION (Pure CSS / No Images) ── */}
    <section className="hero hero-pure-css">
      
      {/* Dynamic Background Elements */}
      <div className="hero-bg-container">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>

      <div className="container hero-content">
        <motion.div
          className="hero-glass-panel-v2"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.div
            className="hero-text"
            variants={sentence}
            initial="hidden"
            animate="visible"
          >
            <h1>
              <AnimatedWords text="Where" />
              <AnimatedWords text="Cinematic Art" highlight />
              <br />
              <AnimatedWords text="Meets Precision Engineering." />
            </h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.5, ease: 'easeOut' }}
            >
              Ultra-precision drone automation and cinematic excellence. 
              The next generation of aerial technology starts here.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.8, ease: 'easeOut' }}
            >
              <Link to="/book" className="btn-primary hero-btn-book">
                Book a Drone&nbsp;<ArrowRight size={18} style={{ verticalAlign: 'middle' }} />
              </Link>
              <Link to="/find-nearest" className="btn-glass">
                <MapPin size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
                Find Nearest Hub
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

    </section>

    {/* ── SERVICE PILLARS ────────────────── */}
    <section className="section pillars-section">
      <div className="container">
        <div className="section-header">
          <h2 className="text-gradient">Our Core Pillars</h2>
          <p>Showcasing our capabilities through detailed case studies.</p>
        </div>

        <div className="pillars-grid">
          {[
            { icon: <Camera size={32} />, title: 'Cinematic', desc: '180° motion blur, 6K raw footage. Precision tracking for cinematic sequences.', link: 'Project Horizon' },
            { icon: <Shield size={32} />, title: 'Industrial IoT', desc: 'Custom ESP32 nodes, multispectral sensors, and automated mapping.', link: 'Project Green-Scan' },
            { icon: <Zap size={32} />, title: 'Event Logistics', desc: 'Coordinated LED displays and precision payload delivery.', link: 'The Grand Gala Drop' },
          ].map((p, i) => (
            <motion.div
              key={p.title}
              className="pillar-card glass-panel"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.15, ease: 'easeOut' }}
              whileHover={{ y: -6, borderColor: 'rgba(0,229,255,0.35)' }}
            >
              <div className="pillar-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <Link to="/portfolio" className="pillar-link">
                {p.link} <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* ── TRUSTED PARTNERS ───────────────── */}
    <section className="section partners-section glass-panel">
      <div className="container">
        <h3 className="text-center mb-4">Trusted By Visionaries</h3>
        <div className="partners-scroller">
          {['Tech Univ', 'AeroDynamics', 'Global Events', 'AgriCorp', 'Nexus Media'].map((name) => (
            <div key={name} className="partner-logo">{name}</div>
          ))}
        </div>
      </div>
    </section>

  </div>
);

export default Home;
