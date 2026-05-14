"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/#products", label: "Products" },
  { href: "/#about", label: "About" },
  { href: "/#mission", label: "Mission" },
  { href: "/careers", label: "Careers" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-hairline">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-[20px] tracking-tight text-ink"
        >
          Dinngo<span className="text-primary">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) =>
            l.href.startsWith("/#") ? (
              <a
                key={l.href}
                href={l.href}
                className="text-[15px] text-ink-secondary hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                className="text-[15px] text-ink-secondary hover:text-primary transition-colors"
              >
                {l.label}
              </Link>
            )
          )}
          <a
            href="https://github.com/dinngo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] text-ink-secondary hover:text-primary transition-colors"
          >
            GitHub
          </a>
          <ThemeToggle />
          <a
            href="mailto:support@dinngo.co"
            className="btn-primary text-sm"
          >
            Contact <span aria-hidden>→</span>
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="text-ink-secondary hover:text-primary"
            aria-label="Toggle menu"
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-hairline bg-background px-6 py-4 flex flex-col gap-4">
          {links.map((l) =>
            l.href.startsWith("/#") ? (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-[15px] text-ink-secondary hover:text-primary">
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-[15px] text-ink-secondary hover:text-primary">
                {l.label}
              </Link>
            )
          )}
          <a href="https://github.com/dinngo" target="_blank" rel="noopener noreferrer" className="text-[15px] text-ink-secondary hover:text-primary">
            GitHub
          </a>
          <a href="mailto:support@dinngo.co" className="btn-primary text-sm self-start mt-2">
            Contact <span aria-hidden>→</span>
          </a>
        </div>
      )}
    </nav>
  );
}
