import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Chatbot from '../components/Chatbot';

function DashboardLayout() {
  const [student, setStudent] = useState(null);
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('studentToken');
      if (!token) return;
      try {
        const response = await fetch('http://localhost:5000/api/students/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setStudent(data);
        }
      } catch (error) { console.error("Failed to fetch profile for header:", error); }
    };
    fetchProfile();
  }, []);

  return (
    <div className="flex bg-slate-900 text-white min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Header studentName={student?.name} />
        <div className="mt-4">
          <Outlet />
        </div>
      </main>
      <Chatbot />
    </div>
  );
}
export default DashboardLayout;