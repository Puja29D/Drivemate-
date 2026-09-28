import React, { useState } from 'react';
import { Car, Zap, Battery, CheckCircle, Plus, Edit3, ArrowRight, Calendar, Activity } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import carBg from '../assets/auth_bg.jpg';

const MyVehicle = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <DashboardLayout>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">My Vehicle</h1>
          <p className="page-subtitle">Monitor your EV status and manage your vehicle details.</p>
        </div>
        <button className="btn-primary-sm"><Plus size={16} /> Add Vehicle</button>
      </div>

      {/* Vehicle Hero Card */}
      <div className="vehicle-hero-card" style={{ backgroundImage: `url(${carBg})` }}>
        <div className="vehicle-overlay"></div>
        <div className="vehicle-hero-content">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-white">Tesla Model 3</h2>
              <span className="badge-verified" style={{ background: 'rgba(255,255,255,0.9)', color: 'var(--color-primary)' }}><CheckCircle size={10} /> Verified</span>
            </div>
            <p className="text-white-70 mb-6">Electric • 2023 • MH 01 AB 1234</p>

            <div className="vehicle-hero-stats">
              <div className="v-hero-stat">
                <p className="text-white-70 text-xs mb-1">Battery</p>
                <h3 className="font-bold text-3xl text-white">30%</h3>
                <div className="progress-bar-bg mt-2" style={{ width: '180px' }}>
                  <div className="progress-bar-fill" style={{ width: '30%' }}></div>
                </div>
              </div>
              <div className="v-hero-divider"></div>
              <div className="v-hero-stat">
                <p className="text-white-70 text-xs mb-1">Range</p>
                <h3 className="font-bold text-3xl text-white">82 km</h3>
              </div>
              <div className="v-hero-divider"></div>
              <div className="v-hero-stat">
                <p className="text-white-70 text-xs mb-1">Health</p>
                <h3 className="font-bold text-xl text-white flex items-center gap-2"><span className="status-dot-green"></span> Good</h3>
              </div>
              <div className="v-hero-divider"></div>
              <div className="v-hero-stat">
                <p className="text-white-70 text-xs mb-1">Total Range</p>
                <h3 className="font-bold text-3xl text-white">358 km</h3>
              </div>
            </div>
          </div>
          <button className="btn-glass"><Edit3 size={14} /> Edit Details</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-row">
        {['overview', 'charging', 'maintenance'].map(t => (
          <button key={t} className={`tab-btn${activeTab === t ? ' active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="vehicle-details-grid">
          <div className="detail-section-card">
            <h3 className="font-bold mb-4">Vehicle Information</h3>
            {[
              ['Make', 'Tesla'], ['Model', 'Model 3'], ['Year', '2023'],
              ['Variant', 'Long Range AWD'], ['Color', 'Pearl White'],
              ['Registration', 'MH 01 AB 1234'], ['VIN', 'TXXX00000000XXXXX'],
            ].map(([label, val]) => (
              <div key={label} className="detail-info-row">
                <span className="text-secondary text-sm">{label}</span>
                <span className="font-medium text-sm">{val}</span>
              </div>
            ))}
          </div>

          <div className="detail-section-card">
            <h3 className="font-bold mb-4">Battery & Range</h3>
            {[
              ['Battery Capacity', '82 kWh'], ['Usable Capacity', '75 kWh'],
              ['Current Level', '30% (24.6 kWh)'], ['Estimated Range', '82 km'],
              ['Max Range', '358 km'], ['Charging Standard', 'CCS / Type 2'],
              ['Fast Charge Capable', 'Yes (250 kW)'],
            ].map(([label, val]) => (
              <div key={label} className="detail-info-row">
                <span className="text-secondary text-sm">{label}</span>
                <span className="font-medium text-sm">{val}</span>
              </div>
            ))}
          </div>

          <div className="detail-section-card">
            <h3 className="font-bold mb-4">Quick Stats</h3>
            <div className="quick-stat-grid">
              {[
                { icon: Zap, label: 'Charges This Month', val: '4', color: 'bg-blue-light', col: 'var(--color-primary)' },
                { icon: Calendar, label: 'Last Charged', val: 'Apr 20', color: 'bg-green-light', col: 'var(--color-success)' },
                { icon: Battery, label: 'Energy This Month', val: '58 kWh', color: 'bg-purple-light', col: '#8B5CF6' },
                { icon: Activity, label: 'Health Score', val: '96/100', color: 'bg-blue-light', col: 'var(--color-primary)' },
              ].map(({ icon: Icon, label, val, color, col }) => (
                <div key={label} className="quick-stat-card">
                  <div className={`stat-mini-icon ${color}`}><Icon size={18} color={col} /></div>
                  <h4 className="font-bold text-lg mt-2">{val}</h4>
                  <p className="text-xs text-secondary">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'charging' && (
        <div className="charging-history-list">
          <p className="text-secondary mb-4 text-sm">Recent charging sessions for this vehicle</p>
          {[
            { station: 'GreenCharge Hub', date: 'Apr 25, 2024', energy: '18 kWh', time: '50 min', cost: '₹600', from: '12%', to: '78%' },
            { station: 'ChargePoint Arena', date: 'Apr 20, 2024', energy: '12 kWh', time: '40 min', cost: '₹432', from: '20%', to: '65%' },
            { station: 'Voltify Station', date: 'Apr 15, 2024', energy: '20 kWh', time: '55 min', cost: '₹538', from: '8%', to: '82%' },
          ].map((s, i) => (
            <div key={i} className="booking-card">
              <div className="booking-icon-wrap"><Zap size={20} color="var(--color-primary)" /></div>
              <div className="booking-info">
                <h4 className="font-bold">{s.station}</h4>
                <p className="text-xs text-secondary mt-1">{s.date} • {s.time}</p>
                <p className="text-xs text-secondary mt-1">Battery: {s.from} → {s.to} • {s.energy}</p>
              </div>
              <div className="booking-cost">
                <h3 className="font-bold text-lg">{s.cost}</h3>
                <span className="badge-completed mt-1"><CheckCircle size={10} /> Completed</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'maintenance' && (
        <div className="detail-section-card">
          <h3 className="font-bold mb-4">Maintenance Records</h3>
          {[
            { task: 'Tire Rotation', date: 'Mar 10, 2024', status: 'Done', next: 'Sep 10, 2024' },
            { task: 'Software Update', date: 'Feb 22, 2024', status: 'Done', next: 'Auto' },
            { task: 'Brake Inspection', date: 'Jan 15, 2024', status: 'Done', next: 'Jan 2025' },
          ].map((m, i) => (
            <div key={i} className="detail-info-row py-3 border-b">
              <div>
                <h4 className="font-medium text-sm">{m.task}</h4>
                <p className="text-xs text-secondary">Last: {m.date}</p>
              </div>
              <div className="text-right">
                <span className="badge-completed"><CheckCircle size={10} /> {m.status}</span>
                <p className="text-xs text-secondary mt-1">Next: {m.next}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default MyVehicle;
