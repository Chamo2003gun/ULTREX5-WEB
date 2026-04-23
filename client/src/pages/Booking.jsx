import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Box, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Booking = () => {
  const [step, setStep] = useState(1);
  const [drones, setDrones] = useState([]);
  const [formData, setFormData] = useState({
    droneId: '',
    startDate: '',
    endDate: '',
    location: { address: '', lat: 0, lng: 0 },
    totalCost: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8989/api/fleet')
      .then(res => res.json())
      .then(data => setDrones(data.filter(d => d.status === 'available')))
      .catch(err => console.error(err));
  }, []);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login to complete your booking.');
      navigate('/auth');
      return;
    }

    try {
      const res = await fetch('http://localhost:8989/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) setStep(4);
      else {
        const data = await res.json();
        setError(data.message);
      }
    } catch (err) {
      setError('Network error. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedDrone = drones.find(d => d._id === formData.droneId);

  return (
    <div className="container section" style={{ paddingTop: '120px', maxWidth: '800px' }}>
      
      {/* Progress Bar */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '40px' }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{ 
            flex: 1, 
            height: '4px', 
            background: step >= i ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)',
            borderRadius: '2px',
            transition: 'all 0.4s'
          }} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Select Drone */}
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h1 className="text-gradient mb-4">Select Your Unit</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {drones.map(d => (
                <div 
                  key={d._id}
                  onClick={() => setFormData({ ...formData, droneId: d._id, totalCost: d.hourlyRate * 24 })} // Default 1 day
                  className={`glass-panel ${formData.droneId === d._id ? 'active-border' : ''}`}
                  style={{ padding: '20px', cursor: 'pointer', border: formData.droneId === d._id ? '1px solid var(--color-primary)' : '1px solid transparent' }}
                >
                  <h3 style={{ color: 'var(--color-primary)' }}>{d.name}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{d.type} - ${d.hourlyRate}/hr</p>
                </div>
              ))}
            </div>
            <button className="btn-primary" style={{ marginTop: '30px' }} onClick={handleNext} disabled={!formData.droneId}>
              Continue <ChevronRight size={18} />
            </button>
          </motion.div>
        )}

        {/* Step 2: Date & Location */}
        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h1 className="text-gradient mb-4">Mission Details</h1>
            <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px' }}><Calendar size={16} /> Schedule Date</label>
                <input type="date" className="input-glass" onChange={(e) => setFormData({ ...formData, startDate: e.target.value, endDate: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px' }}><MapPin size={16} /> Mission Location</label>
                <input type="text" className="input-glass" placeholder="Enter Site Address" onChange={(e) => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '30px' }}>
              <button className="btn-glass" onClick={handleBack}><ChevronLeft size={18} /> Back</button>
              <button className="btn-primary" onClick={handleNext} disabled={!formData.startDate || !formData.location.address}>Next Step</button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Review & Confirm */}
        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h1 className="text-gradient mb-4">Final Review</h1>
            <div className="glass-panel" style={{ padding: '40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <span>Selected Unit:</span>
                <span style={{ color: 'var(--color-primary)' }}>{selectedDrone?.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <span>Location:</span>
                <span>{formData.location.address}</span>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '1.2rem' }}>Total Estimate:</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>${formData.totalCost}</span>
              </div>
            </div>
            {error && <p style={{ color: '#ff5252', marginTop: '16px' }}>{error}</p>}
            <div style={{ display: 'flex', gap: '16px', marginTop: '30px' }}>
              <button className="btn-glass" onClick={handleBack}>Back</button>
              <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Confirming...' : 'Confirm Deployment'}
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center' }}>
            <CheckCircle size={80} color="var(--color-primary)" style={{ marginBottom: '24px' }} />
            <h1 className="text-gradient">Mission Confirmed!</h1>
            <p style={{ marginTop: '16px', color: 'var(--color-text-muted)' }}>Your flight mission has been scheduled. Check your dashboard for tracking.</p>
            <button className="btn-primary" style={{ marginTop: '30px' }} onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Booking;
