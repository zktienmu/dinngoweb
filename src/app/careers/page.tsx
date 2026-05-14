import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers — Dinngo Labs",
  description:
    "Join Dinngo Labs and build the future of DeFi infrastructure. Open positions across engineering and research.",
};

const values = [
  {
    title: "Engineering driven",
    description:
      "We're an engineering-led team. Everyone is expected to understand the full product picture, participate in strategy discussions, and stay sharp on market dynamics.",
  },
  {
    title: "Open & transparent",
    description:
      "We value open and transparent communication. Good decisions come from thorough information sharing and candid dialogue.",
  },
  {
    title: "Deep ownership",
    description:
      "Every team member is more than just an executor. You own your domain end to end, from architecture to deployment.",
  },
  {
    title: "DeFi native",
    description:
      "We use what we build. Deep technical expertise in smart contracts, MEV research, and intent-based systems.",
  },
];

const perks = [
  { title: "Remote friendly", body: "Work from anywhere — Taipei HQ for those who want it." },
  { title: "Token comp", body: "Aligned incentives across products and the team." },
  { title: "Conferences", body: "Ethereum and DeFi events worldwide, fully covered." },
  { title: "Open source", body: "Your work ships publicly under github.com/dinngo." },
];

const openings = [
  { title: "Senior Solidity Engineer", team: "Portus", location: "Taipei / Remote", type: "Full-time" },
  { title: "Backend Engineer (Go)", team: "Portus", location: "Taipei / Remote", type: "Full-time" },
  { title: "Senior Frontend Engineer", team: "Furucombo", location: "Taipei / Remote", type: "Full-time" },
  { title: "DeFi Research Analyst", team: "Dinngo", location: "Taipei / Remote", type: "Full-time" },
];

const APPLY_URL =
  "https://portusxyz.notion.site/Portus-is-hiring-1b5b01de1bc4802b9737c411056e77e7";

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="gradient-mesh absolute inset-x-0 top-0 h-[520px] -z-10" aria-hidden />
        <div className="max-w-6xl mx-auto px-6 pt-32 pb-16 md:pt-40 md:pb-20">
          <span className="pill-tag mb-6">We&apos;re hiring</span>
          <h1 className="font-display text-[44px] md:text-[64px] leading-[1.04] tracking-[-0.022em] text-ink max-w-3xl">
            Build the future of DeFi
            <br />
            with us.
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-ink-secondary font-light">
            We&apos;re an engineering-driven team building DeFi infrastructure from Taipei. Technical depth spans smart contract development, MEV research, on-chain trade routing, and intent-based architecture.
          </p>
          <div className="mt-8">
            <a href="#open-roles" className="btn-primary">
              See open roles <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card-light p-7 md:p-8">
                <div className="font-display text-[20px] text-ink">{v.title}</div>
                <p className="mt-3 text-[16px] text-ink-secondary leading-relaxed font-light">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 bg-canvas-soft">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-display text-[32px] md:text-[40px] leading-tight tracking-tight text-ink mb-10">
            Perks
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((p) => (
              <div key={p.title} className="card-light p-6">
                <div className="font-display text-[18px] text-ink">{p.title}</div>
                <p className="mt-2 text-[14px] text-ink-mute leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="open-roles" className="py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <h2 className="font-display text-[32px] md:text-[40px] leading-tight tracking-tight text-ink">
              Open roles
            </h2>
            <span className="text-[14px] text-ink-mute font-tabular">
              {openings.length} positions open
            </span>
          </div>

          <div className="card-light divide-y divide-hairline overflow-hidden">
            {openings.map((job) => (
              <a
                key={job.title}
                href={APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-6 md:px-8 py-6 hover:bg-canvas-soft transition-colors group"
              >
                <div className="grid md:grid-cols-[1.4fr_140px_180px_auto] gap-4 items-center">
                  <div>
                    <div className="font-display text-[20px] text-ink group-hover:text-primary transition-colors">
                      {job.title}
                    </div>
                    <div className="md:hidden mt-1 text-[14px] text-ink-mute">
                      {job.team} · {job.location} · {job.type}
                    </div>
                  </div>
                  <div className="hidden md:block text-[14px] text-ink-mute">{job.team}</div>
                  <div className="hidden md:block text-[14px] text-ink-mute">{job.location}</div>
                  <div className="hidden md:flex justify-end">
                    <span className="text-primary text-[15px] inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Apply <span aria-hidden>→</span>
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <p className="mt-10 text-[15px] text-ink-mute">
            Don&apos;t see a match?{" "}
            <a
              href="mailto:support@dinngo.co"
              className="text-primary hover:text-primary-deep transition-colors"
            >
              support@dinngo.co
            </a>
          </p>

          <div className="mt-12">
            <Link
              href="/"
              className="text-[15px] text-ink-secondary hover:text-primary transition-colors inline-flex items-center gap-1"
            >
              <span aria-hidden>←</span> Back home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
