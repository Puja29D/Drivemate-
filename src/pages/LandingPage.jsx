import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Play, ShieldCheck, Activity, Users, Mic, Zap, Navigation, 
  MapPin, Star, Calendar, CheckCircle, BarChart3, ChevronRight, ChevronLeft, Heart, X
} from 'lucide-react';
import evLandscape from '../assets/clean_ev_hero.jpg';
import chargerImg1 from '../assets/ev-hero.jpg';
import chargerImg2 from '../assets/clean_ev_hero.jpg';
import './LandingPage.css';

const WAVEFORM_HEIGHTS = [10, 22, 14, 26, 12];

const LandingPage = () => {
  const navigate = useNavigate();
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    if (!demoOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDemoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [demoOpen]);

  return (
    <div className="landing-page container">
      
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-wrapper">
          <video
            className="hero-bg-video"
            autoPlay
            loop
            muted
            playsInline
            poster={evLandscape}
            aria-label="Electric vehicle charging animation"
          >
            <source src="/videos/hero-ev-loop.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>
          
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h1 className="heading-hero">Charge Smarter.<br/>Drive Further.</h1>
            <p className="text-body hero-subtitle">
              Find trusted EV chargers, compare availability,<br/>and book instantly with AI assistance.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => navigate('/find-chargers')}>
                <Search size={18} />
                Find Charger
              </button>
              <button className="btn btn-secondary-outline" onClick={() => setDemoOpen(true)}>
                <Play size={18} color="var(--color-primary)" />
                Watch Demo
              </button>
            </div>
          </motion.div>
          
          <motion.div
            className="battery-card-overlay"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
          >
            <div className="card-header">
              <span className="card-label">Battery</span>
              <span className="card-value">30%</span>
            </div>
            <div className="battery-bar-container">
              <motion.div
                className="battery-bar"
                initial={{ width: '0%' }}
                animate={{ width: ['30%', '42%', '30%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <div className="card-details">
              <div className="detail-row">
                <span className="detail-label">Estimated Range</span>
                <span className="detail-value">82 km</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Nearest Charger</span>
                <span className="detail-value">3.2 km</span>
              </div>
            </div>
            <div className="badge-available mt-4">
              <div className="status-dot"></div>
              Available
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Cards (Part of Hero Area) */}
      <section className="trust-section">
        <div className="trust-grid">
          <div className="trust-card">
            <div className="icon-wrapper">
              <ShieldCheck size={20} color="var(--color-primary)" />
            </div>
            <div className="trust-text">
              <h3 className="trust-title">Verified Chargers</h3>
              <p className="trust-desc">Trusted & verified locations</p>
            </div>
          </div>
          <div className="trust-card">
            <div className="icon-wrapper">
              <Activity size={20} color="var(--color-primary)" />
            </div>
            <div className="trust-text">
              <h3 className="trust-title">Availability Tracking</h3>
              <p className="trust-desc">Live charger status</p>
            </div>
          </div>
          <div className="trust-card">
            <div className="icon-wrapper">
              <Users size={20} color="var(--color-primary)" />
            </div>
            <div className="trust-text">
              <h3 className="trust-title">Community Reviews</h3>
              <p className="trust-desc">Real user experiences</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AI Assistant Preview */}
      <section className="section-padding ai-section">
        <div className="ai-content-left">
          <span className="section-label">AI Assistant</span>
          <h2 className="heading-section">Meet Your AI<br/>Charging Assistant</h2>
          <p className="text-body mb-8">Ask naturally. Drive confidently.</p>
          
          <div className="ai-features-grid">
            <div className="ai-feature">
              <div className="ai-icon-circle"><Mic size={18} color="var(--color-primary)" /></div>
              <h4>Voice or Text</h4>
              <p>Natural conversation</p>
            </div>
            <div className="ai-feature">
              <div className="ai-icon-circle"><Zap size={18} color="var(--color-primary)" /></div>
              <h4>Smart Suggestions</h4>
              <p>Real-time recommendations</p>
            </div>
            <div className="ai-feature">
              <div className="ai-icon-circle"><Navigation size={18} color="var(--color-primary)" /></div>
              <h4>Context Aware</h4>
              <p>Based on your vehicle and location</p>
            </div>
          </div>
        </div>
        
        <div className="ai-content-right">
          <div className="ai-mockup-wrapper">
            <div className="ai-voice-card">
              <div className="chat-bubble">My battery is 10%.<br/>Find a fast charger nearby.</div>
              <div className="mic-listening">
                <div className="waveform-bars">
                  {WAVEFORM_HEIGHTS.map((h, idx) => (
                    <motion.span
                      key={idx}
                      className="waveform-bar"
                      animate={{ height: [6, h, 8] }}
                      transition={{ duration: 1.1, repeat: Infinity, delay: idx * 0.12, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
                <motion.div
                  className="mic-button-large"
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Mic size={24} color="white" />
                </motion.div>
                <div className="waveform-bars">
                  {WAVEFORM_HEIGHTS.map((h, idx) => (
                    <motion.span
                      key={idx}
                      className="waveform-bar"
                      animate={{ height: [6, h, 8] }}
                      transition={{ duration: 1.1, repeat: Infinity, delay: (4 - idx) * 0.12, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
              </div>
              <p className="listening-text">Listening...</p>
            </div>
            
            <div className="ai-response-card">
              <h4>AI Response</h4>
              <p>Here are 3 recommended chargers near you.</p>
              <div className="ai-charger-list">
                {[
                  { name: 'GreenCharge Hub', dist: '2.1 km', speed: '120kW', price: '₹24/kWh' },
                  { name: 'ChargePoint Arena', dist: '3.6 km', speed: '100kW', price: '₹22/kWh' },
                  { name: 'Voltify Station', dist: '4.2 km', speed: '120kW', price: '₹26/kWh' }
                ].map((c, i) => (
                  <div key={i} className="ai-charger-item">
                    <img src={chargerImg1} alt="" className="ai-charger-thumb" />
                    <div className="ai-charger-info">
                      <div className="flex items-center gap-2">
                        <h5>{c.name}</h5>
                        <span className="badge-verified"><ShieldCheck size={10} /> Verified</span>
                      </div>
                      <p>{c.dist} • {c.speed} • {c.price}</p>
                      <span className="badge-available-small"><div className="status-dot"></div> Available</span>
                    </div>
                    <ChevronRight size={16} color="var(--color-text-secondary)" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trusted Community Chargers */}
      <section className="section-padding">
        <div className="section-header-flex">
          <div>
            <span className="section-label">Popular near you</span>
            <h2 className="heading-section">Trusted Community Chargers</h2>
            <p className="text-body mt-2">Verified chargers trusted by EV drivers.</p>
          </div>
          <Link to="/find-chargers" className="view-all-link">View All Chargers <ChevronRight size={16} /></Link>
        </div>
        
        <div className="chargers-grid-4">
          {[
            { name: 'GreenCharge Hub', rating: '4.8', revs: '120', dist: '2.1 km', loc: 'Koramangala', speed: '120kW', type: 'CCS', price: '₹24/kWh' },
            { name: 'ChargePoint Arena', rating: '4.6', revs: '85', dist: '3.6 km', loc: 'HSR Layout', speed: '100kW', type: 'Type 2', price: '₹22/kWh' },
            { name: 'Voltify Station', rating: '4.5', revs: '84', dist: '4.2 km', loc: 'Whitefield', speed: '120kW', type: 'CCS', price: '₹26/kWh' },
            { name: 'EcoCharge Point', rating: '4.7', revs: '110', dist: '5.1 km', loc: 'Marathahalli', speed: '60kW', type: 'Type 2', price: '₹18/kWh' },
          ].map((c, i) => (
            <div key={i} className="charger-grid-card">
              <div className="charger-card-img-wrapper">
                <img src={chargerImg2} alt={c.name} className="charger-card-img" />
                <button className="heart-btn"><Heart size={16} /></button>
              </div>
              <div className="charger-card-content">
                <h4 className="charger-card-title">{c.name}</h4>
                <div className="flex items-center gap-2 text-xs text-secondary mb-1">
                  <Star size={12} fill="#F59E0B" color="#F59E0B" /> <span className="font-medium text-dark">{c.rating}</span> ({c.revs} reviews)
                </div>
                <p className="text-xs text-secondary mb-3">{c.loc}, Bengaluru • {c.dist}</p>
                
                <div className="flex items-center gap-3 text-xs font-medium mb-4">
                  <span className="flex items-center gap-1"><Zap size={14} /> {c.speed}</span>
                  <span className="flex items-center gap-1"><CheckCircle size={14} /> {c.type}</span>
                </div>
                
                <div className="flex justify-between items-center border-t pt-3">
                  <span className="font-bold">{c.price}</span>
                  <span className="badge-available-small"><div className="status-dot"></div> Available</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. How DriveMate Works */}
      <section className="section-padding bg-surface">
        <div className="text-center mb-10">
          <span className="section-label">Simple steps</span>
          <h2 className="heading-section">How DriveMate Works</h2>
        </div>
        
        <div className="steps-container">
          {[
            { num: 1, icon: <MapPin size={24} color="var(--color-primary)" />, title: 'Find Charger', desc: 'Search nearby chargers' },
            { num: 2, icon: <Activity size={24} color="var(--color-primary)" />, title: 'AI Recommendation', desc: 'Get the best options' },
            { num: 3, icon: <Calendar size={24} color="var(--color-primary)" />, title: 'Book Slot', desc: 'Reserve your charging time' },
            { num: 4, icon: <Zap size={24} color="var(--color-primary)" />, title: 'Charge Vehicle', desc: 'Simulated charging session' },
            { num: 5, icon: <Star size={24} color="var(--color-primary)" />, title: 'Review Experience', desc: 'Rate and help the community' },
          ].map((s, i) => (
            <React.Fragment key={i}>
              <div className="step-item">
                <div className="step-number">{s.num}</div>
                <div className="step-icon-wrapper">{s.icon}</div>
                <h4 className="step-title">{s.title}</h4>
                <p className="step-desc">{s.desc}</p>
              </div>
              {i < 4 && <div className="step-arrow"><ChevronRight size={20} color="var(--color-border)" /></div>}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* 5. Statistics */}
      <section className="section-padding">
        <span className="section-label">Our impact</span>
        <h2 className="heading-section mb-8">Powering EV Drivers Everywhere</h2>
        
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon"><MapPin size={20} color="var(--color-primary)" /></div>
            <div>
              <h3 className="stat-number">15,000+</h3>
              <p className="stat-label">Verified Chargers</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon"><Calendar size={20} color="var(--color-primary)" /></div>
            <div>
              <h3 className="stat-number">250,000+</h3>
              <p className="stat-label">Bookings Completed</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon"><BarChart3 size={20} color="var(--color-primary)" /></div>
            <div>
              <h3 className="stat-number">98%</h3>
              <p className="stat-label">Successful Sessions</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon"><Star size={20} color="var(--color-primary)" /></div>
            <div>
              <h3 className="stat-number">4.8/5</h3>
              <p className="stat-label">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="section-padding">
        <div className="section-header-flex">
          <div>
            <span className="section-label">Testimonials</span>
            <h2 className="heading-section">What Drivers Say</h2>
          </div>
          <div className="flex gap-2">
            <button className="icon-btn" aria-label="Previous testimonial"><ChevronLeft size={20} /></button>
            <button className="icon-btn" aria-label="Next testimonial"><ChevronRight size={20} /></button>
          </div>
        </div>
        
        <div className="testimonials-grid">
          {[
            { name: 'Rahul Sharma', initials: 'RS', car: 'Tesla Model 3', text: 'DriveMate AI made finding a charger simple, and the route suggestions saved me a long detour.' },
            { name: 'Priya Desai', initials: 'PD', car: 'Tata Nexon EV', text: 'Real-time availability and the quick slot booking flow make daily commutes predictable.' },
            { name: 'Amit Kulkarni', initials: 'AK', car: 'MG ZS EV', text: 'Verified community chargers and transparent pricing give me confidence on longer highway trips.' }
          ].map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map(star => <Star key={star} size={14} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-user">
                <div className="user-avatar">{t.initials}</div>
                <div>
                  <h5 className="user-name">{t.name}</h5>
                  <p className="user-car">{t.car}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CTA & Footer */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Charge Smarter?</h2>
          <p className="cta-desc">Join thousands of EV drivers using DriveMate AI.</p>
          <div className="flex gap-4 mt-6">
            <button className="btn btn-primary" onClick={() => navigate('/find-chargers')}>
              <Search size={18} /> Find Charger
            </button>
            <button className="btn btn-white" onClick={() => navigate('/register')}>Get Started</button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {demoOpen && (
          <motion.div
            className="demo-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoOpen(false)}
          >
            <motion.div
              className="demo-modal-card"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="demo-modal-header">
                <div className="demo-modal-title">
                  <Zap size={18} color="var(--color-primary)" />
                  <span>DriveMate AI — Charging Experience Preview</span>
                </div>
                <button
                  type="button"
                  className="demo-modal-close"
                  onClick={() => setDemoOpen(false)}
                  aria-label="Close demo video"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="demo-video-wrapper">
                <video
                  className="demo-video-player"
                  controls
                  autoPlay
                  loop
                  playsInline
                  poster={evLandscape}
                >
                  <source src="/videos/hero-ev-loop.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="demo-modal-footer">
                <span className="demo-modal-caption">
                  Find verified fast chargers nearby, ask DriveMate AI by voice, and reserve your slot in seconds.
                </span>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setDemoOpen(false);
                    navigate('/find-chargers');
                  }}
                >
                  Explore Chargers
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default LandingPage;
