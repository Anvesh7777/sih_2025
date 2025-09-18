import React, { useState, useEffect } from 'react';

// Category ke hisaab se color dene ke liye ek helper function
const getCategoryBadgeColor = (category) => {
  switch (category) {
    case 'Scholarship':
      return 'bg-yellow-500 text-yellow-900';
    case 'Exam':
      return 'bg-red-500 text-red-100';
    case 'Event':
      return 'bg-blue-500 text-blue-100';
    default:
      return 'bg-gray-500 text-gray-100';
  }
};

function NoticeBoard() {
  // Notices ko store karne ke liye state
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/notices');
        if (!response.ok) {
          throw new Error('Failed to fetch notices.');
        }
        const data = await response.json();
        setNotices(data); // Fetched data ko state mein save kiya
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []); // [] ka matlab hai ki yeh effect sirf ek baar chalega

  if (loading) {
    return <p className="text-center">Loading notices...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">Error: {error}</p>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Notice Board</h1>
      
      {/* Agar koi notice nahi hai toh message dikhao */}
      {notices.length === 0 ? (
        <div className="bg-slate-800 p-6 rounded-lg text-center">
          <p className="text-slate-400">No notices available at the moment.</p>
        </div>
      ) : (
        // Agar notices hain, toh unhe map karke cards mein dikhao
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notices.map((notice) => (
            <div key={notice._id} className="bg-slate-800 p-6 rounded-lg shadow-lg flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-bold text-white">{notice.title}</h2>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getCategoryBadgeColor(notice.category)}`}>
                  {notice.category}
                </span>
              </div>
              <p className="text-slate-300 mb-4 flex-grow">{notice.content}</p>
              <div className="text-xs text-slate-500 mt-auto text-right">
                <p>Posted by: {notice.author}</p>
                {/* Date ko aache format mein dikhane ke liye */}
                <p>Date: {new Date(notice.createdAt).toLocaleDateString('en-IN')}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NoticeBoard;