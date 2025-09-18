// src/pages/MarkAttendance.jsx

import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useNavigate } from 'react-router-dom';

function MarkAttendance() {
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Scanner ko initialize karne ke liye function
    function onScanSuccess(decodedText, decodedResult) {
      // Jab QR code successfully scan ho jaye, toh yeh function chalta hai
      // decodedText mein hamara qrToken hoga
      
      // Scanner ko stop kar do
      html5QrcodeScanner.clear();
      
      // Backend ko token bhejkar attendance mark karo
      markAttendanceInBackend(decodedText);
    }
    
    // Scanner ko config karo
    const html5QrcodeScanner = new Html5QrcodeScanner(
      "qr-reader", // Yeh uss div ki ID hai jahan scanner dikhega
      { fps: 10, qrbox: { width: 250, height: 250 } }, // Frames per second & scanning box size
      false
    );
    
    // Scanner ko render karo
    html5QrcodeScanner.render(onScanSuccess, (error) => {
      // Error handle karne ke liye (hum isko ignore kar sakte hain)
    });

    // Cleanup function: Jab user is page se hatega, toh camera band ho jayega
    return () => {
      // Check if scanner is still running before clearing
      if (html5QrcodeScanner && html5QrcodeScanner.getState() === 2) { // 2 means SCANNING
          html5QrcodeScanner.clear().catch(err => console.error("Scanner cleanup failed", err));
      }
    };
  }, []);

  const markAttendanceInBackend = async (qrToken) => {
    setMessage('Processing...');
    const studentToken = localStorage.getItem('studentToken');
    try {
      const response = await fetch('http://localhost:5000/api/attendance/mark', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${studentToken}`
        },
        body: JSON.stringify({ qrToken })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setMessage(data.message);
      setIsSuccess(true);
      setTimeout(() => navigate('/dashboard/attendance'), 2000); // 2 sec baad attendance page par bhej do

    } catch (err) {
      setMessage(err.message || 'An error occurred.');
      setIsSuccess(false);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Mark Your Attendance</h1>
      <div className="bg-slate-800 p-8 rounded-lg max-w-lg mx-auto">
        <div id="qr-reader" style={{ width: '100%' }}></div>
        {message && (
          <p className={`text-center mt-4 text-xl ${isSuccess ? 'text-green-400' : 'text-red-400'}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default MarkAttendance;