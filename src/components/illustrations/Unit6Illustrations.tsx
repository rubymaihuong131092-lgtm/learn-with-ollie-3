import React from 'react';

export function renderUnit6Illustration(
  word: string,
  className: string,
  uid: string,
): React.ReactNode | null {
  switch (word) {
    case 'natural':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u6-nat-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u6-nat-sky)`} />
          {/* Warm sun */}
          <circle cx="130" cy="26" r="12" fill="#FACC15" />
          {/* Rolling green hills */}
          <path d="M 0 88 Q 48 64 96 86 Q 130 74 160 88 L 160 120 L 0 120 Z" fill="#4ADE80" />
          {/* Lush tree */}
          <rect x="44" y="58" width="12" height="34" rx="3" fill="#92400E" />
          <circle cx="50" cy="48" r="20" fill="#16A34A" />
          <circle cx="38" cy="54" r="13" fill="#22C55E" />
          <circle cx="62" cy="54" r="13" fill="#22C55E" />
          {/* Red apple on tree */}
          <circle cx="46" cy="46" r="4.5" fill="#EF4444" />
          {/* Blooming natural flower */}
          <path d="M 106 94 L 106 68" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 106 84 Q 116 78 118 85 Q 112 90 106 84 Z" fill="#22C55E" />
          <circle cx="106" cy="60" r="6" fill="#F472B6" />
          <circle cx="99" cy="66" r="6" fill="#F472B6" />
          <circle cx="113" cy="66" r="6" fill="#F472B6" />
          <circle cx="102" cy="73" r="6" fill="#F472B6" />
          <circle cx="110" cy="73" r="6" fill="#F472B6" />
          <circle cx="106" cy="67" r="5" fill="#FACC15" />
        </svg>
      );

    case 'man-made':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <ellipse cx="80" cy="105" rx="56" ry="7" fill="#FED7AA" opacity="0.6" />
          {/* Cute toy robot (man-made) */}
          <line x1="56" y1="20" x2="56" y2="28" stroke="#475569" strokeWidth="3" />
          <circle cx="56" cy="17" r="4" fill="#EF4444" />
          <rect x="38" y="28" width="36" height="24" rx="5" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" />
          <circle cx="48" cy="39" r="4" fill="#FEF08A" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="64" cy="39" r="4" fill="#FEF08A" stroke="#0F172A" strokeWidth="1.4" />
          <rect x="48" y="46" width="16" height="3" rx="1.5" fill="#0F172A" />
          {/* Robot arms & body */}
          <line x1="28" y1="68" x2="36" y2="62" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
          <line x1="84" y1="68" x2="76" y2="62" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
          <rect x="34" y="54" width="44" height="32" rx="6" fill="#FB923C" stroke="#C2410C" strokeWidth="2.2" />
          <circle cx="50" cy="68" r="5" fill="#FACC15" />
          <circle cx="64" cy="68" r="5" fill="#22C55E" />
          <rect x="42" y="86" width="10" height="14" rx="3" fill="#64748B" />
          <rect x="60" y="86" width="10" height="14" rx="3" fill="#64748B" />
          {/* Toy car & building blocks on right */}
          <rect x="96" y="74" width="40" height="16" rx="5" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <rect x="104" y="64" width="24" height="12" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.6" />
          <circle cx="105" cy="92" r="5.5" fill="#1E293B" />
          <circle cx="127" cy="92" r="5.5" fill="#1E293B" />
          {/* Gear wheel badge */}
          <circle cx="124" cy="34" r="11" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" strokeDasharray="5 3" />
          <circle cx="124" cy="34" r="5" fill="#FFF7ED" stroke="#475569" strokeWidth="2" />
        </svg>
      );

    case 'metal':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u6-metal-grad`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="35%" stopColor="#F1F5F9" />
              <stop offset="65%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill="#F1F5F9" />
          <ellipse cx="80" cy="105" rx="54" ry="7" fill="#CBD5E1" />
          {/* Shiny metallic tin can */}
          <rect x="34" y="34" width="46" height="64" rx="6" fill={`url(#${uid}-u6-metal-grad)`} stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="57" cy="34" rx="23" ry="6" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
          <ellipse cx="57" cy="34" rx="16" ry="3.5" fill="#94A3B8" />
          <path d="M 34 52 Q 57 57 80 52 M 34 66 Q 57 71 80 66 M 34 80 Q 57 85 80 80" stroke="#64748B" strokeWidth="1.8" fill="none" />
          {/* Gleaming steel wrench */}
          <path
            d="M 102 36 L 122 86"
            stroke="#94A3B8"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="99" cy="32" r="12" fill="#CBD5E1" stroke="#475569" strokeWidth="2.2" />
          <polygon points="94,20 104,20 101,32 97,32" fill="#F1F5F9" />
          <circle cx="123" cy="89" r="9" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <circle cx="123" cy="89" r="3.5" fill="#F1F5F9" />
          {/* Metallic sparkle */}
          <path d="M 134 26 L 136 32 L 142 34 L 136 36 L 134 42 L 132 36 L 126 34 L 132 32 Z" fill="#FACC15" />
        </svg>
      );

    case 'paper':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          <ellipse cx="80" cy="106" rx="54" ry="6" fill="#BFDBFE" opacity="0.65" />
          {/* Back paper sheet */}
          <rect x="34" y="20" width="66" height="78" rx="4" transform="rotate(-5 67 59)" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          {/* Front crisp lined paper sheet */}
          <rect x="44" y="22" width="66" height="78" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.2" />
          {/* Folded top-right corner */}
          <polygon points="94,22 110,22 110,38" fill="#E2E8F0" />
          <polygon points="94,22 94,38 110,38" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Notebook lines */}
          <g stroke="#93C5FD" strokeWidth="2" strokeLinecap="round">
            <line x1="54" y1="42" x2="96" y2="42" />
            <line x1="54" y1="54" x2="100" y2="54" />
            <line x1="54" y1="66" x2="100" y2="66" />
            <line x1="54" y1="78" x2="92" y2="78" />
          </g>
          {/* Crisp folded paper airplane */}
          <polygon points="92,72 142,50 116,90 110,76" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="104,75 142,50 112,84" fill="#BAE6FD" />
        </svg>
      );

    case 'plastic':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          <ellipse cx="80" cy="105" rx="52" ry="7" fill="#7DD3FC" opacity="0.5" />
          {/* Classic clear blue plastic water bottle */}
          <rect x="44" y="16" width="20" height="9" rx="2" fill="#0284C7" stroke="#0369A1" strokeWidth="1.8" />
          <path
            d="M 46 25 L 62 25 L 72 40 L 72 96 Q 72 102 64 102 L 44 102 Q 36 102 36 96 L 36 40 Z"
            fill="#BAE6FD"
            stroke="#0284C7"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Bottle label & ridges */}
          <rect x="37" y="54" width="34" height="22" fill="#38BDF8" />
          <path d="M 42 46 L 66 46 M 42 86 L 66 86" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          {/* Plastic highlight */}
          <line x1="42" y1="40" x2="42" y2="92" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          {/* Colorful plastic cup & ball on right */}
          <polygon points="94,64 128,64 122,102 100,102" fill="#F97316" stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="111" cy="64" rx="17" ry="4" fill="#FB923C" stroke="#C2410C" strokeWidth="2" />
          <circle cx="132" cy="48" r="11" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );

    case 'glass':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u6-glass-grad`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          <ellipse cx="80" cy="105" rx="52" ry="7" fill="#BAE6FD" opacity="0.65" />
          {/* Sparkling clear glass jar */}
          <rect x="34" y="34" width="44" height="66" rx="8" fill={`url(#${uid}-u6-glass-grad)`} stroke="#0284C7" strokeWidth="2.4" />
          <rect x="41" y="25" width="30" height="10" rx="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <line x1="42" y1="44" x2="42" y2="88" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          {/* Clear glass tumbler cup */}
          <polygon
            points="92,48 132,48 124,100 100,100"
            fill={`url(#${uid}-u6-glass-grad)`}
            stroke="#0284C7"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <ellipse cx="112" cy="48" rx="20" ry="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          {/* Glass shine lines */}
          <line x1="100" y1="58" x2="104" y2="90" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          {/* Sparkle */}
          <path d="M 134 26 L 136 32 L 142 34 L 136 36 L 134 42 L 132 36 L 126 34 L 132 32 Z" fill="#38BDF8" />
        </svg>
      );

    case 'recycle':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          <ellipse cx="80" cy="107" rx="46" ry="6" fill="#6EE7B7" opacity="0.6" />
          {/* Green recycling bin */}
          <polygon points="48,42 112,42 104,102 56,102" fill="#10B981" stroke="#047857" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="42" y="34" width="76" height="10" rx="4" fill="#059669" stroke="#047857" strokeWidth="2.2" />
          {/* Classic white 3-arrow triangle recycle emblem */}
          <g fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 73 58 L 80 48 L 87 58" />
            <path d="M 91 66 L 96 77 L 85 77" />
            <path d="M 72 77 L 64 77 L 69 66" />
          </g>
          {/* Floating bottle & paper dropping into bin */}
          <rect x="64" y="14" width="12" height="16" rx="2" transform="rotate(-15 70 22)" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <rect x="88" y="12" width="14" height="16" rx="2" transform="rotate(14 95 20)" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
        </svg>
      );

    case 'take care of':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          {/* Glowing Earth cradled by caring hands */}
          <circle cx="80" cy="54" r="28" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M 62 42 Q 72 34 80 44 Q 76 58 64 56 Z" fill="#22C55E" />
          <path d="M 86 48 Q 98 44 102 58 Q 92 68 84 60 Z" fill="#22C55E" />
          {/* Cute red care heart above */}
          <path d="M 80 28 C 72 20, 68 13, 74 10 C 77 9, 80 12, 80 14 C 80 12, 83 9, 86 10 C 92 13, 88 20, 80 28 Z" fill="#EF4444" />
          {/* Two gentle protective hands cradling from below */}
          <path
            d="M 28 74 Q 36 96 78 96 L 78 86 Q 52 86 42 68 Q 34 64 28 74 Z"
            fill="#FDBA74"
            stroke="#9A3412"
            strokeWidth="2.2"
          />
          <path
            d="M 132 74 Q 124 96 82 96 L 82 86 Q 108 86 118 68 Q 126 64 132 74 Z"
            fill="#FDBA74"
            stroke="#9A3412"
            strokeWidth="2.2"
          />
        </svg>
      );

    case 'world':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          {/* Large world globe */}
          <circle cx="80" cy="62" r="40" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" />
          {/* Continents */}
          <path d="M 52 40 Q 66 30 74 44 Q 70 60 58 66 Q 46 56 52 40 Z" fill="#22C55E" />
          <path d="M 86 38 Q 106 36 114 56 Q 104 70 88 66 Q 82 52 86 38 Z" fill="#22C55E" />
          <path d="M 70 74 Q 86 72 92 90 Q 76 98 66 86 Z" fill="#4ADE80" />
          {/* Latitude/longitude lines */}
          <ellipse cx="80" cy="62" rx="22" ry="40" fill="none" stroke="#BAE6FD" strokeWidth="1.5" opacity="0.65" />
          <line x1="40" y1="62" x2="120" y2="62" stroke="#BAE6FD" strokeWidth="1.5" opacity="0.65" />
          {/* Cheerful smiling kids on left, top & right around the world */}
          <circle cx="28" cy="48" r="8" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.6" />
          <circle cx="26" cy="47" r="1.2" fill="#0F172A" />
          <circle cx="30" cy="47" r="1.2" fill="#0F172A" />
          <path d="M 26 51 Q 28 53 30 51" stroke="#9A3412" strokeWidth="1.3" fill="none" />
          <circle cx="132" cy="48" r="8" fill="#FDE68A" stroke="#9A3412" strokeWidth="1.6" />
          <circle cx="130" cy="47" r="1.2" fill="#0F172A" />
          <circle cx="134" cy="47" r="1.2" fill="#0F172A" />
          <path d="M 130 51 Q 132 53 134 51" stroke="#9A3412" strokeWidth="1.3" fill="none" />
          <circle cx="80" cy="14" r="8" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.6" />
          <circle cx="78" cy="13" r="1.2" fill="#0F172A" />
          <circle cx="82" cy="13" r="1.2" fill="#0F172A" />
          <path d="M 78 17 Q 80 19 82 17" stroke="#9A3412" strokeWidth="1.3" fill="none" />
        </svg>
      );

    case 'planet':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u6-space-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u6-space-bg)`} />
          {/* Twinkling stars */}
          <circle cx="24" cy="24" r="2.2" fill="#FACC15" />
          <circle cx="134" cy="26" r="2.5" fill="#FFFFFF" />
          <circle cx="32" cy="92" r="2" fill="#FFFFFF" />
          <circle cx="132" cy="94" r="2.2" fill="#FACC15" />
          {/* Back of planetary ring */}
          <ellipse cx="80" cy="60" rx="54" ry="15" transform="rotate(-18 80 60)" fill="none" stroke="#FDE047" strokeWidth="7" opacity="0.85" />
          {/* Colorful planet sphere */}
          <circle cx="80" cy="60" r="28" fill="#F97316" stroke="#EA580C" strokeWidth="2" />
          <path d="M 54 54 Q 80 48 106 54" stroke="#FDBA74" strokeWidth="5" fill="none" />
          <path d="M 56 68 Q 80 62 104 68" stroke="#FB923C" strokeWidth="4" fill="none" />
          {/* Front overlap of planetary ring */}
          <path
            d="M 28 76 Q 86 78 132 44"
            fill="none"
            stroke="#FACC15"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Small moon */}
          <circle cx="128" cy="30" r="8" fill="#38BDF8" />
        </svg>
      );

    case 'children':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <ellipse cx="80" cy="107" rx="58" ry="6" fill="#FDE047" opacity="0.45" />
          {/* Left kid (girl) */}
          <circle cx="42" cy="40" r="11" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
          <circle cx="31" cy="38" r="5" fill="#451A03" />
          <circle cx="53" cy="38" r="5" fill="#451A03" />
          <path d="M 32 37 Q 42 28 52 37" fill="#451A03" />
          <circle cx="39" cy="40" r="1.5" fill="#0F172A" />
          <circle cx="45" cy="40" r="1.5" fill="#0F172A" />
          <path d="M 39 45 Q 42 47 45 45" stroke="#9A3412" strokeWidth="1.5" fill="none" />
          <polygon points="32,54 52,54 56,84 28,84" fill="#EC4899" stroke="#BE185D" strokeWidth="1.8" />
          <rect x="35" y="84" width="5" height="17" rx="2" fill="#FDBA74" />
          <rect x="44" y="84" width="5" height="17" rx="2" fill="#FDBA74" />
          {/* Center kid (boy waving) */}
          <circle cx="80" cy="36" r="12" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
          <path d="M 68 33 Q 80 22 92 33" fill="#451A03" />
          <circle cx="76" cy="36" r="1.7" fill="#0F172A" />
          <circle cx="84" cy="36" r="1.7" fill="#0F172A" />
          <path d="M 76 42 Q 80 45 84 42" stroke="#9A3412" strokeWidth="1.7" fill="none" />
          <rect x="68" y="50" width="24" height="32" rx="5" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
          <rect x="71" y="82" width="7" height="20" rx="2.5" fill="#0284C7" />
          <rect x="82" y="82" width="7" height="20" rx="2.5" fill="#0284C7" />
          {/* Right kid */}
          <circle cx="118" cy="40" r="11" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
          <path d="M 107 37 Q 118 26 129 37" fill="#78350F" />
          <circle cx="115" cy="40" r="1.5" fill="#0F172A" />
          <circle cx="121" cy="40" r="1.5" fill="#0F172A" />
          <path d="M 115 45 Q 118 47 121 45" stroke="#9A3412" strokeWidth="1.5" fill="none" />
          <rect x="107" y="54" width="22" height="30" rx="5" fill="#10B981" stroke="#047857" strokeWidth="1.8" />
          <rect x="110" y="84" width="6" height="17" rx="2" fill="#334155" />
          <rect x="120" y="84" width="6" height="17" rx="2" fill="#334155" />
        </svg>
      );

    case 'north':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Compass ring */}
          <circle cx="80" cy="64" r="42" fill="#FFFFFF" stroke="#EA580C" strokeWidth="4" />
          <circle cx="80" cy="64" r="35" fill="#FFEDD5" opacity="0.5" />
          {/* Highlighted N at top */}
          <circle cx="80" cy="18" r="12" fill="#EA580C" />
          <text x="80" y="22.5" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">N</text>
          {/* Other faint directions */}
          <text x="80" y="102" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">S</text>
          <text x="114" y="68" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">E</text>
          <text x="46" y="68" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">W</text>
          {/* Bold compass needle pointing UP (North) */}
          <polygon points="80,34 89,64 71,64" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="80,92 89,64 71,64" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="80" cy="64" r="5" fill="#1E293B" />
        </svg>
      );

    case 'south':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          {/* Compass ring */}
          <circle cx="80" cy="56" r="42" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <circle cx="80" cy="56" r="35" fill="#E0F2FE" opacity="0.6" />
          {/* Faint N, E, W */}
          <text x="80" y="27" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">N</text>
          <text x="114" y="60" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">E</text>
          <text x="46" y="60" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">W</text>
          {/* Highlighted S at bottom */}
          <circle cx="80" cy="102" r="12" fill="#EA580C" />
          <text x="80" y="106.5" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">S</text>
          {/* Bold compass needle pointing DOWN (South) */}
          <polygon points="80,86 89,56 71,56" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="80,30 89,56 71,56" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="80" cy="56" r="5" fill="#1E293B" />
        </svg>
      );

    case 'east':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          {/* Compass ring shifted slightly left so E & rising sun fit cleanly */}
          <circle cx="72" cy="60" r="40" fill="#FFFFFF" stroke="#EA580C" strokeWidth="4" />
          <text x="72" y="32" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">N</text>
          <text x="72" y="95" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">S</text>
          <text x="40" y="64" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">W</text>
          {/* Highlighted E on RIGHT + rising sun */}
          <circle cx="114" cy="60" r="12" fill="#EA580C" />
          <text x="114" y="64.5" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">E</text>
          <circle cx="140" cy="60" r="10" fill="#FACC15" />
          {/* Compass needle pointing RIGHT (East) */}
          <polygon points="100,60 72,51 72,69" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="46,60 72,51 72,69" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="72" cy="60" r="5" fill="#1E293B" />
        </svg>
      );

    case 'west':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Compass ring shifted slightly right so W & setting sun fit cleanly */}
          <circle cx="88" cy="60" r="40" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <text x="88" y="32" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">N</text>
          <text x="88" y="95" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">S</text>
          <text x="120" y="64" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="800">E</text>
          {/* Highlighted W on LEFT + orange sunset sun */}
          <circle cx="46" cy="60" r="12" fill="#EA580C" />
          <text x="46" y="64.5" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">W</text>
          <circle cx="20" cy="60" r="10" fill="#F97316" />
          {/* Compass needle pointing LEFT (West) */}
          <polygon points="60,60 88,51 88,69" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="114,60 88,51 88,69" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="88" cy="60" r="5" fill="#1E293B" />
        </svg>
      );

    case 'earth':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u6-earth-space`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u6-earth-space)`} />
          <circle cx="26" cy="24" r="2" fill="#FACC15" />
          <circle cx="136" cy="30" r="2.2" fill="#FFFFFF" />
          <circle cx="28" cy="92" r="2" fill="#FFFFFF" />
          <circle cx="134" cy="94" r="2.2" fill="#FACC15" />
          {/* Happy Earth */}
          <circle cx="80" cy="60" r="41" fill="#0EA5E9" stroke="#38BDF8" strokeWidth="3" />
          <path d="M 52 38 Q 66 28 74 44 Q 68 58 52 54 Z" fill="#22C55E" />
          <path d="M 88 34 Q 108 36 114 56 Q 100 72 86 64 Z" fill="#22C55E" />
          <path d="M 68 74 Q 84 74 90 92 Q 72 96 64 84 Z" fill="#4ADE80" />
          {/* Cute smile & rosy cheeks on Earth */}
          <circle cx="70" cy="56" r="3" fill="#0F172A" />
          <circle cx="90" cy="56" r="3" fill="#0F172A" />
          <circle cx="71" cy="55" r="1" fill="#FFFFFF" />
          <circle cx="91" cy="55" r="1" fill="#FFFFFF" />
          <path d="M 74 64 Q 80 70 86 64" stroke="#0F172A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'rubber':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F8FAFC" />
          <ellipse cx="80" cy="105" rx="54" ry="7" fill="#CBD5E1" opacity="0.65" />
          {/* Black rubber tire */}
          <circle cx="58" cy="64" r="34" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="58" cy="64" r="24" fill="#334155" stroke="#475569" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="58" cy="64" r="14" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <circle cx="58" cy="64" r="5" fill="#475569" />
          {/* Classic pink-and-blue rubber eraser */}
          <polygon points="96,74 122,56 144,72 118,90" fill="#FB7185" stroke="#BE123C" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="110,64 122,56 144,72 132,80" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="96,74 118,90 118,98 96,82" fill="#E11D48" stroke="#BE123C" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Stretchy rubber band */}
          <ellipse cx="120" cy="36" rx="18" ry="8" transform="rotate(-12 120 36)" fill="none" stroke="#F59E0B" strokeWidth="4" />
        </svg>
      );

    case 'great':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-u6-great-glow`} cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#FEFCE8" />
            </radialGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u6-great-glow)`} />
          {/* Celebration rays */}
          <path d="M 80 6 L 80 14 M 28 24 L 36 30 M 132 24 L 124 30 M 20 60 L 30 60 M 140 60 L 130 60" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          {/* Big golden starburst */}
          <polygon
            points="80,14 91,38 117,40 97,58 103,84 80,70 57,84 63,58 43,40 69,38"
            fill="#FACC15"
            stroke="#EA580C"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Crisp thumbs-up inside star */}
          <path d="M 69 50 L 76 50 L 76 65 L 67 65 Z" fill="#EA580C" />
          <path d="M 76 50 L 81 38 Q 84 35 87 39 L 84 48 L 94 48 Q 97 48 96 53 L 92 64 Q 91 66 87 66 L 76 66 Z" fill="#FFFFFF" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
          {/* Celebration confetti */}
          <circle cx="28" cy="34" r="4.5" fill="#F97316" />
          <circle cx="132" cy="34" r="4.5" fill="#10B981" />
          <circle cx="32" cy="92" r="4" fill="#38BDF8" />
          <circle cx="128" cy="92" r="4" fill="#EC4899" />
        </svg>
      );

    default:
      return null;
  }
}
