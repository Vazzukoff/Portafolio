import type { ReactNode } from "react";
import type { TradeId } from "@/content/trades";

/** Dibujos de cada rubro, hechos con formas simples y los colores de su web. */
const ink = "var(--ink)";
const accent = "var(--accent)";
const soft = "var(--soft)";

const art: Record<TradeId, ReactNode> = {
  tienda: (
    <>
      <rect x="0" y="166" width="320" height="34" fill={ink} />
      <path d="M44 82h104l12 84H32z" fill="#fff" />
      <path d="M70 100V70a26 26 0 0 1 52 0v30" fill="none" stroke={ink} strokeWidth="9" strokeLinecap="round" />
      <rect x="182" y="100" width="66" height="66" fill="#E4572E" />
      <rect x="209" y="100" width="12" height="66" fill="#fff" />
      <circle cx="270" cy="138" r="28" fill={ink} />
      <path d="M190 100a25 25 0 0 1 50 0z" fill={ink} />
    </>
  ),
  salon: (
    <>
      <circle cx="118" cy="98" r="80" fill={accent} />
      <circle cx="118" cy="98" r="62" fill={soft} />
      <path d="M78 122 142 58M98 134l56-56" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <rect x="218" y="86" width="44" height="114" rx="10" fill={ink} />
      <rect x="229" y="58" width="22" height="32" rx="4" fill={accent} />
      <rect x="270" y="122" width="36" height="78" rx="10" fill="#fff" />
      <path d="M274 122a14 14 0 0 1 28 0z" fill={ink} />
    </>
  ),
  restaurante: (
    <>
      <circle cx="160" cy="104" r="88" fill="#FFF4DA" />
      <circle cx="160" cy="104" r="62" fill="#fff" />
      <path d="M112 108a48 48 0 0 0 96 0z" fill={accent} />
      <circle cx="142" cy="92" r="17" fill="#D9482B" />
      <circle cx="176" cy="90" r="19" fill="#3C8B5C" />
      <path d="M36 28v48a14 14 0 0 0 28 0V28M50 28v150" stroke="#FFF4DA" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M278 178V28c-18 10-24 40-20 76h20" fill="#FFF4DA" stroke="#FFF4DA" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
    </>
  ),
  educacion: (
    <>
      <rect x="40" y="116" width="84" height="84" fill="#FFC83D" />
      <rect x="124" y="116" width="84" height="84" fill={accent} />
      <path d="M208 200a42 84 0 0 1 84 0z" fill={ink} />
      <path d="M40 116 82 40l42 76z" fill={ink} />
      <circle cx="166" cy="80" r="36" fill="#fff" />
      <path d="M208 158a42 42 0 0 1 84 0z" fill="#3C9D6B" transform="translate(0 -42)" />
      <circle cx="82" cy="158" r="20" fill="#fff" />
    </>
  ),
  taller: (
    <>
      <g fill={accent}>
        {[0, 45, 90, 135].map((angle) => (
          <rect key={angle} x="100" y="8" width="40" height="184" rx="6" transform={`rotate(${angle} 120 100)`} />
        ))}
        <circle cx="120" cy="100" r="74" />
      </g>
      <circle cx="120" cy="100" r="34" fill="var(--bg)" />
      <path d="M206 192V84a34 34 0 0 1 16-62v36h28V22a34 34 0 0 1 16 62v108a30 30 0 0 1-60 0z" fill="#fff" />
    </>
  ),
  salud: (
    <>
      <circle cx="112" cy="100" r="82" fill="#fff" />
      <path d="M92 48h40v32h32v40h-32v32H92v-32H60V80h32z" fill={accent} />
      <path d="M222 200c0-70 20-112 74-130 4 62-20 104-74 130z" fill={accent} />
      <path d="M222 200c-2-46-18-74-50-86-2 44 14 72 50 86z" fill={ink} />
    </>
  ),
};

export function TradeArt({ trade, className }: { trade: TradeId; className?: string }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true" className={className}>
      {art[trade]}
    </svg>
  );
}
