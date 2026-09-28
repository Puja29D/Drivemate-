import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, CheckCircle, ShieldCheck, ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import AuthLayout from './AuthLayout';

const ResetPassword = () => {
  const features = [
    { icon: <ShieldCheck size={20} />, title: 'Verification Required', desc: 'Enter the 6-digit OTP' },
    { icon: <Lock size={20} />, title: 'Create New Password', desc: 'Use a strong password' },
    { icon: <CheckCircle size={20} />, title: 'Account Secured', desc: 'You can now sign in' }
  ];

  return (
    <AuthLayout 
      leftTitle="Reset Password" 
      leftSubtitle="Enter the OTP sent to your email and set a new password."
      features={features}
    >
      <Link to="/login" className="auth-back-link">
        <ArrowLeft size={16} /> Back to Sign In
      </Link>
      
      <div className="auth-center-content" style={{ marginBottom: '1.5rem' }}>
        <div className="auth-big-icon" style={{ marginBottom: '1rem', width: '48px', height: '48px' }}>
          <Lock size={24} color="var(--color-primary)" />
        </div>
        <h2 className="auth-form-title" style={{ fontSize: '20px' }}>Verify OTP</h2>
        <p className="auth-form-subtitle" style={{ maxWidth: '280px', fontSize: '12px' }}>
          Enter the 6-digit code sent to you@example.com
        </p>
      </div>

      <form onSubmit={(e) => e.preventDefault()}>
        <div className="auth-otp-container">
          <input type="text" maxLength="1" className="auth-otp-input" placeholder="1" />
          <input type="text" maxLength="1" className="auth-otp-input" placeholder="2" />
          <input type="text" maxLength="1" className="auth-otp-input" placeholder="3" />
          <input type="text" maxLength="1" className="auth-otp-input" placeholder="4" />
          <input type="text" maxLength="1" className="auth-otp-input" placeholder="5" />
          <input type="text" maxLength="1" className="auth-otp-input" placeholder="6" />
        </div>

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="detail-label" style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--color-text-primary)', fontWeight: '500', fontSize: '11px' }}>New Password</label>
          <div className="input-with-icon">
            <Lock size={14} className="input-icon-left" />
            <input type="password" placeholder="Create a new password" className="auth-input" style={{ padding: '0.6rem 1rem 0.6rem 2.2rem', fontSize: '13px' }} />
            <Eye size={14} className="input-icon-right" />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label className="detail-label" style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--color-text-primary)', fontWeight: '500', fontSize: '11px' }}>Confirm New Password</label>
          <div className="input-with-icon">
            <Lock size={14} className="input-icon-left" />
            <input type="password" placeholder="Confirm your password" className="auth-input" style={{ padding: '0.6rem 1rem 0.6rem 2.2rem', fontSize: '13px' }} />
            <Eye size={14} className="input-icon-right" />
          </div>
        </div>

        <Link to="/login" style={{ textDecoration: 'none' }}>
          <button type="button" className="auth-btn-primary">
            Reset Password <ArrowRight size={16} />
          </button>
        </Link>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;
