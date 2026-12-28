import { connection } from "next/server";
import { getLatestTrack } from "@/lib/spotify";

export async function GET() {
  // Run on each request instead of at build time
  await connection();
  const track = await getLatestTrack();
  return Response.json(track, {
    headers: { "Cache-Control": "public, s-maxage=10" },
  });
}
