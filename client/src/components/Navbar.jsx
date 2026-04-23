import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/portfolio', label: 'Case Studies' },
  { to: '/fleet', label: 'The Fleet' },
  { to: '/lab', label: 'The Lab' },
  { to: '/find-nearest', label: 'Find Nearest' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const checkAuth = () => {
    try {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      } else {
        setUser(null);
      }
    } catch (err) {
      setUser(null);
    }
  };

  useEffect(() => {
    checkAuth();
    window.addEventListener('storage', checkAuth);
    const handleLoginEvent = () => checkAuth();
    window.addEventListener('auth-change', handleLoginEvent);

    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('auth-change', handleLoginEvent);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
    checkAuth();
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.dispatchEvent(new Event('auth-change'));
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="navbar-wrapper">
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container nav-container">
          <Link to="/" className="nav-logo">
            <span className="text-gradient">ULTREX5</span>
          </Link>

          <div className="nav-links">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className={`nav-link ${isActive(link.to) ? 'active' : ''}`}>
                {link.label}
              </Link>
            ))}

            <div className="nav-actions">
              {user ? (
                <>
                  <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="btn-glass">
                    <User size={16} /> Dashboard
                  </Link>
                  <button onClick={handleLogout} className="btn-glass" style={{ color: '#ff5252' }}>
                    <LogOut size={16} />
                  </button>
                </>
              ) : (
                <Link to="/auth" className="btn-glass">Login</Link>
              )}
              <Link to="/book" className="btn-primary">Book Now</Link>
            </div>
          </div>

          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div 
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="mobile-menu-inner">
                {navLinks.map((link) => (
                  <Link key={link.to} to={link.to} className="mobile-nav-link">{link.label}</Link>
                ))}
                {user ? (
                  <button onClick={handleLogout} className="btn-primary" style={{ background: '#ff5252' }}>Logout</button>
                ) : (
                  <Link to="/auth" className="btn-primary">Login</Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
};

export default Navbar;
