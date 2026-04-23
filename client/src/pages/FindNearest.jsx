import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Crosshair, Radio, ShieldCheck } from 'lucide-react';
import './FindNearest.css';

const FindNearest = () => {
  const [scanning, setScanning] = useState(false);
  const [hubFound, setHubFound] = useState(false);
  const [nearestHub, setNearestHub] = useState(null);

  const startScan = () => {
    setScanning(true);
    // Simulated location scan
    setTimeout(() => {
      setScanning(false);
      setHubFound(true);
      setNearestHub({
        name: 'Ultrex5 Alpha Hub',
        distance: '4.2 km',
        status: 'Active',
        dronesAvailable: 12,
        lat: 6.9271,
        lng: 79.8612
      });
    }, 2500);
  };

  return (
    <div className="find-nearest-page container section" style={{ paddingTop: '120px' }}>
      <div className="section-header">
        <motion.h1 
          className="text-gradient"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Global Fleet Network
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Real-time geospatial tracking of Ultrex5 deployment centers.
        </motion.p>
      </div>

      <div className="map-container glass-panel">
        
        {/* Animated Map Background */}
        <div className="map-viz">
           <div className="grid-overlay"></div>
           <div className="radar-circle"></div>
           {scanning && <div className="scan-line"></div>}
           {hubFound && (
             <motion.div 
               className="hub-marker"
               initial={{ scale: 0, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               style={{ top: '40%', left: '60%' }}
             >
               <div className="marker-pulse"></div>
               <MapPin size={24} color="var(--color-primary)" />
             </motion.div>
           )}
        </div>

        {/* UI Overlay */}
        <div className="map-ui">
          <AnimatePresence mode="wait">
            {!hubFound ? (
              <motion.div 
                key="prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="location-prompt text-center"
              >
                <div className="icon-box-glow mb-4">
                   <Crosshair size={40} color="var(--color-primary)" />
                </div>
                <h3>Network Access Required</h3>
                <p className="mb-4" style={{ color: 'var(--color-text-muted)' }}>
                  Initialize geospatial uplink to locate the nearest tactical drone hub.
                </p>
                <button className="btn-primary" onClick={startScan} disabled={scanning}>
                  {scanning ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Radio className="animate-spin" size={18} /> Scanning Frequencies...
                    </span>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                       <Navigation size={18} /> Establish Uplink
                    </span>
                  )}
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="found"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="hub-info-panel glass-panel"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', color: '#00e676' }}>
                   <ShieldCheck size={20} /> <span style={{ fontWeight: 'bold', letterSpacing: '1px' }}>HUB IDENTIFIED</span>
                </div>
                <h2 className="mb-4">{nearestHub.name}</h2>
                
                <div className="hub-stats-v2">
                  <div className="v2-stat">
                    <span className="v2-label">Distance</span>
                    <span className="v2-value">{nearestHub.distance}</span>
                  </div>
                  <div className="v2-stat">
                    <span className="v2-label">Status</span>
                    <span className="v2-value" style={{ color: '#00e676' }}>{nearestHub.status}</span>
                  </div>
                  <div className="v2-stat">
                    <span className="v2-label">Drones Available</span>
                    <span className="v2-value">{nearestHub.dronesAvailable}</span>
                  </div>
                </div>

                <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }}>
                  Deploy Fleet from Alpha
                </button>
                <button className="btn-glass" style={{ width: '100%', marginTop: '12px' }} onClick={() => setHubFound(false)}>
                  Re-scan Network
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default FindNearest;
