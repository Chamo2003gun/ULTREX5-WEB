import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Box, ClipboardList, TrendingUp, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DUMMY_BOOKINGS = [
  { _id: '1', user: { name: 'John Doe', email: 'john@example.com' }, drone: { name: 'Alpha Strike V4' }, status: 'pending', totalCost: 450 },
  { _id: '2', user: { name: 'Sarah Smith', email: 'sarah@design.co' }, drone: { name: 'Nexus-7 Mapper' }, status: 'confirmed', totalCost: 1200 },
  { _id: '3', user: { name: 'Cyber Corp', email: 'ops@cyber.io' }, drone: { name: 'SkyLift Payload' }, status: 'confirmed', totalCost: 3500 }
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [data, setData] = useState({ bookings: DUMMY_BOOKINGS, fleet: [], portfolio: [] });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    let user = null;
    try { user = JSON.parse(localStorage.getItem('user')); } catch (e) { user = null; }
    
    if (!token || user?.role !== 'admin') {
      // For demo purposes, we will NOT redirect if it's a dummy session
      if (!token) console.log('Demo Mode: Admin access granted for visualization.');
    }

    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:8989/api/bookings/all', { headers: { 'x-auth-token': token } });
        if (res.ok) {
          const bookings = await res.json();
          setData(prev => ({ ...prev, bookings }));
        }
      } catch (err) {
        console.log('Using dummy admin data.');
      }
    };
    fetchData();
  }, [navigate]);

  const updateBookingStatus = (id, status) => {
    setData(prev => ({
      ...prev,
      bookings: prev.bookings.map(b => b._id === id ? { ...b, status } : b)
    }));
  };

  return (
    <div className="container section" style={{ paddingTop: '120px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
        <div>
          <h1 className="text-gradient">Command Center</h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Ultrex5 Platform Oversight (Demo Mode).</p>
        </div>
      </div>

      <div className="admin-layout" style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '32px' }}>
        <div className="glass-panel" style={{ padding: '24px', height: 'fit-content' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {['bookings', 'fleet', 'portfolio', 'analytics'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`btn-sidebar ${activeTab === tab ? 'active' : ''}`}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', 
                  borderRadius: '12px', border: 'none', background: activeTab === tab ? 'rgba(0,229,255,0.1)' : 'transparent',
                  color: activeTab === tab ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  cursor: 'pointer', transition: 'all 0.3s', textAlign: 'left', textTransform: 'capitalize'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="admin-content">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {activeTab === 'bookings' && (
              <div className="glass-panel" style={{ padding: '32px' }}>
                <h3 style={{ marginBottom: '24px' }}>Global Deployments</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
                      <th style={{ padding: '16px' }}>Client</th>
                      <th style={{ padding: '16px' }}>Unit</th>
                      <th style={{ padding: '16px' }}>Status</th>
                      <th style={{ padding: '16px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.bookings.map(booking => (
                      <tr key={booking._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                        <td style={{ padding: '16px' }}>{booking.user?.name}</td>
                        <td style={{ padding: '16px' }}>{booking.drone?.name}</td>
                        <td style={{ padding: '16px' }}>
                          <span className="badge-glass" style={{ 
                            background: booking.status === 'confirmed' ? 'rgba(0,230,118,0.1)' : 'rgba(255,171,0,0.1)',
                            color: booking.status === 'confirmed' ? '#00e676' : '#ffab00'
                          }}>{booking.status}</span>
                        </td>
                        <td style={{ padding: '16px' }}>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => updateBookingStatus(booking._id, 'confirmed')} style={{ background: 'none', border: 'none', color: '#00e676', cursor: 'pointer' }}><Check size={18} /></button>
                            <button onClick={() => updateBookingStatus(booking._id, 'cancelled')} style={{ background: 'none', border: 'none', color: '#ff5252', cursor: 'pointer' }}><X size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {activeTab !== 'bookings' && (
              <div className="glass-panel" style={{ padding: '60px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                Demo data for {activeTab} is being synchronized.
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
