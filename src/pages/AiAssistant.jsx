import React, { useState, useEffect } from 'react';
import { 
  Zap, Search, Bell, ChevronDown, LayoutDashboard, MapPin, Calendar, 
  Navigation, Car, User, Settings, Headset, ArrowRight, Mic, 
  MessageSquare, FileText, Map, Settings2, Paperclip, Send, 
  ShieldCheck, Battery, CheckCircle, ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import chargerImg1 from '../assets/ev-hero.jpg';
import chargerImg2 from '../assets/clean_ev_hero.jpg';
import './AiAssistant.css';

const AiAssistant = () => {
  const [view, setView] = useState('home'); // 'home', 'listening', 'chat', 'recommendations'

  // Auto-transition from listening to chat
  useEffect(() => {
    if (view === 'listening') {
      const timer = setTimeout(() => {
        setView('chat');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [view]);

  // Shared Sidebar
  const Sidebar = () => (
    <aside className="dashboard-sidebar">
      <Link to="/" className="sidebar-logo">
        <Zap size={24} color="var(--color-primary)" />
        <span>DriveMate AI</span>
      </Link>
      
      <nav className="sidebar-nav">
        <Link to="/dashboard" className="nav-item">
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </Link>
        <Link to="/find-chargers" className="nav-item">
          <MapPin size={18} />
          <span>Find Chargers</span>
        </Link>
        <Link to="/ai-assistant" className="nav-item active">
          <Zap size={18} />
          <span>AI Assistant</span>
        </Link>
        <Link to="#" className="nav-item">
          <Calendar size={18} />
          <span>Booking History</span>
        </Link>
        <Link to="#" className="nav-item">
          <Navigation size={18} />
          <span>Nearby Places</span>
        </Link>
        <Link to="#" className="nav-item">
          <Car size={18} />
          <span>My Vehicle</span>
        </Link>
        <Link to="#" className="nav-item">
          <User size={18} />
          <span>Profile</span>
        </Link>
        <Link to="#" className="nav-item">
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
  );

  // Shared Header
  const Header = () => (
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
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <Header />

        <div className="ai-content-area">
          
          {/* VIEW 1: HOME */}
          {view === 'home' && (
            <div className="ai-home-view">
              <div className="ai-hero-container">
                <div className="ai-hero-bg-curves"></div>
                <h1 className="ai-title">Ask DriveMate Anything</h1>
                <p className="ai-subtitle">Get instant answers, find chargers, check your vehicle status and more.</p>
                
                <div className="ai-mic-center">
                  <div className="waveform-placeholder">||||| ||| | |||||</div>
                  <button className="ai-big-mic" onClick={() => setView('listening')}>
                    <Mic size={32} color="white" />
                  </button>
                  <div className="waveform-placeholder">||||| ||| | |||||</div>
                </div>
                
                <p className="ai-tap-text">Tap the mic and start speaking</p>
                
                <div className="ai-suggested-chips">
                  <button className="ai-chip"><Search size={14} /> Find a fast charger nearby</button>
                  <button className="ai-chip"><Battery size={14} /> What's my battery range?</button>
                  <button className="ai-chip"><MapPin size={14} /> Show nearest restaurants</button>
                </div>
              </div>
              
              <div className="ai-recent-queries">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold">Recent Queries</h3>
                  <button className="text-primary text-sm font-medium">View All <ArrowRight size={14} className="inline" /></button>
                </div>
                <div className="ai-query-grid">
                  <div className="ai-query-card">
                    <div className="query-icon bg-blue-light"><Mic size={18} color="var(--color-primary)" /></div>
                    <div>
                      <h4 className="text-sm font-bold">Find fast charger near me</h4>
                      <p className="text-xs text-secondary">Today, 10:24 AM</p>
                    </div>
                  </div>
                  <div className="ai-query-card">
                    <div className="query-icon bg-green-light"><Battery size={18} color="var(--color-success)" /></div>
                    <div>
                      <h4 className="text-sm font-bold">What's my battery range?</h4>
                      <p className="text-xs text-secondary">Today, 09:12 AM</p>
                    </div>
                  </div>
                  <div className="ai-query-card">
                    <div className="query-icon bg-purple-light"><MapPin size={18} color="#8B5CF6" /></div>
                    <div>
                      <h4 className="text-sm font-bold">Show nearby restaurants</h4>
                      <p className="text-xs text-secondary">Yesterday, 06:40 PM</p>
                    </div>
                  </div>
                  <div className="ai-query-card">
                    <div className="query-icon bg-blue-light"><Calendar size={18} color="var(--color-primary)" /></div>
                    <div>
                      <h4 className="text-sm font-bold">Book a charger for tomorrow</h4>
                      <p className="text-xs text-secondary">Yesterday, 02:15 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: LISTENING */}
          {view === 'listening' && (
            <div className="ai-listening-view">
              <div className="ai-hero-container listening-mode">
                <div className="ai-hero-bg-curves"></div>
                <h1 className="ai-title">Listening...</h1>
                <p className="ai-subtitle">Speak naturally. You can say things like<br/>"Find a fast charger nearby"</p>
                
                <div className="ai-mic-center mt-8">
                  <div className="waveform-active">
                    <div className="bar"></div><div className="bar"></div><div className="bar"></div><div className="bar"></div>
                  </div>
                  <button className="ai-big-mic pulse">
                    <Mic size={32} color="white" />
                  </button>
                  <div className="waveform-active">
                    <div className="bar"></div><div className="bar"></div><div className="bar"></div><div className="bar"></div>
                  </div>
                </div>
                
                <div className="ai-progress-timeline mt-12">
                  <div className="timeline-step active">
                    <div className="step-icon"><Mic size={16} /></div>
                    <span>Listening</span>
                  </div>
                  <div className="timeline-line"></div>
                  <div className="timeline-step processing">
                    <div className="step-icon"><Settings2 size={16} /></div>
                    <span>Processing</span>
                  </div>
                  <div className="timeline-line"></div>
                  <div className="timeline-step">
                    <div className="step-icon"><FileText size={16} /></div>
                    <span>Generating Response</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 3: CHAT INTERFACE */}
          {view === 'chat' && (
            <div className="ai-chat-view">
              <div className="chat-header-banner">
                <Zap size={20} color="var(--color-primary)" />
                <div>
                  <h3 className="font-bold text-sm flex items-center gap-2">
                    DriveMate AI <span className="status-badge-online"><span className="status-dot-green"></span> Online</span>
                  </h3>
                  <p className="text-xs text-secondary">Your EV charging assistant</p>
                </div>
              </div>

              <div className="chat-messages-area">
                {/* User Message */}
                <div className="message-row user-row">
                  <div className="message-bubble user-bubble">
                    My battery is 10%.<br/>Find a fast charger nearby.
                  </div>
                  <div className="message-avatar">
                    <img src="https://ui-avatars.com/api/?name=Pooja+Sharma&background=random" alt="Pooja" />
                  </div>
                </div>
                <div className="message-time user-time">10:24 AM</div>

                {/* AI Message */}
                <div className="message-row ai-row">
                  <div className="message-avatar ai-avatar">
                    <Zap size={16} color="white" />
                  </div>
                  <div className="message-content-wrapper">
                    <div className="message-bubble ai-bubble">
                      I found 3 fast chargers within your estimated range (25 km). Here are the best options for you:
                    </div>
                    
                    {/* Horizontal Chargers List */}
                    <div className="chat-chargers-scroll">
                      {[
                        { name: 'GreenCharge Hub', badge: '⭐ Best Match', rating: '4.8', dist: '2.1 km', speed: '120kW', price: '₹24/kWh', img: chargerImg1 },
                        { name: 'ChargePoint Arena', badge: '', rating: '4.6', dist: '3.6 km', speed: '100kW', price: '₹22/kWh', img: chargerImg2 },
                        { name: 'Voltify Station', badge: '', rating: '4.5', dist: '4.2 km', speed: '120kW', price: '₹26/kWh', img: chargerImg1 }
                      ].map((c, i) => (
                        <div key={i} className="chat-charger-card">
                          <div className="chat-charger-img">
                            <img src={c.img} alt={c.name} />
                            {c.badge && <span className="best-match-badge">{c.badge}</span>}
                          </div>
                          <div className="chat-charger-details">
                            <h4 className="font-bold text-sm mb-1">{c.name}</h4>
                            <p className="text-xs text-secondary mb-2">⭐ {c.rating} • {c.dist}</p>
                            <div className="flex gap-2 text-xs mb-3">
                              <span className="flex items-center gap-1"><Battery size={10} /> {c.speed}</span>
                              <span className="flex items-center gap-1"><CheckCircle size={10} /> CCS</span>
                            </div>
                            <div className="flex justify-between items-center mb-3">
                              <span className="font-bold text-sm">{c.price}</span>
                              <span className="badge-available-small"><span className="status-dot-green"></span> Available</span>
                            </div>
                            <button className="btn-chat-book" onClick={() => setView('recommendations')}>Book Now</button>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Suggestion Chips in Chat */}
                    <div className="chat-suggestions">
                      <button className="chat-chip"><Map size={12} /> Show on map</button>
                      <button className="chat-chip"><Settings2 size={12} /> Compare chargers</button>
                      <button className="chat-chip"><Search size={12} /> Find cheaper options</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Input */}
              <div className="chat-input-area">
                <button className="chat-icon-btn"><Mic size={20} color="var(--color-text-secondary)" /></button>
                <button className="chat-icon-btn"><Paperclip size={20} color="var(--color-text-secondary)" /></button>
                <div className="chat-input-wrapper">
                  <input type="text" placeholder="Type a message..." />
                </div>
                <button className="chat-send-btn"><Send size={18} color="white" /></button>
              </div>
            </div>
          )}

          {/* VIEW 4: RECOMMENDATIONS (Full page) */}
          {view === 'recommendations' && (
            <div className="ai-recommendations-view">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <button className="text-primary font-medium flex items-center gap-1 mb-2" onClick={() => setView('chat')}>
                    <ArrowLeft size={16} /> Back to Chat
                  </button>
                  <h2 className="text-2xl font-bold">Recommended Chargers for You</h2>
                  <p className="text-secondary text-sm">Based on your battery level (10%), estimated range (25 km) and preferences.</p>
                </div>
                <button className="btn-secondary-outline text-sm">
                  <Map size={16} /> View on Map
                </button>
              </div>
              
              <div className="rec-filters mb-6">
                <button className="rec-filter active">Best Match</button>
                <button className="rec-filter">Fastest Charger</button>
                <button className="rec-filter">Most Affordable</button>
                <button className="rec-filter">Nearest to You</button>
              </div>
              
              <div className="rec-grid-4">
                {[
                  { name: 'GreenCharge Hub', badge: '⭐ Best Match', badgeColor: 'bg-blue-primary', rating: '4.8', dist: '2.1 km', speed: '120kW', price: '₹24/kWh', img: chargerImg1 },
                  { name: 'Voltify Station', badge: '⚡ Fastest', badgeColor: 'bg-purple-primary', rating: '4.5', dist: '4.2 km', speed: '150kW', price: '₹24/kWh', img: chargerImg2 },
                  { name: 'EcoCharge Point', badge: '💰 Most Affordable', badgeColor: 'bg-green-primary', rating: '4.3', dist: '5.1 km', speed: '60kW', price: '₹18/kWh', img: chargerImg1 },
                  { name: 'ChargePoint Arena', badge: '📍 Nearest', badgeColor: 'bg-orange-primary', rating: '4.6', dist: '3.6 km', speed: '100kW', price: '₹22/kWh', img: chargerImg2 }
                ].map((c, i) => (
                  <div key={i} className="rec-full-card">
                    <div className="rec-full-img">
                      <img src={c.img} alt={c.name} />
                      <div className={`rec-top-badge ${c.badgeColor}`}>{c.badge}</div>
                      <button className="heart-btn-small top-right"><Settings2 size={14} /></button>
                    </div>
                    <div className="rec-full-details">
                      <h3 className="font-bold text-lg mb-1">{c.name}</h3>
                      <p className="text-xs text-secondary mb-3">⭐ {c.rating} • {c.dist}</p>
                      
                      <div className="flex gap-4 text-xs font-medium mb-4 pb-4 border-b">
                        <span className="flex items-center gap-1"><Battery size={14} color="var(--color-text-secondary)"/> {c.speed}</span>
                        <span className="flex items-center gap-1"><CheckCircle size={14} color="var(--color-text-secondary)"/> CCS</span>
                      </div>
                      
                      <div className="flex justify-between items-center mb-4">
                        <span className="badge-available-small"><ShieldCheck size={12}/> Verified</span>
                        <span className="badge-available-small text-success bg-success-light px-2 py-1 rounded">Available</span>
                      </div>
                      
                      <div className="flex justify-between items-end mt-auto">
                        <span className="font-bold text-xl">{c.price}</span>
                        <button className="btn-chat-book w-auto px-6">Book Now</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default AiAssistant;
