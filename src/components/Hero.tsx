"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Hero() {
  const { t } = useLang();
  const stats = [
    { label: t.hero.statVolume, val: "$11B+" },
    { label: t.hero.statSlippage, val: "$70M+" },
    { label: t.hero.statCountries, val: "30+" },
    { label: t.hero.statSince, val: "2014" },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="gradient-mesh absolute inset-x-0 top-0 h-[640px] -z-10" aria-hidden />

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 md:pt-40 md:pb-32">
        <span className="pill-tag mb-6">{t.hero.chip}</span>

        <h1 className="font-display text-[44px] md:text-[68px] leading-[1.04] tracking-[-0.022em] text-ink max-w-3xl">
          {t.hero.headline1}
          <br />
          {t.hero.headline2}
        </h1>

        <p className="mt-6 max-w-2xl text-[18px] md:text-[19px] leading-relaxed text-ink-secondary font-light">
          {t.hero.body}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#products" className="btn-primary">
            {t.hero.cta1} <span aria-hidden>→</span>
          </Link>
          <Link href="/careers" className="btn-secondary">
            {t.hero.cta2}
          </Link>
        </div>

        <div className="mt-20 card-light p-2">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-hairline">
            {stats.map((s, i) => {
              // Tailwind v4 picks up string-literal class names below, so each
              // entry must be the full class — no template concatenation.
              const textClass = ["text-stat-1", "text-stat-2", "text-stat-3", "text-stat-4"][i];
              const bgClass = ["bg-stat-1", "bg-stat-2", "bg-stat-3", "bg-stat-4"][i];
              return (
                <div key={s.label} className="px-6 py-5">
                  <div
                    className={`font-display text-[28px] md:text-[32px] leading-none font-tabular ${textClass}`}
                  >
                    {s.val}
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-[12px] uppercase tracking-wider text-ink-mute font-medium">
                    <span
                      aria-hidden
                      className={`inline-block w-1.5 h-1.5 rounded-full ${bgClass}`}
                    />
                    {s.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
