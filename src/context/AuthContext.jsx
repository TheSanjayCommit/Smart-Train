import React, { createContext, useContext, useState, useEffect } from 'react';
import { getUser, saveUser, logoutUser, isAuthenticated } from '../utils/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const existingUser = getUser();
    if (existingUser) {
      setUser(existingUser);
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Dummy login logic
    const newUser = { email, name: email.split('@')[0] };
    setUser(newUser);
    saveUser(newUser);
    return true;
  };

  const signup = (name, email, password) => {
    // Dummy signup logic
    const newUser = { email, name };
    setUser(newUser);
    saveUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    logoutUser();
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading, isAuthenticated: !!user }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
