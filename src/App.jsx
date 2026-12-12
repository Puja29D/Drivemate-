import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RequireAuth from './components/RequireAuth';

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

function usesDashboardChrome(pathname, isAuthenticated) {
  if (!isAuthenticated) return false;
  return (
    DASHBOARD_ROUTES.includes(pathname) ||
    pathname === '/find-chargers' ||
    pathname.startsWith('/charger/') ||
    pathname.startsWith('/booking/')
  );
}

function AppContent() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const isDashboardPage = usesDashboardChrome(location.pathname, isAuthenticated);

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

          {/* User Dashboard — protected, own sidebar layout when signed in */}
          <Route
            path="/dashboard"
            element={
              <RequireAuth
                title="Sign in to open your Dashboard"
                description="View your vehicle battery status, upcoming bookings, and personalized charging insights."
              >
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/ai-assistant"
            element={
              <RequireAuth
                title="Sign in to use DriveMate AI Assistant"
                description="Ask DriveMate AI for fast chargers, route planning, and live vehicle recommendations once you are signed in."
              >
                <AiAssistant />
              </RequireAuth>
            }
          />
          <Route
            path="/booking-history"
            element={
              <RequireAuth
                title="Sign in to view Booking History"
                description="Access your past and upcoming EV charging sessions."
              >
                <BookingHistory />
              </RequireAuth>
            }
          />
          <Route
            path="/nearby-places"
            element={
              <RequireAuth
                title="Sign in to explore Nearby Places"
                description="Discover amenities and dining near your charging stations."
              >
                <NearbyPlaces />
              </RequireAuth>
            }
          />
          <Route
            path="/my-vehicle"
            element={
              <RequireAuth
                title="Sign in to manage My Vehicle"
                description="View and update your EV profile, battery capacity, and connector preferences."
              >
                <MyVehicle />
              </RequireAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireAuth
                title="Sign in to view your Profile"
                description="Manage your DriveMate AI account details and preferences."
              >
                <Profile />
              </RequireAuth>
            }
          />
          <Route
            path="/settings"
            element={
              <RequireAuth
                title="Sign in to open Settings"
                description="Configure notifications, privacy, and security options."
              >
                <Settings />
              </RequireAuth>
            }
          />

          {/* Admin / Owner */}
          <Route
            path="/owner-dashboard"
            element={
              <RequireAuth title="Sign in to access Owner Dashboard">
                <OwnerDashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              <RequireAuth title="Sign in to access Admin Dashboard">
                <AdminDashboard />
              </RequireAuth>
            }
          />
        </Routes>
      </main>
      {!isDashboardPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
