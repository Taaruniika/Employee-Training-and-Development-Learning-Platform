import React, { createContext, useContext, useState, useEffect } from 'react';
import { Role, User, AuthResponse } from '../types';
import { usersApi } from '../services/api';

interface AuthContextType {
  token: string | null;
  currentUser: User | null;
  role: Role;
  userId: number | null;
  isAuthenticated: boolean;
  login: (authData: AuthResponse) => void;
  logout: () => void;
  switchRole: (newRole: Role) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [role, setRole] = useState<Role>((localStorage.getItem('role') as Role) || 'ADMIN');
  const [userId, setUserId] = useState<number | null>(
    localStorage.getItem('userId') ? Number(localStorage.getItem('userId')) : 1
  );
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    if (userId) {
      usersApi
        .getById(userId)
        .then((res) => setCurrentUser(res.data))
        .catch(() => {
          // Fallback mock user if user doesn't exist yet in DB
          setCurrentUser({
            id: userId,
            fullName: 'Alex Vance',
            email: 'alex.vance@enterprise.com',
            role: role,
            phone: '+1 555-0199',
          });
        });
    }
  }, [userId, role]);

  const login = (authData: AuthResponse) => {
    localStorage.setItem('token', authData.token);
    localStorage.setItem('role', authData.role);
    localStorage.setItem('userId', String(authData.userId));

    setToken(authData.token);
    setRole(authData.role);
    setUserId(authData.userId);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');

    setToken(null);
    setRole('EMPLOYEE');
    setUserId(null);
    setCurrentUser(null);
  };

  const switchRole = (newRole: Role) => {
    setRole(newRole);
    localStorage.setItem('role', newRole);
    if (currentUser) {
      setCurrentUser({ ...currentUser, role: newRole });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        currentUser,
        role,
        userId,
        isAuthenticated: true, // Allow seamless interactive demo access
        login,
        logout,
        switchRole,
      }}
    >
      {children}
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
