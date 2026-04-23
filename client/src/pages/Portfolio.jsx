import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Shield, Zap } from 'lucide-react';

const DUMMY_CASES = [
  { _id: '1', title: 'Project Horizon', category: 'Cinematic', image: 'https://images.unsplash.com/photo-1473960104312-bf2e12834b54?auto=format&fit=crop&q=80&w=800', description: 'Ultra-precision drone automation for a feature film sequence.' },
  { _id: '2', title: 'Green-Scan 2026', category: 'Industrial', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800', description: 'Automated crop health mapping for a 500-acre vineyard.' },
  { _id: '3', title: 'The Grand Gala Drop', category: 'Event', image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800', description: 'Coordinated drone swarm delivery for a high-profile event.' },
  { _id: '4', title: 'Urban Watch 4K', category: 'Surveillance', image: 'https://images.unsplash.com/photo-1449156003053-934cce0b7af5?auto=format&fit=crop&q=80&w=800', description: 'City-wide traffic flow analysis and security monitoring.' }
];

const Portfolio = () => {
  const [cases, setCases] = useState(DUMMY_CASES);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('http://localhost:8989/api/portfolio')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) setCases(data);
      })
      .catch(err => console.log('Using dummy portfolio data.'));
  }, []);

  const filteredCases = filter === 'All' ? cases : cases.filter(c => c.category === filter);

  return (
    <div className="portfolio-page container section" style={{ paddingTop: '120px' }}>
      <div className="section-header">
        <h1 className="text-gradient">Tactical Operations</h1>
        <p>A history of successful missions and industrial implementations.</p>
      </div>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '40px' }}>
        {['All', 'Cinematic', 'Industrial', 'Event'].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`btn-glass ${filter === cat ? 'active' : ''}`}
            style={{ borderColor: filter === cat ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)' }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '32px' }}>
        <AnimatePresence mode="wait">
          {filteredCases.map((c, i) => (
            <motion.div
              key={c._id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="glass-panel"
              style={{ overflow: 'hidden' }}
            >
              <div style={{ height: '200px' }}>
                <img src={c.image} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <span className="badge-glass" style={{ marginBottom: '12px', display: 'inline-block' }}>{c.category}</span>
                <h3>{c.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '12px' }}>{c.description}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Portfolio;
