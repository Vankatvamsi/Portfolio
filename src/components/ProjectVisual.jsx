/**
 * Bespoke geometric/technical SVG illustrations for each featured project.
 * Keeps every card visually distinct without relying on generic stock photos.
 */
export default function ProjectVisual({ type }) {
  switch (type) {
    case "heatshield":
      return (
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5]/70 to-[#FAF9F6] p-5 flex items-center justify-center">
          <svg
            viewBox="0 0 280 140"
            className="h-full w-full max-w-[260px]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="heatGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EA580C" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="140" cy="70" r="62" fill="url(#heatGlow)" />
            <circle cx="140" cy="70" r="46" stroke="#FB923C" strokeWidth="1.2" strokeDasharray="4 4" fill="none" />
            <circle cx="140" cy="70" r="30" stroke="#EA580C" strokeWidth="1.5" fill="none" />
            <path
              d="M140 28 L172 42 V72 C172 95 157 110 140 118 C123 110 108 95 108 72 V42 L140 28Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="2"
            />
            <path
              d="M140 50 C140 50 150 61 150 70 A10 10 0 1 1 130 70 C130 61 140 50 140 50Z"
              fill="#EA580C"
            />
            <circle cx="62" cy="48" r="5" fill="#FB923C" />
            <circle cx="218" cy="92" r="5" fill="#18181B" />
            <line x1="67" y1="50" x2="108" y2="62" stroke="#D6D3D1" strokeWidth="1.5" />
            <line x1="172" y1="80" x2="213" y2="90" stroke="#D6D3D1" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case "smartfactory":
      return (
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#FEF3C7]/60 via-[#FAF9F6] to-[#FFEDD5]/50 p-5 flex items-center justify-center">
          <svg
            viewBox="0 0 280 140"
            className="h-full w-full max-w-[260px]"
            aria-hidden="true"
          >
            {/* Graph edges */}
            <line x1="56" y1="92" x2="112" y2="46" stroke="#18181B" strokeWidth="1.8" strokeOpacity="0.25" />
            <line x1="112" y1="46" x2="176" y2="46" stroke="#EA580C" strokeWidth="2" />
            <line x1="176" y1="46" x2="226" y2="88" stroke="#18181B" strokeWidth="1.8" strokeOpacity="0.25" />
            <line x1="56" y1="92" x2="140" y2="104" stroke="#D97706" strokeWidth="1.8" />
            <line x1="140" y1="104" x2="226" y2="88" stroke="#18181B" strokeWidth="1.8" strokeOpacity="0.25" />
            <line x1="112" y1="46" x2="140" y2="104" stroke="#D6D3D1" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Graph nodes */}
            <rect x="40" y="76" width="32" height="32" rx="8" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
            <rect x="96" y="30" width="32" height="32" rx="8" fill="#EA580C" />
            <rect x="160" y="30" width="32" height="32" rx="8" fill="#18181B" />
            <rect x="124" y="88" width="32" height="32" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
            <rect x="210" y="72" width="32" height="32" rx="8" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
          </svg>
        </div>
      );

    case "shellforge":
      return (
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#F4F3EF] via-[#FAF9F6] to-[#CCFBF1]/40 p-5 flex items-center justify-center">
          <div className="w-full max-w-[240px] rounded-xl border border-[#18181B]/15 bg-[#18181B] p-3.5 shadow-md text-left">
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
              <span className="h-2 w-2 rounded-full bg-[#34D399]" />
            </div>
            <div className="space-y-1.5 font-mono text-[11px]">
              <p className="text-[#A1A1AA]">
                <span className="text-[#FB923C]">$</span> shellforge --task linux-cli
              </p>
              <p className="text-[#E4E4E7]">
                <span className="text-[#34D399]">✓</span> workflow verified
              </p>
              <p className="text-[#A1A1AA]">
                <span className="text-[#FB923C]">$</span> _
              </p>
            </div>
          </div>
        </div>
      );

    case "crond":
      return (
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#FAF9F6] via-[#FEF3C7]/40 to-[#FFEDD5]/50 p-5 flex items-center justify-center">
          <svg
            viewBox="0 0 280 140"
            className="h-full w-full max-w-[260px]"
            aria-hidden="true"
          >
            <circle cx="140" cy="70" r="46" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
            <circle cx="140" cy="70" r="36" stroke="#EA580C" strokeWidth="2" strokeDasharray="6 4" fill="none" />
            <line x1="140" y1="70" x2="140" y2="42" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="140" y1="70" x2="162" y2="82" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="140" cy="70" r="4" fill="#18181B" />
            <rect x="44" y="34" width="38" height="14" rx="7" fill="#FFF7ED" stroke="#FDBA74" />
            <rect x="198" y="92" width="38" height="14" rx="7" fill="#18181B" />
          </svg>
        </div>
      );

    case "bolosafe":
      return (
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#FFEDD5]/50 via-[#FAF9F6] to-[#F4F3EF] p-5 flex items-center justify-center">
          <svg
            viewBox="0 0 280 140"
            className="h-full w-full max-w-[260px]"
            aria-hidden="true"
          >
            <circle cx="140" cy="70" r="52" stroke="#FED7AA" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
            <path
              d="M140 26 L176 41 V71 C176 94 160 110 140 118 C120 110 104 94 104 71 V41 L140 26Z"
              fill="#FFFFFF"
              stroke="#18181B"
              strokeWidth="2"
            />
            <path
              d="M126 70 H134 L138 58 L143 82 L147 66 L151 70 H156"
              stroke="#EA580C"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
      );

    case "petcare":
    default:
      return (
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-[#FFE4E6]/45 via-[#FAF9F6] to-[#FFF7ED] p-5 flex items-center justify-center">
          <svg
            viewBox="0 0 280 140"
            className="h-full w-full max-w-[260px]"
            aria-hidden="true"
          >
            <rect x="74" y="24" width="132" height="92" rx="14" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
            <rect x="90" y="40" width="56" height="8" rx="4" fill="#EA580C" />
            <rect x="90" y="58" width="100" height="8" rx="4" fill="#E7E5E4" />
            <rect x="90" y="74" width="84" height="8" rx="4" fill="#E7E5E4" />
            <circle cx="176" cy="96" r="10" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" />
            <path d="M172 96 L175 99 L181 93" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      );
  }
}
