import React from 'react';
import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import authBg from '../../assets/auth_bg.jpg';
import './Auth.css';

const AuthLayout = ({ leftTitle, leftSubtitle, features, children }) => {
  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Full-width background image for the container */}
        <img src={authBg} alt="EV Charging" className="auth-bg-img" />
        <div className="auth-bg-overlay"></div>
        
        <div className="auth-content-layer">
          {/* Left Side: Floating Text */}
          <div className="auth-left-content">
            <Link to="/" className="auth-logo">
              <Zap size={24} color="var(--color-primary)" />
              <span>DriveMate AI</span>
            </Link>
            
            <div className="auth-left-text">
              <h1 className="auth-left-title">{leftTitle}</h1>
              <p className="auth-left-subtitle">{leftSubtitle}</p>
              
              <div className="auth-features">
                {features.map((feature, index) => (
                  <div key={index} className="auth-feature-item">
                    <div className="auth-feature-icon">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="auth-feature-title">{feature.title}</h4>
                      <p className="auth-feature-desc">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Side: Floating Form Card */}
          <div className="auth-right-content">
            <div className="auth-form-wrapper">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
