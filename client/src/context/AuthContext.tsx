import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  login: () => void;
  register: () => void;
  logout: () => void;
  handleTokenAuthCallback: (token: string) => void;
  handleCodeAuthCallback: (code: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const CLIENT_ID = process.env.REACT_APP_CLIENT_ID;
const AUTH_URL = process.env.REACT_APP_AUTH_URL;
const SERVER_URL = process.env.REACT_APP_SERVER_URL;
const KEYCLOAK_BASE_URL = process.env.REACT_APP_KEYCLOAK_BASE_URL;
const KEYCLOAK_REALM = process.env.REACT_APP_KEYCLOAK_REALM;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Check for token in localStorage on mount
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      setIsAuthenticated(true);
    }
  }, []);

  const login = () => {
    // Redirect to org_auth login page
    const baseUrl = window.location.origin;
    const redirectUri = encodeURIComponent(`${baseUrl}/auth/callback`);
    window.location.href = `${KEYCLOAK_BASE_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/auth?scope=openid&response_type=code&client_id=${CLIENT_ID}&redirect_uri=${redirectUri}&state=xxxxx`;
  };

  const register = () => {
    // Redirect to org_auth login page
    const baseUrl = window.location.origin;
    const redirectUri = encodeURIComponent(`${baseUrl}/auth/callback`);
    window.location.href = `${AUTH_URL}/register?client_id=${CLIENT_ID}&redirect_uri=${redirectUri}`;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setIsAuthenticated(false);
  };

  const handleCodeAuthCallback = async (code: string) => {
    try {
      const { data } = await await axios.post(`${SERVER_URL}/api/token`, {
        code,
      });

      handleTokenAuthCallback(data.access_token);
    } catch (error) {
      console.error(error);
    }
  };

  const handleTokenAuthCallback = (newToken: string) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setIsAuthenticated(true);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        token,
        login,
        register,
        logout,
        handleTokenAuthCallback,
        handleCodeAuthCallback,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
