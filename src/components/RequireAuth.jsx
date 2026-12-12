import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lock, ArrowRight, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './RequireAuth.css';

const RequireAuth = ({
  children,
  title = 'Sign in to continue',
  description = 'Please sign in or create an account to access this feature.',
}) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    return children;
  }

  return (
    <section className="auth-gate-section container">
      <div className="auth-gate-card">
        <div className="auth-gate-icon">
          <Lock size={24} color="var(--color-primary)" />
        </div>
        <span className="auth-gate-badge">
          <Zap size={12} /> Members Only
        </span>
        <h1 className="auth-gate-title">{title}</h1>
        <p className="auth-gate-description">{description}</p>
        <div className="auth-gate-actions">
          <Link
            to="/login"
            state={{ from: location.pathname }}
            className="btn btn-primary"
          >
            Sign In <ArrowRight size={16} />
          </Link>
          <Link
            to="/register"
            state={{ from: location.pathname }}
            className="btn btn-secondary"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RequireAuth;
