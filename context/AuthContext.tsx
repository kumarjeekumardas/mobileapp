import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, LoginCredentials, SignupCredentials } from '../services/api';
import * as api from '../services/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (creds: LoginCredentials) => Promise<User>;
  signup: (creds: SignupCredentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const loadUser = async () => {
      const storedUser = localStorage.getItem('sow_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      // Initialize mock data
      api.initializeData();
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (creds: LoginCredentials): Promise<User> => {
    const user = await api.loginUser(creds);
    if (user) {
      setUser(user);
      localStorage.setItem('sow_user', JSON.stringify(user));
      return user;
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const signup = async (creds: SignupCredentials) => {
    const user = await api.registerUser(creds);
    setUser(user);
    localStorage.setItem('sow_user', JSON.stringify(user));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sow_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};