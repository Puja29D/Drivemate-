import React from 'react';
import { Star, MapPin, Clock, ShieldCheck, Zap } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const ChargerDetails = () => {
  const { isAuthenticated } = useAuth();

  const content = (
    <div className={isAuthenticated ? '' : 'container'} style={isAuthenticated ? undefined : { paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="heading-section">GreenCharge Hub</h1>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', color: 'var(--color-text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Star size={16} color="#F59E0B" fill="#F59E0B" /> 4.8 (1.2k reviews)
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <MapPin size={16} /> Koramangala, Bengaluru
              </span>
            </div>
          </div>
          <div className="badge badge-success">
            <ShieldCheck size={16} /> Verified
          </div>
        </div>

        <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
          <div style={{ flex: 2, height: '400px', backgroundColor: '#E2E8F0', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#64748B' }}>Charger Main Image</span>
          </div>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card" style={{ backgroundColor: 'white' }}>
              <h3 style={{ marginBottom: '1rem' }}>Book Charger</h3>
              <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>Estimated Cost:</p>
              <h2 style={{ marginBottom: '1.5rem' }}>₹360 <span style={{ fontSize: '14px', fontWeight: 'normal', color: 'var(--color-text-secondary)' }}>(approx.)</span></h2>
              
              <button className="btn btn-primary" style={{ width: '100%' }}>Book Now</button>
            </div>
            
            <div className="card" style={{ backgroundColor: 'white' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>Features</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Zap size={20} color="var(--color-primary)" />
                  <div>
                    <p style={{ fontWeight: '600' }}>120kW</p>
                    <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Fast Charging</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Clock size={20} color="var(--color-primary)" />
                  <div>
                    <p style={{ fontWeight: '600' }}>24/7</p>
                    <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Open</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (isAuthenticated) {
    return <DashboardLayout>{content}</DashboardLayout>;
  }

  return content;
};

export default ChargerDetails;
