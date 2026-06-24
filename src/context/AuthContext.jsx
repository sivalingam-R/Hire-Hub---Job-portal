import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize Auth from localStorage on startup
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedToken = localStorage.getItem('hirehub_token');
        const storedUser = localStorage.getItem('hirehub_user');

        if (storedToken && storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setToken(storedToken);
          setUser(parsedUser);
          // Set default axios header
          api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
        }
      } catch (error) {
        console.error('Failed to initialize authentication', error);
        // Clear corrupt storage
        localStorage.removeItem('hirehub_token');
        localStorage.removeItem('hirehub_user');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login handler
  const login = async (email, password) => {
    setLoading(true);
    try {
      // Simulate API Call using global API client (defined in api.js later)
      // For now we'll handle the mock login response directly or pass to api
      // Post request to /auth/login
      const response = await api.post('/auth/login', { email, password });
      
      const { token: userToken, user: userData } = response.data;
      
      localStorage.setItem('hirehub_token', userToken);
      localStorage.setItem('hirehub_user', JSON.stringify(userData));
      
      setToken(userToken);
      setUser(userData);
      
      api.defaults.headers.common['Authorization'] = `Bearer ${userToken}`;
      return userData;
    } catch (error) {
      console.error('Login error:', error);
      throw error.response?.data?.message || 'Login failed. Please check your credentials.';
    } finally {
      setLoading(false);
    }
  };

  // Register handler
  const register = async (name, email, password, role) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/register', { name, email, password, role });
      const { token: userToken, user: userData } = response.data;
      
      localStorage.setItem('hirehub_token', userToken);
      localStorage.setItem('hirehub_user', JSON.stringify(userData));
      
      setToken(userToken);
      setUser(userData);
      
      api.defaults.headers.common['Authorization'] = `Bearer ${userToken}`;
      return userData;
    } catch (error) {
      console.error('Registration error:', error);
      throw error.response?.data?.message || 'Registration failed. Please try again.';
    } finally {
      setLoading(false);
    }
  };

  // Update profile details
  const updateProfile = async (profileData) => {
    try {
      const response = await api.put('/users/profile', profileData);
      const updatedUser = response.data;
      localStorage.setItem('hirehub_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return updatedUser;
    } catch (error) {
      console.error('Update profile error:', error);
      throw error.response?.data?.message || 'Failed to update profile.';
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('hirehub_token');
    localStorage.removeItem('hirehub_user');
    setToken(null);
    setUser(null);
    delete api.defaults.headers.common['Authorization'];
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
