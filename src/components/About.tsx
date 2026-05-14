"use client";

import { useLang } from "@/lib/i18n";
import { URLS } from "@/lib/external-urls";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_1.4fr] gap-12 md:gap-20">
          <div>
            <span className="pill-tag mb-4">{t.about.eyebrow}</span>
            <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] tracking-tight text-ink">
              {t.about.title}
            </h2>
            <p className="mt-6 text-[17px] text-ink-secondary font-light leading-relaxed">
              {t.about.body}
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <Fact label={t.about.factTeam} value={t.about.valueEngineering} />
              <Fact label={t.about.factBased} value={t.about.valueTaipei} />
              <Fact label={t.about.factFounded} value="2014" />
              <Fact
                label={t.about.factOpenSource}
                value="github.com/dinngo"
                href={URLS.github}
              />
            </div>
          </div>

          <ol className="relative border-l border-hairline pl-8 space-y-10">
            {t.about.timeline.map((row) => (
              <li key={row.year} className="relative">
                <span className="absolute -left-[37px] top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-canvas" />
                <div className="font-display font-tabular text-[14px] text-primary uppercase tracking-wider">
                  {row.year}
                </div>
                <p className="mt-2 text-[16px] text-ink-secondary leading-relaxed font-light">
                  {row.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Fact({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-ink-mute font-medium">
        {label}
      </div>
      <div className="mt-1 text-[16px] text-ink">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary-deep transition-colors"
          >
            {value}
          </a>
        ) : (
          value
        )}
      </div>
    </div>
  );
}
