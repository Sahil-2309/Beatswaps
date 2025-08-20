import React from 'react'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { useSpotifyAuth } from './hooks/useSpotifyAuth'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import { spotifyTheme } from './theme/theme'
import { Box, CircularProgress } from '@mui/material'

const App: React.FC = () => {
  const { token, login, logout, isLoading } = useSpotifyAuth()

  if (isLoading) {
    return (
      <ThemeProvider theme={spotifyTheme}>
        <CssBaseline />
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'background.default',
          }}
        >
          <CircularProgress size={60} color='primary' />
        </Box>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider theme={spotifyTheme}>
      <CssBaseline />
      {!token ? <Login onLogin={login} /> : <Dashboard onLogout={logout} />}
    </ThemeProvider>
  )
}

export default App
