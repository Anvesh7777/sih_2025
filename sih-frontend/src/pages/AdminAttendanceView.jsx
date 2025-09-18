import React, { useState } from 'react';

// This is a sub-component to show details for a selected lecture
function LectureDetails({ lecture, token }) {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const fetchAttendanceForLecture = async () => {
    setIsLoading(true);
    setMessage('');
    // This endpoint fetches all attendance records for a given date and subject
    const response = await fetch(`http://localhost:5000/api/attendance/all?date=${lecture.date.split('T')[0]}&subject=${lecture.subject}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    setRecords(data.filter(rec => new Date(rec.createdAt).getTime() > new Date(lecture.createdAt).getTime()));
    setIsLoading(false);
  };
  
  // Fetch records when the component is first shown for a lecture
  React.useEffect(() => {
    fetchAttendanceForLecture();
  }, [lecture]);

  const handleReconcile = async () => {
    setMessage('Marking absentees...');
    try {
        const response = await fetch(`http://localhost:5000/api/attendance/reconcile`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ lectureId: lecture._id })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setMessage(data.message);
        setTimeout(() => fetchAttendanceForLecture(), 2000);
    } catch (err) {
        setMessage(err.message);
    }
  };
  return (
    <div className="mt-6 bg-slate-700/50 p-6 rounded-lg">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold">Attendance for {lecture.subject} <span className="text-base font-normal text-slate-400">({new Date(lecture.createdAt).toLocaleTimeString()})</span></h3>
        <button onClick={handleReconcile} className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg font-semibold">Mark Remaining as Absent</button>
      </div>
      {message && <p className="my-2 text-center text-yellow-300">{message}</p>}
      {isLoading ? <p>Loading records...</p> : (
        <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left">
                <thead className="text-xs text-slate-400 uppercase"><tr><th className="p-2">Name</th><th className="p-2">Status</th></tr></thead>
                <tbody>
                    {records.map(rec => (
                        <tr key={rec._id} className="border-b border-slate-700"><td className="p-2">{rec.student?.name}</td><td className="p-2"><span className={`px-2 py-1 text-xs rounded-full ${rec.status === 'Present' ? 'bg-green-600' : 'bg-red-600'}`}>{rec.status}</span></td></tr>
                    ))}
                    {records.length === 0 && <tr><td colSpan="2" className="p-4 text-center text-slate-500">No students have scanned the QR yet.</td></tr>}
                </tbody>
            </table>
        </div>
      )}
    </div>
  );
}

function AdminAttendanceView() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [lectures, setLectures] = useState([]);
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('studentToken');

  const handleFetchLectures = async () => {
    setLoading(true);
    setMessage('');
    setLectures([]);
    setSelectedLecture(null);
    try {
      const response = await fetch(`http://localhost:5000/api/attendance/lectures?date=${date}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to fetch lectures');
      setLectures(data);
      if (data.length === 0) {
        setMessage('No lectures were generated on this date.');
      }
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">View & Reconcile Attendance</h1>
      <div className="bg-slate-800 p-6 rounded-lg mb-6 flex items-end gap-4">
        <div>
          <label htmlFor="date" className="block text-slate-400 mb-2">Select Date</label>
          <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="p-2 bg-slate-700 rounded-lg text-white"/>
        </div>
        <button onClick={handleFetchLectures} disabled={loading} className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg font-semibold">Find Lectures</button>
      </div>

      {loading && <p>Finding lectures...</p>}
      {message && <p className="text-center my-4">{message}</p>}

      {lectures.length > 0 && (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold">Lectures on {new Date(date).toLocaleDateString()}</h2>
            {lectures.map(lecture => (
                <div key={lecture._id} className="bg-slate-800 p-4 rounded-lg cursor-pointer hover:bg-slate-700" onClick={() => setSelectedLecture(lecture)}>
                   <p className="font-bold">{lecture.subject} <span className="font-normal text-sm text-slate-400">- {new Date(lecture.createdAt).toLocaleTimeString()}</span></p>
                </div>
            ))}
        </div>
      )}

      {selectedLecture && <LectureDetails lecture={selectedLecture} token={token} />}
    </div>
  );
}

export default AdminAttendanceView;