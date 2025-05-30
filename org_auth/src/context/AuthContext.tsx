import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const IDENTITY_SERVER_URL = process.env.REACT_APP_IDENTITY_SERVER_URL;

interface AuthContextType {
  isAuthenticated: boolean;
  user: any | null;
  token: any | null;
  login: (email: string, password: string, clientId: string, redirectUri?: string) => Promise<void>;
  register: (
    email: string, 
    password: string, 
    firstName: string, 
    lastName: string, 
    clientId: string,
    redirectUri?: string, 
    role?: string
  ) => Promise<void>;
  logout: () => void;
}

interface AuthResponse {
  token: string;
  user: any;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any | null>(null);
  const [token, setToken] = useState<any | null>(null);

  useEffect(() => {
    // Check if user is authenticated on mount
    const token = localStorage.getItem('token');
    if (token) {
      setToken(token);
      setIsAuthenticated(true);
      // TODO: Decode and set user from token
    }
  }, []);

  const handleAuthSuccess = (response: AuthResponse, redirectUri?: string) => {
    localStorage.setItem('token', response.token);
    setIsAuthenticated(true);
    setUser(response.user);
    setToken(response.token);

    if (redirectUri) {
      // Add token to redirect URL
      const separator = redirectUri.includes('?') ? '&' : '?';
      window.location.href = `${redirectUri}${separator}token=${response.token}`;
    }
  };

  const login = async (email: string, password: string, clientId: string, redirectUri?: string) => {
    try {
      const response = await axios.post<AuthResponse>(`${IDENTITY_SERVER_URL}/api/login-user`, {
        email,
        password,
        clientId
      });

      handleAuthSuccess(response.data, redirectUri);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (
    email: string, 
    password: string, 
    firstName: string, 
    lastName: string, 
    clientId: string,
    redirectUri?: string, 
    role: string = 'patient'
  ) => {
    try {
      const response = await axios.post<AuthResponse>(`${IDENTITY_SERVER_URL}/api/register-user`, {
        email,
        password,
        firstName,
        lastName,
        role,
        clientId
      });

      handleAuthSuccess(response.data, redirectUri);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout, token }}>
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