import React, { useState, useEffect } from 'react';

function ELibrary() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('studentToken');

  useEffect(() => {
    const fetchResources = async () => {
      if (!token) {
        setLoading(false);
        setError("You must be logged in to view resources.");
        return;
      }
      try {
        const response = await fetch('http://localhost:5000/api/resources', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) {
          throw new Error('Failed to fetch resources.');
        }
        const data = await response.json();
        setResources(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, [token]);

  if (loading) return <p className="text-center">Loading E-Library resources...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">E-Library</h1>
      {resources.length === 0 ? (
        <p className="text-slate-400">No resources have been uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {resources.map(resource => (
            <div key={resource._id} className="bg-slate-800 rounded-lg shadow-lg overflow-hidden flex flex-col">
              <img 
                src={resource.thumbnailPath || 'https://via.placeholder.com/400x300.png?text=No+Image'} 
                alt={resource.title} 
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <span className="text-xs font-semibold bg-green-500/20 text-green-300 px-2 py-1 rounded-full self-start mb-2">{resource.subject}</span>
                <h3 className="text-lg font-bold text-white mb-2 flex-grow">{resource.title}</h3>
                <p className="text-sm text-slate-400 mb-4">{resource.category}</p>
                <a 
                  href={resource.filePath || resource.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full mt-auto text-center block bg-green-500 text-slate-900 font-semibold py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                  View Resource
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ELibrary;