import Link from "next/link";

const stats = [
  { label: "Annual volume", val: "$11B+" },
  { label: "Positive slippage", val: "$70M+" },
  { label: "Countries", val: "30+" },
  { label: "Since", val: "2014" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="gradient-mesh absolute inset-x-0 top-0 h-[640px] -z-10" aria-hidden />

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 md:pt-40 md:pb-32">
        <span className="pill-tag mb-6">DeFi Infrastructure · Since 2014</span>

        <h1 className="font-display text-[44px] md:text-[68px] leading-[1.04] tracking-[-0.022em] text-ink max-w-3xl">
          Better technology,
          <br />
          simpler finance.
        </h1>

        <p className="mt-6 max-w-2xl text-[18px] md:text-[19px] leading-relaxed text-ink-secondary font-light">
          Dinngo Labs builds the rails that move money faster — from composable
          strategies to intent-based execution, our products power the next
          generation of financial infrastructure.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/#products" className="btn-primary">
            Explore products <span aria-hidden>→</span>
          </a>
          <Link href="/careers" className="btn-secondary">
            We&apos;re hiring
          </Link>
        </div>

        <div className="mt-20 card-light p-2">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-hairline">
            {stats.map((s) => (
              <div key={s.label} className="px-6 py-5">
                <div className="font-display text-[28px] md:text-[32px] text-ink leading-none font-tabular">
                  {s.val}
                </div>
                <div className="mt-2 text-[12px] uppercase tracking-wider text-ink-mute font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
