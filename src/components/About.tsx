const timeline = [
  {
    year: "2014",
    body: "Founder Hsuan-Ting Chu enters the internet industry, building a social payment app in San Francisco.",
  },
  {
    year: "2015",
    body: "Team expands to the US and begins thinking about a more fundamental problem — how to make asset exchange faster and more efficient.",
  },
  {
    year: "2017",
    body: "Dinngo Labs brings blockchain into its products, building a hybrid DEX and obtaining a FinCEN MSB license — the world's first DEX to hold one.",
  },
  {
    year: "2020",
    body: "Launch Furucombo, pioneering the \"DeFi Lego\" concept. Annual transaction volume exceeds NT$120 billion by 2021.",
  },
  {
    year: "Now",
    body: "Building Protocolink developer SDK and Portus trade solver — evolving from frontend products to the foundational layer of DeFi infrastructure.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_1.4fr] gap-12 md:gap-20">
          <div>
            <span className="pill-tag mb-4">About</span>
            <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] tracking-tight text-ink">
              A simple question, answered for a decade.
            </h2>
            <p className="mt-6 text-[17px] text-ink-secondary font-light leading-relaxed">
              Why can&apos;t exchanging assets between two people be faster and more intuitive? Every transformation since has revolved around one belief: better technology makes financial services simpler.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <Fact label="Team" value="Engineering-led" />
              <Fact label="Based" value="Taipei, Taiwan" />
              <Fact label="Founded" value="2014" />
              <Fact
                label="Open source"
                value="github.com/dinngo"
                href="https://github.com/dinngo"
              />
            </div>
          </div>

          <ol className="relative border-l border-hairline pl-8 space-y-10">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[37px] top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-canvas" />
                <div className="font-display font-tabular text-[14px] text-primary uppercase tracking-wider">
                  {t.year}
                </div>
                <p className="mt-2 text-[16px] text-ink-secondary leading-relaxed font-light">
                  {t.body}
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
