import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public pages
import LandingPage from './pages/LandingPage';
import FindChargers from './pages/FindChargers';
import ChargerDetails from './pages/ChargerDetails';
import BookingFlow from './pages/BookingFlow';

// Auth pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

// User dashboard pages (have their own sidebar layout)
import Dashboard from './pages/Dashboard';
import AiAssistant from './pages/AiAssistant';
import BookingHistory from './pages/BookingHistory';
import NearbyPlaces from './pages/NearbyPlaces';
import MyVehicle from './pages/MyVehicle';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Admin / Owner pages
import OwnerDashboard from './pages/OwnerDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Pages that have their OWN sidebar — hide global Navbar & Footer
const DASHBOARD_ROUTES = [
  '/dashboard', '/ai-assistant', '/booking-history',
  '/nearby-places', '/my-vehicle', '/profile', '/settings',
  '/owner-dashboard', '/admin-dashboard',
];

function AppContent() {
  const location = useLocation();
  const isDashboardPage = DASHBOARD_ROUTES.includes(location.pathname);

  return (
    <div className="app-container">
      {!isDashboardPage && <Navbar />}
      <main>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/find-chargers" element={<FindChargers />} />
          <Route path="/charger/:id" element={<ChargerDetails />} />
          <Route path="/booking/:id" element={<BookingFlow />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* User Dashboard — own sidebar layout */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ai-assistant" element={<AiAssistant />} />
          <Route path="/booking-history" element={<BookingHistory />} />
          <Route path="/nearby-places" element={<NearbyPlaces />} />
          <Route path="/my-vehicle" element={<MyVehicle />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

          {/* Admin / Owner */}
          <Route path="/owner-dashboard" element={<OwnerDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </main>
      {!isDashboardPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
