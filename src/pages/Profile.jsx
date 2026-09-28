import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Car, Edit3, Camera, CheckCircle, Star, Zap, Calendar } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const Profile = () => {
  const [editing, setEditing] = useState(false);

  return (
    <DashboardLayout>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Manage your account information and preferences.</p>
        </div>
        <button className="btn-primary-sm" onClick={() => setEditing(!editing)}>
          <Edit3 size={16} /> {editing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </div>

      <div className="profile-layout">
        {/* Left: Avatar + Stats */}
        <div className="profile-left-col">
          <div className="profile-avatar-card">
            <div className="profile-avatar-wrap">
              <img src="https://ui-avatars.com/api/?name=Pooja+Sharma&background=5c7cfa&color=fff&size=128" alt="Pooja" className="profile-avatar-img" />
              <button className="avatar-edit-btn"><Camera size={16} color="white" /></button>
            </div>
            <h3 className="font-bold text-lg mt-4">Pooja Sharma</h3>
            <p className="text-secondary text-sm">pooja.sharma@email.com</p>
            <div className="flex items-center gap-1 justify-center mt-2">
              <span className="badge-verified"><CheckCircle size={10} /> Verified</span>
            </div>
            <p className="text-xs text-secondary mt-3">Member since Jan 2023</p>
          </div>

          {/* Loyalty Points */}
          <div className="detail-section-card mt-4">
            <h4 className="font-bold mb-4">DriveMate Points</h4>
            <div className="loyalty-bar-wrapper">
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-primary">1,250 pts</span>
                <span className="text-secondary">Gold — 2,000 pts</span>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: '62%' }}></div>
              </div>
            </div>
            <p className="text-xs text-secondary mt-3">750 more points to reach Platinum!</p>
          </div>

          {/* Quick Stats */}
          <div className="detail-section-card mt-4">
            <h4 className="font-bold mb-3">My Activity</h4>
            {[
              { icon: Calendar, label: 'Total Sessions', val: '24', color: 'bg-blue-light', col: 'var(--color-primary)' },
              { icon: Zap, label: 'kWh Charged', val: '312', color: 'bg-green-light', col: 'var(--color-success)' },
              { icon: Star, label: 'Avg Rating Given', val: '4.7', color: 'bg-purple-light', col: '#8B5CF6' },
              { icon: Car, label: 'Vehicles Added', val: '1', color: 'bg-blue-light', col: 'var(--color-primary)' },
            ].map(({ icon: Icon, label, val, color, col }) => (
              <div key={label} className="detail-info-row py-2">
                <div className="flex items-center gap-2">
                  <div className={`stat-mini-icon ${color}`} style={{ width: 30, height: 30 }}><Icon size={14} color={col} /></div>
                  <span className="text-sm text-secondary">{label}</span>
                </div>
                <span className="font-bold text-sm">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Edit Form */}
        <div className="profile-right-col">
          <div className="detail-section-card">
            <h4 className="font-bold mb-4">Personal Information</h4>
            <div className="profile-form-grid">
              {[
                { label: 'First Name', val: 'Pooja', icon: User },
                { label: 'Last Name', val: 'Sharma', icon: User },
                { label: 'Email Address', val: 'pooja.sharma@email.com', icon: Mail },
                { label: 'Phone Number', val: '+91 98765 43210', icon: Phone },
              ].map(({ label, val, icon: Icon }) => (
                <div key={label} className="form-group">
                  <label className="text-xs font-medium text-secondary block mb-1">{label}</label>
                  <div className="input-with-icon">
                    <Icon size={15} className="input-icon-left" />
                    <input className="auth-input" defaultValue={val} readOnly={!editing} style={{ background: editing ? 'white' : '#F8FAFC' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section-card mt-4">
            <h4 className="font-bold mb-4">Location & Address</h4>
            <div className="profile-form-grid">
              {[
                { label: 'City', val: 'Bengaluru', icon: MapPin },
                { label: 'State', val: 'Karnataka', icon: MapPin },
                { label: 'Pincode', val: '560034', icon: MapPin },
                { label: 'Country', val: 'India', icon: MapPin },
              ].map(({ label, val, icon: Icon }) => (
                <div key={label} className="form-group">
                  <label className="text-xs font-medium text-secondary block mb-1">{label}</label>
                  <div className="input-with-icon">
                    <Icon size={15} className="input-icon-left" />
                    <input className="auth-input" defaultValue={val} readOnly={!editing} style={{ background: editing ? 'white' : '#F8FAFC' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section-card mt-4">
            <h4 className="font-bold mb-4">Preferences</h4>
            {[
              ['Preferred Charger Type', 'CCS (Fast Charging)'],
              ['Language', 'English'],
              ['Currency', 'INR (₹)'],
              ['Notifications', 'Email & Push'],
            ].map(([label, val]) => (
              <div key={label} className="detail-info-row py-3 border-b">
                <span className="text-sm text-secondary">{label}</span>
                <span className="font-medium text-sm">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
