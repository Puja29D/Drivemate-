import React from 'react';
import { Search, Star, ShieldCheck, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import mapImg from '../assets/map.jpg';
import chargerImg1 from '../assets/ev-hero.jpg';
import chargerImg2 from '../assets/clean_ev_hero.jpg';
import './FindChargers.css';

const FindChargers = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const content = (
    <div className={isAuthenticated ? 'find-chargers find-chargers-in-dashboard' : 'find-chargers container'}>
      {/* Sidebar Filters */}
      <aside className="filters-sidebar">
        {/* Search Inputs */}
        <div className="search-group">
          <div className="search-input-wrapper">
            <Search size={16} className="search-icon" />
            <input type="text" placeholder="Search location" className="sidebar-search-input" />
          </div>
          <div className="search-input-wrapper">
            <Search size={16} className="search-icon" />
            <input type="text" defaultValue="Bengaluru, Karnataka" className="sidebar-search-input" />
          </div>
        </div>

        <h3 className="filters-title">Filters</h3>
        
        {/* Charging Speed */}
        <div className="filter-section">
          <h4 className="filter-subtitle">Charging Speed</h4>
          <label className="custom-checkbox">
            <input type="checkbox" />
            <span className="checkmark"></span>
            Fast (≥ 50 kW)
          </label>
          <label className="custom-checkbox">
            <input type="checkbox" defaultChecked />
            <span className="checkmark"></span>
            Rapid (≥ 150 kW)
          </label>
          <label className="custom-checkbox">
            <input type="checkbox" />
            <span className="checkmark"></span>
            Ultra-Fast (≥ 350 kW)
          </label>
        </div>
        
        {/* Connector Type */}
        <div className="filter-section">
          <h4 className="filter-subtitle">Connector Type</h4>
          <label className="custom-checkbox">
            <input type="checkbox" defaultChecked />
            <span className="checkmark"></span>
            CCS
          </label>
          <label className="custom-checkbox">
            <input type="checkbox" />
            <span className="checkmark"></span>
            Type 2
          </label>
          <label className="custom-checkbox">
            <input type="checkbox" />
            <span className="checkmark"></span>
            CHAdeMO
          </label>
        </div>
        
        {/* Price Range */}
        <div className="filter-section">
          <h4 className="filter-subtitle">Price Range</h4>
          <div className="price-slider-container">
            <input type="range" min="0" max="100" defaultValue="50" className="price-slider" />
            <div className="price-labels">
              <span>₹0 - ₹50</span>
              <span>Any</span>
            </div>
          </div>
        </div>
        
        {/* Toggles */}
        <div className="filter-section toggles-section">
          <div className="toggle-row">
            <span className="toggle-label flex items-center gap-2">
              <ShieldCheck size={16} color="var(--color-text-secondary)" /> Verified Only
            </span>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider round"></span>
            </label>
          </div>
          <div className="toggle-row">
            <span className="toggle-label flex items-center gap-2">
              <Zap size={16} color="var(--color-text-secondary)" /> Available Now
            </span>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider round"></span>
            </label>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Map Area */}
        <div className="map-area">
          <img src={mapImg} alt="Map of chargers" className="map-image" />
          <div className="map-overlay">
            <button className="search-area-btn">
              <Search size={14} /> Search this area
            </button>
          </div>
        </div>

        {/* Charger List */}
        <div className="charger-list">
          {[
            {
              id: 1, name: 'GreenCharge Hub', distance: '2.1 km • Koramangala',
              speed: 'Fast Charging • 120kW', rating: '4.8', reviews: '1.2k',
              price: '₹24/kWh', img: chargerImg1
            },
            {
              id: 2, name: 'ChargePoint Arena', distance: '3.6 km • HSR Layout',
              speed: 'Fast Charging • 100kW', rating: '4.6', reviews: '892',
              price: '₹22/kWh', img: chargerImg2
            },
            {
              id: 3, name: 'Voltify Station', distance: '4.2 km • Indiranagar',
              speed: 'Fast Charging • 120kW', rating: '4.5', reviews: '634',
              price: '₹26/kWh', img: chargerImg1
            }
          ].map(charger => (
            <div key={charger.id} className="charger-card">
              <img src={charger.img} alt={charger.name} className="charger-thumbnail" />
              <div className="charger-info">
                <div className="charger-header">
                  <h3 className="charger-title">{charger.name}</h3>
                </div>
                <p className="charger-meta">{charger.distance}</p>
                <p className="charger-meta mb-2">{charger.speed}</p>
                
                <div className="charger-bottom-row">
                  <div className="flex items-center gap-2">
                    <span className="rating-badge">
                      <Star size={14} fill="#F59E0B" color="#F59E0B" />
                      {charger.rating} ({charger.reviews})
                    </span>
                    <span className="status-badge">
                      <div className="status-dot-green"></div> Available
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="charger-price">{charger.price}</span>
                    <button className="btn-book" onClick={() => navigate(`/booking/${charger.id}`)}>Book</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (isAuthenticated) {
    return <DashboardLayout>{content}</DashboardLayout>;
  }

  return content;
};

export default FindChargers;
