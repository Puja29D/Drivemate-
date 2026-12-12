import React, { createContext, useContext, useState } from 'react';

const AUTH_STORAGE_KEY = 'drivemate_auth_user';

const DEFAULT_USER = {
  name: 'Pooja Sharma',
  email: 'pooja.sharma@email.com',
};

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.name === 'string') {
      return parsed;
    }
  } catch {
    // Ignore invalid storage entries and treat user as logged out
  }
  return null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const login = (userData = {}) => {
    const email = userData.email?.trim() || DEFAULT_USER.email;
    const nameFromEmail = email.split('@')[0]?.replace(/[._-]+/g, ' ').trim();
    const formattedEmailName = nameFromEmail
      ? nameFromEmail.replace(/\b\w/g, (c) => c.toUpperCase())
      : DEFAULT_USER.name;

    const nextUser = {
      name: userData.name?.trim() || (userData.email?.trim() ? formattedEmailName : DEFAULT_USER.name),
      email,
    };

    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
    setUser(nextUser);
  };

  const logout = () => {
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
