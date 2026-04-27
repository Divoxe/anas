import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { getUsers, addLog } from '../services/store';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('leko_session_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    const users = getUsers();
    const foundUser = users.find(u => u.email === email && u.password === pass && u.status === 'active');
    
    if (foundUser) {
      const { password, ...userWithoutPass } = foundUser;
      localStorage.setItem('leko_session_user', JSON.stringify(userWithoutPass));
      localStorage.setItem('leko_admin_auth', 'true'); // legacy support
      setUser(userWithoutPass as User);
      
      addLog({
        userId: foundUser.id,
        userName: foundUser.name,
        action: 'Authentication Successful',
        details: `Login event for terminal ${foundUser.role}`
      });
      
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('leko_session_user');
    localStorage.removeItem('leko_admin_auth');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
