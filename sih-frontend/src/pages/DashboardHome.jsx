import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard'; // Reusable component for displaying stats

function DashboardHome() {
  // State for storing data fetched from the backend
  const [student, setStudent] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('studentToken');
      if (!token) {
        setLoading(false);
        setError('Authentication token not found. Please log in again.');
        return;
      }
      
      try {
        // Fetch student profile and attendance records simultaneously for efficiency
        const [profileRes, attendanceRes] = await Promise.all([
          fetch('http://localhost:5000/api/students/profile', {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          fetch('http://localhost:5000/api/attendance/my-attendance', {
            headers: { 'Authorization': `Bearer ${token}` }
          })
        ]);

        if (!profileRes.ok || !attendanceRes.ok) {
          throw new Error('Failed to fetch required dashboard data.');
        }

        const profileData = await profileRes.json();
        const attendanceData = await attendanceRes.json();

        setStudent(profileData);
        setAttendance(attendanceData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // The empty dependency array [] ensures this effect runs only once

  // Calculate attendance percentage from the fetched records
  const attendancePercentage = useMemo(() => {
    if (attendance.length === 0) return 'N/A'; // Handle case with no records
    const presentCount = attendance.filter(record => record.status === 'Present').length;
    const percentage = (presentCount / attendance.length) * 100;
    return `${percentage.toFixed(1)}%`;
  }, [attendance]);


  if (loading) {
    return <div className="text-center text-xl">Loading Dashboard...</div>;
  }

  if (error) {
    return <div className="text-center text-xl text-red-500">Error: {error}</div>;
  }

  return (
    <div>
      {/* Welcome Header */}
      <h1 className="text-4xl font-bold mb-8">
        Welcome back, {student ? student.name.split(' ')[0] : 'Student'}!
      </h1>
      
      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <StatCard 
          title="Overall Attendance"
          value={attendancePercentage}
          icon="✅"
          colorClass="border-green-500"
        />
        <StatCard 
          title="Overall CGPA"
          value="8.5" // Placeholder data
          icon="🎓"
          colorClass="border-blue-500"
        />
        <StatCard 
          title="Dropout Risk Score"
          value="15%" // Placeholder data
          icon="⚠️"
          colorClass="border-yellow-500"
        />
      </div>

      {/* Call to Action for Scanning QR */}
      <div className="mt-10 text-center bg-slate-800 p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Ready for your next class?</h2>
        <p className="text-slate-400 mb-6">Click the button below to open the scanner and mark your attendance.</p>
        <Link 
          to="/dashboard/mark-attendance"
          className="bg-green-500 text-slate-900 font-bold text-xl px-8 py-4 rounded-lg hover:bg-green-600 transition-transform transform hover:-translate-y-1 inline-block"
        >
          Scan Attendance QR
        </Link>
      </div>
    </div>
  );
}

export default DashboardHome;