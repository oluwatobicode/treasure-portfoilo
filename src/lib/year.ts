import { cacheLife } from "next/cache";

// Cached so the pages can still be built ahead of time
export async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
