import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Wind, Target, Box } from 'lucide-react';
import './Home.css';

const DUMMY_DRONES = [
  { _id: '1', name: 'Alpha Strike V4', type: 'Cinematic', image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800', specs: { camera: '6K Raw', flightTime: '45m', range: '10km', payload: '2.5kg' }, hourlyRate: 150, status: 'available' },
  { _id: '2', name: 'Nexus-7 Mapper', type: 'Industrial', image: 'https://images.unsplash.com/photo-1527977966376-1c8418f9f108?auto=format&fit=crop&q=80&w=800', specs: { camera: 'Multispectral', flightTime: '60m', range: '15km', payload: '1kg' }, hourlyRate: 200, status: 'available' },
  { _id: '3', name: 'SkyLift Payload', type: 'Logistics', image: 'https://images.unsplash.com/photo-1521405924368-64c5b84bec60?auto=format&fit=crop&q=80&w=800', specs: { camera: '1080p FPV', flightTime: '35m', range: '5km', payload: '15kg' }, hourlyRate: 350, status: 'available' },
  { _id: '4', name: 'Shadow-X Stealth', type: 'Surveillance', image: 'https://images.unsplash.com/photo-1506947411487-a56738267384?auto=format&fit=crop&q=80&w=800', specs: { camera: 'Thermal/Night', flightTime: '90m', range: '25km', payload: '0.5kg' }, hourlyRate: 450, status: 'available' }
];

const Fleet = () => {
  const [drones, setDrones] = useState(DUMMY_DRONES);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Attempt to fetch, but keep dummy data as primary for now
    fetch('http://localhost:8989/api/fleet')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) setDrones(data);
      })
      .catch(err => console.log('Using dummy fleet data.'));
  }, []);

  return (
    <div className="fleet-page container section" style={{ paddingTop: '120px' }}>
      <div className="section-header">
        <motion.h1 className="text-gradient" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>The Global Fleet</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>Explore our collection of next-generation aerial units.</motion.p>
      </div>

      <div className="pillars-grid">
        {drones.map((drone, i) => (
          <motion.div
            key={drone._id}
            className="pillar-card glass-panel"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -10, borderColor: 'rgba(0,229,255,0.4)' }}
          >
            <div style={{ height: '200px', overflow: 'hidden', borderRadius: '20px', marginBottom: '24px' }}>
              <img src={drone.image} alt={drone.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ margin: 0, color: 'var(--color-primary)', fontSize: '1.4rem' }}>{drone.name}</h2>
              <span className="badge-glass">{drone.type}</span>
            </div>

            <div className="fleet-specs" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                <Cpu size={14} /> <span>{drone.specs.camera}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                <Wind size={14} /> <span>{drone.specs.flightTime}</span>
              </div>
            </div>

            <div style={{ marginTop: '30px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>${drone.hourlyRate}/hr</div>
              <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>Deploy Unit</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Fleet;
