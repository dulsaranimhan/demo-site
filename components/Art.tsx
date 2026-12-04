// Original inline SVG illustrations: violin, lotus (nelum mal), simple blossom.

export function Violin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 520" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vwood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c8742e" />
          <stop offset="0.55" stopColor="#8a3d17" />
          <stop offset="1" stopColor="#4a1a0b" />
        </linearGradient>
      </defs>
      {/* scroll + pegbox */}
      <circle cx="100" cy="28" r="16" fill="url(#vwood)" />
      <circle cx="100" cy="28" r="7" stroke="#2a0e06" strokeWidth="2" />
      <rect x="90" y="40" width="20" height="60" rx="6" fill="#3a140a" />
      <circle cx="82" cy="58" r="4" fill="#e9c27a" />
      <circle cx="118" cy="72" r="4" fill="#e9c27a" />
      {/* neck */}
      <rect x="92" y="98" width="16" height="190" fill="#1c0a05" />
      {/* body */}
      <path
        d="M100 230
           C 60 230, 40 252, 48 285
           C 54 308, 70 314, 68 330
           C 66 346, 36 352, 34 396
           C 32 444, 66 478, 100 478
           C 134 478, 168 444, 166 396
           C 164 352, 134 346, 132 330
           C 130 314, 146 308, 152 285
           C 160 252, 140 230, 100 230 Z"
        fill="url(#vwood)"
        stroke="#2a0e06"
        strokeWidth="3"
      />
      {/* f-holes */}
      <path d="M78 350 C 70 372, 72 398, 80 420" stroke="#1c0a05" strokeWidth="5" strokeLinecap="round" />
      <path d="M122 350 C 130 372, 128 398, 120 420" stroke="#1c0a05" strokeWidth="5" strokeLinecap="round" />
      {/* bridge + tailpiece */}
      <rect x="82" y="378" width="36" height="6" rx="2" fill="#f0d9a8" />
      <path d="M90 450 L110 450 L104 482 L96 482 Z" fill="#1c0a05" />
      {/* strings */}
      {[94, 98, 102, 106].map((x) => (
        <line key={x} x1={x} y1="98" x2={x} y2="470" stroke="#f3e3bd" strokeOpacity="0.8" strokeWidth="0.8" />
      ))}
    </svg>
  );
}

export function Lotus({ className }: { className?: string }) {
  const petal = "M100 150 C 70 110, 76 56, 100 24 C 124 56, 130 110, 100 150 Z";
  const angles = [-72, -48, -24, 0, 24, 48, 72];
  return (
    <svg className={className} viewBox="-30 0 260 180" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lpetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe3ee" />
          <stop offset="0.55" stopColor="#f08cb4" />
          <stop offset="1" stopColor="#b8296b" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="160" rx="82" ry="10" fill="#0b3b2a" opacity="0.7" />
      {angles.map((a, idx) => (
        <path
          key={a}
          className="lotus-petal"
          style={{ ["--i" as string]: Math.abs(idx - 3) }}
          d={petal}
          fill="url(#lpetal)"
          stroke="#7a1647"
          strokeWidth="1"
          strokeOpacity="0.5"
          opacity={a === 0 ? 1 : 0.9 - Math.abs(a) / 300}
          transform={`rotate(${a} 100 150)`}
        />
      ))}
      <circle cx="100" cy="146" r="7" fill="#f4c542" />
    </svg>
  );
}

