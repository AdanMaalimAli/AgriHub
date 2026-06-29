import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user } = useAuth();

  // 1. If no valid session exists at all, throw them out to the authenticate screen
  if (!user) {
    return <Navigate to="/register" replace />;
  }

  // 2. If a session exists but the roles don't match up, redirect them to their correct dashboard
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'buyer' ? '/buyer' : '/seller'} replace />;
  }

  // 3. Authenticated and role verified — load the requested dashboard page layout
  return children;
};

export default ProtectedRoute;