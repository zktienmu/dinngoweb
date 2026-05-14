"use client";

// Replaces Next.js's built-in global error fallback. The built-in version
// uses inline style attributes, which trip `style-src 'self'` in our CSP.
// This version is class-only so the strict CSP holds even when the root
// layout fails to render.
import "./globals.css";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex items-center justify-center px-6 bg-canvas text-foreground">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Something went wrong</h1>
            <p className="text-muted mb-8">An unexpected error occurred.</p>
            <button onClick={reset} className="btn-primary">
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
