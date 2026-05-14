"use client";

import { useLang } from "@/lib/i18n";

export default function Products() {
  const { t } = useLang();

  const products = [
    {
      id: "portus",
      name: "Portus",
      tagline: t.products.portus.tagline,
      description: t.products.portus.description,
      stats: [
        { key: t.products.statAnnualVolume, val: "$11B+" },
        { key: t.products.statPositiveSlippage, val: "$70M+" },
        { key: t.products.statCountries, val: "30+" },
      ],
      badges: ["CoW Protocol", "UniswapX"],
      links: [{ label: "portus.xyz", href: "https://www.portus.xyz" }],
    },
    {
      id: "furucombo",
      name: "Furucombo",
      tagline: t.products.furucombo.tagline,
      description: t.products.furucombo.description,
      stats: [
        { key: t.products.statProtocols, val: "80+" },
        { key: t.products.statChains, val: "10+" },
      ],
      badges: ["Aave", "Compound", "Morpho", "Uniswap"],
      links: [
        { label: "furucombo.app", href: "https://furucombo.app" },
        { label: t.products.linkDocs, href: "https://docs.furucombo.app" },
      ],
    },
    {
      id: "protocolink",
      name: "Protocolink",
      tagline: t.products.protocolink.tagline,
      description: t.products.protocolink.description,
      stats: [
        { key: t.products.statIntegrations, val: "87+" },
        { key: t.products.statChains, val: "10+" },
      ],
      badges: ["TypeScript", "Go", "Open source"],
      links: [
        { label: "protocolink.com", href: "https://protocolink.com" },
        { label: t.products.linkDocs, href: "https://docs.protocolink.com" },
        { label: t.products.linkGithub, href: "https://github.com/dinngo" },
      ],
    },
  ];

  return (
    <section id="products" className="py-24 md:py-32 bg-canvas-soft">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <span className="pill-tag mb-4">{t.products.eyebrow}</span>
          <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] tracking-tight text-ink">
            {t.products.title}
          </h2>
          <p className="mt-4 text-[17px] text-ink-secondary font-light leading-relaxed">
            {t.products.subtitle}
          </p>
        </div>

        <div className="space-y-6">
          {products.map((product) => (
            <article
              key={product.id}
              className="card-light p-8 md:p-10 transition-shadow hover:shadow-[0_2px_4px_rgba(13,37,61,0.06),0_24px_48px_rgba(13,37,61,0.08)]"
            >
              <div className="grid md:grid-cols-[1.2fr_1fr] gap-10">
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="font-display text-[28px] md:text-[32px] text-ink leading-tight">
                      {product.name}
                    </h3>
                    <span className="text-[15px] text-ink-mute">— {product.tagline}</span>
                  </div>

                  <p className="mt-5 text-[16px] text-ink-secondary font-light leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {product.badges.map((b) => (
                      <span key={b} className="pill-tag">
                        {b}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-5">
                    {product.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] text-primary hover:text-primary-deep transition-colors inline-flex items-center gap-1"
                      >
                        {link.label} <span aria-hidden>→</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="bg-canvas-soft rounded-xl p-6 border border-hairline self-start w-full">
                  <div className="text-[11px] uppercase tracking-wider text-ink-mute font-medium mb-4">
                    {t.products.byNumbers}
                  </div>
                  <dl className="space-y-3">
                    {product.stats.map((s) => (
                      <div key={s.key} className="flex items-baseline justify-between border-b border-hairline pb-2 last:border-0 last:pb-0">
                        <dt className="text-[14px] text-ink-mute">{s.key}</dt>
                        <dd className="font-display font-tabular text-[20px] text-ink">{s.val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
