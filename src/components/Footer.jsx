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
            <Link to="#">Booking</Link>
            <Link to="#">Nearby Places</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="#">About</Link>
            <Link to="#">Careers</Link>
            <Link to="#">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <Link to="#">Help Center</Link>
            <Link to="#">FAQs</Link>
            <Link to="#">Privacy Policy</Link>
            <Link to="#">Terms of Service</Link>
          </div>
          <div className="footer-col">
            <h4>Follow Us</h4>
            <div className="social-links">
              <div className="social-icon">in</div>
              <div className="social-icon">tw</div>
              <div className="social-icon">ig</div>
              <div className="social-icon">yt</div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 DriveMate AI. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
