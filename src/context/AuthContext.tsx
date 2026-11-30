import React, { createContext, useContext, useState, useEffect } from 'react';
import { Role, Permission, User } from '../types';
import { ROLE_PERMISSIONS, SAMPLE_USERS } from '../data/mockData';

interface AuthContextType {
  currentUser: User;
  switchUser: (userId: string) => void;
  switchRole: (role: Role) => void;
  hasPermission: (permission: Permission) => boolean;
  hasAnyRole: (roles: Role[]) => boolean;
  allUsers: User[];
  addUser: (user: Omit<User, 'id' | 'lastLogin'>) => void;
  updateUserRole: (userId: string, role: Role) => void;
  deleteUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('acme_users');
    return saved ? JSON.parse(saved) : SAMPLE_USERS;
  });

  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    return localStorage.getItem('acme_current_user_id') || SAMPLE_USERS[0].id;
  });

  useEffect(() => {
    localStorage.setItem('acme_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('acme_current_user_id', currentUserId);
  }, [currentUserId]);

  const currentUser = users.find((u) => u.id === currentUserId) || users[0];

  const switchUser = (userId: string) => {
    const target = users.find((u) => u.id === userId);
    if (target) {
      setCurrentUserId(userId);
    }
  };

  const switchRole = (newRole: Role) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, role: newRole } : u))
    );
  };

  const hasPermission = (permission: Permission): boolean => {
    const permissions = ROLE_PERMISSIONS[currentUser.role] || [];
    return permissions.includes(permission);
  };

  const hasAnyRole = (allowedRoles: Role[]): boolean => {
    return allowedRoles.includes(currentUser.role);
  };

  const addUser = (userData: Omit<User, 'id' | 'lastLogin'>) => {
    const newUser: User = {
      ...userData,
      id: `usr-${Date.now()}`,
      lastLogin: 'Never',
    };
    setUsers((prev) => [newUser, ...prev]);
  };

  const updateUserRole = (userId: string, role: Role) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role } : u))
    );
  };

  const deleteUser = (userId: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    if (currentUserId === userId) {
      const remaining = users.filter((u) => u.id !== userId);
      if (remaining.length > 0) {
        setCurrentUserId(remaining[0].id);
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        switchUser,
        switchRole,
        hasPermission,
        hasAnyRole,
        allUsers: users,
        addUser,
        updateUserRole,
        deleteUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
