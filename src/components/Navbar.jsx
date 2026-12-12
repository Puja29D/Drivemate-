import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();
  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar container">
      <Link to="/" className="navbar-logo">
        <Zap className="logo-icon" size={24} color="var(--color-primary)" />
        <span className="logo-text">DriveMate AI</span>
      </Link>
      
      <div className="navbar-links">
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/find-chargers" className={isActive('/find-chargers')}>Find Chargers</Link>
        <Link to="/ai-assistant" className={isActive('/ai-assistant')}>AI Assistant</Link>
        <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
      </div>
      
      <div className="navbar-actions">
        {isAuthenticated ? (
          <>
            <Link to="/profile" className="navbar-user-pill">
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'Pooja Sharma')}&background=5c7cfa&color=fff`}
                alt={user?.name || 'User'}
              />
              <span>{user?.name || 'Pooja Sharma'}</span>
            </Link>
            <button type="button" onClick={logout} className="btn btn-secondary">
              <LogOut size={16} />
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary">Sign In</Link>
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
