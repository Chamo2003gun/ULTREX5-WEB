import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="container footer-container">
        <div className="footer-grid">
          
          <div className="footer-brand">
            <h2 className="text-gradient mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', letterSpacing: '0.1em' }}>ULTREX5</h2>
            <p className="footer-desc">Where Cinematic Art Meets Precision Engineering. Next-generation automation and drone solutions.</p>
            <div className="social-links mt-4">
              <a href="#" className="social-icon"><Instagram size={20} /></a>
              <a href="#" className="social-icon"><Twitter size={20} /></a>
              <a href="#" className="social-icon"><Linkedin size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h3 className="footer-heading">Quick Links</h3>
            <ul>
              <li><Link to="/portfolio">Case Studies</Link></li>
              <li><Link to="/fleet">The Fleet</Link></li>
              <li><Link to="/lab">The Lab (R&D)</Link></li>
              <li><Link to="/find-nearest">Find Nearest Hub</Link></li>
              <li><Link to="/auth">Client Portal</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3 className="footer-heading">Contact Us</h3>
            <ul className="contact-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>Level 42, Tech Core Hub, Cyber City</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <span>operations@ultrex5.com</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>+1 (800) 555-0198</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ultrex5 Drone Systems. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
