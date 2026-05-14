import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Color swatches — Dinngo Labs",
  robots: { index: false, follow: false },
};

type Scheme = {
  id: string;
  name: string;
  primary: string;
  deep: string;
  soft: string;
  bgSubdued: string;
  ink: string;
  dark900: string;
  cream: string;
  // mesh radial stops as rgba strings (innermost to outermost positions)
  meshA: string;
  meshB: string;
  meshC: string;
  meshD: string;
  baseTop: string; // bottom linear stop start color
  // optional: 4 distinct accent hues used per-stat to demo multi-color identity
  accents?: [string, string, string, string];
};

const schemes: Scheme[] = [
  {
    id: "cobalt",
    name: "Cobalt — institutional blue",
    primary: "#1d4ed8",
    deep: "#1e40af",
    soft: "#3b82f6",
    bgSubdued: "#dbeafe",
    ink: "#0f1d36",
    dark900: "#0c1e3e",
    cream: "#eff6ff",
    meshA: "rgba(239, 246, 255, 0.95)",
    meshB: "rgba(191, 219, 254, 0.78)",
    meshC: "rgba(96, 165, 250, 0.55)",
    meshD: "rgba(29, 78, 216, 0.40)",
    baseTop: "#eff6ff",
  },
  {
    id: "petrol",
    name: "Petrol / teal — moody",
    primary: "#0e514e",
    deep: "#083d3a",
    soft: "#14b8a6",
    bgSubdued: "#ccfbf1",
    ink: "#0f1d1c",
    dark900: "#062d2a",
    cream: "#ecfeff",
    meshA: "rgba(236, 254, 255, 0.95)",
    meshB: "rgba(165, 243, 252, 0.70)",
    meshC: "rgba(45, 212, 191, 0.45)",
    meshD: "rgba(14, 81, 78, 0.36)",
    baseTop: "#ecfeff",
  },
  {
    id: "crimson",
    name: "Crimson — bold red",
    primary: "#b91c1c",
    deep: "#991b1b",
    soft: "#dc2626",
    bgSubdued: "#fee2e2",
    ink: "#1c0f10",
    dark900: "#3a0d0d",
    cream: "#fff1f2",
    meshA: "rgba(255, 241, 242, 0.95)",
    meshB: "rgba(254, 205, 211, 0.72)",
    meshC: "rgba(252, 165, 165, 0.55)",
    meshD: "rgba(185, 28, 28, 0.40)",
    baseTop: "#fff1f2",
  },
  {
    id: "cyan",
    name: "Sky cyan — bright fintech",
    primary: "#0891b2",
    deep: "#0e7490",
    soft: "#06b6d4",
    bgSubdued: "#cffafe",
    ink: "#0c1c20",
    dark900: "#06343d",
    cream: "#ecfeff",
    meshA: "rgba(236, 254, 255, 0.95)",
    meshB: "rgba(165, 243, 252, 0.78)",
    meshC: "rgba(34, 211, 238, 0.45)",
    meshD: "rgba(8, 145, 178, 0.36)",
    baseTop: "#ecfeff",
  },
  {
    id: "plum",
    name: "Plum — deep mahogany",
    primary: "#7c2d12",
    deep: "#601e0c",
    soft: "#9a3412",
    bgSubdued: "#ffe4d6",
    ink: "#1c1410",
    dark900: "#2a1107",
    cream: "#fff7ed",
    meshA: "rgba(255, 247, 237, 0.95)",
    meshB: "rgba(254, 215, 170, 0.72)",
    meshC: "rgba(251, 146, 60, 0.40)",
    meshD: "rgba(124, 45, 18, 0.36)",
    baseTop: "#fff7ed",
  },
  {
    id: "charcoal",
    name: "Charcoal — sober monochrome",
    primary: "#1f2937",
    deep: "#0f172a",
    soft: "#475569",
    bgSubdued: "#e2e8f0",
    ink: "#0f172a",
    dark900: "#0f172a",
    cream: "#f8fafc",
    meshA: "rgba(248, 250, 252, 0.95)",
    meshB: "rgba(226, 232, 240, 0.78)",
    meshC: "rgba(148, 163, 184, 0.40)",
    meshD: "rgba(71, 85, 105, 0.28)",
    baseTop: "#f8fafc",
  },
  {
    id: "olive",
    name: "Olive — earthy quiet",
    primary: "#4d5c1e",
    deep: "#3a4716",
    soft: "#84a93a",
    bgSubdued: "#e8efce",
    ink: "#1a1d10",
    dark900: "#1f2611",
    cream: "#f7faec",
    meshA: "rgba(247, 250, 236, 0.95)",
    meshB: "rgba(217, 232, 168, 0.72)",
    meshC: "rgba(132, 169, 58, 0.40)",
    meshD: "rgba(77, 92, 30, 0.34)",
    baseTop: "#f7faec",
  },
  {
    id: "magenta",
    name: "Magenta — bold pink",
    primary: "#be185d",
    deep: "#9f1652",
    soft: "#ec4899",
    bgSubdued: "#fce7f3",
    ink: "#1c0f17",
    dark900: "#3d0a2a",
    cream: "#fdf2f8",
    meshA: "rgba(253, 242, 248, 0.95)",
    meshB: "rgba(251, 207, 232, 0.72)",
    meshC: "rgba(244, 114, 182, 0.45)",
    meshD: "rgba(190, 24, 93, 0.34)",
    baseTop: "#fdf2f8",
  },

  // — 彩色一點 (vivid) —

  {
    id: "tangerine",
    name: "Tangerine — warm orange",
    primary: "#ea580c",
    deep: "#c2410c",
    soft: "#fb923c",
    bgSubdued: "#ffedd5",
    ink: "#1c1208",
    dark900: "#3a1605",
    cream: "#fff7ed",
    meshA: "rgba(255, 247, 237, 0.95)",
    meshB: "rgba(254, 215, 170, 0.78)",
    meshC: "rgba(251, 146, 60, 0.50)",
    meshD: "rgba(234, 88, 12, 0.40)",
    baseTop: "#fff7ed",
  },
  {
    id: "spring",
    name: "Spring green — clean vivid",
    primary: "#10b981",
    deep: "#059669",
    soft: "#34d399",
    bgSubdued: "#d1fae5",
    ink: "#0e1c17",
    dark900: "#053826",
    cream: "#ecfdf5",
    meshA: "rgba(236, 253, 245, 0.95)",
    meshB: "rgba(167, 243, 208, 0.78)",
    meshC: "rgba(52, 211, 153, 0.55)",
    meshD: "rgba(16, 185, 129, 0.40)",
    baseTop: "#ecfdf5",
  },
  {
    id: "sky",
    name: "Sky blue — friendly fintech",
    primary: "#0ea5e9",
    deep: "#0284c7",
    soft: "#38bdf8",
    bgSubdued: "#e0f2fe",
    ink: "#0c1722",
    dark900: "#082848",
    cream: "#f0f9ff",
    meshA: "rgba(240, 249, 255, 0.95)",
    meshB: "rgba(186, 230, 253, 0.78)",
    meshC: "rgba(56, 189, 248, 0.55)",
    meshD: "rgba(14, 165, 233, 0.40)",
    baseTop: "#f0f9ff",
  },
  {
    id: "coral",
    name: "Coral — modern pink-red",
    primary: "#f43f5e",
    deep: "#e11d48",
    soft: "#fb7185",
    bgSubdued: "#ffe4e6",
    ink: "#1c1010",
    dark900: "#3d0d18",
    cream: "#fff1f2",
    meshA: "rgba(255, 241, 242, 0.95)",
    meshB: "rgba(254, 205, 211, 0.78)",
    meshC: "rgba(251, 113, 133, 0.55)",
    meshD: "rgba(244, 63, 94, 0.40)",
    baseTop: "#fff1f2",
  },
  {
    id: "amber",
    name: "Amber — warm gold",
    primary: "#d97706",
    deep: "#b45309",
    soft: "#f59e0b",
    bgSubdued: "#fef3c7",
    ink: "#1c1408",
    dark900: "#3a1f05",
    cream: "#fffbeb",
    meshA: "rgba(255, 251, 235, 0.95)",
    meshB: "rgba(253, 230, 138, 0.78)",
    meshC: "rgba(251, 191, 36, 0.55)",
    meshD: "rgba(217, 119, 6, 0.40)",
    baseTop: "#fffbeb",
  },
  {
    id: "hibiscus",
    name: "Hibiscus — soft hot pink",
    primary: "#db2777",
    deep: "#be185d",
    soft: "#ec4899",
    bgSubdued: "#fbcfe8",
    ink: "#1c0e17",
    dark900: "#3d0a2a",
    cream: "#fdf2f8",
    meshA: "rgba(253, 242, 248, 0.95)",
    meshB: "rgba(251, 207, 232, 0.78)",
    meshC: "rgba(236, 72, 153, 0.50)",
    meshD: "rgba(219, 39, 119, 0.40)",
    baseTop: "#fdf2f8",
  },

  // — Multi-color themes — primary stays steady; 4 brand accents
  //   rotate across stats so the palette identity shows on one page.

  {
    id: "sunset",
    name: "Sunset — fuchsia + warm spectrum",
    primary: "#db2777",
    deep: "#be185d",
    soft: "#f472b6",
    bgSubdued: "#fce7f3",
    ink: "#1c0f17",
    dark900: "#3d0a4d",
    cream: "#fdf2f8",
    meshA: "rgba(255, 237, 213, 0.95)",
    meshB: "rgba(252, 165, 165, 0.65)",
    meshC: "rgba(236, 72, 153, 0.55)",
    meshD: "rgba(168, 85, 247, 0.42)",
    baseTop: "#fff7ed",
    accents: ["#f97316", "#fbbf24", "#ec4899", "#a855f7"],
  },
  {
    id: "tropical",
    name: "Tropical — coral with peach/mint/sky",
    primary: "#ea580c",
    deep: "#c2410c",
    soft: "#fb923c",
    bgSubdued: "#ffedd5",
    ink: "#1c1208",
    dark900: "#0e514e",
    cream: "#fff7ed",
    meshA: "rgba(254, 240, 220, 0.95)",
    meshB: "rgba(251, 191, 36, 0.55)",
    meshC: "rgba(45, 212, 191, 0.45)",
    meshD: "rgba(244, 114, 182, 0.38)",
    baseTop: "#fff7ed",
    accents: ["#ea580c", "#0d9488", "#0ea5e9", "#fbbf24"],
  },
  {
    id: "riso",
    name: "Risograph — hot pink + electric blue + lemon",
    primary: "#ec4899",
    deep: "#be185d",
    soft: "#f472b6",
    bgSubdued: "#fce7f3",
    ink: "#100f1c",
    dark900: "#1e1b4b",
    cream: "#fefce8",
    meshA: "rgba(254, 252, 232, 0.95)",
    meshB: "rgba(253, 224, 71, 0.65)",
    meshC: "rgba(236, 72, 153, 0.55)",
    meshD: "rgba(59, 130, 246, 0.45)",
    baseTop: "#fefce8",
    accents: ["#ec4899", "#3b82f6", "#facc15", "#06b6d4"],
  },
  {
    id: "bloomberg",
    name: "Editorial — slate + finance quadrant",
    primary: "#1e293b",
    deep: "#0f172a",
    soft: "#475569",
    bgSubdued: "#e2e8f0",
    ink: "#0f172a",
    dark900: "#0f172a",
    cream: "#f8fafc",
    meshA: "rgba(248, 250, 252, 0.95)",
    meshB: "rgba(254, 215, 170, 0.55)",
    meshC: "rgba(186, 230, 253, 0.50)",
    meshD: "rgba(187, 247, 208, 0.40)",
    baseTop: "#f8fafc",
    accents: ["#dc2626", "#16a34a", "#2563eb", "#ea580c"],
  },
  {
    id: "notion-multi",
    name: "Pastel mix — navy + 4 pastel tiles",
    primary: "#0a1530",
    deep: "#070f24",
    soft: "#1a2a52",
    bgSubdued: "#e6e0f5",
    ink: "#0a1530",
    dark900: "#0a1530",
    cream: "#f8f5e8",
    meshA: "rgba(253, 224, 236, 0.90)",
    meshB: "rgba(217, 243, 225, 0.78)",
    meshC: "rgba(220, 236, 250, 0.78)",
    meshD: "rgba(230, 224, 245, 0.72)",
    baseTop: "#fafaf9",
    accents: ["#dc2626", "#0a8d50", "#2563eb", "#d97706"],
  },
];

