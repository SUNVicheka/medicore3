import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PatientApp from "./patient/PatientApp";
import ReceptionistApp from "./receptionist/ReceptionistApp";
import DoctorApp from "./doctor/DoctorApp";
import AdminApp from "./admin/AdminApp";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Default route - redirect based on user role */}
          <Route path="/" element={
            <ProtectedRoute>
              <Navigate to="/dashboard" />
            </ProtectedRoute>
          } />

          {/* Dashboard route - redirects to role-specific dashboard */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Navigate to="/role-redirect" />
            </ProtectedRoute>
          } />

          {/* Role-based routes */}
          <Route path="/patient/*" element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <PatientApp />
            </ProtectedRoute>
          } />

          <Route path="/receptionist/*" element={
            <ProtectedRoute allowedRoles={['RECEPTIONIST']}>
              <ReceptionistApp />
            </ProtectedRoute>
          } />

          <Route path="/doctor/*" element={
            <ProtectedRoute allowedRoles={['DOCTOR']}>
              <DoctorApp />
            </ProtectedRoute>
          } />

          <Route path="/admin/*" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminApp />
            </ProtectedRoute>
          } />

          {/* Role redirect route */}
          <Route path="/role-redirect" element={<RoleRedirect />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

// Component to redirect users to their role-specific dashboard
function RoleRedirect() {
  const { user } = useAuth();
  
  const getRoleDashboard = (role) => {
    const roleMap = {
      'PATIENT': '/patient',
      'DOCTOR': '/doctor',
      'RECEPTIONIST': '/receptionist',
      'ADMIN': '/admin'
    };
    return roleMap[role?.toUpperCase()] || '/patient';
  };

  return <Navigate to={getRoleDashboard(user?.role)} replace />;
}

export default App;
