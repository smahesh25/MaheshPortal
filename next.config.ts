import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pin the workspace root so Turbopack doesn't walk up into the home directory.
  turbopack: { root: __dirname },
  // Writing moved to maheshsamudrala.blog. Permanently redirect the old
  // /blog URLs so existing links and search results don't 404.
  async redirects() {
    return [
      {
        source: "/blog",
        destination: "https://maheshsamudrala.blog",
        permanent: true,
      },
      {
        source: "/blog/:slug",
        destination: "https://maheshsamudrala.blog/:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
