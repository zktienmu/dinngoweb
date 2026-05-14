"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLang } from "@/lib/i18n";
import { URLS } from "@/lib/external-urls";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  const links = [
    { href: "/#products", label: t.nav.products },
    { href: "/#about", label: t.nav.about },
    { href: "/#mission", label: t.nav.mission },
    { href: "/careers", label: t.nav.careers },
  ];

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
            href={URLS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] text-ink-secondary hover:text-primary transition-colors"
          >
            {t.nav.github}
          </a>
          <LanguageToggle />
          <ThemeToggle />
          <a href={URLS.contactEmail} className="btn-primary text-sm">
            {t.nav.contact} <span aria-hidden>→</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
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
          <a href={URLS.github} target="_blank" rel="noopener noreferrer" className="text-[15px] text-ink-secondary hover:text-primary">
            {t.nav.github}
          </a>
          <a href={URLS.contactEmail} className="btn-primary text-sm self-start mt-2">
            {t.nav.contact} <span aria-hidden>→</span>
          </a>
        </div>
      )}
    </nav>
  );
}
