import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Activity, HardDrive, Terminal } from 'lucide-react';

const Lab = () => {
  return (
    <div className="lab-page container section" style={{ paddingTop: '120px' }}>
      <div className="section-header">
        <motion.h1 
          className="text-gradient"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          The R&D Lab
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Experimental aerospace engineering and swarm intelligence testing.
        </motion.p>
      </div>

      <div className="lab-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '32px' }}>
        
        {/* Main Terminal Section */}
        <div className="glass-panel" style={{ padding: '32px', background: '#020617', border: '1px solid rgba(0,229,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', color: 'var(--color-primary)' }}>
            <Terminal size={20} /> <span style={{ fontWeight: 'bold', fontSize: '0.9rem', letterSpacing: '1px' }}>CORE_KERNEL_V4.02</span>
          </div>
          
          <div className="terminal-content" style={{ fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: '1.8' }}>
            <p style={{ color: '#00e676' }}>[SYSTEM_BOOT]: SUCCESS</p>
            <p style={{ color: '#00e5ff' }}>[CORE]: SWARM_CONTROL_NODE_ACTIVE</p>
            <p style={{ color: 'rgba(255,255,255,0.4)' }}>[LOG]: Initializing ESP32-MESH telemetry...</p>
            <p style={{ color: 'rgba(255,255,255,0.4)' }}>[LOG]: Sensor Fusion Status: STABLE</p>
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              style={{ width: '8px', height: '16px', background: 'var(--color-primary)', display: 'inline-block' }}
            />
          </div>

          <div style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            <div className="stat-box" style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <Activity size={24} color="var(--color-primary)" style={{ marginBottom: '12px' }} />
              <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>LATENCY</div>
              <div style={{ fontWeight: '800' }}>12ms</div>
            </div>
            <div className="stat-box" style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <HardDrive size={24} color="#d946ef" style={{ marginBottom: '12px' }} />
              <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>BANDWIDTH</div>
              <div style={{ fontWeight: '800' }}>2.4 Gbps</div>
            </div>
            <div className="stat-box" style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <Zap size={24} color="#ffab00" style={{ marginBottom: '12px' }} />
              <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>UPTIME</div>
              <div style={{ fontWeight: '800' }}>99.99%</div>
            </div>
          </div>
        </div>

        {/* Sidebar Research Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
               <Cpu size={20} color="var(--color-primary)" /> Neural-Mesh Testing
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
              We are currently testing decentralized obstacle avoidance protocols for high-density urban swarm deployments.
            </p>
            <div style={{ marginTop: '20px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: '74%' }}
                 transition={{ duration: 2 }}
                 style={{ height: '100%', background: 'linear-gradient(90deg, var(--color-primary), #d946ef)', borderRadius: '3px' }}
               />
            </div>
            <p style={{ fontSize: '0.75rem', marginTop: '8px', textAlign: 'right' }}>74% Prototype Completion</p>
          </div>

          <div className="glass-panel" style={{ padding: '32px', background: 'linear-gradient(135deg, rgba(217,70,239,0.05), transparent)' }}>
            <h3>Open Research</h3>
            <p style={{ marginTop: '16px', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
              Contribute to our open-source telemetry visualizer on GitHub.
            </p>
            <button className="btn-glass" style={{ width: '100%', marginTop: '20px' }}>Access Repository</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Lab;
