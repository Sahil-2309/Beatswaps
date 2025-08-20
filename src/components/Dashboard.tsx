import React, { useState, useEffect } from 'react'
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  CardMedia,
  Avatar,
  Button,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Chip,
  CircularProgress,
  AppBar,
  Toolbar,
} from '@mui/material'
import Grid from '@mui/material/Grid'
import {
  Logout as LogoutIcon,
  MusicNote as MusicIcon,
  QueueMusic as PlaylistIcon,
} from '@mui/icons-material'
import { spotifyService } from '../services/spotifyService'
import { SpotifyUser, SpotifyTrack, SpotifyPlaylist } from '../types/spotify'

interface DashboardProps {
  onLogout: () => void
}

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  )
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [user, setUser] = useState<SpotifyUser | null>(null)
  const [topTracks, setTopTracks] = useState<SpotifyTrack[]>([])
  const [playlists, setPlaylists] = useState<SpotifyPlaylist[]>([])
  const [loading, setLoading] = useState(true)
  const [tabValue, setTabValue] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userData, tracksData, playlistsData] = await Promise.all([
          spotifyService.getCurrentUser(),
          spotifyService.getTopTracks(),
          spotifyService.getUserPlaylists(),
        ])

        setUser(userData)
        setTopTracks(tracksData.items)
        setPlaylists(playlistsData.items)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue)
  }

  if (loading) {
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
        <CircularProgress size={60} color='primary' />
      </Box>
    )
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <AppBar position='sticky' sx={{ bgcolor: 'background.paper' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Avatar
              src={user?.images?.[0]?.url}
              sx={{ width: 50, height: 50, mr: 2 }}
            />
            <Box>
              <Typography variant='h6' color='text.primary'>
                Welcome, {user?.display_name}!
              </Typography>
              <Typography variant='body2' color='text.secondary'>
                {user?.followers.total} followers
              </Typography>
            </Box>
          </Box>
          <Button
            variant='outlined'
            startIcon={<LogoutIcon />}
            onClick={onLogout}
            color='primary'
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth='lg' sx={{ py: 3 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            textColor='primary'
            indicatorColor='primary'
          >
            <Tab
              icon={<MusicIcon />}
              label='Top Tracks'
              iconPosition='start'
              sx={{ textTransform: 'none', fontSize: '1rem' }}
            />
            <Tab
              icon={<PlaylistIcon />}
              label='Playlists'
              iconPosition='start'
              sx={{ textTransform: 'none', fontSize: '1rem' }}
            />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          <Typography variant='h2' gutterBottom color='text.primary'>
            Your Top Tracks
          </Typography>
          <List>
            {topTracks.map((track, index) => (
              <Card key={track.id} sx={{ mb: 2 }}>
                <ListItem>
                  <Chip
                    label={`#${index + 1}`}
                    color='primary'
                    size='small'
                    sx={{ mr: 2, minWidth: 50 }}
                  />
                  <ListItemAvatar>
                    <Avatar
                      variant='square'
                      src={track.album.images[2]?.url}
                      sx={{ width: 60, height: 60 }}
                    >
                      <MusicIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography variant='h6' color='text.primary'>
                        {track.name}
                      </Typography>
                    }
                    secondary={
                      <Typography variant='body2' color='text.secondary'>
                        {track.artists.map((artist) => artist.name).join(', ')}{' '}
                        • {track.album.name}
                      </Typography>
                    }
                    sx={{ ml: 2 }}
                  />
                </ListItem>
              </Card>
            ))}
          </List>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Typography variant='h2' gutterBottom color='text.primary'>
            Your Playlists
          </Typography>
          <Grid container spacing={3}>
            {playlists.map((playlist) => (
              <Grid container spacing={3}>
                {playlists.map((playlist) => (
                  <Grid
                    size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                    key={playlist.id}
                  >
                    {' '}
                    {/* ✅ New syntax */}
                    <Card sx={{ height: '100%' }}>
                      <CardMedia
                        component='img'
                        height='200'
                        image={
                          playlist.images[0]?.url ||
                          'https://via.placeholder.com/300x300?text=No+Image'
                        }
                        alt={playlist.name}
                      />
                      <CardContent>
                        <Typography
                          variant='h6'
                          color='text.primary'
                          gutterBottom
                          noWrap
                        >
                          {playlist.name}
                        </Typography>
                        <Typography variant='body2' color='text.secondary'>
                          {playlist.tracks.total} tracks
                        </Typography>
                        {playlist.description && (
                          <Typography
                            variant='body2'
                            color='text.secondary'
                            sx={{
                              mt: 1,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {playlist.description}
                          </Typography>
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ))}
          </Grid>
        </TabPanel>
      </Container>
    </Box>
  )
}

export default Dashboard
