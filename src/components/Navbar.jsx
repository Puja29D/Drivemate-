import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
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
              <button type="button" onClick={logout} className="btn btn-secondary navbar-signout-btn">
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">Sign In</Link>
              <Link to="/register" className="btn btn-primary">Get Started</Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="navbar-mobile-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="navbar-mobile-drawer container">
          <div className="navbar-mobile-links">
            <Link to="/" className={isActive('/')} onClick={closeMenu}>Home</Link>
            <Link to="/find-chargers" className={isActive('/find-chargers')} onClick={closeMenu}>Find Chargers</Link>
            <Link to="/ai-assistant" className={isActive('/ai-assistant')} onClick={closeMenu}>AI Assistant</Link>
            <Link to="/dashboard" className={isActive('/dashboard')} onClick={closeMenu}>Dashboard</Link>
          </div>
          <div className="navbar-mobile-actions">
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="navbar-user-pill" onClick={closeMenu}>
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'Pooja Sharma')}&background=5c7cfa&color=fff`}
                    alt={user?.name || 'User'}
                  />
                  <span>{user?.name || 'Pooja Sharma'}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    logout();
                  }}
                  className="btn btn-secondary"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary" onClick={closeMenu}>Sign In</Link>
                <Link to="/register" className="btn btn-primary" onClick={closeMenu}>Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
