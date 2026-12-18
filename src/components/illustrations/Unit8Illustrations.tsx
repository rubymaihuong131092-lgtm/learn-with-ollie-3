import React from 'react';

export function renderUnit8Illustration(
  word: string,
  className: string,
  uid: string,
): React.ReactNode | null {
  switch (word) {
    case 'beach':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u8-beach-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u8-beach-sky)`} />
          <circle cx="130" cy="24" r="12" fill="#FACC15" />
          {/* Ocean waves */}
          <path d="M 0 68 Q 40 60 80 68 Q 120 76 160 66 L 160 92 L 0 92 Z" fill="#0EA5E9" />
          <path d="M 18 76 Q 36 72 54 76 M 92 78 Q 112 74 132 78" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Golden sandy beach */}
          <path d="M 0 84 Q 76 74 160 90 L 160 120 L 0 120 Z" fill="#FDE68A" />
          {/* Striped beach umbrella */}
          <line x1="56" y1="42" x2="52" y2="96" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 26 52 Q 56 22 86 52 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <path d="M 42 52 Q 56 28 70 52 Z" fill="#FFFFFF" />
          {/* Cute beach ball & starfish */}
          <circle cx="112" cy="96" r="10" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
          <path d="M 112 86 A 10 10 0 0 1 112 106 Q 106 96 112 86 Z" fill="#FFFFFF" />
          <polygon points="84,96 87,102 93,102 88,106 90,112 84,108 78,112 80,106 75,102 81,102" fill="#FB7185" />
        </svg>
      );

    case 'car':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          <rect x="0" y="92" width="160" height="28" rx="8" fill="#94A3B8" />
          <line x1="16" y1="106" x2="46" y2="106" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="16 14" />
          <line x1="68" y1="106" x2="144" y2="106" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="16 14" />
          {/* Car top cabin */}
          <path
            d="M 42 56 L 56 32 Q 62 28 72 28 L 102 28 Q 112 28 118 36 L 128 56 Z"
            fill="#F97316"
            stroke="#C2410C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Windows */}
          <polygon points="59,34 80,34 80,52 49,52" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <polygon points="86,34 109,34 119,52 86,52" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          {/* Main car body */}
          <rect x="20" y="54" width="120" height="30" rx="11" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <circle cx="132" cy="66" r="5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
          <rect x="24" y="63" width="8" height="7" rx="2" fill="#EF4444" />
          {/* Wheels */}
          <circle cx="48" cy="86" r="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="48" cy="86" r="6" fill="#CBD5E1" />
          <circle cx="114" cy="86" r="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="114" cy="86" r="6" fill="#CBD5E1" />
        </svg>
      );

    case 'theme park':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          <rect x="0" y="96" width="160" height="24" rx="8" fill="#4ADE80" />
          {/* Festive flags */}
          <path d="M 10 20 Q 80 34 150 20" stroke="#475569" strokeWidth="1.5" fill="none" />
          <polygon points="22,22 30,24 25,31" fill="#EF4444" />
          <polygon points="44,25 52,26 48,33" fill="#FACC15" />
          <polygon points="108,26 116,25 112,33" fill="#10B981" />
          <polygon points="130,24 138,22 135,31" fill="#F97316" />
          {/* Big Ferris Wheel */}
          <line x1="80" y1="54" x2="54" y2="98" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
          <line x1="80" y1="54" x2="106" y2="98" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
          <circle cx="80" cy="54" r="32" fill="none" stroke="#0284C7" strokeWidth="3.5" />
          <g stroke="#38BDF8" strokeWidth="2">
            <line x1="80" y1="22" x2="80" y2="86" />
            <line x1="48" y1="54" x2="112" y2="54" />
            <line x1="57" y1="31" x2="103" y2="77" />
            <line x1="103" y1="31" x2="57" y2="77" />
          </g>
          {/* Colorful cabins */}
          <rect x="74" y="14" width="12" height="10" rx="3" fill="#EF4444" />
          <rect x="108" y="49" width="12" height="10" rx="3" fill="#FACC15" />
          <rect x="74" y="82" width="12" height="10" rx="3" fill="#10B981" />
          <rect x="40" y="49" width="12" height="10" rx="3" fill="#F97316" />
          <rect x="98" y="25" width="10" height="9" rx="3" fill="#A855F7" />
          <rect x="52" y="25" width="10" height="9" rx="3" fill="#EC4899" />
          <circle cx="80" cy="54" r="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );

    case 'train':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          {/* Railway track */}
          <rect x="0" y="96" width="160" height="8" fill="#64748B" />
          <g fill="#78350F">
            <rect x="14" y="102" width="12" height="5" />
            <rect x="42" y="102" width="12" height="5" />
            <rect x="70" y="102" width="12" height="5" />
            <rect x="98" y="102" width="12" height="5" />
            <rect x="126" y="102" width="12" height="5" />
          </g>
          {/* Steam puffs */}
          <circle cx="116" cy="24" r="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="100" cy="18" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Rear passenger carriage */}
          <rect x="16" y="54" width="42" height="32" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <rect x="22" y="60" width="12" height="12" rx="2" fill="#FEF08A" />
          <rect x="40" y="60" width="12" height="12" rx="2" fill="#FEF08A" />
          <line x1="58" y1="78" x2="66" y2="78" stroke="#1E293B" strokeWidth="4" />
          {/* Locomotive engine */}
          <rect x="110" y="34" width="12" height="20" rx="2" fill="#334155" />
          <rect x="66" y="38" width="34" height="48" rx="4" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <rect x="73" y="45" width="18" height="15" rx="2" fill="#BAE6FD" />
          <rect x="98" y="52" width="38" height="34" rx="5" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
          <polygon points="136,72 148,86 136,86" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <circle cx="136" cy="63" r="4" fill="#FEF08A" />
          {/* Train wheels */}
          <circle cx="28" cy="90" r="8" fill="#1E293B" />
          <circle cx="46" cy="90" r="8" fill="#1E293B" />
          <circle cx="80" cy="89" r="10" fill="#1E293B" stroke="#FACC15" strokeWidth="2" />
          <circle cx="106" cy="90" r="8" fill="#1E293B" />
          <circle cx="126" cy="90" r="8" fill="#1E293B" />
        </svg>
      );

    case 'plane':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u8-plane-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u8-plane-sky)`} />
          {/* Fluffy clouds */}
          <g fill="#FFFFFF" opacity="0.88">
            <circle cx="32" cy="92" r="10" />
            <circle cx="44" cy="90" r="12" />
            <circle cx="56" cy="93" r="9" />
            <circle cx="118" cy="28" r="9" />
            <circle cx="128" cy="26" r="11" />
            <circle cx="138" cy="29" r="8" />
          </g>
          {/* Back wing */}
          <polygon points="72,52 94,26 106,26 90,52" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Tail fin */}
          <polygon points="24,62 32,34 46,34 44,58" fill="#F97316" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" />
          {/* Fuselage */}
          <path
            d="M 24 62 Q 30 52 54 52 L 116 52 Q 142 52 144 64 Q 142 74 114 74 L 46 74 Q 24 72 24 62 Z"
            fill="#FFFFFF"
            stroke="#0369A1"
            strokeWidth="2.4"
          />
          {/* Cockpit & passenger windows */}
          <path d="M 118 54 L 136 59 L 122 62 Z" fill="#38BDF8" />
          <g fill="#38BDF8">
            <circle cx="58" cy="61" r="3" />
            <circle cx="70" cy="61" r="3" />
            <circle cx="82" cy="61" r="3" />
            <circle cx="94" cy="61" r="3" />
            <circle cx="106" cy="61" r="3" />
          </g>
          {/* Front wing */}
          <polygon points="68,66 98,66 76,94 60,94" fill="#F97316" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'mountain':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          <circle cx="128" cy="26" r="12" fill="#FACC15" />
          {/* Back mountain */}
          <polygon points="66,104 114,30 156,104" fill="#64748B" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="99,53 114,30 129,53 121,49 114,56 107,49" fill="#FFFFFF" />
          {/* Main tall mountain */}
          <polygon points="10,104 68,20 126,104" fill="#475569" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Snow cap */}
          <polygon points="48,49 68,20 88,49 79,44 68,54 57,44" fill="#FFFFFF" />
          {/* Green foothills & trees */}
          <rect x="0" y="96" width="160" height="24" rx="8" fill="#4ADE80" />
          <polygon points="24,98 32,74 40,98" fill="#15803D" />
          <polygon points="122,98 130,76 138,98" fill="#15803D" />
        </svg>
      );

    case 'station':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Platform & tracks */}
          <rect x="0" y="92" width="160" height="12" fill="#CBD5E1" />
          <rect x="0" y="104" width="160" height="16" rx="6" fill="#64748B" />
          {/* Station building */}
          <rect x="26" y="46" width="108" height="46" rx="4" fill="#FED7AA" stroke="#C2410C" strokeWidth="2.2" />
          <polygon points="18,48 80,18 142,48" fill="#EA580C" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Station clock */}
          <circle cx="80" cy="34" r="8.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <path d="M 80 34 L 80 29 M 80 34 L 84 34" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
          {/* Clear STATION sign */}
          <rect x="57" y="49" width="46" height="11" rx="2.5" fill="#0284C7" />
          <text x="80" y="57.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="900">STATION</text>
          {/* Arch doors & windows */}
          <path d="M 68 92 L 68 70 A 12 12 0 0 1 92 70 L 92 92 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <rect x="34" y="60" width="22" height="18" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <rect x="104" y="60" width="22" height="18" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          {/* Mini train nose arriving */}
          <rect x="116" y="78" width="38" height="24" rx="5" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <rect x="122" y="82" width="14" height="9" rx="2" fill="#FEF08A" />
          <circle cx="126" cy="103" r="4" fill="#1E293B" />
          <circle cx="144" cy="103" r="4" fill="#1E293B" />
        </svg>
      );

    case 'numbers':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          {/* Colorful number blocks 1-2-3-4-5 */}
          <rect x="18" y="24" width="34" height="34" rx="8" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <text x="35" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">1</text>

          <rect x="63" y="18" width="34" height="34" rx="8" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          <text x="80" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">2</text>

          <rect x="108" y="24" width="34" height="34" rx="8" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <text x="125" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">3</text>

          <rect x="38" y="68" width="36" height="36" rx="8" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <text x="56" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">4</text>

          <rect x="86" y="68" width="36" height="36" rx="8" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="2" />
          <text x="104" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">5</text>
        </svg>
      );

    case 'one':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <rect x="28" y="22" width="54" height="76" rx="14" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
          <text x="55" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="52" fontWeight="900">1</text>
          {/* 1 shiny apple */}
          <circle cx="118" cy="64" r="20" fill="#EF4444" stroke="#991B1B" strokeWidth="2.4" />
          <path d="M 118 44 Q 124 34 130 38 Q 124 46 118 44 Z" fill="#22C55E" />
        </svg>
      );

    case 'two':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          <rect x="26" y="22" width="54" height="76" rx="14" fill="#0284C7" stroke="#0369A1" strokeWidth="3" />
          <text x="53" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="52" fontWeight="900">2</text>
          {/* 2 shiny yellow stars */}
          <polygon points="116,24 121,35 133,36 124,44 126,56 116,50 106,56 108,44 99,36 111,35" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="116,66 121,77 133,78 124,86 126,98 116,92 106,98 108,86 99,78 111,77" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );

    case 'three':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          <rect x="24" y="22" width="54" height="76" rx="14" fill="#10B981" stroke="#047857" strokeWidth="3" />
          <text x="51" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="52" fontWeight="900">3</text>
          {/* 3 colorful balloons */}
          <line x1="100" y1="54" x2="108" y2="102" stroke="#64748B" strokeWidth="1.6" />
          <line x1="118" y1="42" x2="114" y2="102" stroke="#64748B" strokeWidth="1.6" />
          <line x1="134" y1="56" x2="120" y2="102" stroke="#64748B" strokeWidth="1.6" />
          <ellipse cx="100" cy="42" rx="11" ry="14" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" />
          <ellipse cx="118" cy="30" rx="11" ry="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.6" />
          <ellipse cx="134" cy="44" rx="11" ry="14" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.6" />
        </svg>
      );

    case 'four':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F5F3FF" />
          <rect x="24" y="22" width="54" height="76" rx="14" fill="#7C3AED" stroke="#5B21B6" strokeWidth="3" />
          <text x="51" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="52" fontWeight="900">4</text>
          {/* 4 colorful blocks in 2x2 grid */}
          <rect x="92" y="28" width="22" height="22" rx="5" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <rect x="120" y="28" width="22" height="22" rx="5" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <rect x="92" y="58" width="22" height="22" rx="5" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <rect x="120" y="58" width="22" height="22" rx="5" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );

    case 'five':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF1F2" />
          <rect x="24" y="22" width="54" height="76" rx="14" fill="#E11D48" stroke="#9F1239" strokeWidth="3" />
          <text x="51" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="52" fontWeight="900">5</text>
          {/* 5 bright dots/candies */}
          <circle cx="102" cy="34" r="9" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
          <circle cx="130" cy="34" r="9" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
          <circle cx="116" cy="58" r="9" fill="#10B981" stroke="#047857" strokeWidth="1.8" />
          <circle cx="102" cy="82" r="9" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="130" cy="82" r="9" fill="#A855F7" stroke="#6B21A8" strokeWidth="1.8" />
        </svg>
      );

    case 'ten':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <rect x="24" y="16" width="112" height="52" rx="14" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
          <text x="80" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900">10</text>
          {/* 10 cheerful counting circles (2 rows of 5) */}
          <g stroke="#0369A1" strokeWidth="1.6">
            <circle cx="36" cy="82" r="6.5" fill="#38BDF8" />
            <circle cx="58" cy="82" r="6.5" fill="#38BDF8" />
            <circle cx="80" cy="82" r="6.5" fill="#38BDF8" />
            <circle cx="102" cy="82" r="6.5" fill="#38BDF8" />
            <circle cx="124" cy="82" r="6.5" fill="#38BDF8" />
            <circle cx="36" cy="100" r="6.5" fill="#FACC15" />
            <circle cx="58" cy="100" r="6.5" fill="#FACC15" />
            <circle cx="80" cy="100" r="6.5" fill="#FACC15" />
            <circle cx="102" cy="100" r="6.5" fill="#FACC15" />
            <circle cx="124" cy="100" r="6.5" fill="#FACC15" />
          </g>
        </svg>
      );

    case 'chimney':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          {/* Fluffy white smoke puffs */}
          <circle cx="105" cy="24" r="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
          <circle cx="118" cy="17" r="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
          <circle cx="98" cy="37" r="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* House roof portion */}
          <rect x="34" y="84" width="92" height="28" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          {/* Red brick chimney highlighted clearly */}
          <rect x="86" y="42" width="24" height="38" rx="2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.4" />
          <rect x="83" y="38" width="30" height="7" rx="2" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="2" />
          <line x1="86" y1="54" x2="110" y2="54" stroke="#FCA5A5" strokeWidth="1.8" />
          <line x1="86" y1="64" x2="110" y2="64" stroke="#FCA5A5" strokeWidth="1.8" />
          {/* Roof slope overlapping base */}
          <polygon points="22,88 80,50 138,88" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'roof':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          <circle cx="132" cy="24" r="11" fill="#FACC15" />
          {/* House walls below */}
          <rect x="36" y="68" width="88" height="40" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <rect x="66" y="82" width="28" height="26" rx="2" fill="#92400E" />
          {/* Prominent red tiled roof */}
          <polygon points="20,72 80,22 140,72" fill="#EF4444" stroke="#991B1B" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Roof tile lines */}
          <path d="M 48 52 L 112 52 M 36 62 L 124 62 M 64 38 L 96 38" stroke="#FCA5A5" strokeWidth="2.2" strokeLinecap="round" />
          {/* Attic round window on roof */}
          <circle cx="80" cy="52" r="8" fill="#BAE6FD" stroke="#991B1B" strokeWidth="2" />
        </svg>
      );

    case 'down':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Stairs going down */}
          <polygon points="24,36 50,36 50,54 70,54 70,72 90,72 90,90 122,90 122,104 24,104" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Bouncing red ball hopping DOWN the stairs */}
          <path d="M 38 24 Q 58 24 62 42 Q 78 44 82 62" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="82" cy="61" r="9" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          {/* Bold orange arrow pointing straight DOWN */}
          <rect x="110" y="16" width="18" height="38" rx="5" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <polygon points="96,50 142,50 119,80" fill="#EA580C" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );

    case 'song':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FDF2F8" />
          {/* Music staff lines */}
          <g stroke="#CBD5E1" strokeWidth="2">
            <line x1="20" y1="42" x2="140" y2="42" />
            <line x1="20" y1="54" x2="140" y2="54" />
            <line x1="20" y1="66" x2="140" y2="66" />
            <line x1="20" y1="78" x2="140" y2="78" />
          </g>
          {/* Cheerful colorful musical notes */}
          <path d="M 46 32 L 46 76" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="40" cy="76" rx="9" ry="6.5" transform="rotate(-20 40 76)" fill="#EA580C" />

          <path d="M 80 28 L 80 68 M 112 22 L 112 62 M 80 28 L 112 22" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="73" cy="68" rx="9" ry="6.5" transform="rotate(-20 73 68)" fill="#0284C7" />
          <ellipse cx="105" cy="62" rx="9" ry="6.5" transform="rotate(-20 105 62)" fill="#10B981" />
          {/* Sparkles */}
          <circle cx="128" cy="40" r="4" fill="#FACC15" />
          <circle cx="30" cy="34" r="3.5" fill="#EC4899" />
        </svg>
      );

    default:
      return null;
  }
}
