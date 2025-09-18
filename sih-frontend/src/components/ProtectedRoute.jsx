// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('studentToken');

  if (!token) {
    // Agar token nahi hai, toh user ko login page par wapas bhej do
    return <Navigate to="/" />;
  }

  // Agar token hai, toh jo page request kiya tha, woh dikha do
  return children;
}
export default ProtectedRoute;