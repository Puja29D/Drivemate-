import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const BookingFlow = () => {
  const { isAuthenticated } = useAuth();

  const content = (
    <div className={isAuthenticated ? '' : 'container'} style={{ paddingTop: isAuthenticated ? '0' : '2rem', paddingBottom: '4rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="heading-section" style={{ textAlign: 'center', marginBottom: '2rem' }}>Book Charger</h1>
      
      {/* Wizard Steps */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '12px', left: '0', right: '0', height: '2px', backgroundColor: 'var(--color-border)', zIndex: 1 }}></div>
        
        {['Select Time', 'Confirm Details', 'Payment', 'Success'].map((step, idx) => (
          <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 2 }}>
            <div style={{ 
              width: '24px', height: '24px', borderRadius: '50%', 
              backgroundColor: idx === 0 ? 'var(--color-primary)' : 'var(--color-surface)',
              color: idx === 0 ? 'white' : 'var(--color-text-secondary)',
              border: idx === 0 ? 'none' : '1px solid var(--color-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '600'
            }}>
              {idx + 1}
            </div>
            <span style={{ fontSize: '12px', fontWeight: '500', color: idx === 0 ? 'var(--color-text-primary)' : 'var(--color-text-secondary)' }}>{step}</span>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1.5rem' }}>Select Time Slot</h3>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>Choose your preferred time slot</p>
        
        {/* Date Selector Placeholder */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', overflowX: 'auto' }}>
          <div className="card" style={{ padding: '1rem', borderColor: 'var(--color-primary)', backgroundColor: 'rgba(37, 99, 235, 0.05)', minWidth: '80px', textAlign: 'center', cursor: 'pointer' }}>
            <p style={{ fontSize: '12px', color: 'var(--color-primary)' }}>Today</p>
            <p style={{ fontWeight: '600', color: 'var(--color-primary)' }}>Apr 26</p>
          </div>
          <div className="card" style={{ padding: '1rem', minWidth: '80px', textAlign: 'center', cursor: 'pointer' }}>
            <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Tomorrow</p>
            <p style={{ fontWeight: '600' }}>Apr 27</p>
          </div>
        </div>

        {/* Time Selector Placeholder */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          <div className="card" style={{ padding: '1rem', textAlign: 'center', cursor: 'pointer' }}>8:00 AM - 10:00 AM</div>
          <div className="card" style={{ padding: '1rem', textAlign: 'center', cursor: 'pointer', borderColor: 'var(--color-primary)', backgroundColor: 'rgba(37, 99, 235, 0.05)', color: 'var(--color-primary)', fontWeight: '500' }}>10:00 AM - 12:00 PM</div>
          <div className="card" style={{ padding: '1rem', textAlign: 'center', cursor: 'pointer' }}>12:00 PM - 2:00 PM</div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
          <button className="btn btn-secondary">Back</button>
          <button className="btn btn-primary">Continue →</button>
        </div>
      </div>
    </div>
  );

  if (isAuthenticated) {
    return <DashboardLayout>{content}</DashboardLayout>;
  }

  return content;
};

export default BookingFlow;
