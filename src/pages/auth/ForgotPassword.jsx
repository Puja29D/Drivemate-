import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ShieldCheck, Lock, ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import AuthLayout from './AuthLayout';

const ForgotPassword = () => {
  const features = [
    { icon: <Mail size={20} />, title: 'Secure Reset', desc: "We'll send a verification code" },
    { icon: <Lock size={20} />, title: 'Keep Your Account Safe', desc: 'Quick and secure process' },
    { icon: <Clock size={20} />, title: 'Back on Track', desc: 'Reset and continue charging' }
  ];

  return (
    <AuthLayout 
      leftTitle="Forgot Password?" 
      leftSubtitle="No worries! Enter your email address and we'll send you an OTP to reset your password."
      features={features}
    >
      <Link to="/login" className="auth-back-link">
        <ArrowLeft size={16} /> Back to Sign In
      </Link>
      
      <div className="auth-center-content">
        <div className="auth-big-icon">
          <Mail size={32} color="var(--color-primary)" />
          <div className="auth-small-icon-badge">
            <Lock size={12} color="white" />
          </div>
        </div>
        <h2 className="auth-form-title">Enter Your Email</h2>
        <p className="auth-form-subtitle" style={{ maxWidth: '280px' }}>
          We'll send a 6-digit OTP to your email address to reset your password.
        </p>
      </div>

      <form onSubmit={(e) => e.preventDefault()}>
        <div className="form-group" style={{ marginBottom: '2rem' }}>
          <label className="detail-label" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-primary)', fontWeight: '500' }}>Email address</label>
          <div className="input-with-icon">
            <Mail size={16} className="input-icon-left" />
            <input type="email" placeholder="you@example.com" className="auth-input" />
          </div>
        </div>

        {/* Change to Link purely for demo flow so the user can see ResetPassword next */}
        <Link to="/reset-password" style={{ textDecoration: 'none' }}>
          <button type="button" className="auth-btn-primary">
            Send OTP <ArrowRight size={16} />
          </button>
        </Link>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
