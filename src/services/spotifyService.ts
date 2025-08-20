import { SpotifyUser, SpotifyTrack, SpotifyPlaylist } from '../types/spotify'

const SPOTIFY_API_BASE_URL = 'https://api.spotify.com/v1'

class SpotifyService {
  private token: string | null = null

  setToken(token: string) {
    this.token = token
    localStorage.setItem('spotify_token', token)
  }

  getToken(): string | null {
    if (!this.token) {
      this.token = localStorage.getItem('spotify_token')
    }
    return this.token
  }

  clearToken() {
    this.token = null
    localStorage.removeItem('spotify_token')
  }

  private async makeRequest<T>(endpoint: string): Promise<T> {
    const token = this.getToken()
    if (!token) {
      throw new Error('No access token available')
    }

    const response = await fetch(`${SPOTIFY_API_BASE_URL}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      if (response.status === 401) {
        this.clearToken()
        throw new Error('Token expired')
      }
      throw new Error(`API request failed: ${response.statusText}`)
    }

    return response.json()
  }

  async getCurrentUser(): Promise<SpotifyUser> {
    return this.makeRequest<SpotifyUser>('/me')
  }

  async getUserPlaylists(): Promise<{ items: SpotifyPlaylist[] }> {
    return this.makeRequest<{ items: SpotifyPlaylist[] }>('/me/playlists')
  }

  async getTopTracks(): Promise<{ items: SpotifyTrack[] }> {
    return this.makeRequest<{ items: SpotifyTrack[] }>(
      '/me/top/tracks?limit=20'
    )
  }

  async searchTracks(
    query: string
  ): Promise<{ tracks: { items: SpotifyTrack[] } }> {
    const encodedQuery = encodeURIComponent(query)
    return this.makeRequest<{ tracks: { items: SpotifyTrack[] } }>(
      `/search?q=${encodedQuery}&type=track&limit=20`
    )
  }
}

export const spotifyService = new SpotifyService()
