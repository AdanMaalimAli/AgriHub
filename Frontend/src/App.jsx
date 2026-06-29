import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Homepage from './pages/Homepage';
import RegisterPage from './pages/RegisterPage';
import BuyerPage from './pages/BuyerPage';
import SellerPage from './pages/SellerPage';

// Inline Route Interceptor Component to verify platform session clearance levels
const ProtectedRoute = ({ children, allowedRole }) => {
  const { user } = useAuth();

  // 1. If no valid session exists, bounce traffic straight back to authentication gateway
  if (!user) {
    return <Navigate to="/register" replace />;
  }

  // 2. Prevent active buyers from peeking into seller pages and vice versa
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'buyer' ? '/buyer' : '/seller'} replace />;
  }

  // 3. Authorization cleared — proceed to mount dashboard canvas elements
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Core Landing Pages */}
          <Route path="/" element={<Homepage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Encapsulated Secure Sourcing Floor */}
          <Route 
            path="/buyer" 
            element={
              <ProtectedRoute allowedRole="buyer">
                <BuyerPage />
              </ProtectedRoute>
            } 
          />
          
          {/* Encapsulated Secure Commercial Console */}
          <Route 
            path="/seller" 
            element={
              <ProtectedRoute allowedRole="seller">
                <SellerPage />
              </ProtectedRoute>
            } 
          />

          {/* Fallback Catch-All Route Restructuring Router Interceptor */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;