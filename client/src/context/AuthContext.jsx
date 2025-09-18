import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Initialize user state from localStorage synchronously
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('auth_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(() => {
    // If we have a user in localStorage, we're not loading initially
    const stored = localStorage.getItem('auth_user');
    return !stored;
  });

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      setLoading(false);
      return;
    }

    // Set the authorization header for all future requests
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    // Refresh from backend; only clear on auth errors
    axios
      .get('http://localhost:5000/api/v1/auth/me')
      .then((res) => {
        setUser(res.data);
        try {
          localStorage.setItem('auth_user', JSON.stringify(res.data));
        } catch (error) {
          console.warn('Failed to persist auth_user', error);
        }
      })
      .catch((err) => {
        const status = err?.response?.status;
        if (status === 401 || status === 403) {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('auth_user');
          setUser(null);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const { data } = await axios.post('http://localhost:5000/api/v1/auth/login', { email, password });
    if (data?.token) {
      localStorage.setItem('auth_token', data.token);
      // Set the authorization header for future requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    }
    setUser(data.user || null);
    try {
      localStorage.setItem('auth_user', JSON.stringify(data.user || null));
    } catch (error) {
      console.warn('Failed to persist auth_user', error);
    }
    return data;
  };

  const register = async (payload) => {
    const { data } = await axios.post('http://localhost:5000/api/v1/auth/register', payload);
    if (data?.token) {
      localStorage.setItem('auth_token', data.token);
      // Set the authorization header for future requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
    }
    setUser(data.user || null);
    try {
      localStorage.setItem('auth_user', JSON.stringify(data.user || null));
    } catch (error) {
      console.warn('Failed to persist auth_user', error);
    }
    return data;
  };

  const logout = async () => {
    try {
      await axios.post('http://localhost:5000/api/v1/auth/logout');
    } catch (error) {
      console.log(error);
    }
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    // Clear the authorization header
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, loading, isAuthenticated: Boolean(user), login, register, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}


