import React, { useState } from 'react';
import { MapPin, Coffee, ShoppingBag, Utensils, Dumbbell, Star, Clock, ArrowRight, Navigation } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import mapImg from '../assets/map.jpg';

const categories = [
  { label: 'All', icon: Navigation },
  { label: 'Restaurants', icon: Utensils },
  { label: 'Cafes', icon: Coffee },
  { label: 'Shopping', icon: ShoppingBag },
  { label: 'Fitness', icon: Dumbbell },
];

const places = [
  { name: 'Cafe Coffee Day', cat: 'Cafes', dist: '0.3 km', rating: '4.5', time: '5 min walk', open: true },
  { name: 'McDonald\'s', cat: 'Restaurants', dist: '0.5 km', rating: '4.2', time: '7 min walk', open: true },
  { name: 'Forum Mall', cat: 'Shopping', dist: '0.8 km', rating: '4.6', time: '10 min walk', open: true },
  { name: 'Trident Hotel Restaurant', cat: 'Restaurants', dist: '1.1 km', rating: '4.8', time: '4 min drive', open: true },
  { name: 'Gold\'s Gym', cat: 'Fitness', dist: '1.3 km', rating: '4.4', time: '5 min drive', open: false },
  { name: 'Starbucks', cat: 'Cafes', dist: '1.5 km', rating: '4.3', time: '6 min drive', open: true },
  { name: 'Pizza Hut', cat: 'Restaurants', dist: '1.8 km', rating: '4.1', time: '8 min drive', open: true },
  { name: 'Shoppers Stop', cat: 'Shopping', dist: '2.1 km', rating: '4.0', time: '9 min drive', open: true },
];

const NearbyPlaces = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? places : places.filter(p => p.cat === activeCategory);

  return (
    <DashboardLayout>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Nearby Places</h1>
          <p className="page-subtitle">Restaurants, cafes, and more while you charge.</p>
        </div>
        <button className="btn-primary-sm"><MapPin size={16} /> Open in Maps</button>
      </div>

      {/* Map + List Layout */}
      <div className="nearby-grid">
        {/* Left: Places */}
        <div className="nearby-list-col">
          <div className="filter-row mb-4">
            {categories.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className={`cat-chip${activeCategory === label ? ' active' : ''}`}
                onClick={() => setActiveCategory(label)}
              >
                <Icon size={13} /> {label}
              </button>
            ))}
          </div>

          <div className="places-list">
            {filtered.map((p, i) => (
              <div key={i} className="place-card">
                <div className="place-icon-circle">
                  <MapPin size={20} color="var(--color-primary)" />
                </div>
                <div className="place-info">
                  <h4 className="font-bold text-sm">{p.name}</h4>
                  <p className="text-xs text-secondary mb-1">{p.cat} • {p.dist}</p>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1"><Star size={11} fill="#F59E0B" color="#F59E0B" /> {p.rating}</span>
                    <span className="flex items-center gap-1"><Clock size={11} /> {p.time}</span>
                  </div>
                </div>
                <div className="place-right">
                  <span className={`nearby-open-badge ${p.open ? 'open' : 'closed'}`}>{p.open ? 'Open' : 'Closed'}</span>
                  <button className="btn-ghost-sm mt-2">Directions <ArrowRight size={12} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Map */}
        <div className="nearby-map-col">
          <div className="map-card-dash" style={{ height: '100%' }}>
            <div className="map-header">
              <h3 className="font-bold text-sm">Nearby Map</h3>
              <span className="text-xs text-secondary">Koramangala, Bengaluru</span>
            </div>
            <div className="map-body" style={{ flex: 1 }}>
              <img src={mapImg} alt="Map" className="map-img-full" />
              <div className="map-overlay-center">
                <div className="pulse-dot"></div>
                <span className="map-city-label">You are here</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default NearbyPlaces;
