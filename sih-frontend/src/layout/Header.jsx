import React from 'react';
import NotificationBell from '../components/NotificationBell';

function Header({ studentName }) {
  return (
    <header className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold">
          Welcome back, {studentName ? studentName.split(' ')[0] : 'Student'}!
        </h1>
      </div>
      <div className="flex items-center">
        <NotificationBell />
      </div>
    </header>
  );
}
export default Header;