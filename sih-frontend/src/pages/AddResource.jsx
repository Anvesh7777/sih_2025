import React, { useState } from 'react';

function AddResource() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'E-Book',
    subject: '',
    link: ''
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('studentToken');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Uploading...');
    setLoading(true);
    
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('subject', formData.subject);
    data.append('link', formData.link);
    if (thumbnail) data.append('thumbnail', thumbnail);
    if (file) data.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/api/resources/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: data,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      setMessage('Resource uploaded successfully!');
      e.target.reset(); // Reset form
      setFormData({ title: '', description: '', category: 'E-Book', subject: '', link: '' });
    } catch (err) {
      setMessage(err.message || 'Upload failed.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Add New Resource</h1>
      <form onSubmit={handleSubmit} className="bg-slate-800 p-8 rounded-lg space-y-4">
        
        <div>
          <label htmlFor="title" className="block text-slate-400 mb-2">Title</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full p-2 bg-slate-700 rounded-lg" required />
        </div>
        
        <div>
          <label htmlFor="description" className="block text-slate-400 mb-2">Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} className="w-full p-2 bg-slate-700 rounded-lg" required rows="3"></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label htmlFor="category" className="block text-slate-400 mb-2">Category</label>
                <select name="category" value={formData.category} onChange={handleChange} className="w-full p-2 bg-slate-700 rounded-lg">
                    <option>E-Book</option>
                    <option>Notes</option>
                    <option>Video</option>
                </select>
            </div>
            <div>
                <label htmlFor="subject" className="block text-slate-400 mb-2">Subject</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} className="w-full p-2 bg-slate-700 rounded-lg" required />
            </div>
        </div>

        <div>
            <label htmlFor="thumbnail" className="block text-slate-400 mb-2">Thumbnail Image (JPG, PNG)</label>
            <input type="file" name="thumbnail" onChange={(e) => setThumbnail(e.target.files[0])} className="w-full text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-700 file:text-white hover:file:bg-slate-600" />
        </div>
        
        <div>
            <label htmlFor="file" className="block text-slate-400 mb-2">Resource File (PDF) or Video Link</label>
            <input type="file" name="file" onChange={(e) => setFile(e.target.files[0])} className="w-full text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-700 file:text-white hover:file:bg-slate-600" />
            <p className="text-center text-slate-500 my-2">OR</p>
            <input type="text" name="link" placeholder="Enter video URL (e.g., YouTube)" value={formData.link} onChange={handleChange} className="w-full p-2 bg-slate-700 rounded-lg" />
        </div>
        
        <button type="submit" disabled={loading} className="w-full py-3 bg-green-500 text-slate-900 font-bold rounded-lg hover:bg-green-600 disabled:bg-gray-500">
            {loading ? 'Uploading...' : 'Upload Resource'}
        </button>

        {message && <p className="text-center mt-4">{message}</p>}
      </form>
    </div>
  );
}
export default AddResource;