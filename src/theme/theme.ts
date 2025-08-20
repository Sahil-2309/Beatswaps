import { createTheme } from '@mui/material/styles'

export const spotifyTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#1db954',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#191414',
    },
    background: {
      default: '#191414',
      paper: '#282828',
    },
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.7)',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          textTransform: 'none',
          fontSize: '1rem',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#282828',
          borderRadius: 8,
        },
      },
    },
  },
})
