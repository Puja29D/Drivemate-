import React, { useState } from 'react';
import { Bell, Lock, Eye, EyeOff, Globe, Smartphone, Shield, Trash2, ChevronRight, Moon, Sun } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const SettingsSection = ({ title, children }) => (
  <div className="detail-section-card mb-4">
    <h4 className="font-bold mb-4 text-base">{title}</h4>
    {children}
  </div>
);

const Toggle = ({ label, desc, defaultOn }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="settings-toggle-row">
      <div>
        <p className="font-medium text-sm">{label}</p>
        {desc && <p className="text-xs text-secondary mt-0.5">{desc}</p>}
      </div>
      <button className={`toggle-switch ${on ? 'on' : ''}`} onClick={() => setOn(!on)}>
        <span className="toggle-thumb"></span>
      </button>
    </div>
  );
};

const Settings = () => {
  const [showPass, setShowPass] = useState(false);

  return (
    <DashboardLayout>
      <div className="page-header-row mb-6">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your account, notifications and preferences.</p>
        </div>
      </div>

      <div className="settings-layout">
        {/* Left Column */}
        <div className="settings-left-col">
          <SettingsSection title="Notifications">
            <Toggle label="Push Notifications" desc="Receive alerts on your device" defaultOn={true} />
            <Toggle label="Email Notifications" desc="Booking confirmations and updates" defaultOn={true} />
            <Toggle label="SMS Alerts" desc="OTP and critical alerts only" defaultOn={false} />
            <Toggle label="Charging Complete Alert" desc="Notify when vehicle is fully charged" defaultOn={true} />
            <Toggle label="Promotions & Offers" desc="Discounts and DriveMate news" defaultOn={false} />
          </SettingsSection>

          <SettingsSection title="Appearance">
            <div className="settings-toggle-row">
              <div>
                <p className="font-medium text-sm">Theme</p>
                <p className="text-xs text-secondary">Choose your preferred look</p>
              </div>
              <div className="theme-switcher">
                <button className="theme-btn active"><Sun size={14} /> Light</button>
                <button className="theme-btn"><Moon size={14} /> Dark</button>
              </div>
            </div>
            <div className="settings-toggle-row mt-3">
              <div>
                <p className="font-medium text-sm">Language</p>
                <p className="text-xs text-secondary">App display language</p>
              </div>
              <select className="settings-select">
                <option>English</option>
                <option>Hindi</option>
                <option>Kannada</option>
              </select>
            </div>
          </SettingsSection>

          <SettingsSection title="Privacy">
            <Toggle label="Share Location" desc="Allow DriveMate to access location" defaultOn={true} />
            <Toggle label="Share Usage Data" desc="Help us improve the experience" defaultOn={false} />
            <Toggle label="Personalised Recommendations" desc="AI suggestions based on your history" defaultOn={true} />
          </SettingsSection>
        </div>

        {/* Right Column */}
        <div className="settings-right-col">
          <SettingsSection title="Security">
            <div className="form-group mb-4">
              <label className="text-xs font-medium text-secondary block mb-1">Current Password</label>
              <div className="input-with-icon">
                <Lock size={15} className="input-icon-left" />
                <input type={showPass ? 'text' : 'password'} className="auth-input" placeholder="Enter current password" />
                <button onClick={() => setShowPass(!showPass)} className="input-icon-right" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="form-group mb-4">
              <label className="text-xs font-medium text-secondary block mb-1">New Password</label>
              <div className="input-with-icon">
                <Lock size={15} className="input-icon-left" />
                <input type="password" className="auth-input" placeholder="Enter new password" />
              </div>
            </div>
            <div className="form-group mb-4">
              <label className="text-xs font-medium text-secondary block mb-1">Confirm New Password</label>
              <div className="input-with-icon">
                <Lock size={15} className="input-icon-left" />
                <input type="password" className="auth-input" placeholder="Confirm new password" />
              </div>
            </div>
            <button className="auth-btn-primary">Update Password</button>

            <div className="settings-toggle-row mt-5 pt-4 border-t">
              <div>
                <p className="font-medium text-sm flex items-center gap-2"><Smartphone size={14} /> Two-Factor Authentication</p>
                <p className="text-xs text-secondary">Secure your account with 2FA</p>
              </div>
              <button className="btn-primary-sm">Enable 2FA</button>
            </div>
          </SettingsSection>

          <SettingsSection title="Connected Apps">
            {[
              { name: 'Google', desc: 'Signed in via Google', Icon: Globe, connected: true },
              { name: 'Apple', desc: 'Not connected', Icon: Smartphone, connected: false },
            ].map(({ name, desc, Icon, connected }) => (
              <div key={name} className="settings-toggle-row py-3 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className="v-stat-icon bg-gray-light">
                    <Icon size={16} color="var(--color-text-primary)" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{name}</p>
                    <p className="text-xs text-secondary">{desc}</p>
                  </div>
                </div>
                <button className={connected ? 'btn-ghost-sm text-red-500' : 'btn-primary-sm'}>
                  {connected ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            ))}
          </SettingsSection>

          <SettingsSection title="Danger Zone">
            <div className="danger-zone">
              <div>
                <h4 className="font-bold text-sm text-red-500">Delete Account</h4>
                <p className="text-xs text-secondary mt-1">Permanently delete your account and all data. This cannot be undone.</p>
              </div>
              <button className="btn-danger"><Trash2 size={14} /> Delete Account</button>
            </div>
          </SettingsSection>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
