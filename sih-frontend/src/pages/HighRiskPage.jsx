// src/pages/HighRiskPage.jsx
import React, { useState, useEffect } from 'react';

function HighRiskPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('studentToken');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/students/high-risk', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (response.ok) {
          setStudents(data);
        } else {
          throw new Error(data.message);
        }
      } catch (err) {
        setMessage(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, [token]);

  const handleSendEmail = async (studentId) => {
    setMessage(`Sending email to student ${studentId}...`);
    try {
        const response = await fetch(`http://localhost:5000/api/students/${studentId}/send-risk-alert`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setMessage(data.message);
        setTimeout(() => setMessage(''), 3000); // Clear message after 3 seconds
    } catch (err) {
        setMessage(err.message);
    }
  };

  if (loading) return <p>Loading high-risk students...</p>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">High-Risk Student Alerts</h1>
      <p className="mb-6 text-slate-400">This is a simulated list of students identified as high-risk. Click the button to send them a pre-defined, supportive email.</p>
      {message && <p className="text-center my-4 bg-slate-800 p-3 rounded-lg">{message}</p>}
      <div className="bg-slate-800 rounded-lg shadow-lg">
        <table className="w-full text-left">
          <thead className="bg-slate-700"><tr><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Action</th></tr></thead>
          <tbody>
            {students.map(student => (
              <tr key={student._id} className="border-b border-slate-700">
                <td className="p-4">{student.name}</td>
                <td className="p-4">{student.email}</td>
                <td className="p-4">
                  <button onClick={() => handleSendEmail(student._id)} className="bg-yellow-500 hover:bg-yellow-600 text-yellow-900 font-bold px-4 py-2 rounded-lg">
                    Send Support Email
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default HighRiskPage;