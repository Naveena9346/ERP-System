import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserRole, User } from '@erp/shared';

interface AuthContextType {
  user: User | null;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>({
    id: 'usr-admin-001',
    email: 'admin@enterprise.com',
    firstName: 'Super',
    lastName: 'Administrator',
    role: UserRole.SUPER_ADMIN,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });

  const [activeRole, setActiveRole] = useState<UserRole>(UserRole.SUPER_ADMIN);

  const login = (email: string, role: UserRole) => {
    setUser({
      id: `usr-${Date.now()}`,
      email,
      firstName: 'Enterprise',
      lastName: 'User',
      role,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setActiveRole(role);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, activeRole, setActiveRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
