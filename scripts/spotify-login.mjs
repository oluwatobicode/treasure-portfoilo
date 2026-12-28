// Run "npm run spotify" to connect your Spotify account, and again every 6 months
import { randomUUID } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";

const ENV_FILE = ".env.local";
const REDIRECT_URI = "http://127.0.0.1:8888/callback";
const SCOPES = "user-read-currently-playing user-read-recently-played";

if (existsSync(ENV_FILE)) process.loadEnvFile(ENV_FILE);
const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env;

if (!id || !secret) {
  console.error(`Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to ${ENV_FILE} first.`);
  process.exit(1);
}

// Proves the answer belongs to this login
const state = randomUUID();

async function getRefreshToken(code) {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}` },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });
  const data = await res.json();
  if (!data.refresh_token) throw new Error(data.error_description ?? "Spotify sent no token");
  return data.refresh_token;
}

function saveToken(token) {
  const lines = readFileSync(ENV_FILE, "utf8")
    .trimEnd()
    .split("\n")
    .filter((line) => !line.startsWith("SPOTIFY_REFRESH_TOKEN="));
  writeFileSync(ENV_FILE, [...lines, `SPOTIFY_REFRESH_TOKEN=${token}`, ""].join("\n"));
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== "/callback" || url.searchParams.get("state") !== state) {
    res.writeHead(404).end();
    return;
  }

  let message = "Spotify is connected. You can close this tab.";
  try {
    const code = url.searchParams.get("code");
    if (!code) throw new Error("You did not allow access");
    saveToken(await getRefreshToken(code));
    console.log(`\nDone. Your token is saved in ${ENV_FILE}.`);
  } catch (error) {
    message = "That did not work. Check your terminal.";
    console.error(`\nFailed: ${error.message}`);
    process.exitCode = 1;
  }
  res.end(message);
  server.close();
  server.closeAllConnections();
});

server.listen(8888, "127.0.0.1", () => {
  const params = new URLSearchParams({
    client_id: id,
    response_type: "code",
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    state,
  });
  console.log(`Open this link and click Agree:\n\nhttps://accounts.spotify.com/authorize?${params}`);
});
