import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AuthCallback: React.FC = () => {
  const { handleTokenAuthCallback, handleCodeAuthCallback } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");
    const code = searchParams.get("code");

    if (token) {
      handleTokenAuthCallback(token);
      // Remove token from URL and navigate to home
      navigate("/", { replace: true });
    } else if (code) {
      handleCodeAuthCallback(code);
      navigate("/", { replace: true });
    } else {
      // If no token, redirect to login
      navigate("/");
    }
  }, [handleCodeAuthCallback, handleTokenAuthCallback, navigate, searchParams]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <p>Authenticating...</p>
    </div>
  );
};

export default AuthCallback;
