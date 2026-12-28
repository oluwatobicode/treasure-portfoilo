import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Pages built ahead of time are served from the site's own files, so no storage bucket is needed
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
