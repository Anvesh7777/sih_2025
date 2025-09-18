import React, { useState } from 'react';

function Login({ onToggleView }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await fetch('http://localhost:5000/api/students/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      if (response.ok) {
        setMessage('Login Successful! Redirecting...');
        localStorage.setItem('studentToken', result.token);
        setTimeout(() => { window.location.href = '/dashboard'; }, 1000);
      } else {
        setMessage(result.message || 'Login failed.');
      }
    } catch (error) {
      setMessage('Cannot connect to the server.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-900 text-white p-4">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-700">
        <div className="text-center mb-8"><h1 className="text-3xl font-bold">Welcome Back!</h1><p className="text-slate-400">Log in to continue.</p></div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4"><label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Student Email</label><input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required /></div>
          <div className="mb-6"><label htmlFor="password" className="block text-sm font-medium text-slate-400 mb-2">Password</label><input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500" required /></div>
          <button type="submit" className="w-full py-3 bg-green-500 text-slate-900 font-bold rounded-lg hover:bg-green-600 transition">Log In</button>
          {message && <div className={`text-center mt-4 text-sm ${message.includes('Successful') ? 'text-green-400' : 'text-red-400'}`}>{message}</div>}
        </form>
        <p className="text-center text-sm text-slate-400 mt-6">Don't have an account?{' '}<a href="#" onClick={(e) => { e.preventDefault(); onToggleView(); }} className="font-medium text-green-400 hover:underline">Sign Up</a></p>
      </div>
    </div>
  );
}
export default Login;