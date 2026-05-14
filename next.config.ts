import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Don't advertise the framework in responses.
  poweredByHeader: false,

  turbopack: {
    root: path.join(__dirname),
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "geolocation=(), microphone=(), camera=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // Strong cross-origin isolation. COOP gives us a clean window
          // boundary; CORP stops other sites from embedding our assets.
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Hash matches the theme-bootstrap inline script in
              // src/app/layout.tsx. If that script changes, recompute via:
              //   node -e 'console.log(require("crypto").createHash("sha256").update(SCRIPT).digest("base64"))'
              "script-src 'self' 'sha256-CvmoRLHabajDojG0FPXF9teP4Eaeg9qNCcNYdNkdKJk='",
              // Inline styles remain necessary for radial-gradient mesh
              // backgrounds rendered via style={{...}} on hero/mission sections.
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data:",
              // next/font self-hosts Google fonts at build time; no runtime
              // request to fonts.gstatic.com.
              "font-src 'self'",
              "connect-src 'self'",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "object-src 'none'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
