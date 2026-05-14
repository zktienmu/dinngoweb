"use client";

import { useLang } from "@/lib/i18n";

export default function Mission() {
  const { t } = useLang();

  return (
    <section id="mission" className="relative py-24 md:py-32 bg-brand-dark-900 text-on-primary overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 -z-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 80% 10%, rgba(122,109,255,0.7), transparent 60%), radial-gradient(ellipse 60% 60% at 15% 90%, rgba(249,107,238,0.45), transparent 60%)",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6">
        <span className="pill-tag mb-6 bg-white/10 text-white">{t.mission.eyebrow}</span>
        <h2 className="font-display text-[36px] md:text-[52px] leading-[1.08] tracking-tight text-white max-w-3xl">
          {t.mission.title1}
          <br />
          {t.mission.title2}
        </h2>
        <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-white/70 font-light">
          {t.mission.body}
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {t.mission.beliefs.map((b) => (
            <div
              key={b.title}
              className="rounded-xl p-7 bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <div className="font-display text-[20px] text-white mb-3">{b.title}</div>
              <p className="text-[15px] text-white/70 leading-relaxed font-light">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