export function Blossom({ className, hue = "#f6c453" }: { className?: string; hue?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="50" cy="28" rx="13" ry="24" fill={hue} opacity="0.92" transform={`rotate(${a} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="9" fill="#5b1a1a" />
      <circle cx="50" cy="50" r="4" fill="#f9e7b0" />
    </svg>
  );
}

// Sandakada pahana (moonstone) inspired mandala: concentric rings of lotus petals, swans-like scallops and a floral core.
export function Moonstone({ className }: { className?: string }) {
  const ring = (n: number, r: number, w: number, h: number, fill: string) =>
    Array.from({ length: n }, (_, i) => (
      <ellipse
        key={`${r}-${i}`}
        cx="200"
        cy={200 - r}
        rx={w}
        ry={h}
        fill={fill}
        transform={`rotate(${(360 / n) * i} 200 200)`}
      />
    ));
  const dots = Array.from({ length: 48 }, (_, i) => (
    <circle key={i} cx="200" cy="22" r="4" fill="#c8932b" transform={`rotate(${(360 / 48) * i} 200 200)`} />
  ));
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <circle cx="200" cy="200" r="190" stroke="#c8932b" strokeWidth="3" />
      <circle cx="200" cy="200" r="176" stroke="#7a1f2b" strokeWidth="1.5" strokeDasharray="2 6" />
      <g className="ms-ring-a">{dots}</g>
      <g className="ms-ring-b">{ring(24, 140, 9, 22, "#d6457f")}</g>
      <circle cx="200" cy="200" r="112" stroke="#0e5a52" strokeWidth="3" />
      <g className="ms-ring-c">{ring(16, 88, 12, 26, "#0e5a52")}</g>
      <g className="ms-ring-a">{ring(12, 52, 10, 20, "#c8932b")}</g>
      <circle cx="200" cy="200" r="22" fill="#7a1f2b" />
      <circle cx="200" cy="200" r="10" fill="#f6d98a" />
    </svg>
  );
}

// Traditional brass oil lamp (pahana) with flickering flame.
export function Lamp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 160" fill="none" aria-hidden="true">
      <path className="flame" d="M50 6 C 62 28, 66 40, 50 56 C 34 40, 38 28, 50 6 Z" fill="#f59e0b" />
      <path className="flame-inner" d="M50 24 C 56 36, 57 42, 50 50 C 43 42, 44 36, 50 24 Z" fill="#fff3b0" />
      <path d="M22 62 H78 C 78 80, 66 90, 50 90 C 34 90, 22 80, 22 62 Z" fill="#c8932b" stroke="#7a4d0a" strokeWidth="2" />
      <rect x="44" y="90" width="12" height="36" fill="#a8761a" />
      <path d="M26 148 C 26 130, 74 130, 74 148 Z" fill="#c8932b" stroke="#7a4d0a" strokeWidth="2" />
      <rect x="20" y="148" width="60" height="8" rx="4" fill="#a8761a" />
    </svg>
  );
}

// Flowing violin-string waves used as a section divider.
export function Wave({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 60" preserveAspectRatio="none" fill="none" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          className="wave-line"
          style={{ animationDelay: `${i * -1.2}s` }}
          d={`M0 30 C 150 ${6 + i * 4}, 300 ${54 - i * 4}, 450 30 S 750 ${6 + i * 4}, 900 30 S 1050 ${54 - i * 4}, 1200 30`}
          stroke={i % 2 ? "#d6457f" : "#0e5a52"}
          strokeOpacity={0.55 - i * 0.08}
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

// ---------- Skyline layers (original illustration: dagoba, hills, palms) ----------

function Dagoba({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-100" y="-14" width="200" height="14" fill="#0a1128" stroke="#d9b46a" strokeOpacity="0.5" strokeWidth="1.2" />
      <rect x="-80" y="-28" width="160" height="14" fill="#0a1128" stroke="#d9b46a" strokeOpacity="0.5" strokeWidth="1.2" />
      <path d="M-65 -28 C -65 -135 65 -135 65 -28 Z" fill="#0c1530" stroke="#d9b46a" strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="-14" y="-126" width="28" height="18" fill="#0a1128" stroke="#d9b46a" strokeOpacity="0.5" strokeWidth="1.2" />
      <path d="M-9 -126 L0 -196 L9 -126 Z" fill="#f0c978" stroke="#f0c978" strokeOpacity="0.6" strokeWidth="1" />
      <circle cx="0" cy="-200" r="4" fill="#ffe2a0" />
    </g>
  );
}

function Palm({ x, y, s = 1, lean = 1 }: { x: number; y: number; s?: number; lean?: number }) {
  const fronds = [-70, -35, 0, 35, 70, 110, -110];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * lean} ${s})`}>
      <path d="M0 0 C 8 -60, -4 -110, 10 -165" stroke="#02040a" strokeWidth="7" strokeLinecap="round" />
      {fronds.map((a) => (
        <ellipse key={a} cx="10" cy="-165" rx="52" ry="6.5" fill="#02040a" transform={`rotate(${a - 90} 10 -165) translate(46 0)`} />
      ))}
    </g>
  );
}

export function SkylineFar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 260 C 160 190, 300 250, 470 210 S 780 150, 960 220 S 1240 190, 1440 240 V400 H0 Z" fill="#16254a" opacity="0.9" />
    </svg>
  );
}

export function SkylineMid({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 300 C 200 250, 360 300, 560 270 S 900 230, 1100 280 S 1340 260, 1440 290 V400 H0 Z" fill="#0b1630" />
      <Dagoba x={330} y={292} s={1.05} />
      <Dagoba x={1130} y={290} s={0.62} />
    </svg>
  );
}

export function SkylineNear({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 350 C 240 330, 480 360, 720 344 S 1200 330, 1440 350 V400 H0 Z" fill="#030610" />
      <Palm x={90} y={370} s={1.25} />
      <Palm x={210} y={372} s={0.85} lean={-1} />
      <Palm x={1260} y={372} s={1.15} lean={-1} />
      <Palm x={1370} y={376} s={0.8} />
      <ellipse cx="640" cy="378" rx="70" ry="8" fill="#0f3550" />
      <ellipse cx="820" cy="386" rx="56" ry="7" fill="#0f3550" />
    </svg>
  );
}
