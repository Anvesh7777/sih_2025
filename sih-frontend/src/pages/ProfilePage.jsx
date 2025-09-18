// src/pages/ProfilePage.jsx

import React, { useState, useEffect } from 'react';

function ProfilePage() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Edit mode ke liye state
  const [isEditing, setIsEditing] = useState(false);

  // Form fields ke liye states
  const [name, setName] = useState('');
  const [branch, setBranch] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('studentToken');
      try {
        const response = await fetch('http://localhost:5000/api/students/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Could not fetch profile');
        const data = await response.json();
        setStudent(data);
        setName(data.name);
        setBranch(data.branch);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage('');
    const token = localStorage.getItem('studentToken');
    try {
      const response = await fetch('http://localhost:5000/api/students/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, branch })
      });
      const updatedData = await response.json();
      if (!response.ok) throw new Error(updatedData.message || 'Failed to update');
      
      setStudent(updatedData);
      setMessage('Profile Updated Successfully!');
      setIsEditing(false); // Edit mode se bahar aa jao
      setTimeout(() => setMessage(''), 3000); // 3 sec baad message hata do

    } catch (err) {
      setMessage(err.message);
    }
  };

  if (loading) return <p>Loading Profile...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">My Profile</h1>
      <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
        <form onSubmit={handleUpdateProfile}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <div>
              <label className="block text-slate-400 mb-1">Full Name</label>
              {isEditing ? (
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 bg-slate-700 rounded"/>
              ) : (
                <p className="text-lg">{student.name}</p>
              )}
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Branch</label>
               {isEditing ? (
                <input type="text" value={branch} onChange={(e) => setBranch(e.target.value)} className="w-full p-2 bg-slate-700 rounded"/>
              ) : (
                <p className="text-lg">{student.branch}</p>
              )}
            </div>
             {/* Non-editable fields */}
            <div>
              <label className="block text-slate-400 mb-1">Email Address</label>
              <p className="text-lg text-slate-500">{student.email}</p>
            </div>
             <div>
              <label className="block text-slate-400 mb-1">Enrollment Number</label>
              <p className="text-lg text-slate-500">{student.enrollmentNumber}</p>
            </div>
          </div>
          
          {isEditing ? (
            <div className="flex gap-4 mt-6">
              <button type="submit" className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded">Save Changes</button>
              <button type="button" onClick={() => setIsEditing(false)} className="bg-slate-600 hover:bg-slate-700 px-4 py-2 rounded">Cancel</button>
            </div>
          ) : (
            <button type="button" onClick={() => setIsEditing(true)} className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded mt-6">Edit Profile</button>
          )}
        </form>
        {message && <p className={`mt-4 ${message.includes('Success') ? 'text-green-400' : 'text-red-400'}`}>{message}</p>}
      </div>
    </div>
  );
}

export default ProfilePage;