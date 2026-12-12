import React from 'react';
import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer" style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="footer-top">
        <div className="footer-brand">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={24} color="var(--color-primary)" />
            <span className="font-bold text-lg">DriveMate AI</span>
          </div>
          <p className="text-sm text-secondary">Smarter charging for a cleaner tomorrow.</p>
        </div>
        
        <div className="footer-links">
          <div className="footer-col">
            <h4>Product</h4>
            <Link to="/find-chargers">Find Chargers</Link>
            <Link to="/ai-assistant">AI Assistant</Link>
            <Link to="/booking-history">Bookings</Link>
            <Link to="/nearby-places">Nearby Places</Link>
          </div>
          <div className="footer-col">
            <h4>Account</h4>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/my-vehicle">My Vehicle</Link>
            <Link to="/login">Sign In</Link>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <Link to="/settings">Settings</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/register">Create Account</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 DriveMate AI. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
