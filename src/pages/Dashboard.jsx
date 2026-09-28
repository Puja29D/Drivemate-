import React from 'react';
import { 
  Zap, Search, Bell, ChevronDown, LayoutDashboard, MapPin, Calendar, 
  Navigation, Car, User, Settings, CloudSun, Battery, Clock, CheckCircle, 
  ArrowRight, ShieldCheck, Headset, MoreHorizontal
} from 'lucide-react';
import { Link } from 'react-router-dom';
import mapImg from '../assets/map.jpg';
import carBg from '../assets/auth_bg.jpg';
import chargerImg1 from '../assets/ev-hero.jpg';
import chargerImg2 from '../assets/clean_ev_hero.jpg';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <Link to="/" className="sidebar-logo">
          <Zap size={24} color="var(--color-primary)" />
          <span>DriveMate AI</span>
        </Link>
        
        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-item active">
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </Link>
          <Link to="/find-chargers" className="nav-item">
            <MapPin size={18} />
            <span>Find Chargers</span>
          </Link>
          <Link to="/ai-assistant" className="nav-item">
            <Zap size={18} />
            <span>AI Assistant</span>
          </Link>
          <Link to="/booking-history" className="nav-item">
            <Calendar size={18} />
            <span>Booking History</span>
          </Link>
          <Link to="/nearby-places" className="nav-item">
            <Navigation size={18} />
            <span>Nearby Places</span>
          </Link>
          <Link to="/my-vehicle" className="nav-item">
            <Car size={18} />
            <span>My Vehicle</span>
          </Link>
          <Link to="/profile" className="nav-item">
            <User size={18} />
            <span>Profile</span>
          </Link>
          <Link to="/settings" className="nav-item">
            <Settings size={18} />
            <span>Settings</span>
          </Link>
        </nav>
        
        <div className="sidebar-help">
          <div className="help-icon"><Headset size={20} color="var(--color-primary)" /></div>
          <div>
            <h5>Need Help?</h5>
            <p>Visit our Help Center</p>
          </div>
          <ArrowRight size={14} className="ml-auto text-secondary" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Top Header */}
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
            <div className="user-profile">
              <div className="avatar">
                <img src="https://ui-avatars.com/api/?name=Pooja+Sharma&background=random" alt="Pooja" />
              </div>
              <span className="user-name">Pooja Sharma</span>
              <ChevronDown size={16} className="text-secondary" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          
          {/* Welcome Section */}
          <div className="welcome-section">
            <div>
              <h1 className="welcome-title">Welcome back, Pooja! <span className="wave">👋</span></h1>
              <p className="welcome-subtitle">Ready to charge smarter today? DriveMate AI is here to help.</p>
            </div>
            <div className="welcome-widgets">
              <div className="weather-widget">
                <CloudSun size={28} color="#F59E0B" />
                <div>
                  <h4 className="font-bold">24°C</h4>
                  <p className="text-xs text-secondary">Bengaluru, Karnataka</p>
                </div>
              </div>
              <div className="time-widget">
                <p className="text-xs text-secondary mb-1">Mon, Apr 28, 2024</p>
                <h4 className="font-bold text-lg">10:24 AM</h4>
              </div>
            </div>
          </div>

          {/* Grid Top: Vehicle & Map */}
          <div className="dashboard-grid-top">
            {/* Vehicle Card */}
            <div className="vehicle-card" style={{ backgroundImage: `url(${carBg})` }}>
              <div className="vehicle-overlay"></div>
              <div className="vehicle-content">
                <div>
                  <h2 className="vehicle-title">Tesla Model 3</h2>
                  <p className="vehicle-subtitle">Electric • 2023</p>
                  
                  <div className="mt-4">
                    <p className="text-sm font-medium mb-1">Battery</p>
                    <h3 className="battery-perc">30%</h3>
                    <div className="progress-bar-bg">
                      <div className="progress-bar-fill" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <p className="text-xs text-secondary mb-1">Estimated Range</p>
                    <h4 className="font-bold text-lg">82 km</h4>
                  </div>
                  
                  <button className="btn-glass mt-4">
                    View Vehicle Details <ArrowRight size={14} />
                  </button>
                </div>
                
                <div className="vehicle-stats-card">
                  <div className="v-stat-row">
                    <div className="v-stat-icon bg-blue-light"><Battery size={16} color="var(--color-primary)" /></div>
                    <div>
                      <p className="v-stat-label">Fast Charge Usage</p>
                      <h4 className="font-bold">1 / 2</h4>
                      <p className="text-xs text-secondary">This Month</p>
                    </div>
                  </div>
                  <div className="v-stat-row mt-3">
                    <div className="v-stat-icon bg-gray-light"><Clock size={16} color="var(--color-text-primary)" /></div>
                    <div>
                      <p className="v-stat-label">Last Charged</p>
                      <h4 className="font-medium text-sm">Apr 20, 2024</h4>
                    </div>
                  </div>
                  <div className="v-stat-row mt-3">
                    <div className="v-stat-icon bg-gray-light"><Settings size={16} color="var(--color-text-primary)" /></div>
                    <div>
                      <p className="v-stat-label">Vehicle Health</p>
                      <p className="text-sm font-medium flex items-center gap-1">
                        <span className="status-dot-green"></span> Good
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <div className="map-card-dash">
              <div className="map-header">
                <h3 className="font-bold text-sm">Find Chargers Near You</h3>
                <a href="/find-chargers" className="text-xs font-medium text-primary flex items-center gap-1">
                  View Map <ArrowRight size={12} />
                </a>
              </div>
              <div className="map-body">
                <img src={mapImg} alt="Map" className="map-img-full" />
                <div className="map-overlay-center">
                  <div className="pulse-dot"></div>
                  <span className="map-city-label">Bengaluru</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions-section">
            <h3 className="section-title">Quick Actions</h3>
            <div className="quick-actions-grid">
              <a href="/find-chargers" className="action-card action-primary">
                <div className="action-icon-circle bg-white-20"><Search size={20} color="white" /></div>
                <div className="action-text">
                  <h4 className="text-white">Find Charger</h4>
                  <p className="text-white-70">Search nearby chargers</p>
                </div>
                <div className="action-arrow bg-white"><ArrowRight size={16} color="var(--color-primary)" /></div>
              </a>
              
              <Link to="/ai-assistant" className="action-card action-white">
                <div className="action-icon-circle bg-blue-light"><Zap size={20} color="var(--color-primary)" /></div>
                <div className="action-text">
                  <h4>Ask DriveMate</h4>
                  <p className="text-secondary">Get instant AI help</p>
                </div>
                <div className="action-arrow bg-gray-light"><ArrowRight size={16} /></div>
              </Link>
              
              <Link to="/booking-history" className="action-card action-white">
                <div className="action-icon-circle bg-green-light"><Calendar size={20} color="var(--color-success)" /></div>
                <div className="action-text">
                  <h4>Booking History</h4>
                  <p className="text-secondary">View your past sessions</p>
                </div>
                <div className="action-arrow bg-gray-light"><ArrowRight size={16} /></div>
              </Link>
              
              <Link to="/nearby-places" className="action-card action-white">
                <div className="action-icon-circle bg-purple-light"><MapPin size={20} color="#8B5CF6" /></div>
                <div className="action-text">
                  <h4>Nearby Places</h4>
                  <p className="text-secondary">Restaurants, cafes & more</p>
                </div>
                <div className="action-arrow bg-gray-light"><ArrowRight size={16} /></div>
              </Link>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="dashboard-grid-bottom">
            {/* Recommended Chargers */}
            <div className="recommended-section">
              <div className="section-header-flex">
                <h3 className="section-title mb-0">Recommended Chargers for You</h3>
                <a href="/find-chargers" className="text-xs font-medium text-primary flex items-center gap-1">
                  View All Chargers <ArrowRight size={12} />
                </a>
              </div>
              
              <div className="rec-chargers-grid">
                {[
                  { name: 'GreenCharge Hub', rating: '4.8', dist: '2.1 km', loc: 'Koramangala', speed: '120kW', type: 'CCS', price: '₹24/kWh', img: chargerImg1 },
                  { name: 'ChargePoint Arena', rating: '4.6', dist: '3.6 km', loc: 'HSR Layout', speed: '100kW', type: 'Type 2', price: '₹22/kWh', img: chargerImg2 },
                  { name: 'Voltify Station', rating: '4.5', dist: '4.2 km', loc: 'Whitefield', speed: '120kW', type: 'CCS', price: '₹26/kWh', img: chargerImg1 }
                ].map((c, i) => (
                  <div key={i} className="rec-card">
                    <div className="rec-img-wrapper">
                      <img src={c.img} alt={c.name} />
                      <button className="heart-btn-small"><MoreHorizontal size={14} /></button>
                    </div>
                    <div className="rec-content">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-sm">{c.name}</h4>
                        <span className="badge-verified"><ShieldCheck size={10} /> Verified</span>
                      </div>
                      <p className="text-xs text-secondary mb-2">⭐ {c.rating} • {c.loc} • {c.dist}</p>
                      
                      <div className="flex items-center gap-3 text-xs font-medium mb-3">
                        <span className="flex items-center gap-1"><Battery size={12} /> {c.speed}</span>
                        <span className="flex items-center gap-1"><CheckCircle size={12} /> {c.type}</span>
                      </div>
                      
                      <div className="flex justify-between items-center border-t pt-2">
                        <span className="font-bold text-sm">{c.price}</span>
                        <span className="badge-available-small"><span className="status-dot-green"></span> Available</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="recent-activity-section">
              <div className="section-header-flex">
                <h3 className="section-title mb-0">Recent Activity</h3>
                <a href="#" className="text-xs font-medium text-primary flex items-center gap-1">
                  View All <ArrowRight size={12} />
                </a>
              </div>
              
              <div className="activity-list">
                {[
                  { name: 'GreenCharge Hub', date: 'Apr 25, 2024 • 10:00 AM', energy: '18 kWh', time: '50 min', cost: '₹600' },
                  { name: 'ChargePoint Arena', date: 'Apr 20, 2024 • 4:30 PM', energy: '12 kWh', time: '40 min', cost: '₹432' },
                  { name: 'Voltify Station', date: 'Apr 15, 2024 • 11:15 AM', energy: '20 kWh', time: '55 min', cost: '₹538' },
                  { name: 'EcoCharge Point', date: 'Apr 10, 2024 • 2:20 PM', energy: '10 kWh', time: '35 min', cost: '₹280' }
                ].map((a, i) => (
                  <div key={i} className="activity-item">
                    <div className="activity-icon"><Zap size={16} color="var(--color-primary)" /></div>
                    <div className="activity-details">
                      <h4 className="font-bold text-sm">{a.name}</h4>
                      <p className="text-xs text-secondary mb-1">{a.date}</p>
                      <p className="text-xs text-secondary">{a.energy} • {a.time}</p>
                    </div>
                    <div className="activity-right text-right">
                      <h4 className="font-bold text-sm">{a.cost}</h4>
                      <span className="badge-completed mt-1"><CheckCircle size={10} /> Completed</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
