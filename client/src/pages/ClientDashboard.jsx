import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ClientDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  };
  const user = getUser();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/auth');
      return;
    }

    fetch('http://localhost:8989/api/bookings/my-bookings', {
      headers: { 'x-auth-token': token }
    })
      .then(res => res.json())
      .then(data => {
        setBookings(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [navigate]);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'confirmed': return <CheckCircle size={18} color="#00e676" />;
      case 'pending': return <Clock size={18} color="#ffab00" />;
      default: return <AlertCircle size={18} color="#var(--color-text-muted)" />;
    }
  };

  return (
    <div className="container section" style={{ paddingTop: '120px' }}>
      <div style={{ marginBottom: '40px' }}>
        <h1 className="text-gradient">Welcome, {user?.name || 'Pilot'}</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Manage your missions and fleet deployments.</p>
      </div>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        
        {/* Missions Section */}
        <div className="glass-panel" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Package size={20} className="text-primary" /> Active Missions
          </h3>
          
          {loading ? (
            <p className="loader">Fetching data...</p>
          ) : bookings.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {bookings.map(booking => (
                <motion.div 
                  key={booking._id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{ 
                    padding: '20px', 
                    background: 'rgba(255,255,255,0.03)', 
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <h4 style={{ color: 'var(--color-primary)', marginBottom: '4px' }}>{booking.drone.name} Mission</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                      Location: {booking.location.address}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', marginBottom: '4px', textTransform: 'capitalize' }}>
                      {getStatusIcon(booking.status)} {booking.status}
                    </div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>${booking.totalCost}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)' }}>
              No active missions found. Start by booking a drone!
            </div>
          )}
        </div>

        {/* Quick Stats Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '16px' }}>Stats</h3>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--color-primary)' }}>{bookings.length}</div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Total Missions Deployed</p>
          </div>
          
          <div className="glass-panel" style={{ padding: '32px', background: 'linear-gradient(135deg, rgba(0,229,255,0.05), transparent)' }}>
            <h3>Support</h3>
            <p style={{ marginTop: '16px', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Need technical assistance with your drone mission?</p>
            <button className="btn-glass" style={{ width: '100%', marginTop: '20px' }}>Contact OPS</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ClientDashboard;
