import React, { useState } from 'react';

// 'onToggleView' prop parent (App.jsx) se aayega form badalne ke liye
function Register({ onToggleView }) {
  // Register form ke liye zaroori states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enrollmentNumber, setEnrollmentNumber] = useState('');
  const [branch, setBranch] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const studentData = { name, email, enrollmentNumber, branch, password };

    try {
      const response = await fetch('http://localhost:5000/api/students/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage('Registration Successful! Please log in.');
        // 2 second baad login form par wapas bhej do
        setTimeout(() => {
          onToggleView();
        }, 2000);
      } else {
        setMessage(result.message || 'Registration failed.');
      }
    } catch (error) {
      setMessage('Cannot connect to the server.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-900 text-white p-4">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-700">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Create Account</h1>
          <p className="text-slate-400">Join the Student Success Hub.</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          {/* All Input Fields */}
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Student Email</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="enrollmentNumber" className="block text-sm font-medium text-slate-400 mb-2">Enrollment Number</label>
            <input type="text" id="enrollmentNumber" value={enrollmentNumber} onChange={(e) => setEnrollmentNumber(e.target.value)} className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required />
          </div>
           <div className="mb-4">
            <label htmlFor="branch" className="block text-sm font-medium text-slate-400 mb-2">Branch</label>
            <input type="text" id="branch" value={branch} onChange={(e) => setBranch(e.target.value)} className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-slate-400 mb-2">Password</label>
            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required />
          </div>
          
          <button type="submit" className="w-full py-3 bg-green-500 text-slate-900 font-bold rounded-lg hover:bg-green-600 transition">Sign Up</button>
          
          {message && <div className={`text-center mt-4 text-sm ${message.includes('Successful') ? 'text-green-400' : 'text-red-400'}`}>{message}</div>}
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          Already have an account?{' '}
          <a href="#" onClick={(e) => { e.preventDefault(); onToggleView(); }} className="font-medium text-green-400 hover:underline">
            Log In
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;