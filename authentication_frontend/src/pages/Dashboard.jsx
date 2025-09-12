import React from 'react';
import { useAuth } from '../contexts/AuthContext';

function Dashboard() {
  const { user, logout } = useAuth();

  const getRoleDisplayName = (role) => {
    const roleMap = {
      'PATIENT': 'Patient',
      'DOCTOR': 'Doctor',
      'RECEPTIONIST': 'Receptionist',
      'ADMIN': 'Administrator'
    };
    return roleMap[role] || role;
  };

  const getRoleColor = (role) => {
    const colorMap = {
      'PATIENT': 'bg-green-100 text-green-800',
      'DOCTOR': 'bg-blue-100 text-blue-800',
      'RECEPTIONIST': 'bg-purple-100 text-purple-800',
      'ADMIN': 'bg-red-100 text-red-800'
    };
    return colorMap[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-700 rounded-xl flex justify-center items-center text-white font-bold text-2xl mr-3">
                +
              </div>
              <h1 className="text-xl font-bold text-gray-800">MediCore Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user?.firstName} {user?.lastName}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(user?.role)}`}>
                {getRoleDisplayName(user?.role)}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Welcome Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Welcome</h2>
            <p className="text-gray-600">
              Welcome to MediCore Hospital Management System. You are logged in as a{' '}
              <span className="font-medium">{getRoleDisplayName(user?.role).toLowerCase()}</span>.
            </p>
          </div>

          {/* User Info Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">User Information</h2>
            <div className="space-y-2">
              <p><span className="font-medium">Name:</span> {user?.firstName} {user?.lastName}</p>
              <p><span className="font-medium">Role:</span> {getRoleDisplayName(user?.role)}</p>
              <p><span className="font-medium">Gender:</span> {user?.gender}</p>
              <p><span className="font-medium">User ID:</span> {user?.userId}</p>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              {user?.role === 'PATIENT' && (
                <>
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    View Appointments
                  </button>
                  <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                    Book Appointment
                  </button>
                </>
              )}
              {user?.role === 'DOCTOR' && (
                <>
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    View My Appointments
                  </button>
                  <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                    View Patients
                  </button>
                </>
              )}
              {user?.role === 'RECEPTIONIST' && (
                <>
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    Manage Appointments
                  </button>
                  <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                    Register Patient
                  </button>
                </>
              )}
              {user?.role === 'ADMIN' && (
                <>
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                    System Overview
                  </button>
                  <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                    Manage Users
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Role-specific content */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              {getRoleDisplayName(user?.role)} Dashboard
            </h2>
            <p className="text-gray-600">
              This is a placeholder for the {getRoleDisplayName(user?.role).toLowerCase()} dashboard. 
              In a full implementation, this would contain role-specific features and data.
            </p>
            
            {/* Sample data based on role */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-800">Total Records</h3>
                <p className="text-2xl font-bold text-blue-600">0</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-800">Active</h3>
                <p className="text-2xl font-bold text-green-600">0</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-800">Pending</h3>
                <p className="text-2xl font-bold text-yellow-600">0</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-800">Completed</h3>
                <p className="text-2xl font-bold text-purple-600">0</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
