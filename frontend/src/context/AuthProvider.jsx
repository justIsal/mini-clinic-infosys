import React, { useState, useEffect } from 'react';
import { ROLES } from '../utils/constants';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem('accessToken');

    const user = localStorage.getItem('user');

    if (token && user) {
      setToken(token);

      setUser(JSON.parse(user));
    }

    setIsLoading(false);
  }, []);

  const setSession = ({ user, accessToken }) => {
    localStorage.setItem('accessToken', accessToken);

    localStorage.setItem('user', JSON.stringify(user));

    setToken(accessToken);

    setUser(user);
  };

  const logout = () => {
    localStorage.clear();

    setToken(null);

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!token,
        isLoading,
        setSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
