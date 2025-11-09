import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage, User } from '../utils/storage';

interface AuthContextType {
  currentUser: (Omit<User, 'password'> & { id: string }) | null;
  login: (email: string, password: string) => { success: boolean; message?: string };
  register: (email: string, password: string, name: string, specialty: string) => { success: boolean; message?: string };
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<(Omit<User, 'password'> & { id: string }) | null>(null);

  useEffect(() => {
    const user = storage.currentUser.get();
    setCurrentUser(user);
  }, []);

  const login = (email: string, password: string) => {
    const user = storage.users.findByEmail(email);
    if (!user) {
      return { success: false, message: 'Usuario no encontrado' };
    }
    if (user.password !== password) {
      return { success: false, message: 'Contraseña incorrecta' };
    }
    const { password: _, ...userWithoutPassword } = user;
    storage.currentUser.set(userWithoutPassword);
    setCurrentUser(userWithoutPassword);
    return { success: true };
  };

  const register = (email: string, password: string, name: string, specialty: string) => {
    if (password.length < 8) {
      return { success: false, message: 'La contraseña debe tener al menos 8 caracteres' };
    }
    if (storage.users.findByEmail(email)) {
      return { success: false, message: 'El email ya está registrado' };
    }
    const user = storage.users.add({ email, password, name, specialty });
    const { password: _, ...userWithoutPassword } = user;
    storage.currentUser.set(userWithoutPassword);
    setCurrentUser(userWithoutPassword);
    return { success: true };
  };

  const logout = () => {
    storage.currentUser.set(null);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, isAuthenticated: !!currentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
