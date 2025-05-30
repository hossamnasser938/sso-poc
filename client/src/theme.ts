import { createTheme } from '@mui/material/styles';

const CLIENT_COLOR = process.env.REACT_APP_CLIENT_COLOR || '#2196f3';

export const theme = createTheme({
  palette: {
    primary: {
      main: CLIENT_COLOR,
    },
  },
}); 