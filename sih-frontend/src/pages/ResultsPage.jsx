import React, { useState, useEffect } from 'react';

function ResultsPage() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('studentToken');

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/results/my-results', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch results');
        const data = await response.json();
        setResults(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (token) {
      fetchResults();
    }
  }, [token]);

  if (loading) return <p className="text-center">Loading results...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">My Academic Results</h1>
      {results.length === 0 ? (
        <p className="text-slate-400">No results have been uploaded yet.</p>
      ) : (
        <div className="space-y-8">
          {results.map(result => (
            <div key={result._id} className="bg-slate-800 p-6 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-green-400">Semester {result.semester}</h2>
                <p className="text-xl font-semibold">SGPA: <span className="text-white">{result.sgpa}</span></p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-700"><tr><th className="p-3">Code</th><th className="p-3">Subject Name</th><th className="p-3">Credits</th><th className="p-3">Grade</th></tr></thead>
                  <tbody>
                    {result.subjects.map(subject => (
                      <tr key={subject.subjectCode} className="border-b border-slate-700">
                        <td className="p-3">{subject.subjectCode}</td>
                        <td className="p-3">{subject.subjectName}</td>
                        <td className="p-3">{subject.credits}</td>
                        <td className="p-3 font-bold">{subject.grade}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResultsPage;