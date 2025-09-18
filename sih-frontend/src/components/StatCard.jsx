// src/components/StatCard.jsx

import React from 'react';

// Yeh component props lega (title, value, icon) aur ek card display karega
function StatCard({ title, value, icon, colorClass }) {
  return (
    <div className={`bg-slate-800 p-6 rounded-xl shadow-lg border-l-4 ${colorClass}`}>
      <div className="flex items-center">
        <div className="text-3xl mr-4">{icon}</div>
        <div>
          <p className="text-slate-400 text-sm font-medium uppercase">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default StatCard;