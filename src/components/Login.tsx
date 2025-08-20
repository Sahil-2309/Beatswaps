import React from 'react'
import {
  Box,
  Button,
  Typography,
  Container,
  Card,
  CardContent,
} from '@mui/material'
import { LibraryMusic as SpotifyIcon } from '@mui/icons-material'

interface LoginProps {
  onLogin: () => void
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth='sm'>
        <Card elevation={8}>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <SpotifyIcon sx={{ fontSize: 80, color: 'primary.main', mb: 3 }} />
            <Typography variant='h1' gutterBottom color='text.primary'>
              Spotify Web App
            </Typography>
            <Typography variant='body1' color='text.secondary' sx={{ mb: 4 }}>
              Connect with your Spotify account to view your music library, top
              tracks, and playlists.
            </Typography>
            <Button
              variant='contained'
              size='large'
              onClick={onLogin}
              sx={{
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
              }}
            >
              Login with Spotify
            </Button>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default Login
