import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import Layout from './components/Layout';
import DashboardLayout from './components/DashboardLayout';

// Client Pages
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import BookingsPage from './pages/BookingsPage';
import ProfilePage from './pages/ProfilePage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import NearbyProvidersPage from './pages/NearbyProvidersPage';
import ImageAnalysisPage from './pages/ImageAnalysisPage';
import RecommendationsPage from './pages/RecommendationsPage';
import ChatPage from './pages/ChatPage';
import CheckoutPage from './pages/CheckoutPage';
import SalonDecorationPage from './pages/SalonDecorationPage';

// Provider Pages
import ProviderLoginPage from './pages/provider/LoginPage';
import DashboardPage from './pages/provider/DashboardPage';
import MyServicesPage from './pages/provider/MyServicesPage';
import IncomingBookingsPage from './pages/provider/IncomingBookingsPage';
import BookingDetailPage from './pages/provider/BookingDetailPage';
import ProviderProfilePage from './pages/provider/ProfilePage';
import RegisterPage from './pages/provider/RegisterPage';

f
        {/* Protected Provider Routes */}
        <Route path="/provider" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/provider/dashboard" replace />} />
          <Route path="dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="services" element={<ProtectedRoute><MyServicesPage /></ProtectedRoute>} />
          <Route path="bookings" element={<ProtectedRoute><IncomingBookingsPage /></ProtectedRoute>} />
          <Route path="bookings/:id" element={<ProtectedRoute><BookingDetailPage /></ProtectedRoute>} />
          <Route path="profile" element={<ProtectedRoute><ProviderProfilePage /></ProtectedRoute>} />
        </Route>

        {/* New provider routes */}
        <Route path="/provider/login" element={<ProviderLoginPage />} />
        <Route path="/provider/register" element={<RegisterPage />} />

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;