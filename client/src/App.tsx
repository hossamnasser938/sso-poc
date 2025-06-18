import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AuthCallback from "./components/AuthCallback";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
} from "@mui/material";

const CLIENT_NAME = process.env.REACT_APP_CLIENT_NAME;

const MainContent: React.FC = () => {
  const { isAuthenticated, login, register, logout } = useAuth();

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {CLIENT_NAME}
          </Typography>
          {isAuthenticated ? (
            <Button color="inherit" onClick={logout}>
              Logout
            </Button>
          ) : (
            <Button color="inherit" onClick={login}>
              Login
            </Button>
          )}
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ mt: 4 }}>
        {isAuthenticated ? (
          <Box>
            <Typography variant="h4" gutterBottom>
              Welcome to {CLIENT_NAME}!
            </Typography>
            <Typography variant="body1">
              You are now logged in and can access all features.
            </Typography>
          </Box>
        ) : (
          <Box>
            <Typography variant="h4" gutterBottom>
              Welcome to {CLIENT_NAME}
            </Typography>
            <Typography variant="body1" gutterBottom>
              Please log in to access the application.
            </Typography>
            <Button variant="contained" onClick={login}>
              Login
            </Button>
            <Button variant="outlined" onClick={register}>
              Register
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/" element={<MainContent />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
