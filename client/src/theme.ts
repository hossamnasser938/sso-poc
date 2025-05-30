import { createTheme } from '@mui/material/styles';

const CLIENT_COLOR = process.env.REACT_APP_CLIENT_COLOR || '#2196f3';

export const theme = createTheme({
  palette: {
    primary: {
      main: CLIENT_COLOR,
    },
    // Add a secondary color using a different shade of the primary color
    secondary: {
      main: CLIENT_COLOR,
      light: CLIENT_COLOR,
      dark: CLIENT_COLOR,
    },
  },
  components: {
    // Ensure buttons use the theme color
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
        contained: {
          backgroundColor: CLIENT_COLOR,
          '&:hover': {
            backgroundColor: CLIENT_COLOR,
            opacity: 0.9,
          },
        },
      },
    },
    // Ensure AppBar uses the theme color
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: CLIENT_COLOR,
        },
      },
    },
  },
}); 