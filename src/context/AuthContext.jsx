import { createContext, useContext, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const u = authAPI.getUser();
    const token = localStorage.getItem('brickbase_token');
    return token ? u : null;
  });

  const login = async ({ email, password }) => {
    const u = await authAPI.login({ email, password });
    setUser(u);
    return u;
  };

  const signup = async (userData) => {
    const u = await authAPI.signup(userData);
    setUser(u);
    return u;
  };

  const logout = () => {
    authAPI.logout();
    setUser(null);
  };

  const updateProfile = async (data) => {
    const u = await authAPI.saveUser({ ...user, ...data });
    setUser(u);
    return u;
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
