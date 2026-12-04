import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Put the (small, Tailwind) CSS in the HTML so first paint doesn't wait on a stylesheet request.
    inlineCss: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
    qualities: [75, 80, 100],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    const securityHeaders = {
      source: "/:path*",
      headers: [
        // HTTPS only for a year. Subdomains are left out in case any still serve HTTP.
        { key: "Strict-Transport-Security", value: "max-age=31536000" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    };

    // Dev chunk names aren't content-hashed, so long-lived caching serves stale code.
    if (process.env.NODE_ENV !== "production") return [securityHeaders];
    // When two rules set the same header the last one wins, so the hashed-asset rule goes last.
    return [
      securityHeaders,
      {
        source: "/_next/image",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Files from /public (not content-hashed): a day, refreshed in the background.
        source: "/:path((?!_next/).*)\\.(ico|png|jpg|jpeg|gif|webp|avif|svg|woff2|mp4)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Immutable hashed build assets (JS, CSS, imported images, fonts) — safe to cache for a year.
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
