"use client";

import { useLang } from "@/lib/i18n";

const FLAG_W = 22;
const FLAG_H = 14;
const flagFrame: React.CSSProperties = {
  borderRadius: 2,
  boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.10)",
  display: "block",
};

function FlagROC() {
  // 中華民國國旗 — 12-ray white sun on blue canton, red field
  return (
    <svg
      width={FLAG_W}
      height={FLAG_H}
      viewBox="0 0 30 20"
      aria-hidden
      role="img"
      style={flagFrame}
    >
      <rect width="30" height="20" fill="#fe0000" />
      <rect width="15" height="10" fill="#000095" />
      <g transform="translate(7.5 5)" fill="#fff">
        {Array.from({ length: 12 }).map((_, i) => (
          <polygon
            key={i}
            points="0,-3 0.55,-0.7 -0.55,-0.7"
            transform={`rotate(${i * 30})`}
          />
        ))}
        <circle r="1.35" fill="#fff" />
      </g>
    </svg>
  );
}

function FlagUK() {
  // Union Jack — same 30×20 (3:2) viewBox as ROC so both icons render at
  // identical box size in the nav. Stroke widths halved from the canonical
  // 60×30 layout. Saltire offset is omitted at this small size.
  return (
    <svg
      width={FLAG_W}
      height={FLAG_H}
      viewBox="0 0 30 20"
      aria-hidden
      role="img"
      style={flagFrame}
    >
      <clipPath id="uk-clip">
        <rect width="30" height="20" />
      </clipPath>
      <g clipPath="url(#uk-clip)">
        <rect width="30" height="20" fill="#012169" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#ffffff" strokeWidth="3" />
        <path d="M0,0 L30,20 M30,0 L0,20" stroke="#c8102e" strokeWidth="1.2" />
        <rect x="0" y="8" width="30" height="4" fill="#ffffff" />
        <rect x="13" y="0" width="4" height="20" fill="#ffffff" />
        <rect x="0" y="9" width="30" height="2" fill="#c8102e" />
        <rect x="14" y="0" width="2" height="20" fill="#c8102e" />
      </g>
    </svg>
  );
}

export default function LanguageToggle() {
  const { lang, setLang, t } = useLang();
  const next: typeof lang = lang === "en" ? "zh" : "en";
  const label = next === "zh" ? t.langToggle.toChinese : t.langToggle.toEnglish;

  return (
    <button
      onClick={() => setLang(next)}
      className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-canvas-soft transition-colors"
      aria-label={label}
      title={label}
    >
      {/* Show CURRENT language's flag as a status indicator. */}
      {lang === "zh" ? <FlagROC /> : <FlagUK />}
    </button>
  );
}
