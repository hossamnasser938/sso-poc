import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Link,
  Alert,
} from "@mui/material";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { isAuthenticated, token, login } = useAuth();
  const [searchParams] = useSearchParams();
  const redirectUri = searchParams.get("redirect_uri");
  const clientId = searchParams.get("client_id");

  useEffect(() => {
    // If user is already authenticated and there's a redirect URI, redirect immediately
    console.log({
      isAuthenticated,
      token,
      redirectUri,
    });
    if (isAuthenticated && token && redirectUri) {
      const separator = redirectUri.includes("?") ? "&" : "?";
      window.location.href = `${redirectUri}${separator}token=${token}`;
    }
  }, [isAuthenticated, token, redirectUri]);

  useEffect(() => {
    if (!clientId) {
      setError("Client ID is required");
    }
  }, [clientId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!clientId) {
      setError("Client ID is required");
      return;
    }

    try {
      await login(email, password, clientId, redirectUri || undefined);
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  // If already authenticated and there's a redirect URI, show loading state
  if (isAuthenticated && redirectUri) {
    return (
      <Container component="main" maxWidth="xs">
        <Box
          sx={{
            marginTop: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography variant="h6">Redirecting...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        >
          <Typography component="h1" variant="h5">
            Sign in
          </Typography>
          {!clientId && (
            <Alert severity="error" sx={{ mt: 2, width: "100%" }}>
              Client ID is required to proceed with login.
            </Alert>
          )}
          {redirectUri && clientId && (
            <Alert severity="info" sx={{ mt: 2, width: "100%" }}>
              You will be redirected back to your application after signing in.
            </Alert>
          )}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ mt: 3, width: "100%" }}
          >
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={!!error}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!error}
              helperText={error}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={!clientId}
            >
              Sign In
            </Button>
            <Box sx={{ textAlign: "center" }}>
              <Link
                component={RouterLink}
                to={`/register${
                  searchParams.toString() ? `?${searchParams.toString()}` : ""
                }`}
                variant="body2"
              >
                {"Don't have an account? Sign Up"}
              </Link>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;
