import React, { createContext, useContext, useState, useEffect } from 'react';

const API_BASE_URL = typeof window !== 'undefined' && window.location.origin.includes(':3000') 
  ? '' 
  : 'http://127.0.0.1:8000';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('sage_token') || null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Check and restore user profile if token exists in localStorage
  useEffect(() => {
    const fetchMe = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_BASE_URL}/auth/me`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (res.ok) {
          const userData = await res.json();
          setUser(userData);
        } else {
          // Token expired or invalid
          localStorage.removeItem('sage_token');
          setToken(null);
          setUser(null);
        }
      } catch (err) {
        console.error('Failed to verify session token:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, [token]);

  const login = async (email, password) => {
    setAuthError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok) {
        const errorMsg = data.detail || 'Failed to log in. Please verify your credentials.';
        setAuthError(errorMsg);
        return { success: false, error: errorMsg };
      }

      localStorage.setItem('sage_token', data.access_token);
      setToken(data.access_token);
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (err) {
      const errorMsg = 'Could not connect to server. Ensure the backend is running.';
      setAuthError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  const signup = async (fullName, email, password, studySubject) => {
    setAuthError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          email,
          password,
          study_subject: studySubject || ''
        })
      });

      const data = await res.json();
      if (!res.ok) {
        const errorMsg = data.detail || 'Registration failed. Please try again.';
        setAuthError(errorMsg);
        return { success: false, error: errorMsg };
      }

      localStorage.setItem('sage_token', data.access_token);
      setToken(data.access_token);
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (err) {
      const errorMsg = 'Could not connect to server. Ensure the backend is running.';
      setAuthError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  const logout = () => {
    localStorage.removeItem('sage_token');
    setToken(null);
    setUser(null);
    setAuthError(null);
  };

  const updateProfile = async (profileData) => {
    if (!token) return { success: false, error: 'Not authenticated' };
    try {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(profileData)
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || 'Failed to update profile.' };
      }

      setUser(data);
      return { success: true, user: data };
    } catch (err) {
      return { success: false, error: 'Network error updating profile.' };
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    if (!token) return { success: false, error: 'Not authenticated' };
    try {
      const res = await fetch(`${API_BASE_URL}/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          current_password: currentPassword,
          new_password: newPassword
        })
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.detail || 'Failed to update password.' };
      }
      return { success: true, message: data.message };
    } catch (err) {
      return { success: false, error: 'Network error updating password.' };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        authError,
        setAuthError,
        login,
        signup,
        logout,
        updateProfile,
        changePassword,
        API_BASE_URL
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
