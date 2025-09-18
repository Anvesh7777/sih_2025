import React from 'react';
import { NavLink } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function Sidebar() {
  let isAdmin = false;
  const token = localStorage.getItem('studentToken');
  if (token) {
    try { const decodedToken = jwtDecode(token); isAdmin = decodedToken.role === 'admin'; } catch (error) { console.error("Invalid token:", error); }
  }
  const navLinkClasses = ({ isActive }) => isActive ? 'flex items-center p-3 text-white bg-green-500 rounded-lg' : 'flex items-center p-3 text-slate-300 hover:bg-slate-700/50 rounded-lg';
  const handleLogout = () => { localStorage.removeItem('studentToken'); window.location.href = '/'; };
  
  return (
    <div className="w-64 bg-slate-800 h-screen p-5 flex flex-col">
      <div className="mb-10"><h1 className="text-2xl font-bold">SIH Dashboard</h1></div>
      <nav className="flex flex-col space-y-3 flex-grow">
        {isAdmin && (
           <>
             <NavLink to="/admin/generate-qr" className={navLinkClasses}><span className="mr-3">🔑</span> Generate QR</NavLink>
             <NavLink to="/admin/view-attendance" className={navLinkClasses}><span className="mr-3">👀</span> View Attendance</NavLink>
            <NavLink to="/admin/risk-alerts" className={navLinkClasses}><span className="mr-3">🔔</span> Risk Alerts</NavLink>
            <NavLink to="/admin/add-resource" className={navLinkClasses}>
  <span className="mr-3 text-lg">➕</span> Add Resource
</NavLink>
           </>
        )}
        <NavLink to="/dashboard" end className={navLinkClasses}><span className="mr-3">📊</span> Dashboard</NavLink>
        <NavLink to="/dashboard/notice-board" className={navLinkClasses}><span className="mr-3">📋</span> Notice Board</NavLink>
        <NavLink to="/dashboard/e-library" className={navLinkClasses}><span className="mr-3">📚</span> E-Library</NavLink>
        <NavLink to="/dashboard/attendance" className={navLinkClasses}><span className="mr-3">✅</span> My Attendance</NavLink>
        <NavLink to="/dashboard/results" className={navLinkClasses}><span className="mr-3">📜</span> My Results</NavLink> {/* New Link */}
        <NavLink to="/dashboard/profile" className={navLinkClasses}><span className="mr-3">👤</span> My Profile</NavLink>
      </nav>
      <div className="mt-auto"><button onClick={handleLogout} className="w-full text-left p-3 text-red-400 hover:bg-red-900/50 rounded-lg flex items-center"><span className="mr-3">🚪</span> Logout</button></div>
    </div>
  );
}
export default Sidebar;