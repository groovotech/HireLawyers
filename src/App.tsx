import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate } from
'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { BrowseLawyers } from './pages/BrowseLawyers';
import { LawyerProfilePage } from './pages/LawyerProfilePage';
import { LawyerDashboard } from './pages/LawyerDashboard';
import { ClientDashboard } from './pages/ClientDashboard';
// ScrollToTop component to handle scroll restoration
function ScrollToTop() {
  const { pathname } = React.useLocation =
  require('react-router-dom').useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/lawyers" element={<BrowseLawyers />} />
        <Route path="/lawyers/:id" element={<LawyerProfilePage />} />
        <Route path="/dashboard/lawyer" element={<LawyerDashboard />} />
        <Route path="/dashboard/client" element={<ClientDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>);

}