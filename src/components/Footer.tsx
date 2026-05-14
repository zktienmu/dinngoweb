"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();

  const productLinks = [
    { label: "Portus", href: "https://www.portus.xyz" },
    { label: "Furucombo", href: "https://furucombo.app" },
    { label: "Protocolink", href: "https://protocolink.com" },
  ];

  const companyLinks = [
    { label: t.footer.about, href: "/#about" },
    { label: t.footer.mission, href: "/#mission" },
    { label: t.footer.careers, href: "/careers" },
    { label: t.footer.contact, href: "mailto:support@dinngo.co" },
  ];

  const resourceLinks = [
    { label: t.footer.github, href: "https://github.com/dinngo" },
    { label: t.footer.docs, href: "https://docs.protocolink.com" },
  ];

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-[20px] tracking-tight text-ink">
              Dinngo<span className="text-primary">.</span>
            </div>
            <p className="mt-3 text-[14px] text-ink-mute leading-relaxed max-w-[220px]">
              {t.footer.tagline}
            </p>
          </div>

          <FooterColumn title={t.footer.products} links={productLinks} external />
          <FooterColumn title={t.footer.company} links={companyLinks} />
          <FooterColumn title={t.footer.resources} links={resourceLinks} external />
        </div>

        <div className="mt-12 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4 text-[13px] text-ink-mute">
          <span>© {new Date().getFullYear()} Dinngo Labs. {t.footer.rights}</span>
          <span className="font-tabular">{t.footer.location}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  external = false,
}: {
  title: string;
  links: { label: string; href: string }[];
  external?: boolean;
}) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-ink-mute mb-4 font-medium">
        {title}
      </div>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            {external || l.href.startsWith("http") || l.href.startsWith("mailto") ? (
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-[14px] text-ink-secondary hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ) : (
              <Link
                href={l.href}
                className="text-[14px] text-ink-secondary hover:text-primary transition-colors"
              >
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