function SchemePreview({ s }: { s: Scheme }) {
  const cssVars = {
    "--c-primary": s.primary,
    "--c-deep": s.deep,
    "--c-soft": s.soft,
    "--c-bg-sub": s.bgSubdued,
    "--c-ink": s.ink,
    "--c-dark900": s.dark900,
    "--c-cream": s.cream,
    "--c-hairline": "#e3e8ee",
  } as CSSProperties;

  const meshStyle: CSSProperties = {
    background: `
      radial-gradient(ellipse 60% 80% at 14% 20%, ${s.meshA}, transparent 60%),
      radial-gradient(ellipse 55% 70% at 36% 14%, ${s.meshB}, transparent 65%),
      radial-gradient(ellipse 60% 90% at 60% 26%, ${s.meshC}, transparent 60%),
      radial-gradient(ellipse 60% 80% at 88% 18%, ${s.meshD}, transparent 55%),
      linear-gradient(180deg, ${s.baseTop} 0%, #ffffff 100%)
    `,
  };

  return (
    <article
      style={cssVars}
      className="rounded-2xl border border-[#e3e8ee] bg-white overflow-hidden"
    >
      {/* Hex strip */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-[#eef0f3] text-[12px]">
        <span
          className="inline-block w-4 h-4 rounded"
          style={{ background: s.primary }}
        />
        <span className="font-medium" style={{ color: s.ink }}>
          {s.name}
        </span>
        <span className="ml-auto font-mono text-[#64748d]">{s.primary}</span>
      </div>

      {/* Mock hero */}
      <div className="relative">
        <div className="absolute inset-x-0 top-0 h-[260px]" style={meshStyle} />
        <div className="relative px-7 pt-9 pb-8">
          <span
            className="inline-flex items-center text-[11px] font-medium uppercase tracking-[0.04em] rounded-full px-2.5 py-1"
            style={{ background: s.bgSubdued, color: s.deep }}
          >
            DeFi Infrastructure · Since 2014
          </span>
          <h2
            className="mt-5 text-[34px] leading-[1.05] tracking-[-0.022em] max-w-md"
            style={{ color: s.ink, fontWeight: 300 }}
          >
            Better technology,
            <br />
            simpler finance.
          </h2>
          <div className="mt-5 flex gap-2">
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-[13px] rounded-full px-4 py-2 text-white"
              style={{ background: s.primary }}
            >
              Explore products <span aria-hidden>→</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center text-[13px] rounded-full px-4 py-2 border border-[#e3e8ee] bg-white"
              style={{ color: s.primary }}
            >
              We&apos;re hiring
            </a>
          </div>

          {/* Stat card — accents (when present) tint each number to demo
              this scheme's full palette, not just the primary. */}
          <div className="mt-7 rounded-lg border border-[#e3e8ee] bg-white p-1">
            <div className="grid grid-cols-4 divide-x divide-[#eef0f3]">
              {[
                { l: "Volume", v: "$11B+" },
                { l: "Slippage", v: "$70M+" },
                { l: "Countries", v: "30+" },
                { l: "Since", v: "2014" },
              ].map((d, i) => {
                const color = s.accents ? s.accents[i] : s.ink;
                return (
                  <div key={d.l} className="px-3 py-3">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#64748d] mb-1">
                      {s.accents && (
                        <span
                          aria-hidden
                          className="inline-block w-1.5 h-1.5 rounded-full"
                          style={{ background: color }}
                        />
                      )}
                      {d.l}
                    </div>
                    <div
                      className="text-[20px] leading-none"
                      style={{ color, fontWeight: 300, fontFeatureSettings: "'tnum'" }}
                    >
                      {d.v}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mission strip */}
      <div className="px-7 py-6" style={{ background: s.dark900 }}>
        <span
          className="inline-flex items-center text-[10px] font-medium uppercase tracking-[0.04em] rounded-full px-2.5 py-1 bg-white/10"
          style={{ color: "#ffffff" }}
        >
          Mission
        </span>
        <p
          className="mt-3 text-[20px] leading-snug tracking-tight max-w-md"
          style={{ color: "#ffffff", fontWeight: 300 }}
        >
          Complex financial mechanisms, hidden behind simple products.
        </p>
      </div>
    </article>
  );
}

export default function SwatchesPage() {
  // Internal design tool — gate it out of production so the bundle ships
  // a 404 instead of the live page. Dev keeps full access.
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <div className="bg-canvas-soft min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="font-display text-[36px] md:text-[44px] tracking-[-0.014em] text-ink leading-tight mb-3">
          Color swatches
        </h1>
        <p className="text-[15px] text-ink-secondary mb-10 max-w-2xl">
          Each card shows how a primary color renders in the actual layout —
          mesh backdrop, pill chip, primary + secondary CTAs, stats card, and the
          dark mission strip below. Tell me which ID to use.
        </p>

        <h2 className="font-display text-[22px] text-ink mb-5">Sober</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {schemes.slice(0, 8).map((s) => (
            <SchemePreview key={s.id} s={s} />
          ))}
        </div>

        <h2 className="font-display text-[22px] text-ink mb-5">Vivid</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {schemes.slice(8, 14).map((s) => (
            <SchemePreview key={s.id} s={s} />
          ))}
        </div>

        <h2 className="font-display text-[22px] text-ink mb-5">
          Multi-color · several hues within one theme
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemes.slice(14).map((s) => (
            <SchemePreview key={s.id} s={s} />
          ))}
        </div>
      </div>
    </div>
  );
}
