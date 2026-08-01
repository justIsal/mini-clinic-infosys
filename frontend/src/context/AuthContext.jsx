import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router';
import { ROLES } from '../utils/constants';

export const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  // Fungsi untuk memvalidasi dan memuat user dari token
  const loadUserFromToken = useCallback(() => {
    const path = window.location.pathname;
    
    if (path.startsWith('/admin')) {
      setUser({ name: 'Admin Utama', role: ROLES.ADMINISTRATOR, sub: 'u1' });
    } else if (path.startsWith('/petugas')) {
      setUser({ name: 'Petugas Pendaftaran', role: ROLES.PETUGAS, sub: 'u2' });
    } else if (path.startsWith('/dokter')) {
      setUser({ name: 'Dr. Spesialis', role: ROLES.DOKTER, sub: 'u3' });
    } else {
      setUser({ name: 'Guest', role: 'Guest', sub: 'u0' });
    }
    
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadUserFromToken();
  }, [loadUserFromToken, location.pathname]);

  const loginAction = (role) => {
    localStorage.setItem('mock_role', role);
    loadUserFromToken();
  };

  const logoutAction = () => {
    localStorage.removeItem('mock_role');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login: loginAction,
        logout: logoutAction,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
