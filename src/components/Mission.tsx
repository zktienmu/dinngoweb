const beliefs = [
  {
    title: "What we're building",
    body: "DeFi is moving from “single protocols” to “intent-driven” execution. Users simply express their trading intent, and Solvers handle the rest. Dinngo Labs sits at the heart of this transformation — exploring proprietary liquidity products, agent-native interfaces, and next-generation DeFi infrastructure.",
  },
  {
    title: "Beyond solving",
    body: "We're not just a Solver company. We're moving from “executing trades for other protocols” to “owning our own liquidity and trading infrastructure,” building next-generation DeFi products that only a team with Solver capabilities could create.",
  },
  {
    title: "Engineering-driven",
    body: "Every team member is expected to understand the full product picture, participate in strategy discussions, and stay sharp on market dynamics. We value open and transparent communication — good decisions come from thorough information sharing and candid dialogue.",
  },
];

export default function Mission() {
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
        <span className="pill-tag mb-6 bg-white/10 text-white">Mission</span>
        <h2 className="font-display text-[36px] md:text-[52px] leading-[1.08] tracking-tight text-white max-w-3xl">
          Complex financial mechanisms,
          <br />
          hidden behind simple products.
        </h2>
        <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-white/70 font-light">
          DeFi has the potential to reshape global financial infrastructure, but for most people it&apos;s still too complex. We hide blockchain&apos;s technical barriers behind the product, so users can focus on what they actually want to do.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {beliefs.map((b) => (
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
