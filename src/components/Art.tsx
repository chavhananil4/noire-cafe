"use client";

import { useId, type ReactNode } from "react";
import type { ArtName } from "@/lib/content";

/**
 * Gold line illustrations on espresso. They stand in for photography so the site has no
 * broken images; swap any of them for a real photo through the `photo` field in lib/content.ts.
 */

const GOLD = "#dcbd82";
const CREAM = "#e8d4b0";
const DARK = "#1a0d06";
const BODY = "#3b2619";
const COFFEE = "#5a3315";
const BERRY = "#7a1f2b";

function Steam({ x = 200, y = 230 }: { x?: number; y?: number }) {
  return (
    <path
      d={`M${x - 24} ${y} c-14 -22 14 -34 0 -58 M${x + 4} ${y - 4} c-14 -22 14 -34 0 -58 M${x + 30} ${y} c-12 -18 10 -30 0 -50`}
      strokeOpacity="0.55"
    />
  );
}

function Bean({ x, y, r, s = 1 }: { x: number; y: number; r: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse rx="46" ry="30" fill={BODY} />
      <path d="M-40 0 c14 -12 26 12 40 0 s26 -12 40 0" />
    </g>
  );
}

const DRAWINGS: Record<ArtName, ReactNode> = {
  espresso: (
    <>
      <ellipse cx="200" cy="372" rx="118" ry="22" fill="#2a170d" />
      <ellipse cx="200" cy="366" rx="92" ry="14" />
      <path d="M132 262 h136 c0 62 -26 100 -68 100 s-68 -38 -68 -100z" fill={BODY} />
      <ellipse cx="200" cy="262" rx="68" ry="13" fill={DARK} />
      <ellipse cx="200" cy="264" rx="56" ry="9" fill={COFFEE} stroke="none" />
      <path d="M268 280 c34 -4 40 40 6 50" />
      <Steam x={200} y={232} />
    </>
  ),
  cappuccino: (
    <>
      <ellipse cx="200" cy="382" rx="132" ry="24" fill="#2a170d" />
      <ellipse cx="200" cy="376" rx="102" ry="15" />
      <path d="M108 252 h184 c0 80 -38 122 -92 122 s-92 -42 -92 -122z" fill={BODY} />
      <ellipse cx="200" cy="252" rx="92" ry="17" fill={DARK} />
      <ellipse cx="200" cy="255" rx="80" ry="12" fill={CREAM} fillOpacity="0.85" stroke="none" />
      <path d="M200 246 v18 M176 252 q24 -10 48 0 M182 258 q18 -8 36 0" stroke={COFFEE} />
      <path d="M292 272 c38 -6 44 46 6 56" />
      <Steam x={200} y={222} />
    </>
  ),
  macchiato: (
    <>
      <path d="M140 150 h120 l-8 242 c-1 12 -9 18 -20 18 h-64 c-11 0 -19 -6 -20 -18z" />
      <path d="M142.7 205 H257.3 L255.3 250 H144.7Z" fill="#b98b5a" fillOpacity="0.8" stroke="none" />
      <path d="M144.7 250 H255.3 L251.2 330 H148.8Z" fill={CREAM} fillOpacity="0.8" stroke="none" />
      <path d="M148.8 330 H251.2 L249 392 c0 8 -6 14 -16 14 h-66 c-10 0 -16 -6 -16 -14Z" fill="#3a1c0c" stroke="none" />
      <path d="M146 214 c20 10 40 -10 60 0 s30 8 48 -2" stroke="#c98a3b" strokeWidth="3" />
      <ellipse cx="200" cy="150" rx="60" ry="9" />
      <ellipse cx="200" cy="422" rx="86" ry="10" fill="#2a170d" strokeOpacity="0.6" />
    </>
  ),
  cold: (
    <>
      <path d="M138 160 h124 l-10 232 c-1 12 -10 18 -22 18 h-60 c-12 0 -21 -6 -22 -18z" />
      <path d="M142 214 H258 L251.6 392 c-1 10 -9 14 -19 14 h-64 c-10 0 -18 -4 -19 -14Z" fill="#3a1c0c" stroke="none" />
      <path d="M142 214 c18 -10 34 10 58 0 s40 -10 58 0 L257 236 c-18 8 -36 -8 -57 0 s-40 8 -57 0Z" fill={CREAM} fillOpacity="0.8" stroke="none" />
      <rect x="152" y="262" width="42" height="42" rx="8" transform="rotate(-12 173 283)" fill="#ffffff" fillOpacity="0.1" />
      <rect x="204" y="300" width="42" height="42" rx="8" transform="rotate(10 225 321)" fill="#ffffff" fillOpacity="0.1" />
      <rect x="160" y="338" width="38" height="38" rx="8" transform="rotate(6 179 357)" fill="#ffffff" fillOpacity="0.1" />
      <path d="M232 96 L250 330" strokeWidth="6" />
      <ellipse cx="200" cy="424" rx="92" ry="10" fill="#2a170d" strokeOpacity="0.6" />
    </>
  ),
  croissant: (
    <>
      <ellipse cx="200" cy="378" rx="150" ry="22" fill="#2a170d" />
      {[
        { cx: 112, cy: 330, rx: 34, ry: 22, r: -62 },
        { cx: 148, cy: 290, rx: 42, ry: 28, r: -38 },
        { cx: 252, cy: 290, rx: 42, ry: 28, r: 38 },
        { cx: 288, cy: 330, rx: 34, ry: 22, r: 62 },
        { cx: 200, cy: 272, rx: 52, ry: 38, r: 0 },
      ].map((s) => (
        <ellipse key={s.cx} cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} fill="#4a2c18" transform={`rotate(${s.r} ${s.cx} ${s.cy})`} />
      ))}
      <path d="M170 246 c10 14 10 44 0 64 M200 238 c8 16 8 50 0 72 M230 246 c-10 14 -10 44 0 64" strokeOpacity="0.6" />
      <path d="M150 330 c20 10 40 -10 60 0 s40 8 60 -4" stroke="#c98a3b" strokeWidth="3" />
    </>
  ),
  cheesecake: (
    <>
      <ellipse cx="205" cy="412" rx="156" ry="22" fill="#2a170d" />
      <path d="M110 372 H300 V402 H110Z" fill="#6b4328" />
      <path d="M110 300 H300 V372 H110Z" fill={CREAM} fillOpacity="0.8" stroke="none" />
      <path d="M110 300 V402 M300 300 V402" />
      <ellipse cx="205" cy="300" rx="97" ry="20" fill="#b98b5a" />
      <path d="M118 306 c4 22 10 22 14 4 c4 20 12 20 16 0 c4 16 10 16 14 0" strokeOpacity="0.7" />
      <circle cx="180" cy="288" r="14" fill={BERRY} />
      <circle cx="224" cy="282" r="11" fill={BERRY} />
      <path d="M180 274 q6 -14 18 -14 M224 271 q6 -12 16 -12" />
    </>
  ),
  dessert: (
    <>
      <ellipse cx="200" cy="392" rx="152" ry="24" fill="#2a170d" />
      <ellipse cx="200" cy="388" rx="118" ry="16" />
      <path d="M126 378 c0 -118 148 -118 148 0z" fill="#3b1d0e" />
      <path d="M152 330 c10 -36 42 -52 66 -46" strokeOpacity="0.6" />
      <path d="M204 270 l14 -8 l8 12 l-12 10z M232 292 l10 -4 l4 10 l-9 4z" fill={GOLD} stroke="none" />
      <circle cx="262" cy="384" r="9" fill={BERRY} />
      <circle cx="144" cy="386" r="7" fill={BERRY} />
      <path d="M96 394 c30 14 60 -14 90 0 s60 14 100 -6" stroke="#c98a3b" strokeWidth="3" />
    </>
  ),
  beans: (
    <>
      <Bean x={116} y={150} r={-24} s={1.05} />
      <Bean x={278} y={178} r={32} s={0.95} />
      <Bean x={190} y={252} r={8} s={1.25} />
      <Bean x={100} y={340} r={40} s={0.95} />
      <Bean x={296} y={348} r={-18} s={1.1} />
      <Bean x={196} y={408} r={-34} s={1} />
      <Bean x={338} y={262} r={64} s={0.7} />
    </>
  ),
  pour: (
    <>
      <path d="M200 40 C197 140 203 210 200 292" stroke="#c98a3b" strokeWidth="5" />
      <circle cx="205" cy="116" r="3" fill={GOLD} stroke="none" />
      <circle cx="196" cy="168" r="2.5" fill={GOLD} stroke="none" />
      <ellipse cx="200" cy="420" rx="128" ry="22" fill="#2a170d" />
      <path d="M118 296 h164 c0 70 -34 112 -82 112 s-82 -42 -82 -112z" fill={BODY} />
      <ellipse cx="200" cy="296" rx="82" ry="14" fill={DARK} />
      <ellipse cx="200" cy="298" rx="70" ry="9" fill={COFFEE} stroke="none" />
      <ellipse cx="200" cy="298" rx="26" ry="4" strokeOpacity="0.7" />
      <ellipse cx="200" cy="298" rx="44" ry="6.5" strokeOpacity="0.4" />
      <path d="M282 312 c34 -4 40 40 6 50" />
    </>
  ),
  window: (
    <>
      <path d="M96 450 V220 a104 104 0 0 1 208 0 V450z" fill="#2a1508" />
      <path d="M96 450 V220 a104 104 0 0 1 208 0 V450" strokeWidth="2.4" />
      <path d="M200 116 V450 M96 300 H304 M120 190 c20 -52 140 -52 160 0" strokeOpacity="0.55" />
      <path d="M200 0 V64" />
      <path d="M176 64 h48 l-8 28 h-32z" fill={GOLD} fillOpacity="0.35" />
      <circle cx="200" cy="100" r="46" fill={GOLD} fillOpacity="0.08" stroke="none" />
      <path d="M70 450 H330" strokeWidth="2.4" />
      <path d="M128 450 v-34 M272 450 v-34 M104 416 h196" />
      <path d="M150 416 v-18 h28 v18 M222 416 v-18 h28 v18" fill={BODY} />
    </>
  ),
  latte: (
    <>
      <circle cx="200" cy="250" r="158" fill="#2a170d" />
      <circle cx="200" cy="250" r="130" />
      <circle cx="200" cy="250" r="112" fill={COFFEE} />
      <path d="M148 196 q52 -34 104 0 M156 228 q44 -28 88 0 M166 258 q34 -22 68 0 M178 288 q22 -16 44 0 M200 150 V322" stroke={CREAM} strokeOpacity="0.85" />
      <path d="M200 322 q-16 14 0 28 q16 -14 0 -28" stroke={CREAM} strokeOpacity="0.85" />
    </>
  ),
  case: (
    <>
      <rect x="64" y="110" width="272" height="330" rx="14" fill="#2a1508" />
      <path d="M64 200 H336 M64 290 H336 M64 380 H336" strokeOpacity="0.55" />
      <ellipse cx="124" cy="182" rx="32" ry="14" fill="#4a2c18" transform="rotate(-14 124 182)" />
      <ellipse cx="204" cy="184" rx="32" ry="14" fill="#4a2c18" transform="rotate(10 204 184)" />
      <ellipse cx="284" cy="182" rx="32" ry="14" fill="#4a2c18" transform="rotate(-6 284 182)" />
      <path d="M96 290 a28 28 0 0 1 56 0z M176 290 a28 28 0 0 1 56 0z M256 290 a28 28 0 0 1 56 0z" fill={BODY} />
      <circle cx="108" cy="362" r="16" fill={CREAM} fillOpacity="0.7" />
      <circle cx="150" cy="362" r="16" fill="#b98b5a" />
      <circle cx="192" cy="362" r="16" fill={BERRY} />
      <circle cx="234" cy="362" r="16" fill={CREAM} fillOpacity="0.7" />
      <path d="M262 440 V400 a30 30 0 0 1 60 0 V440z" fill={BODY} />
    </>
  ),
};

interface ArtProps {
  name: ArtName;
  label: string;
  className?: string;
}

export default function Art({ name, label, className }: ArtProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2e1b10" />
          <stop offset="1" stopColor="#100704" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="46%" r="58%">
          <stop offset="0" stopColor={GOLD} stopOpacity="0.26" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${uid}-bg)`} />
      <rect width="400" height="500" fill={`url(#${uid}-glow)`} />
      <g fill="none" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {DRAWINGS[name]}
      </g>
    </svg>
  );
}
