
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Home from './services/pages/Home';
import Chat from './services/pages/Chat';
import ToolRunner from './services/pages/ToolRunner';
import Profile from './services/pages/Profile';
import Settings from './services/pages/Settings';
import Legal from './services/pages/Legal';
import FAQ from './services/pages/FAQ';
import Pricing from './services/pages/Pricing';
import AllTools from './services/pages/AllTools';
import PrimeSuite from './services/pages/PrimeSuite';
import Login from './services/pages/Login';
import Signup from './services/pages/Signup';
import ForgotPassword from './services/pages/ForgotPassword';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';

const AppBehavior = () => {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <AppBehavior />
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            
            {/* Partially Public / Home */}
            <Route path="/" element={<Home />} />
            <Route path="/tools" element={<AllTools />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/pricing" element={<Pricing />} />

            {/* Protected Routes */}
            <Route path="/chat" element={
              <ProtectedRoute><Chat /></ProtectedRoute>
            } />
            <Route path="/tool/:toolId" element={
              <ProtectedRoute><ToolRunner /></ProtectedRoute>
            } />
            <Route path="/prime-suite" element={
              <ProtectedRoute><PrimeSuite /></ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute><Profile /></ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute><Settings /></ProtectedRoute>
            } />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
};
export default App;
