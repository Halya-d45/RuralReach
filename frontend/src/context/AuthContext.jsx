import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  getStoredSessionUser,
  loginUser,
  logoutUser,
  registerUser,
  updateProfile as updateProfileService,
} from '../services/authService';
import { useLanguage } from './LanguageContext';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSessionUser());
  const { setLanguage } = useLanguage();

  const login = useCallback(
    async (credentials) => {
      const signedIn = await loginUser(credentials);
      setUser(signedIn);
      if (signedIn?.preferredLanguage) {
        setLanguage(signedIn.preferredLanguage);
      }
      return signedIn;
    },
    [setLanguage]
  );

  const register = useCallback(
    async (payload) => {
      const created = await registerUser(payload);
      setUser(created);
      if (created?.preferredLanguage) {
        setLanguage(created.preferredLanguage);
      }
      return created;
    },
    [setLanguage]
  );

  const updateProfile = useCallback(
    async (updates) => {
      if (!user) return null;
      const updated = await updateProfileService(user.id, updates);
      setUser(updated);
      if (updated?.preferredLanguage) {
        setLanguage(updated.preferredLanguage);
      }
      return updated;
    },
    [user, setLanguage]
  );

  const logout = useCallback(() => {
    logoutUser();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      updateProfile,
      logout,
    }),
    [user, login, register, updateProfile, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}

