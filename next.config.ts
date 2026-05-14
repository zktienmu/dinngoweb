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
              // No inline styles in our components or in the prerendered
              // /, /_not-found, /careers HTML. Hero stat tints use Tailwind
              // utilities (text-stat-N / bg-stat-N); Mission gradient uses
              // .gradient-mission; flag SVGs use .flag-frame; src/app/global-error.tsx
              // overrides Next's built-in inline-styled fallback for root errors.
              //
              // The remaining built-in fallback (_global-error.html) is only
              // served if global-error.tsx itself crashes — a triple fault.
              // In that rare case its inline styles will be blocked and the
              // page renders unstyled but readable. We accept that trade-off
              // to keep the policy strict for every normal request.
              "style-src 'self'",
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
