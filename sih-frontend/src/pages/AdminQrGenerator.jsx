// src/pages/AdminQrGenerator.jsx (Final Corrected Code)

import React, { useState } from 'react';
import QRCode from "react-qr-code"; // <-- Nayi library se import kiya

function AdminQrGenerator() {
  const [subject, setSubject] = useState('Computer Networks');
  const [qrToken, setQrToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateQr = async () => {
    // ... (baaki saara code bilkul same rahega)
    setLoading(true);
    setError('');
    setQrToken('');
    const adminToken = localStorage.getItem('studentToken');
    try {
      const response = await fetch('http://localhost:5000/api/attendance/generate-qr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ subject })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to generate QR');
      setQrToken(data.qrToken);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Generate Attendance QR</h1>
      <div className="bg-slate-800 p-8 rounded-lg">
        {/* ... (form wala saara code same rahega) */}
        <div className="mb-6">
          <label htmlFor="subject" className="block text-slate-400 mb-2">Select Subject</label>
          <select id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full p-3 bg-slate-700 rounded-lg">
            <option>Computer Networks</option>
            <option>Database Management</option>
            <option>Operating Systems</option>
            <option>Software Engineering</option>
          </select>
        </div>
        <button onClick={handleGenerateQr} disabled={loading} className="w-full py-3 bg-green-500 text-slate-900 font-bold rounded-lg hover:bg-green-600 disabled:bg-gray-500">
          {loading ? 'Generating...' : 'Generate QR Code (Valid for 10 mins)'}
        </button>

        {error && <p className="text-red-500 text-center mt-4">{error}</p>}
        
        {qrToken && (
          <div className="mt-8 flex flex-col items-center">
            <h2 className="text-2xl mb-4">Scan this QR Code</h2>
            <div className="p-4 bg-white rounded-lg">
              {/* Is component ka use bilkul same hai */}
              <QRCode value={qrToken} size={256} />
            </div>
            <p className="mt-4 text-slate-400">This QR is for "{subject}"</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminQrGenerator;