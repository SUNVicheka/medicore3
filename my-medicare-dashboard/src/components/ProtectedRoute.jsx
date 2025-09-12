import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user, loading } = useAuth();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-100 to-gray-100">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to authentication frontend if not authenticated
  if (!isAuthenticated) {
    window.location.href = 'http://localhost:3000/login';
    return null;
  }

  // Check role-based access if allowedRoles is specified
  if (allowedRoles.length > 0) {
    const userRole = user?.role?.toUpperCase();
    const hasPermission = allowedRoles.some(role => 
      role.toUpperCase() === userRole
    );

    if (!hasPermission) {
      // Redirect to appropriate dashboard based on user role
      const roleDashboards = {
        'PATIENT': '/patient',
        'DOCTOR': '/doctor',
        'RECEPTIONIST': '/receptionist',
        'ADMIN': '/admin'
      };

      const redirectPath = roleDashboards[userRole] || '/patient';
      return <Navigate to={redirectPath} replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
