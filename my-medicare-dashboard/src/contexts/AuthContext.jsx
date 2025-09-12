import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/apiService';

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
        // Check for auth data in URL parameters (from authentication frontend redirect)
        const urlParams = new URLSearchParams(window.location.search);
        const tokenFromUrl = urlParams.get('token');
        const refreshTokenFromUrl = urlParams.get('refreshToken');
        const userIdFromUrl = urlParams.get('userId');
        const firstNameFromUrl = urlParams.get('firstName');
        const lastNameFromUrl = urlParams.get('lastName');
        const roleFromUrl = urlParams.get('role');
        const genderFromUrl = urlParams.get('gender');

        // If we have auth data from URL, store it in localStorage
        if (tokenFromUrl && userIdFromUrl) {
          const authData = {
            token: tokenFromUrl,
            refreshToken: refreshTokenFromUrl,
            userId: userIdFromUrl,
            firstName: firstNameFromUrl,
            lastName: lastNameFromUrl,
            role: roleFromUrl,
            gender: genderFromUrl
          };
          setAuthData(authData);
          
          // Clean up URL parameters
          window.history.replaceState({}, document.title, window.location.pathname);
        }

        // Check localStorage for existing auth data
        const token = localStorage.getItem('authToken');
        const userInfo = {
          userId: localStorage.getItem('userId'),
          firstName: localStorage.getItem('firstName'),
          lastName: localStorage.getItem('lastName'),
          role: localStorage.getItem('role'),
          gender: localStorage.getItem('gender'),
        };

        if (token && userInfo.userId) {
          setUser(userInfo);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        clearAuthData();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await authAPI.login({ email, password });
      
      if (response.status === 'success' && response.data) {
        const loginData = response.data;
        
        // Store auth data
        setAuthData(loginData);
        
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
        error: error.response?.data?.message || error.message || 'Login failed. Please check your credentials.' 
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearAuthData();
    setUser(null);
    setIsAuthenticated(false);
    // Redirect to authentication frontend
    window.location.href = 'http://localhost:3000/login';
  };

  const setAuthData = (loginResponse) => {
    localStorage.setItem('authToken', loginResponse.token);
    localStorage.setItem('refreshToken', loginResponse.refreshToken);
    localStorage.setItem('userId', loginResponse.userId);
    localStorage.setItem('firstName', loginResponse.firstName);
    localStorage.setItem('lastName', loginResponse.lastName);
    localStorage.setItem('role', loginResponse.role);
    localStorage.setItem('gender', loginResponse.gender);
    
    // Update user state
    setUser({
      userId: loginResponse.userId,
      firstName: loginResponse.firstName,
      lastName: loginResponse.lastName,
      role: loginResponse.role,
      gender: loginResponse.gender,
    });
    setIsAuthenticated(true);
  };

  const clearAuthData = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('firstName');
    localStorage.removeItem('lastName');
    localStorage.removeItem('role');
    localStorage.removeItem('gender');
  };

  const refreshToken = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const refreshToken = localStorage.getItem('refreshToken');
      
      if (!token || !refreshToken) {
        throw new Error('No tokens available');
      }

      // You can implement token refresh logic here if needed
      return true;
    } catch (error) {
      console.error('Token refresh failed:', error);
      logout();
      return false;
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    refreshToken,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
