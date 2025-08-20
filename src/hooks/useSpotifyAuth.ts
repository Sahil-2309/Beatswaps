import { useState, useEffect } from 'react'
import { spotifyService } from '../services/spotifyService'

const CLIENT_ID = process.env.REACT_APP_SPOTIFY_CLIENT_ID
const REDIRECT_URI =
  process.env.NODE_ENV === 'production'
    ? process.env.REACT_APP_REDIRECT_URI_PROD
    : process.env.REACT_APP_REDIRECT_URI_LOCAL
const AUTH_ENDPOINT = 'https://accounts.spotify.com/authorize'
const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token'
const SCOPES = [
  'user-read-private',
  'user-read-email',
  'user-top-read',
  'playlist-read-private',
  'user-library-read',
]

// PKCE helper functions
function generateRandomString(length: number): string {
  let text = ''
  const possible =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  for (let i = 0; i < length; i++) {
    text += possible.charAt(Math.floor(Math.random() * possible.length))
  }
  return text
}

async function generateCodeChallenge(codeVerifier: string): Promise<string> {
  const data = new TextEncoder().encode(codeVerifier)
  const digest = await window.crypto.subtle.digest('SHA-256', data)
  return btoa(
    String.fromCharCode.apply(null, Array.from(new Uint8Array(digest)))
  )
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

export const useSpotifyAuth = () => {
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const handleCallback = async () => {
      const urlParams = new URLSearchParams(window.location.search)
      const code = urlParams.get('code')
      const storedToken = spotifyService.getToken()

      if (code && !storedToken) {
        // We have an authorization code, exchange it for a token
        const codeVerifier = localStorage.getItem('code_verifier')
        if (codeVerifier) {
          try {
            const response = await fetch(TOKEN_ENDPOINT, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              body: new URLSearchParams({
                client_id: CLIENT_ID!,
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: REDIRECT_URI!,
                code_verifier: codeVerifier,
              }),
            })

            const data = await response.json()
            if (data.access_token) {
              spotifyService.setToken(data.access_token)
              setToken(data.access_token)
              localStorage.removeItem('code_verifier')
              // Clean up URL
              window.history.replaceState(
                {},
                document.title,
                window.location.pathname
              )
            }
          } catch (error) {
            console.error('Error exchanging code for token:', error)
          }
        }
      } else if (storedToken) {
        setToken(storedToken)
      }

      setIsLoading(false)
    }

    handleCallback()
  }, [])

  const login = async () => {
    const codeVerifier = generateRandomString(128)
    const codeChallenge = await generateCodeChallenge(codeVerifier)

    localStorage.setItem('code_verifier', codeVerifier)

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: CLIENT_ID!,
      scope: SCOPES.join(' '),
      redirect_uri: REDIRECT_URI!,
      code_challenge_method: 'S256',
      code_challenge: codeChallenge,
    })

    window.location.href = `${AUTH_ENDPOINT}?${params}`
  }

  const logout = () => {
    spotifyService.clearToken()
    localStorage.removeItem('code_verifier')
    setToken(null)
  }

  return { token, login, logout, isLoading }
}
