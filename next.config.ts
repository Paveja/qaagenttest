import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next's **.* pattern matches any dotted preview hostname; this option is dev-only.
  ...(process.env.NODE_ENV === "development" ? { allowedDevOrigins: ["**.*"] } : {}),
  serverExternalPackages: ["better-sqlite3"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self' https://revolte.ai https://*.revolte.ai; object-src 'none'; base-uri 'self'",
          },
        ],
      },
    ];
  },
};
export default nextConfig;
