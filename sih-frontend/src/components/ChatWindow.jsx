import React, { useState, useEffect, useRef } from 'react';

function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am Sahay, your personal counseling assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { sender: 'user', text: input };
    const currentHistory = messages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
    }));

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const token = localStorage.getItem('studentToken');
      const response = await fetch('http://localhost:5000/api/chatbot/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ message: input, history: currentHistory })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to get response.');

      const botMessage = { sender: 'bot', text: data.response };
      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      const errorMessage = { sender: 'bot', text: "Sorry, I'm having trouble connecting. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-28 right-8 bg-slate-800 w-96 h-[60vh] rounded-2xl shadow-2xl border border-slate-700 flex flex-col z-50">
      <div className="flex justify-between items-center p-4 bg-slate-700 rounded-t-2xl">
        <h2 className="text-lg font-bold text-white">Counseling Bot</h2>
        <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl font-bold">&times;</button>
      </div>
      <div className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-4 flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`inline-block rounded-lg p-3 max-w-xs ${msg.sender === 'user' ? 'bg-green-600 text-white' : 'bg-slate-700 text-slate-200'}`}>
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="p-4 bg-slate-700 rounded-b-2xl">
        <div className="flex">
          <input
            type="text"
            placeholder={isLoading ? "Bot is typing..." : "Type your message..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            className="flex-1 p-2 bg-slate-600 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
          />
          <button type="submit" disabled={isLoading} className="bg-green-500 text-slate-900 px-4 rounded-r-lg font-bold hover:bg-green-600 disabled:bg-gray-500">Send</button>
        </div>
      </form>
    </div>
  );
}

export default ChatWindow;