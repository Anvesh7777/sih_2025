// src/components/AdminRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; // jwt-decode ko import karo

function AdminRoute({ children }) {
  const token = localStorage.getItem('studentToken');

  if (!token) {
    return <Navigate to="/" />; // Agar token hi nahi hai, toh login par bhejo
  }

  try {
    const decodedToken = jwtDecode(token); // Token ko decode karo
    if (decodedToken.role !== 'admin') {
      // Agar role 'admin' nahi hai, toh student ke dashboard par bhej do
      return <Navigate to="/dashboard" />;
    }
  } catch (error) {
    // Agar token galat hai
    return <Navigate to="/" />;
  }

  // Agar user admin hai, toh page dikha do
  return children;
}
export default AdminRoute;