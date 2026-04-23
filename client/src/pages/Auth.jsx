import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      const response = await fetch(`http://localhost:8989${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      // Store Auth Info
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // Notify components like Navbar
      window.dispatchEvent(new Event('auth-change'));

      // Redirect based on role
      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section" style={{paddingTop: '120px', maxWidth: '400px'}}>
      <h1 className="text-gradient text-center mb-4">{isLogin ? 'Login' : 'Register'}</h1>
      
      {error && <div style={{color: '#ff5252', background: 'rgba(255,82,82,0.1)', padding: '12px', borderRadius: '8px', marginBottom: '16px', textAlign: 'center'}}>{error}</div>}

      <form className="glass-panel" onSubmit={handleSubmit} style={{padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px'}}>
        {!isLogin && (
          <div>
            <label style={{display: 'block', marginBottom: '8px'}}>Name</label>
            <input 
              name="name"
              type="text" 
              className="input-glass" 
              placeholder="Your Name" 
              value={formData.name}
              onChange={handleChange}
              required={!isLogin}
            />
          </div>
        )}
        <div>
          <label style={{display: 'block', marginBottom: '8px'}}>Email</label>
          <input 
            name="email"
            type="email" 
            className="input-glass" 
            placeholder="email@example.com" 
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label style={{display: 'block', marginBottom: '8px'}}>Password</label>
          <input 
            name="password"
            type="password" 
            className="input-glass" 
            placeholder="••••••••" 
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading} style={{marginTop: '16px'}}>
          {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
        </button>
        <p className="text-center" style={{marginTop: '16px', color: 'var(--color-text-muted)'}}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span style={{color: 'var(--color-primary)', cursor: 'pointer'}} onClick={() => { setIsLogin(!isLogin); setError(''); }}>
            {isLogin ? 'Register' : 'Login'}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Auth;
