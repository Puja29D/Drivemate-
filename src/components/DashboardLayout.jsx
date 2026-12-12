import React, { useState } from 'react';
import { 
  Zap, Search, Bell, LayoutDashboard, MapPin, Calendar, 
  Navigation, Car, User, Settings, Headset, ArrowRight, LogOut, Menu, X
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../pages/Dashboard.css';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/find-chargers', icon: MapPin, label: 'Find Chargers' },
  { path: '/ai-assistant', icon: Zap, label: 'AI Assistant' },
  { path: '/booking-history', icon: Calendar, label: 'Booking History' },
  { path: '/nearby-places', icon: Navigation, label: 'Nearby Places' },
  { path: '/my-vehicle', icon: Car, label: 'My Vehicle' },
  { path: '/profile', icon: User, label: 'Profile' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

const DashboardLayout = ({ children, contentClassName = 'dashboard-content' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const displayName = user?.name || 'Pooja Sharma';

  const handleLogout = () => {
    setSidebarOpen(false);
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard-layout">
      {sidebarOpen && (
        <div
          className="dashboard-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside className={`dashboard-sidebar${sidebarOpen ? ' open' : ''}`}>
        <div className="sidebar-top-row">
          <Link to="/" className="sidebar-logo" onClick={() => setSidebarOpen(false)}>
            <Zap size={24} color="var(--color-primary)" />
            <span>DriveMate AI</span>
          </Link>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setSidebarOpen(false)}
              className={`nav-item${location.pathname === path ? ' active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-help">
          <div className="help-icon"><Headset size={20} color="var(--color-primary)" /></div>
          <div>
            <h5>Need Help?</h5>
            <p>Visit our Help Center</p>
          </div>
          <ArrowRight size={14} />
        </div>
      </aside>

      {/* Main */}
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div className="dashboard-header-left">
            <button
              type="button"
              className="dashboard-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
            <div className="search-bar">
              <Search size={16} className="text-secondary" />
              <input type="text" placeholder="Search chargers, locations..." />
            </div>
          </div>
          <div className="header-actions">
            <button className="icon-btn-relative" aria-label="Notifications">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>
            <Link to="/profile" className="user-profile">
              <div className="avatar">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=5c7cfa&color=fff`}
                  alt={displayName}
                />
              </div>
              <span className="user-name">{displayName}</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-secondary dashboard-signout-btn"
            >
              <LogOut size={15} />
              <span className="signout-label">Sign Out</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className={contentClassName}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
