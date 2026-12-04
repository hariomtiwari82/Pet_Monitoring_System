import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser } from '../utils/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, check localStorage for saved session
  useEffect(() => {
    const savedToken = localStorage.getItem('pl_token');
    const savedUser = localStorage.getItem('pl_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Login — currently uses mock; replace with: POST /api/auth/login
  const login = async (email, password) => {
    if (!email || !password) throw new Error('Email and password required');
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800));
    // Mock validation
    if (email === 'demo@petlover.com' && password === 'Demo@1234') {
      const fakeToken = 'mock-jwt-token-' + Date.now();
      setUser(mockUser);
      setToken(fakeToken);
      localStorage.setItem('pl_token', fakeToken);
      localStorage.setItem('pl_user', JSON.stringify(mockUser));
      return mockUser;
    }
    // Allow any email/password for demo
    const newUser = { ...mockUser, email, name: email.split('@')[0] };
    const fakeToken = 'mock-jwt-token-' + Date.now();
    setUser(newUser);
    setToken(fakeToken);
    localStorage.setItem('pl_token', fakeToken);
    localStorage.setItem('pl_user', JSON.stringify(newUser));
    return newUser;
  };

  // Register — replace with: POST /api/auth/register
  const register = async (formData) => {
    await new Promise(r => setTimeout(r, 1000));
    const newUser = {
      _id: 'user_' + Date.now(),
      name: formData.name,
      email: formData.email,
      createdAt: new Date().toISOString(),
    };
    const fakeToken = 'mock-jwt-token-' + Date.now();
    setUser(newUser);
    setToken(fakeToken);
    localStorage.setItem('pl_token', fakeToken);
    localStorage.setItem('pl_user', JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('pl_token');
    localStorage.removeItem('pl_user');
  };

  const isAuthenticated = !!user && !!token;

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
