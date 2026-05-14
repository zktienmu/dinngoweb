const products = [
  {
    id: "portus",
    name: "Portus",
    tagline: "Intent-based trade solver.",
    description:
      "Active on major intent protocols like CoW Protocol and UniswapX, Portus finds the optimal execution path and price for users on-chain. Processing over $11 billion in annual trade volume, serving users from 30+ countries with Europe and the US as primary markets.",
    stats: [
      { key: "Annual volume", val: "$11B+" },
      { key: "Positive slippage", val: "$70M+" },
      { key: "Countries", val: "30+" },
    ],
    badges: ["CoW Protocol", "UniswapX"],
    links: [{ label: "portus.xyz", href: "https://www.portus.xyz" }],
    accent: "primary" as const,
  },
  {
    id: "furucombo",
    name: "Furucombo",
    tagline: "DeFi aggregation platform.",
    description:
      "A drag-and-drop DeFi aggregation platform that lets users combine multiple protocol operations into a single transaction — no code required. Pioneered the \"DeFi Lego\" concept, with annual transaction volume exceeding NT$120 billion by 2021.",
    stats: [
      { key: "Protocols", val: "80+" },
      { key: "Chains", val: "10+" },
    ],
    badges: ["Aave", "Compound", "Morpho", "Uniswap"],
    links: [
      { label: "furucombo.app", href: "https://furucombo.app" },
      { label: "Docs", href: "https://docs.furucombo.app" },
    ],
    accent: "ruby" as const,
  },
  {
    id: "protocolink",
    name: "Protocolink",
    tagline: "DeFi developer SDK & API.",
    description:
      "Developer-facing infrastructure offering highly composable APIs and SDKs. Integrate multiple DeFi protocol functionalities without writing smart contracts. Supports Ethereum, Arbitrum, Base, Polygon, Optimism and more.",
    stats: [
      { key: "Integrations", val: "87+" },
      { key: "Chains", val: "10+" },
    ],
    badges: ["TypeScript", "Go", "Open source"],
    links: [
      { label: "protocolink.com", href: "https://protocolink.com" },
      { label: "Docs", href: "https://docs.protocolink.com" },
      { label: "GitHub", href: "https://github.com/dinngo" },
    ],
    accent: "primary" as const,
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24 md:py-32 bg-canvas-soft">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <span className="pill-tag mb-4">Products</span>
          <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] tracking-tight text-ink">
            Infrastructure for the next era of DeFi.
          </h2>
          <p className="mt-4 text-[17px] text-ink-secondary font-light leading-relaxed">
            Three products covering trade execution, composability, and developer integrations — used by builders and traders across 30+ countries.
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

                  <p className="mt-5 text-[16px] text-ink-secondary leading-relaxed font-light">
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
                    By the numbers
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
