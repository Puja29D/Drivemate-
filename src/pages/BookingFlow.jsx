import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import './ChargerBooking.css';

const BookingFlow = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState('Today');
  const [selectedSlot, setSelectedSlot] = useState('10:00 AM - 12:00 PM');

  const content = (
    <div
      className={isAuthenticated ? 'booking-flow-container' : 'container booking-flow-container'}
      style={{ paddingTop: isAuthenticated ? '0' : '2rem' }}
    >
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
        
        {/* Date Selector */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', overflowX: 'auto' }}>
          {[
            { label: 'Today', date: 'Apr 26' },
            { label: 'Tomorrow', date: 'Apr 27' },
          ].map((d) => {
            const active = selectedDay === d.label;
            return (
              <button
                key={d.label}
                type="button"
                onClick={() => setSelectedDay(d.label)}
                className="card"
                style={{
                  padding: '1rem',
                  minWidth: '96px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  borderColor: active ? 'var(--color-primary)' : undefined,
                  backgroundColor: active ? 'rgba(37, 99, 235, 0.05)' : undefined,
                }}
              >
                <p style={{ fontSize: '12px', color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}>{d.label}</p>
                <p style={{ fontWeight: '600', color: active ? 'var(--color-primary)' : undefined }}>{d.date}</p>
              </button>
            );
          })}
        </div>

        {/* Time Selector */}
        <div className="booking-slots-grid">
          {['8:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '12:00 PM - 2:00 PM'].map((slot) => {
            const active = selectedSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className="card"
                style={{
                  padding: '1rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  borderColor: active ? 'var(--color-primary)' : undefined,
                  backgroundColor: active ? 'rgba(37, 99, 235, 0.05)' : undefined,
                  color: active ? 'var(--color-primary)' : undefined,
                  fontWeight: active ? '500' : undefined,
                }}
              >
                {slot}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Back</button>
          <button type="button" className="btn btn-primary" onClick={() => navigate('/booking-history')}>Continue →</button>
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
