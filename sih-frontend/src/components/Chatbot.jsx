import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! How can I assist you with your academic questions today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatboxRef = useRef(null);
  const token = localStorage.getItem('studentToken');
  const navigate = useNavigate();

  // Automatically scroll to the latest message
  useEffect(() => {
    if (chatboxRef.current) {
      chatboxRef.current.scrollTop = chatboxRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = { sender: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chatbot/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ message: userMessage.text })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "An error occurred.");
      }
      const botMessage = { sender: 'bot', text: data.reply };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = { sender: 'bot', text: `Sorry, I'm having trouble connecting. Please try again later.` };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 h-[28rem] bg-slate-800 border border-slate-700 rounded-xl shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-3 bg-slate-700 rounded-t-xl text-center font-bold text-white">
            AI Counseling Bot
          </div>

          {/* Message Display Area */}
          <div ref={chatboxRef} className="flex-1 p-4 overflow-y-auto">
            {messages.map((msg, index) => (
              <div key={index} className={`flex mb-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`py-2 px-4 rounded-2xl max-w-[80%] ${msg.sender === 'user' ? 'bg-green-600 text-white rounded-br-none' : 'bg-slate-600 text-white rounded-bl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start">
                <div className="py-2 px-4 rounded-2xl bg-slate-600 text-white rounded-bl-none">
                  <span className="animate-pulse">...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-700 flex">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask something..."
              className="flex-1 p-2 bg-slate-700 border border-slate-600 rounded-l-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button type="submit" className="px-4 bg-green-500 text-slate-900 font-bold rounded-r-lg hover:bg-green-600">Send</button>
          </form>
        </div>
      )}

      {/* Floating Chat Button */}
      <button onClick={() => setIsOpen(!isOpen)} className="w-16 h-16 bg-green-500 rounded-full shadow-lg flex items-center justify-center text-slate-900 hover:bg-green-600 transition-transform transform hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 5.523-4.477 10-10 10S1 17.523 1 12 5.477 2 11 2s10 4.477 10 10z" /></svg>
      </button>
    </div>
  );
}

export default Chatbot;