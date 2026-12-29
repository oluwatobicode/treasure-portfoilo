import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // Ignore the lock file in the folder above
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Keep links from the old portfolio working
  async redirects() {
    return [
      // Send the www address to the main one, so search engines see one site
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.treasureodetokun.xyz" }],
        destination: "https://treasureodetokun.xyz/:path*",
        permanent: true,
      },
      { source: "/work/saintvalor", destination: "/work/saint-valor", permanent: true },
      { source: "/work/:slug(afritailor|crystal|hyssopus)", destination: "/work", permanent: false },
      { source: "/writing/:path*", destination: "/", permanent: false },
      { source: "/speaking", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
