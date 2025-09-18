import React, { useState, useEffect, useMemo } from 'react';

const getProgressBarColor = (percentage) => {
  if (percentage < 75) return 'bg-red-500';
  if (percentage < 90) return 'bg-yellow-500';
  return 'bg-green-500';
};

function AttendancePage() {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAttendance = async () => {
      const token = localStorage.getItem('studentToken');
      try {
        const response = await fetch('http://localhost:5000/api/attendance/my-attendance', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Could not fetch attendance records.');
        const data = await response.json();
        setAttendanceRecords(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  const subjectWiseAttendance = useMemo(() => {
    // --- YAHAN CHANGE HUA HAI ---
    if (attendanceRecords.length === 0) return []; // Ab khaali array return hoga

    const groupedBySubject = attendanceRecords.reduce((acc, record) => {
      const subject = record.subject;
      if (!acc[subject]) {
        acc[subject] = [];
      }
      acc[subject].push(record);
      return acc;
    }, {});

    const summary = Object.entries(groupedBySubject).map(([subject, records]) => {
      const totalClasses = records.length;
      const attendedClasses = records.filter(r => r.status === 'Present').length;
      const percentage = totalClasses > 0 ? (attendedClasses / totalClasses) * 100 : 0;
      return { subject, totalClasses, attendedClasses, percentage };
    });

    return summary;
  }, [attendanceRecords]);

  if (loading) return <p className="text-center">Loading Attendance Records...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Attendance Summary</h1>
      
      {subjectWiseAttendance.length === 0 ? (
        <div className="bg-slate-800 p-6 rounded-lg text-center">
          <p className="text-slate-400">No attendance records found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjectWiseAttendance.map(item => (
            <div key={item.subject} className="bg-slate-800 p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-white mb-4">{item.subject}</h2>
              <div className="mb-2">
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Progress</span>
                  <span className="font-semibold">{item.percentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full ${getProgressBarColor(item.percentage)}`} 
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
              <p className="text-sm text-slate-400 mt-4">
                Attended: <span className="font-bold text-white">{item.attendedClasses}</span> out of <span className="font-bold text-white">{item.totalClasses}</span> classes.
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AttendancePage;