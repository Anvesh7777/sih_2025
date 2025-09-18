// src/App.jsx (Final and Complete)
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import DashboardLayout from './layout/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import NoticeBoard from './pages/NoticeBoard';
import ELibrary from './pages/ELibrary';
import ProfilePage from './pages/ProfilePage';
import AdminQrGenerator from './pages/AdminQrGenerator';
import AdminAttendanceView from './pages/AdminAttendanceView';
import HighRiskPage from './pages/HighRiskPage';
import MarkAttendance from './pages/MarkAttendance';
import AttendancePage from './pages/AttendancePage';
import ResultsPage from './pages/ResultsPage'; // <-- Import the new page
import AddResource from './pages/AddResource';

function AuthPage() {
  const [isLoginView, setIsLoginView] = useState(true);
  const handleToggleView = () => setIsLoginView(!isLoginView);
  return isLoginView ? <Login onToggleView={handleToggleView} /> : <Register onToggleView={handleToggleView} />;
}
const router = createBrowserRouter([
  { path: '/', element: <AuthPage /> },
  {
    path: '/admin', element: <AdminRoute><DashboardLayout /></AdminRoute>,
    children: [
      { path: 'generate-qr', element: <AdminQrGenerator /> },
      { path: 'view-attendance', element: <AdminAttendanceView /> },
      { path: 'risk-alerts', element: <HighRiskPage /> },
      { path: 'add-resource', element: <AddResource /> }
    ]
  },
  {
    path: '/dashboard', element: <ProtectedRoute><DashboardLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: 'notice-board', element: <NoticeBoard /> },
      { path: 'e-library', element: <ELibrary /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'mark-attendance', element: <MarkAttendance /> },
      { path: 'attendance', element: <AttendancePage /> },
      { path: 'results', element: <ResultsPage /> } // <-- Add the new route
    ],
  },
]);
function App() { return <RouterProvider router={router} />; }
export default App;