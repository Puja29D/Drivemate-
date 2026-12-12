import React from 'react';
import { 
  Zap, Search, Bell, LayoutDashboard, MapPin, Calendar, 
  Navigation, Car, User, Settings, Headset, ArrowRight, LogOut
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
  const displayName = user?.name || 'Pooja Sharma';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <Link to="/" className="sidebar-logo">
          <Zap size={24} color="var(--color-primary)" />
          <span>DriveMate AI</span>
        </Link>

        <nav className="sidebar-nav">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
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
          <div className="search-bar">
            <Search size={16} className="text-secondary" />
            <input type="text" placeholder="Search chargers, locations or ask DriveMate..." />
          </div>
          <div className="header-actions">
            <button className="icon-btn-relative">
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
              className="btn btn-secondary"
              style={{ padding: '0.45rem 0.9rem', fontSize: '13px' }}
            >
              <LogOut size={15} />
              Sign Out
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
