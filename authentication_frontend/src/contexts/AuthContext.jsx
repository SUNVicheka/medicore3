import React, { createContext, useContext, useState, useEffect } from 'react';
import apiService from '../services/apiService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state on app load
  useEffect(() => {
    const initializeAuth = () => {
      try {
        if (apiService.isAuthenticated()) {
          const userInfo = apiService.getUserInfo();
          setUser(userInfo);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        apiService.clearAuthData();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await apiService.login(email, password);
      
      if (response.status === 'success' && response.data) {
        const loginData = response.data;
        
        // Store auth data
        apiService.setAuthData(loginData);
        
        // Update state
        setUser({
          userId: loginData.userId,
          firstName: loginData.firstName,
          lastName: loginData.lastName,
          role: loginData.role,
          gender: loginData.gender,
        });
        setIsAuthenticated(true);
        
        return { success: true, data: loginData };
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.message || 'Login failed. Please check your credentials.' 
      };
    } finally {
      setLoading(false);
    }
  };

  const registerPatient = async (patientData) => {
    try {
      setLoading(true);
      const response = await apiService.registerPatient(patientData);
      
      if (response.status === 'success') {
        return { success: true, message: response.message || 'Patient registered successfully' };
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Patient registration error:', error);
      return { 
        success: false, 
        error: error.message || 'Registration failed. Please try again.' 
      };
    } finally {
      setLoading(false);
    }
  };

  const registerDoctor = async (doctorData) => {
    try {
      setLoading(true);
      const response = await apiService.registerDoctor(doctorData);
      
      if (response.status === 'success') {
        return { success: true, message: response.message || 'Doctor registered successfully' };
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Doctor registration error:', error);
      return { 
        success: false, 
        error: error.message || 'Registration failed. Please try again.' 
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    apiService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const refreshToken = async () => {
    try {
      const token = apiService.getAuthToken();
      const refreshToken = apiService.getRefreshToken();
      
      if (!token || !refreshToken) {
        throw new Error('No tokens available');
      }

      const response = await apiService.refreshToken(token, refreshToken);
      
      if (response.token) {
        // Update stored tokens
        localStorage.setItem('authToken', response.token);
        if (response.refreshToken) {
          localStorage.setItem('refreshToken', response.refreshToken);
        }
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      logout();
      return false;
    }
  };

  const changePassword = async (currentPassword, newPassword, confirmationPassword) => {
    try {
      setLoading(true);
      await apiService.changePassword(currentPassword, newPassword, confirmationPassword);
      return { success: true, message: 'Password changed successfully' };
    } catch (error) {
      console.error('Password change error:', error);
      return { 
        success: false, 
        error: error.message || 'Password change failed. Please try again.' 
      };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    registerPatient,
    registerDoctor,
    logout,
    refreshToken,
    changePassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
