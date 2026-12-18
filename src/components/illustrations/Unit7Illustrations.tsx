import React from 'react';

export function renderUnit7Illustration(
  word: string,
  className: string,
  uid: string,
): React.ReactNode | null {
  switch (word) {
    case 'senses':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Center 5 circle badge */}
          <circle cx="80" cy="62" r="15" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <text x="80" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">5</text>
          {/* 1. Eye (top) */}
          <circle cx="80" cy="24" r="15" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <ellipse cx="80" cy="24" rx="9" ry="5.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="80" cy="24" r="3" fill="#0284C7" />
          {/* 2. Ear (top-right) */}
          <circle cx="122" cy="44" r="15" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <path d="M 118 38 Q 126 35 126 44 Q 126 51 119 50" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
          {/* 3. Hand (bottom-right) */}
          <circle cx="110" cy="92" r="15" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
          <rect x="104" y="88" width="12" height="10" rx="4" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.4" />
          <path d="M 105 88 L 105 82 M 109 88 L 109 81 M 113 88 L 113 82" stroke="#FDBA74" strokeWidth="2.8" strokeLinecap="round" />
          {/* 4. Tongue (bottom-left) */}
          <circle cx="50" cy="92" r="15" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
          <path d="M 42 88 Q 50 96 58 88" stroke="#9F1239" strokeWidth="2" fill="none" />
          <path d="M 46 90 L 46 96 A 4 4 0 0 0 54 96 L 54 90 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="1.2" />
          {/* 5. Nose (top-left) */}
          <circle cx="38" cy="44" r="15" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" />
          <path d="M 38 36 L 42 46 Q 38 50 34 46 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
        </svg>
      );

    case 'see':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          {/* Sight rays cone toward butterfly */}
          <polygon points="65,48 118,28 118,68" fill="#BAE6FD" opacity="0.55" />
          <path d="M 65 49 L 112 36 M 65 55 L 112 61" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 4" />
          {/* Kid holding binoculars */}
          <circle cx="42" cy="54" r="17" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 26 48 Q 42 32 58 48" fill="#451A03" />
          <path d="M 42 63 Q 48 66 53 62" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <rect x="28" y="70" width="28" height="34" rx="8" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          {/* Binoculars */}
          <rect x="44" y="45" width="22" height="14" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="65" cy="52" r="6" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
          <circle cx="63" cy="50" r="1.8" fill="#FFFFFF" />
          {/* Pretty butterfly in view */}
          <ellipse cx="122" cy="44" rx="11" ry="8" transform="rotate(-25 122 44)" fill="#F472B6" stroke="#BE185D" strokeWidth="1.5" />
          <ellipse cx="134" cy="44" rx="11" ry="8" transform="rotate(25 134 44)" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
          <ellipse cx="128" cy="49" rx="2.5" ry="9" fill="#451A03" />
          <path d="M 126 40 L 122 33 M 130 40 L 134 33" stroke="#451A03" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'hear':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          {/* Sound waves */}
          <path d="M 96 42 Q 106 54 96 66 M 106 34 Q 120 54 106 74" stroke="#F59E0B" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Singing blue bird & music note */}
          <ellipse cx="128" cy="60" rx="12" ry="9" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="122" cy="52" r="7" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.8" />
          <polygon points="115,52 110,54 115,56" fill="#F97316" />
          <path d="M 122 26 L 122 40 M 122 26 L 134 23 L 134 37" stroke="#EA580C" strokeWidth="2.5" fill="none" />
          <circle cx="119" cy="40" r="3" fill="#EA580C" />
          <circle cx="131" cy="37" r="3" fill="#EA580C" />
          {/* Child cupping ear */}
          <path d="M 32 78 L 76 78 L 78 112 L 30 112 Z" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <circle cx="54" cy="52" r="20" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 35 46 Q 54 26 73 46" fill="#451A03" />
          <circle cx="48" cy="51" r="2" fill="#0F172A" />
          <circle cx="60" cy="51" r="2" fill="#0F172A" />
          <path d="M 49 59 Q 54 63 59 59" stroke="#9A3412" strokeWidth="1.8" fill="none" />
          {/* Cupped ear & hand */}
          <ellipse cx="75" cy="54" rx="5.5" ry="8" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
          <path d="M 80 64 Q 88 54 80 44" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'touch':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          {/* Fluffy soft teddy bear */}
          <circle cx="96" cy="40" r="8" fill="#B45309" />
          <circle cx="124" cy="40" r="8" fill="#B45309" />
          <circle cx="110" cy="52" r="18" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <ellipse cx="110" cy="57" rx="7" ry="5.5" fill="#FDE68A" />
          <circle cx="110" cy="55" r="2.5" fill="#451A03" />
          <circle cx="103" cy="48" r="2" fill="#0F172A" />
          <circle cx="117" cy="48" r="2" fill="#0F172A" />
          <ellipse cx="110" cy="84" rx="20" ry="20" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <ellipse cx="110" cy="85" rx="11" ry="12" fill="#FDE68A" />
          {/* Touch ripple rings */}
          <circle cx="88" cy="74" r="7" fill="none" stroke="#10B981" strokeWidth="2.2" />
          <circle cx="88" cy="74" r="13" fill="none" stroke="#34D399" strokeWidth="1.8" strokeDasharray="3 3" />
          {/* Gentle hand reaching out to touch */}
          <path d="M 22 76 L 56 76 L 84 72" stroke="#FDBA74" strokeWidth="12" strokeLinecap="round" />
          <ellipse cx="56" cy="80" rx="14" ry="10" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
          <path d="M 64 73 L 86 73" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'taste':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF1F2" />
          {/* Kid tasting yummy ice cream */}
          <path d="M 42 82 L 90 82 L 92 112 L 40 112 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="66" cy="54" r="21" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 45 48 Q 66 28 87 48" fill="#451A03" />
          <path d="M 55 51 Q 59 47 63 51 M 69 51 Q 73 47 77 51" stroke="#0F172A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M 59 61 Q 66 68 73 61" stroke="#9A3412" strokeWidth="2" fill="none" />
          {/* Pink tongue licking */}
          <path d="M 64 64 Q 72 72 76 62 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="1.4" />
          {/* Big ice cream cone */}
          <polygon points="94,64 122,64 108,104" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="101" cy="56" r="11" fill="#F472B6" stroke="#BE185D" strokeWidth="1.8" />
          <circle cx="115" cy="56" r="11" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.8" />
          <circle cx="108" cy="44" r="11" fill="#7DD3FC" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="108" cy="31" r="4" fill="#EF4444" />
        </svg>
      );

    case 'smell':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FDF2F8" />
          {/* Kid leaning in to smell */}
          <path d="M 32 82 L 78 82 L 80 112 L 30 112 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="2" />
          <circle cx="55" cy="54" r="20" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 36 47 Q 55 28 74 47" fill="#451A03" />
          <path d="M 48 52 Q 52 48 56 52 M 61 52 Q 65 48 69 52" stroke="#0F172A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M 55 61 Q 60 65 65 61" stroke="#9A3412" strokeWidth="2" fill="none" />
          {/* Sweet scent waves floating from flower to nose */}
          <path d="M 106 54 Q 94 46 82 54 M 108 42 Q 94 34 80 42" stroke="#F472B6" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="4 3" />
          {/* Blooming pink flower */}
          <line x1="120" y1="62" x2="120" y2="108" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <path d="M 120 88 Q 134 80 136 88 Q 128 94 120 88 Z" fill="#22C55E" />
          <circle cx="120" cy="48" r="7" fill="#F472B6" />
          <circle cx="111" cy="56" r="7" fill="#F472B6" />
          <circle cx="129" cy="56" r="7" fill="#F472B6" />
          <circle cx="115" cy="64" r="7" fill="#F472B6" />
          <circle cx="125" cy="64" r="7" fill="#F472B6" />
          <circle cx="120" cy="56" r="6" fill="#FACC15" />
        </svg>
      );

    case 'eyes':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          {/* Eyebrows */}
          <path d="M 32 34 Q 49 24 66 34" stroke="#451A03" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 94 34 Q 111 24 128 34" stroke="#451A03" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Left big eye */}
          <ellipse cx="49" cy="62" rx="22" ry="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <circle cx="49" cy="62" r="10.5" fill="#0284C7" />
          <circle cx="49" cy="62" r="5.5" fill="#0F172A" />
          <circle cx="53" cy="58" r="3" fill="#FFFFFF" />
          {/* Right big eye */}
          <ellipse cx="111" cy="62" rx="22" ry="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <circle cx="111" cy="62" r="10.5" fill="#0284C7" />
          <circle cx="111" cy="62" r="5.5" fill="#0F172A" />
          <circle cx="115" cy="58" r="3" fill="#FFFFFF" />
          {/* Eyelashes */}
          <g stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round">
            <line x1="34" y1="49" x2="29" y2="43" />
            <line x1="49" y1="46" x2="49" y2="39" />
            <line x1="64" y1="49" x2="69" y2="43" />
            <line x1="96" y1="49" x2="91" y2="43" />
            <line x1="111" y1="46" x2="111" y2="39" />
            <line x1="126" y1="49" x2="131" y2="43" />
          </g>
        </svg>
      );

    case 'ears':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Subtle head outline in center so both ears stand out clearly */}
          <circle cx="80" cy="60" r="34" fill="#FED7AA" stroke="#C2410C" strokeWidth="2" />
          <path d="M 48 48 Q 80 20 112 48" fill="#451A03" />
          <circle cx="68" cy="58" r="2.2" fill="#0F172A" />
          <circle cx="92" cy="58" r="2.2" fill="#0F172A" />
          <path d="M 73 72 Q 80 77 87 72" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Highlighted Left & Right Ears */}
          <ellipse cx="38" cy="62" rx="12" ry="18" fill="#FDBA74" stroke="#EA580C" strokeWidth="3" />
          <path d="M 40 53 Q 33 56 35 64 Q 37 69 41 68" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="122" cy="62" rx="12" ry="18" fill="#FDBA74" stroke="#EA580C" strokeWidth="3" />
          <path d="M 120 53 Q 127 56 125 64 Q 123 69 119 68" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'hands':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          {/* Left open palm */}
          <g fill="#FDBA74" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="38" y="28" width="7" height="28" rx="3.5" />
            <rect x="46" y="22" width="7" height="32" rx="3.5" />
            <rect x="54" y="25" width="7" height="30" rx="3.5" />
            <rect x="62" y="34" width="6.5" height="24" rx="3.2" />
            <path d="M 35 66 L 24 54 Q 21 50 25 47 Q 29 45 33 50 L 38 58" />
            <rect x="36" y="50" width="32" height="34" rx="12" />
            <rect x="43" y="82" width="18" height="14" rx="4" />
          </g>
          {/* Right open palm */}
          <g fill="#FDBA74" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="91.5" y="34" width="6.5" height="24" rx="3.2" />
            <rect x="99" y="25" width="7" height="30" rx="3.5" />
            <rect x="107" y="22" width="7" height="32" rx="3.5" />
            <rect x="115" y="28" width="7" height="28" rx="3.5" />
            <path d="M 125 66 L 136 54 Q 139 50 135 47 Q 131 45 127 50 L 122 58" />
            <rect x="92" y="50" width="32" height="34" rx="12" />
            <rect x="99" y="82" width="18" height="14" rx="4" />
          </g>
        </svg>
      );

    case 'nose':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF1F2" />
          {/* Gentle smiling face context */}
          <circle cx="80" cy="60" r="42" fill="#FED7AA" stroke="#C2410C" strokeWidth="2.2" />
          <circle cx="62" cy="48" r="3" fill="#0F172A" />
          <circle cx="98" cy="48" r="3" fill="#0F172A" />
          <ellipse cx="56" cy="62" rx="5" ry="3" fill="#FB7185" opacity="0.55" />
          <ellipse cx="104" cy="62" rx="5" ry="3" fill="#FB7185" opacity="0.55" />
          <path d="M 68 80 Q 80 88 92 80" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Highlighted cute nose in center */}
          <path
            d="M 80 44 L 89 65 Q 80 73 71 65 Z"
            fill="#FB923C"
            stroke="#EA580C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="75" cy="65" r="2" fill="#9A3412" />
          <circle cx="85" cy="65" r="2" fill="#9A3412" />
        </svg>
      );

    case 'tongue':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEF2F2" />
          {/* Big smiling mouth */}
          <path
            d="M 38 46 Q 80 38 122 46 Q 118 86 80 86 Q 42 86 38 46 Z"
            fill="#7F1D1D"
            stroke="#DC2626"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Upper row of white teeth */}
          <path d="M 44 47 Q 80 42 116 47 L 112 56 Q 80 54 48 56 Z" fill="#FFFFFF" />
          {/* Bright pink tongue sticking out */}
          <path
            d="M 60 60 L 100 60 L 100 84 A 20 20 0 0 1 60 84 Z"
            fill="#FB7185"
            stroke="#BE123C"
            strokeWidth="2.5"
          />
          <line x1="80" y1="62" x2="80" y2="88" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'teeth':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          {/* Sparkling giant molar tooth + cheerful smile */}
          <path
            d="M 46 34 Q 62 24 80 32 Q 98 24 114 34 Q 124 52 112 78 L 104 98 Q 96 102 90 86 L 80 76 L 70 86 Q 64 102 56 98 L 48 78 Q 36 52 46 34 Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Cute happy face on clean tooth */}
          <circle cx="68" cy="54" r="3" fill="#0F172A" />
          <circle cx="92" cy="54" r="3" fill="#0F172A" />
          <path d="M 73 63 Q 80 69 87 63" stroke="#0284C7" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Sparkle stars */}
          <path d="M 28 32 L 31 38 L 37 41 L 31 44 L 28 50 L 25 44 L 19 41 L 25 38 Z" fill="#FACC15" />
          <path d="M 132 24 L 134 29 L 139 31 L 134 33 L 132 38 L 130 33 L 125 31 L 130 29 Z" fill="#38BDF8" />
        </svg>
      );

    case 'wolf':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u7-wolf-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#DCFCE7" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u7-wolf-bg)`} />
          {/* Pine tree silhouettes */}
          <polygon points="24,96 36,52 48,96" fill="#16A34A" opacity="0.65" />
          <polygon points="122,96 134,54 146,96" fill="#16A34A" opacity="0.65" />
          <ellipse cx="82" cy="103" rx="46" ry="7" fill="#94A3B8" opacity="0.45" />
          {/* Bushy tail */}
          <path d="M 48 80 Q 24 72 28 54 Q 44 62 56 76 Z" fill="#64748B" stroke="#334155" strokeWidth="2" />
          {/* Body & legs */}
          <ellipse cx="76" cy="78" rx="24" ry="15" fill="#64748B" stroke="#334155" strokeWidth="2" />
          <rect x="58" y="86" width="7" height="16" rx="3" fill="#475569" />
          <rect x="86" y="86" width="7" height="16" rx="3" fill="#475569" />
          {/* Wolf head with pointed ears */}
          <polygon points="84,36 90,14 102,34" fill="#64748B" stroke="#334155" strokeWidth="2" />
          <polygon points="104,34 114,14 120,38" fill="#64748B" stroke="#334155" strokeWidth="2" />
          <circle cx="102" cy="48" r="18" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          {/* Long snout & sharp grin */}
          <polygon points="104,48 134,54 106,62" fill="#E2E8F0" stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="133" cy="54" r="3" fill="#0F172A" />
          <circle cx="100" cy="43" r="2.8" fill="#FACC15" />
          <circle cx="100" cy="43" r="1.4" fill="#0F172A" />
          <path d="M 110 58 L 113 62 L 116 58 L 119 62 L 122 58" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        </svg>
      );

    case 'woodcutter':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          <ellipse cx="80" cy="107" rx="52" ry="6" fill="#86EFAC" opacity="0.6" />
          {/* Tree stump & logs */}
          <rect x="108" y="80" width="28" height="22" rx="4" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="122" cy="80" rx="14" ry="5" fill="#FDE68A" stroke="#78350F" strokeWidth="1.8" />
          {/* Woodcutter boots & jeans */}
          <rect x="52" y="74" width="11" height="26" rx="3" fill="#1D4ED8" />
          <rect x="69" y="74" width="11" height="26" rx="3" fill="#1D4ED8" />
          <ellipse cx="56" cy="102" rx="7" ry="4" fill="#451A03" />
          <ellipse cx="76" cy="102" rx="7" ry="4" fill="#451A03" />
          {/* Red plaid flannel shirt */}
          <rect x="46" y="46" width="40" height="30" rx="6" fill="#DC2626" stroke="#991B1B" strokeWidth="2" />
          <line x1="46" y1="60" x2="86" y2="60" stroke="#7F1D1D" strokeWidth="2" />
          <line x1="66" y1="46" x2="66" y2="76" stroke="#7F1D1D" strokeWidth="2" />
          {/* Head & friendly beard + lumberjack cap */}
          <circle cx="66" cy="30" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 52 26 Q 66 12 80 26 Z" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
          <path d="M 54 33 Q 66 47 78 33 Q 74 41 66 42 Q 58 41 54 33 Z" fill="#78350F" />
          <circle cx="61" cy="29" r="1.8" fill="#0F172A" />
          <circle cx="71" cy="29" r="1.8" fill="#0F172A" />
          {/* Wooden axe held on shoulder */}
          <line x1="84" y1="74" x2="108" y2="30" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          <polygon points="100,26 122,22 120,42 102,38" fill="#CBD5E1" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'retell':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Child holding open book & speaking */}
          <path d="M 32 82 L 76 82 L 78 112 L 30 112 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          <circle cx="54" cy="54" r="19" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 36 47 Q 54 28 72 47" fill="#451A03" />
          <circle cx="48" cy="52" r="2" fill="#0F172A" />
          <circle cx="60" cy="52" r="2" fill="#0F172A" />
          <ellipse cx="56" cy="61" rx="4.5" ry="3.5" fill="#DC2626" />
          {/* Open book */}
          <polygon points="28,84 54,88 54,106 28,102" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <polygon points="80,84 54,88 54,106 80,102" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2" />
          {/* Story speech bubble showing Little Red Riding Hood & forest */}
          <rect x="80" y="16" width="64" height="48" rx="12" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          <polygon points="86,54 73,62 93,60" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="101" cy="36" r="8" fill="#EF4444" />
          <circle cx="101" cy="38" r="4.5" fill="#FDBA74" />
          <polygon points="94,54 108,54 101,43" fill="#EF4444" />
          <polygon points="116,54 126,26 136,54" fill="#16A34A" />
        </svg>
      );

    case 'story':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          <ellipse cx="80" cy="105" rx="56" ry="7" fill="#BFDBFE" opacity="0.65" />
          {/* Open fairy-tale book */}
          <polygon points="22,48 80,56 80,102 22,94" fill="#FFFFFF" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="138,48 80,56 80,102 138,94" fill="#FFFBEB" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          <g stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round">
            <line x1="34" y1="62" x2="68" y2="66" />
            <line x1="34" y1="74" x2="68" y2="78" />
            <line x1="34" y1="86" x2="62" y2="89" />
            <line x1="92" y1="66" x2="126" y2="62" />
            <line x1="92" y1="78" x2="126" y2="74" />
          </g>
          {/* Magical castle & star rising out of the story */}
          <rect x="64" y="26" width="32" height="22" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="62,26 70,14 78,26" fill="#EF4444" />
          <polygon points="82,26 90,14 98,26" fill="#EF4444" />
          <circle cx="44" cy="28" r="3" fill="#FACC15" />
          <circle cx="116" cy="26" r="3" fill="#F97316" />
        </svg>
      );

    case 'things':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <rect x="18" y="92" width="124" height="10" rx="4" fill="#D97706" />
          {/* 1. Red & white beach ball */}
          <circle cx="38" cy="74" r="17" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <path d="M 38 57 A 17 17 0 0 1 38 91 Q 30 74 38 57 Z" fill="#FFFFFF" />
          {/* 2. Stacked colorful books */}
          <rect x="64" y="74" width="34" height="16" rx="3" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <rect x="68" y="57" width="28" height="17" rx="3" fill="#10B981" stroke="#047857" strokeWidth="2" />
          {/* 3. Shiny gold star & red apple */}
          <polygon points="82,21 86,30 96,31 89,38 90,47 82,42 74,47 75,38 68,31 78,30" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
          <circle cx="42" cy="38" r="11" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <path d="M 42 27 Q 46 21 50 24 Q 46 29 42 27 Z" fill="#22C55E" />
          {/* 4. Toy block with yellow star & potted flower */}
          <rect x="108" y="64" width="28" height="26" rx="4" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          <circle cx="122" cy="77" r="6" fill="#FEF08A" />
          <circle cx="122" cy="36" r="8" fill="#F472B6" />
          <circle cx="122" cy="36" r="3.5" fill="#FACC15" />
          <line x1="122" y1="44" x2="122" y2="64" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}
