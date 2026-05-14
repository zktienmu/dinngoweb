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
              // 'unsafe-inline' is required because Next.js emits multiple
              // inline RSC payload scripts (`self.__next_f.push(...)`) per
              // prerendered page; their content is dynamic per route and
              // per build, so a static hash list is unworkable, and nonces
              // require dynamic rendering (we ship fully static).
              //
              // Acceptable trade-off here: this site has no user-controlled
              // HTML or query reflection, and the only dangerouslySetInnerHTML
              // is the static theme bootstrap in layout.tsx — so there is no
              // inline-script XSS surface that 'self' would protect against.
              "script-src 'self' 'unsafe-inline'",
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
