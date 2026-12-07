import { useCallback, useEffect, useMemo, useState } from 'react';
import AuthContext from './authContext';
import { setUnauthorizedHandler } from '../services/api';
import {
  clearStoredToken,
  fetchCurrentUser,
  getStoredToken,
  loginUser,
  registerUser,
  setStoredToken,
} from '../services/authService';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getStoredToken());
  const [isInitializing, setIsInitializing] = useState(() => Boolean(getStoredToken()));

  const clearAuth = useCallback(() => {
    clearStoredToken();
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(clearAuth);
    return () => setUnauthorizedHandler(null);
  }, [clearAuth]);

  useEffect(() => {
    const existingToken = getStoredToken();
    if (!existingToken) {
      return;
    }

    let isCancelled = false;

    const verifySession = async () => {
      try {
        const data = await fetchCurrentUser();
        if (!isCancelled) {
          setUser(data.user || null);
          setToken(existingToken);
        }
      } catch {
        if (!isCancelled) {
          clearAuth();
        }
      } finally {
        if (!isCancelled) {
          setIsInitializing(false);
        }
      }
    };

    verifySession();

    return () => {
      isCancelled = true;
    };
  }, [clearAuth]);

  const login = useCallback(async ({ email, password }) => {
    const data = await loginUser({ email, password });
    setStoredToken(data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    const data = await registerUser({ name, email, password });
    setStoredToken(data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  const logout = useCallback(() => {
    clearAuth();
  }, [clearAuth]);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isInitializing,
      login,
      register,
      logout,
    }),
    [user, token, isInitializing, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
