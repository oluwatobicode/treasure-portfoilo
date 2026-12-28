import type { Track } from "@/types/music";

interface SpotifyTrack {
  type: string;
  name: string;
  artists: { name: string }[];
  album: { images: { url: string }[] };
  external_urls: { spotify: string };
}

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const PLAYER_URL = "https://api.spotify.com/v1/me/player";

// Kept in memory because each access token works for an hour
let saved = { token: "", expiresAt: 0 };

async function getAccessToken(): Promise<string | null> {
  const {
    SPOTIFY_CLIENT_ID: id,
    SPOTIFY_CLIENT_SECRET: secret,
    SPOTIFY_REFRESH_TOKEN: refreshToken,
  } = process.env;
  if (!id || !secret || !refreshToken) return null;
  if (Date.now() < saved.expiresAt) return saved.token;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}` },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error("Spotify login has expired. Run: npm run spotify");
  const data = await res.json();
  // Renew a minute early
  saved = { token: data.access_token, expiresAt: Date.now() + (data.expires_in - 60) * 1000 };
  return saved.token;
}

async function askPlayer(path: string, token: string) {
  const res = await fetch(`${PLAYER_URL}/${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(5000),
  });
  // 204 means nothing is open on Spotify
  if (res.status === 204) return null;
  if (!res.ok) throw new Error(`Spotify answered ${res.status}`);
  return res.json();
}

const toTrack = (track: SpotifyTrack, isPlaying: boolean): Track => ({
  song: track.name,
  artist: track.artists.map((artist) => artist.name).join(", "),
  isPlaying,
  spotifyUrl: track.external_urls.spotify,
  // The second image is the medium size
  coverUrl: (track.album.images[1] ?? track.album.images[0])?.url,
});

// Returns the current song, or the last one played
export async function getLatestTrack(): Promise<Track | null> {
  try {
    const token = await getAccessToken();
    if (!token) return null;

    const current = await askPlayer("currently-playing", token);
    if (current?.item?.type === "track") return toTrack(current.item, current.is_playing);

    const recent = await askPlayer("recently-played?limit=1", token);
    const last = recent?.items?.[0]?.track;
    return last ? toTrack(last, false) : null;
  } catch (error) {
    console.error("Now playing:", error instanceof Error ? error.message : error);
    return null;
  }
}
