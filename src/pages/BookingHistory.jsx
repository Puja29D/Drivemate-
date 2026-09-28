import React, { useState } from 'react';
import { Calendar, CheckCircle, Clock, Zap, Battery, MapPin, ArrowRight, Filter, Download } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import chargerImg1 from '../assets/ev-hero.jpg';
import chargerImg2 from '../assets/clean_ev_hero.jpg';

const sessions = [
  { id: '#BK-2401', name: 'GreenCharge Hub', loc: 'Koramangala, Bengaluru', date: 'Apr 25, 2024', time: '10:00 AM – 10:50 AM', energy: '18 kWh', duration: '50 min', cost: '₹600', status: 'Completed', img: chargerImg1 },
  { id: '#BK-2398', name: 'ChargePoint Arena', loc: 'HSR Layout, Bengaluru', date: 'Apr 20, 2024', time: '4:30 PM – 5:10 PM', energy: '12 kWh', duration: '40 min', cost: '₹432', status: 'Completed', img: chargerImg2 },
  { id: '#BK-2385', name: 'Voltify Station', loc: 'Whitefield, Bengaluru', date: 'Apr 15, 2024', time: '11:15 AM – 12:10 PM', energy: '20 kWh', duration: '55 min', cost: '₹538', status: 'Completed', img: chargerImg1 },
  { id: '#BK-2370', name: 'EcoCharge Point', loc: 'Marathahalli, Bengaluru', date: 'Apr 10, 2024', time: '2:20 PM – 2:55 PM', energy: '10 kWh', duration: '35 min', cost: '₹280', status: 'Completed', img: chargerImg2 },
  { id: '#BK-2360', name: 'GreenCharge Hub', loc: 'Koramangala, Bengaluru', date: 'Apr 5, 2024', time: '9:00 AM – 9:35 AM', energy: '8 kWh', duration: '35 min', cost: '₹192', status: 'Cancelled', img: chargerImg1 },
  { id: '#BK-2355', name: 'ChargePoint Arena', loc: 'HSR Layout, Bengaluru', date: 'Mar 30, 2024', time: '6:00 PM – 6:50 PM', energy: '16 kWh', duration: '50 min', cost: '₹352', status: 'Completed', img: chargerImg2 },
];

const BookingHistory = () => {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Completed', 'Cancelled', 'Upcoming'];
  const filtered = filter === 'All' ? sessions : sessions.filter(s => s.status === filter);

  const totalSpent = sessions.filter(s => s.status === 'Completed').reduce((a, s) => a + parseInt(s.cost.replace('₹', '')), 0);
  const totalEnergy = sessions.filter(s => s.status === 'Completed').reduce((a, s) => a + parseInt(s.energy), 0);

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Booking History</h1>
          <p className="page-subtitle">All your past and upcoming charging sessions.</p>
        </div>
        <button className="btn-secondary-outline">
          <Download size={16} /> Export CSV
        </button>
      </div>

      {/* Stats Row */}
      <div className="stats-row-cards">
        <div className="stat-mini-card">
          <div className="stat-mini-icon bg-blue-light"><Calendar size={20} color="var(--color-primary)" /></div>
          <div>
            <h3 className="stat-mini-value">{sessions.length}</h3>
            <p className="stat-mini-label">Total Sessions</p>
          </div>
        </div>
        <div className="stat-mini-card">
          <div className="stat-mini-icon bg-green-light"><CheckCircle size={20} color="var(--color-success)" /></div>
          <div>
            <h3 className="stat-mini-value">{sessions.filter(s => s.status === 'Completed').length}</h3>
            <p className="stat-mini-label">Completed</p>
          </div>
        </div>
        <div className="stat-mini-card">
          <div className="stat-mini-icon bg-blue-light"><Zap size={20} color="var(--color-primary)" /></div>
          <div>
            <h3 className="stat-mini-value">{totalEnergy} kWh</h3>
            <p className="stat-mini-label">Total Energy</p>
          </div>
        </div>
        <div className="stat-mini-card">
          <div className="stat-mini-icon bg-purple-light"><Battery size={20} color="#8B5CF6" /></div>
          <div>
            <h3 className="stat-mini-value">₹{totalSpent}</h3>
            <p className="stat-mini-label">Total Spent</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-row">
        {filters.map(f => (
          <button key={f} className={`rec-filter${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
        <button className="btn-secondary-outline ml-auto"><Filter size={14} /> More Filters</button>
      </div>

      {/* Sessions List */}
      <div className="booking-list">
        {filtered.map((s, i) => (
          <div key={i} className="booking-card">
            <div className="booking-img">
              <img src={s.img} alt={s.name} />
            </div>
            <div className="booking-info">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-base">{s.name}</h3>
                  <p className="text-xs text-secondary flex items-center gap-1 mt-1"><MapPin size={11} /> {s.loc}</p>
                </div>
                <span className={`booking-status-badge ${s.status === 'Completed' ? 'status-completed' : 'status-cancelled'}`}>
                  {s.status === 'Completed' ? <CheckCircle size={11} /> : null} {s.status}
                </span>
              </div>
              <div className="booking-meta-row">
                <span><Calendar size={12} /> {s.date}</span>
                <span><Clock size={12} /> {s.time}</span>
                <span><Zap size={12} /> {s.energy}</span>
                <span><Clock size={12} /> {s.duration}</span>
              </div>
            </div>
            <div className="booking-cost">
              <h3 className="font-bold text-xl">{s.cost}</h3>
              <p className="text-xs text-secondary mb-3">{s.id}</p>
              <button className="btn-ghost-sm">View Details <ArrowRight size={12} /></button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default BookingHistory;
