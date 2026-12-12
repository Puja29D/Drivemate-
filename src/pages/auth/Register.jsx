import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Users, Zap, ShieldCheck, Mail, Lock, User, Eye, ArrowRight } from 'lucide-react';
import AuthLayout from './AuthLayout';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const redirectTo = location.state?.from || '/dashboard';

  const features = [
    { icon: <Users size={20} />, title: 'Trusted Community', desc: 'Verified chargers & owners' },
    { icon: <Zap size={20} />, title: 'AI Powered', desc: 'Smart recommendations' },
    { icon: <ShieldCheck size={20} />, title: 'Cleaner Tomorrow', desc: 'Support sustainable mobility' }
  ];

  const handleRegister = (e) => {
    e.preventDefault();
    login({ name, email });
    navigate(redirectTo, { replace: true });
  };

  const handleSocialRegister = () => {
    login();
    navigate(redirectTo, { replace: true });
  };

  return (
    <AuthLayout 
      leftTitle="Join DriveMate AI" 
      leftSubtitle="Create your account and start your electric journey today."
      features={features}
    >
      <div className="auth-form-header">
        <h2 className="auth-form-title">Create Account</h2>
        <p className="auth-form-subtitle">Join thousands of EV drivers using DriveMate AI.</p>
      </div>

      <form onSubmit={handleRegister}>
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="detail-label" style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--color-text-primary)', fontWeight: '500' }}>Full Name</label>
          <div className="input-with-icon">
            <User size={16} className="input-icon-left" />
            <input
              type="text"
              placeholder="Enter your full name"
              className="auth-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="detail-label" style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--color-text-primary)', fontWeight: '500' }}>Email address</label>
          <div className="input-with-icon">
            <Mail size={16} className="input-icon-left" />
            <input
              type="email"
              placeholder="you@example.com"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="detail-label" style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--color-text-primary)', fontWeight: '500' }}>Password</label>
          <div className="input-with-icon">
            <Lock size={16} className="input-icon-left" />
            <input type="password" placeholder="Create a password" className="auth-input" />
            <Eye size={16} className="input-icon-right" />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label className="detail-label" style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--color-text-primary)', fontWeight: '500' }}>Confirm Password</label>
          <div className="input-with-icon">
            <Lock size={16} className="input-icon-left" />
            <input type="password" placeholder="Confirm your password" className="auth-input" />
            <Eye size={16} className="input-icon-right" />
          </div>
        </div>

        <button type="submit" className="auth-btn-primary">
          Create Account <ArrowRight size={16} />
        </button>

        <div className="auth-divider">or sign up with</div>

        <div className="auth-social-buttons">
          <button type="button" className="auth-social-btn" onClick={handleSocialRegister}>
            <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'conic-gradient(#ea4335 0 90deg, #34a853 90deg 180deg, #fbbc05 180deg 270deg, #4285f4 270deg 360deg)' }}></div>
            Google
          </button>
          <button type="button" className="auth-social-btn" onClick={handleSocialRegister}>
            <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#000' }}></div>
            Apple
          </button>
        </div>

        <p className="auth-footer-text">
          Already have an account? <Link to="/login" state={location.state} className="auth-link">Sign In</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
