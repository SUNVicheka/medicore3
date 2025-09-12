import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import DoctorDashboard from './pages/DoctorDashboard';

function DoctorApp() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-700 rounded-xl flex justify-center items-center text-white font-bold text-2xl mr-3">
                +
              </div>
              <h1 className="text-xl font-bold text-gray-800">MediCore - Doctor Portal</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Dr. {user?.firstName} {user?.lastName}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                Doctor
              </span>
              <button
                onClick={logout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<DoctorDashboard />} />
          <Route path="/dashboard" element={<DoctorDashboard />} />
          <Route path="*" element={<Navigate to="/doctor" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default DoctorApp;
