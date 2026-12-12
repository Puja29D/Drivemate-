import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, Zap, Lock, Mail, Eye, ArrowRight } from 'lucide-react';
import AuthLayout from './AuthLayout';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState('');

  const redirectTo = location.state?.from || '/dashboard';

  const features = [
    { icon: <ShieldCheck size={20} />, title: 'Find Trusted Chargers', desc: 'Verified community chargers' },
    { icon: <Zap size={20} />, title: 'AI Assistance', desc: 'Smart recommendations' },
    { icon: <Lock size={20} />, title: 'Drive Confidently', desc: 'Always stay charged' }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    login({ email });
    navigate(redirectTo, { replace: true });
  };

  const handleSocialLogin = () => {
    login();
    navigate(redirectTo, { replace: true });
  };

  return (
    <AuthLayout 
      leftTitle="Welcome Back" 
      leftSubtitle="Continue your journey with DriveMate AI."
      features={features}
    >
      <div className="auth-form-header">
        <h2 className="auth-form-title">Sign In</h2>
        <p className="auth-form-subtitle">Welcome back! Please sign in to continue.</p>
      </div>

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label className="detail-label" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-primary)', fontWeight: '500' }}>Email address</label>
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

        <div className="form-group">
          <label className="detail-label" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-primary)', fontWeight: '500' }}>Password</label>
          <div className="input-with-icon">
            <Lock size={16} className="input-icon-left" />
            <input type="password" placeholder="••••••••••••" className="auth-input" />
            <Eye size={16} className="input-icon-right" />
          </div>
        </div>

        <div className="auth-options">
          <label className="auth-checkbox-label">
            <input type="checkbox" className="auth-checkbox" defaultChecked />
            Remember me
          </label>
          <Link to="/forgot-password" className="auth-link">Forgot password?</Link>
        </div>

        <button type="submit" className="auth-btn-primary">
          Sign In <ArrowRight size={16} />
        </button>

        <div className="auth-divider">or continue with</div>

        <div className="auth-social-buttons">
          <button type="button" className="auth-social-btn" onClick={handleSocialLogin}>
            <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'conic-gradient(#ea4335 0 90deg, #34a853 90deg 180deg, #fbbc05 180deg 270deg, #4285f4 270deg 360deg)' }}></div>
            Google
          </button>
          <button type="button" className="auth-social-btn" onClick={handleSocialLogin}>
            <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#000' }}></div>
            Apple
          </button>
        </div>

        <p className="auth-footer-text">
          Don't have an account? <Link to="/register" state={location.state} className="auth-link">Create Account</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
