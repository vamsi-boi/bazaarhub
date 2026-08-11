import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { getUser, saveUser, clearUser as clearStoredUser } from '../utils/storage';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getUser());

  const isAuthenticated = !!user;

  const login = useCallback((email, password) => {
    const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const newUser = {
      id: Date.now(),
      name,
      email,
      phone: '',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0d9488&color=fff`,
    };
    setUser(newUser);
    saveUser(newUser);
    toast.success(`Welcome back, ${name}!`);
    return newUser;
  }, []);

  const register = useCallback((name, email, password) => {
    const newUser = {
      id: Date.now(),
      name,
      email,
      phone: '',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0d9488&color=fff`,
    };
    setUser(newUser);
    saveUser(newUser);
    toast.success(`Welcome to BazaarHub, ${name}!`);
    return newUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    clearStoredUser();
    toast.success('Logged out successfully');
  }, []);

  const updateProfile = useCallback((updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      saveUser(updated);
      toast.success('Profile updated!');
      return updated;
    });
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated, login, register, logout, updateProfile }),
    [user, isAuthenticated, login, register, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthContext;
