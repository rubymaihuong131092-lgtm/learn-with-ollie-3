import React from 'react';

export function renderUnit5Illustration(
  word: string,
  className: string,
  uid: string,
): React.ReactNode | null {
  switch (word) {
    case 'healthy':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u5-healthy-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ECFDF5" />
              <stop offset="100%" stopColor="#D1FAE5" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u5-healthy-bg)`} />
          <ellipse cx="80" cy="107" rx="48" ry="6" fill="#6EE7B7" opacity="0.55" />
          {/* Sparkles & healthy glow */}
          <path d="M 28 28 L 31 35 L 38 38 L 31 41 L 28 48 L 25 41 L 18 38 L 25 35 Z" fill="#FACC15" />
          <path d="M 132 24 L 134 29 L 139 31 L 134 33 L 132 38 L 130 33 L 125 31 L 130 29 Z" fill="#10B981" />
          {/* Kid flexing happily */}
          <rect x="67" y="72" width="10" height="28" rx="4" fill="#0284C7" />
          <rect x="83" y="72" width="10" height="28" rx="4" fill="#0284C7" />
          <ellipse cx="70" cy="102" rx="7" ry="4" fill="#EA580C" />
          <ellipse cx="90" cy="102" rx="7" ry="4" fill="#EA580C" />
          {/* Arms raised flexing */}
          <path d="M 62 49 L 44 49 L 42 36" stroke="#FDBA74" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="42" cy="34" r="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          <path d="M 98 49 L 116 49 L 118 36" stroke="#FDBA74" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="118" cy="34" r="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          {/* Green & orange T-shirt with heart badge */}
          <path d="M 60 44 L 100 44 L 97 74 L 63 74 Z" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <path d="M 80 65 C 73 59, 71 53, 76 51 C 78 50, 80 53, 80 54 C 80 53, 82 50, 84 51 C 89 53, 87 59, 80 65 Z" fill="#EF4444" />
          {/* Head */}
          <circle cx="80" cy="28" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 66 25 Q 80 11 94 25 Q 87 18 80 20 Q 73 18 66 25 Z" fill="#451A03" />
          <circle cx="75" cy="27" r="2" fill="#0F172A" />
          <circle cx="85" cy="27" r="2" fill="#0F172A" />
          <ellipse cx="70" cy="31" rx="3" ry="1.8" fill="#FB7185" opacity="0.7" />
          <ellipse cx="90" cy="31" rx="3" ry="1.8" fill="#FB7185" opacity="0.7" />
          <path d="M 74 33 Q 80 39 86 33" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Fresh red apple beside feet */}
          <circle cx="126" cy="92" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <path d="M 126 82 Q 131 76 135 79 Q 131 84 126 82 Z" fill="#22C55E" />
        </svg>
      );

    case 'fever':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF1F2" />
          {/* Heat wavy lines */}
          <path d="M 42 22 Q 46 16 42 10 M 54 19 Q 58 13 54 7 M 86 19 Q 90 13 86 7" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Boy upper body */}
          <path d="M 44 82 Q 65 76 86 82 L 90 112 L 40 112 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="65" cy="54" r="23" fill="#FECDD3" stroke="#9A3412" strokeWidth="2" />
          <path d="M 43 47 Q 63 26 87 46 Q 76 37 65 39 Q 54 37 43 47 Z" fill="#451A03" />
          {/* Cooling towel pack on forehead */}
          <rect x="49" y="37" width="32" height="10" rx="4" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Tired eyes & hot rosy cheeks */}
          <path d="M 52 54 Q 56 51 60 54" stroke="#0F172A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M 70 54 Q 74 51 78 54" stroke="#0F172A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="52" cy="61" rx="5.5" ry="3.2" fill="#F43F5E" opacity="0.7" />
          <ellipse cx="78" cy="61" rx="5.5" ry="3.2" fill="#F43F5E" opacity="0.7" />
          <path d="M 60 68 Q 65 65 70 68" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Big high-fever thermometer on right */}
          <rect x="111" y="20" width="16" height="66" rx="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <circle cx="119" cy="88" r="13" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <circle cx="119" cy="88" r="9" fill="#EF4444" />
          <rect x="115.5" y="32" width="7" height="52" rx="3.5" fill="#EF4444" />
          <path d="M 124 34 L 127 34 M 124 44 L 127 44 M 124 54 L 127 54 M 124 64 L 127 64" stroke="#475569" strokeWidth="1.8" />
          <text x="142" y="36" fill="#DC2626" fontSize="11" fontWeight="800">39°</text>
        </svg>
      );

    case 'ill':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          {/* Bed headboard & frame */}
          <rect x="18" y="34" width="10" height="68" rx="4" fill="#B45309" />
          <rect x="132" y="54" width="10" height="48" rx="4" fill="#B45309" />
          <rect x="22" y="84" width="116" height="12" rx="3" fill="#92400E" />
          {/* Fluffy white pillow */}
          <ellipse cx="45" cy="56" rx="18" ry="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          {/* Sick child head resting */}
          <circle cx="50" cy="53" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
          <path d="M 38 46 Q 48 35 61 45" fill="#451A03" />
          <path d="M 43 52 Q 46 50 49 52 M 52 52 Q 55 50 58 52" stroke="#0F172A" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 46 60 Q 50 57 54 60" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Thermometer in mouth */}
          <path d="M 53 59 L 69 53" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 53 59 L 69 53" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" />
          {/* Cozy polka-dot blanket */}
          <path d="M 60 54 Q 98 48 134 58 L 134 86 L 28 86 L 28 66 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="78" cy="70" r="4" fill="#BAE6FD" />
          <circle cx="98" cy="66" r="4" fill="#BAE6FD" />
          <circle cx="116" cy="73" r="4" fill="#BAE6FD" />
          <circle cx="52" cy="76" r="3.5" fill="#BAE6FD" />
          {/* Nightstand medicine & cross */}
          <rect x="116" y="18" width="26" height="22" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <path d="M 129 23 L 129 35 M 123 29 L 135 29" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'broken arm':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <ellipse cx="80" cy="108" rx="34" ry="5.5" fill="#FDBA74" opacity="0.45" />
          {/* Legs */}
          <rect x="66" y="75" width="11" height="27" rx="4" fill="#1D4ED8" />
          <rect x="83" y="75" width="11" height="27" rx="4" fill="#1D4ED8" />
          <ellipse cx="70" cy="104" rx="7" ry="4" fill="#EA580C" />
          <ellipse cx="90" cy="104" rx="7" ry="4" fill="#EA580C" />
          {/* Shirt */}
          <path d="M 60 44 L 100 44 L 98 76 L 62 76 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          {/* Left healthy arm */}
          <path d="M 60 48 L 46 68" stroke="#FDBA74" strokeWidth="7.5" strokeLinecap="round" />
          <circle cx="45" cy="70" r="4" fill="#FDBA74" />
          {/* Blue neck sling */}
          <path d="M 70 44 L 96 68 L 76 72 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="1.8" />
          {/* Right broken arm in thick white plaster cast */}
          <path d="M 100 48 L 104 65 L 77 65" stroke="#FFFFFF" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 100 48 L 104 65 L 77 65" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="72" cy="65" r="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.4" />
          {/* Bandage / X mark on cast */}
          <path d="M 88 61 L 94 67 M 94 61 L 88 67" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
          {/* Head */}
          <circle cx="80" cy="28" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 66 25 Q 80 11 94 25 Q 87 18 80 20 Q 73 18 66 25 Z" fill="#451A03" />
          <circle cx="75" cy="27" r="2" fill="#0F172A" />
          <circle cx="85" cy="27" r="2" fill="#0F172A" />
          <path d="M 75 34 Q 80 37 85 34" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'at home':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          {/* Fluffy clouds, sun & lawn */}
          <circle cx="28" cy="24" r="7" fill="#FFFFFF" opacity="0.85" />
          <circle cx="38" cy="23" r="9" fill="#FFFFFF" opacity="0.85" />
          <circle cx="136" cy="22" r="11" fill="#FACC15" />
          <rect x="0" y="96" width="160" height="24" rx="8" fill="#4ADE80" />
          {/* Chimney & smoke puff */}
          <rect x="104" y="24" width="12" height="22" rx="2" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
          <circle cx="112" cy="17" r="4" fill="#FFFFFF" opacity="0.85" />
          {/* House body */}
          <rect x="38" y="50" width="84" height="50" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
          {/* Pitched orange-red roof */}
          <polygon points="28,54 80,18 132,54" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Cozy door */}
          <rect x="48" y="68" width="22" height="32" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
          <circle cx="65" cy="84" r="2.2" fill="#FACC15" />
          {/* Bright window with smiling kid */}
          <rect x="82" y="62" width="30" height="24" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <circle cx="97" cy="74" r="6.5" fill="#FDBA74" />
          <path d="M 91 72 Q 97 66 103 72" fill="#451A03" />
          <circle cx="95" cy="74" r="1.1" fill="#0F172A" />
          <circle cx="99" cy="74" r="1.1" fill="#0F172A" />
          <path d="M 94 77 Q 97 79 100 77" stroke="#9A3412" strokeWidth="1.3" fill="none" />
          <line x1="82" y1="86" x2="112" y2="86" stroke="#EA580C" strokeWidth="3" />
          {/* Garden flowers */}
          <circle cx="24" cy="96" r="4" fill="#F472B6" />
          <circle cx="136" cy="96" r="4" fill="#FACC15" />
        </svg>
      );

    case 'at school':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          <rect x="0" y="96" width="160" height="24" rx="8" fill="#86EFAC" />
          {/* Side wings */}
          <rect x="20" y="54" width="120" height="44" rx="4" fill="#FED7AA" stroke="#C2410C" strokeWidth="2" />
          {/* Central tower */}
          <rect x="56" y="34" width="48" height="64" rx="3" fill="#FFEDD5" stroke="#C2410C" strokeWidth="2" />
          <polygon points="50,36 80,14 110,36" fill="#EA580C" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
          {/* Flag */}
          <line x1="80" y1="14" x2="80" y2="5" stroke="#475569" strokeWidth="2" />
          <polygon points="80,5 94,9 80,13" fill="#EF4444" />
          {/* Clock */}
          <circle cx="80" cy="46" r="7.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <path d="M 80 46 L 80 42 M 80 46 L 83.5 46" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
          {/* Clear SCHOOL banner */}
          <rect x="61" y="56" width="38" height="11" rx="2.5" fill="#0284C7" />
          <text x="80" y="64.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="900">SCHOOL</text>
          {/* Double school doors */}
          <rect x="68" y="72" width="24" height="26" rx="2" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <line x1="80" y1="72" x2="80" y2="98" stroke="#BAE6FD" strokeWidth="1.5" />
          {/* Classroom windows */}
          <rect x="28" y="64" width="20" height="16" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <rect x="112" y="64" width="20" height="16" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          {/* Two students with backpacks walking */}
          <circle cx="42" cy="86" r="5" fill="#FDBA74" />
          <rect x="37" y="91" width="10" height="11" rx="3" fill="#F97316" />
          <rect x="33" y="91" width="5" height="9" rx="2" fill="#2563EB" />
          <circle cx="122" cy="86" r="5" fill="#FDBA74" />
          <rect x="117" y="91" width="10" height="11" rx="3" fill="#EC4899" />
        </svg>
      );

    case 'cold':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u5-cold-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DBEAFE" />
              <stop offset="100%" stopColor="#BFDBFE" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u5-cold-bg)`} />
          {/* Crisp snowflakes */}
          <g stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round">
            <path d="M 28 24 L 28 38 M 22 27 L 34 35 M 34 27 L 22 35" />
            <path d="M 130 26 L 130 40 M 124 29 L 136 37 M 136 29 L 124 37" />
            <path d="M 32 72 L 32 82 M 27 75 L 37 79 M 37 75 L 27 79" />
            <path d="M 128 74 L 128 84 M 123 77 L 133 81 M 133 77 L 123 81" />
          </g>
          {/* Winter puffer coat */}
          <path d="M 50 66 L 110 66 L 114 106 L 46 106 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2.2" />
          <line x1="80" y1="68" x2="80" y2="106" stroke="#0369A1" strokeWidth="2" />
          {/* Hugging arms */}
          <path d="M 50 74 Q 68 88 86 84" stroke="#38BDF8" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M 110 74 Q 92 88 74 84" stroke="#0EA5E9" strokeWidth="10" strokeLinecap="round" fill="none" />
          {/* Warm orange scarf */}
          <rect x="61" y="56" width="38" height="12" rx="6" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
          <rect x="86" y="64" width="10" height="22" rx="4" fill="#EA580C" stroke="#C2410C" strokeWidth="1.6" />
          {/* Face & red cold nose */}
          <circle cx="80" cy="40" r="16" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <circle cx="74" cy="40" r="2" fill="#0F172A" />
          <circle cx="86" cy="40" r="2" fill="#0F172A" />
          <circle cx="80" cy="44" r="2.5" fill="#EF4444" />
          {/* Shivering wavy mouth & chilly breath */}
          <path d="M 74 49 Q 77 47 80 49 Q 83 51 86 49" stroke="#1E3A8A" strokeWidth="1.8" fill="none" />
          <ellipse cx="98" cy="49" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.8" />
          {/* Pom-pom winter beanie */}
          <path d="M 63 34 Q 80 14 97 34 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <rect x="62" y="30" width="36" height="7" rx="3.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="80" cy="14" r="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        </svg>
      );

    case 'tissue':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <ellipse cx="80" cy="104" rx="54" ry="7" fill="#FED7AA" opacity="0.65" />
          {/* Ruffled fluffy white tissue pulling out */}
          <path
            d="M 64 56 Q 48 26 68 22 Q 80 16 92 24 Q 112 24 98 56 Z"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 72 34 Q 80 45 88 33" stroke="#CBD5E1" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* 3D Tissue box */}
          <polygon points="34,56 126,56 116,98 44,98" fill="#FB923C" stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="34,56 48,44 112,44 126,56" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Oval box opening */}
          <ellipse cx="80" cy="50" rx="22" ry="4.5" fill="#7C2D12" />
          {/* Re-draw tissue emerging over front edge of opening */}
          <path d="M 64 52 Q 80 46 96 52 L 94 34 Q 80 28 66 34 Z" fill="#FFFFFF" />
          {/* Cute box pattern */}
          <circle cx="58" cy="76" r="6" fill="#FFF7ED" opacity="0.7" />
          <circle cx="80" cy="76" r="6" fill="#38BDF8" opacity="0.8" />
          <circle cx="102" cy="76" r="6" fill="#FFF7ED" opacity="0.7" />
          {/* Extra folded tissue on right */}
          <polygon points="116,92 142,84 148,96 122,104" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
        </svg>
      );

    case 'sunscreen':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u5-sun-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="70%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#FDE047" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u5-sun-bg)`} />
          {/* Bright sun in top left */}
          <circle cx="32" cy="30" r="14" fill="#F97316" />
          <g stroke="#F97316" strokeWidth="2.8" strokeLinecap="round">
            <line x1="32" y1="8" x2="32" y2="13" />
            <line x1="32" y1="47" x2="32" y2="52" />
            <line x1="10" y1="30" x2="15" y2="30" />
            <line x1="49" y1="30" x2="54" y2="30" />
            <line x1="17" y1="15" x2="21" y2="19" />
            <line x1="43" y1="41" x2="47" y2="45" />
            <line x1="47" y1="15" x2="43" y2="19" />
            <line x1="21" y1="41" x2="17" y2="45" />
          </g>
          {/* Sunscreen squeeze bottle */}
          <rect x="64" y="34" width="44" height="68" rx="12" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          <rect x="74" y="18" width="24" height="16" rx="4" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          {/* Label with Sun & SPF */}
          <rect x="69" y="50" width="34" height="36" rx="6" fill="#FFEDD5" stroke="#FB923C" strokeWidth="1.5" />
          <circle cx="86" cy="63" r="7" fill="#F59E0B" />
          <text x="86" y="81" textAnchor="middle" fill="#C2410C" fontSize="9.5" fontWeight="900">
            SPF
          </text>
          {/* Cream swirl drop beside bottle */}
          <path
            d="M 118 96 Q 124 80 134 88 Q 142 96 130 102 Q 116 104 118 96 Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
        </svg>
      );

    case 'happy':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          {/* Golden celebration stars */}
          <polygon points="28,22 31,29 38,30 33,35 34,42 28,38 22,42 23,35 18,30 25,29" fill="#FACC15" />
          <polygon points="132,22 135,29 142,30 137,35 138,42 132,38 126,42 127,35 122,30 129,29" fill="#F97316" />
          {/* Happy bright face */}
          <circle cx="80" cy="62" r="38" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
          {/* Joyful curved eyes */}
          <path d="M 56 54 Q 63 44 70 54" stroke="#0F172A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 90 54 Q 97 44 104 54" stroke="#0F172A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Rosy cheeks */}
          <ellipse cx="52" cy="65" rx="6" ry="3.5" fill="#FB7185" opacity="0.7" />
          <ellipse cx="108" cy="65" rx="6" ry="3.5" fill="#FB7185" opacity="0.7" />
          {/* Big open laughing smile */}
          <path d="M 58 68 Q 80 94 102 68 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M 63 69 L 97 69 Q 80 75 63 69 Z" fill="#FFFFFF" />
          <ellipse cx="80" cy="81" rx="10" ry="4.5" fill="#FB7185" />
        </svg>
      );

    case 'nervous':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F5F3FF" />
          {/* Shaking worry zig-zags */}
          <path d="M 28 42 L 34 48 L 28 54 L 34 60" stroke="#8B5CF6" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 132 42 L 126 48 L 132 54 L 126 60" stroke="#8B5CF6" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Nervous child */}
          <path d="M 54 84 L 106 84 L 108 112 L 52 112 Z" fill="#6366F1" stroke="#4338CA" strokeWidth="2" />
          <circle cx="80" cy="54" r="24" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 56 48 Q 78 24 104 48 Q 92 38 80 40 Q 68 38 56 48 Z" fill="#451A03" />
          {/* Raised worried eyebrows & wide eyes */}
          <path d="M 62 45 Q 68 40 74 43" stroke="#451A03" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M 86 43 Q 92 40 98 45" stroke="#451A03" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <circle cx="69" cy="53" r="4.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="69" cy="53" r="2.2" fill="#0F172A" />
          <circle cx="91" cy="53" r="4.8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <circle cx="91" cy="53" r="2.2" fill="#0F172A" />
          {/* Wavy nervous mouth */}
          <path d="M 68 67 Q 74 63 80 67 Q 86 71 92 67" stroke="#9A3412" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          {/* Blue sweat droplet */}
          <path d="M 103 33 Q 109 42 103 46 Q 97 42 103 33 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
          {/* Clasped hands */}
          <ellipse cx="75" cy="96" rx="8" ry="6" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.6" />
          <ellipse cx="85" cy="96" rx="8" ry="6" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.6" />
        </svg>
      );

    case 'pleased':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          {/* Golden ribbon star */}
          <polygon
            points="126,20 131,31 143,32 134,40 136,52 126,46 116,52 118,40 109,32 121,31"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="2"
          />
          {/* Pleased smiling character */}
          <path d="M 46 82 L 96 82 L 98 112 L 44 112 Z" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <circle cx="71" cy="52" r="22" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 49 46 Q 71 26 93 46 Q 82 37 71 39 Q 60 37 49 46 Z" fill="#451A03" />
          <path d="M 60 50 Q 64 46 68 50" stroke="#0F172A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M 74 50 Q 78 46 82 50" stroke="#0F172A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="59" cy="56" rx="3.5" ry="2" fill="#FB7185" opacity="0.6" />
          <ellipse cx="83" cy="56" rx="3.5" ry="2" fill="#FB7185" opacity="0.6" />
          <path d="M 63 60 Q 71 67 79 60" stroke="#9A3412" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Big clear Thumbs-Up gesture */}
          <path d="M 104 82 L 116 82 L 116 98 L 100 98 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 106 82 L 106 69 Q 106 64 111 64 Q 115 64 115 70 L 114 82 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          {/* Sparkle */}
          <path d="M 28 32 L 31 38 L 37 41 L 31 44 L 28 50 L 25 44 L 19 41 L 25 38 Z" fill="#10B981" />
        </svg>
      );

    case 'apple':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEF2F2" />
          <ellipse cx="80" cy="105" rx="52" ry="7" fill="#FECACA" opacity="0.7" />
          {/* Crisp red whole apple */}
          <path
            d="M 70 40 C 52 34, 34 46, 36 72 C 38 94, 56 102, 70 98 C 84 102, 102 94, 104 72 C 106 46, 88 34, 70 40 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="2.5"
          />
          {/* Glossy highlight */}
          <ellipse cx="52" cy="58" rx="6" ry="12" transform="rotate(-18 52 58)" fill="#FCA5A5" opacity="0.65" />
          {/* Brown stem & bright green leaf */}
          <path d="M 70 40 Q 71 26 76 22" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 72 32 Q 88 18 98 28 Q 84 38 72 32 Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
          {/* Fresh apple slice on right */}
          <path d="M 102 76 Q 124 62 132 88 Q 116 104 102 76 Z" fill="#FEF3C7" stroke="#DC2626" strokeWidth="3" />
          <ellipse cx="117" cy="83" rx="1.6" ry="2.8" fill="#78350F" />
        </svg>
      );

    case 'igloo':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u5-igloo-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u5-igloo-bg)`} />
          {/* Snow ground */}
          <rect x="0" y="90" width="160" height="30" rx="8" fill="#F8FAFC" />
          {/* Igloo snow dome */}
          <path d="M 32 94 A 48 48 0 0 1 128 94 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
          {/* Ice block grid lines */}
          <path d="M 37 76 L 123 76 M 45 60 L 115 60 M 60 48 L 100 48" stroke="#BAE6FD" strokeWidth="2" />
          <path d="M 55 76 L 55 94 M 105 76 L 105 94 M 65 60 L 65 76 M 95 60 L 95 76 M 80 48 L 80 60" stroke="#BAE6FD" strokeWidth="2" />
          {/* Tunnel entrance */}
          <path d="M 64 94 L 64 78 A 16 16 0 0 1 96 78 L 96 94 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.2" />
          <path d="M 69 94 L 69 81 A 11 11 0 0 1 91 81 L 91 94 Z" fill="#0F172A" />
          {/* Snowflakes */}
          <circle cx="28" cy="26" r="3" fill="#FFFFFF" />
          <circle cx="52" cy="18" r="2.5" fill="#FFFFFF" />
          <circle cx="122" cy="22" r="3" fill="#FFFFFF" />
          <circle cx="138" cy="40" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'orange':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <ellipse cx="80" cy="105" rx="52" ry="7" fill="#FED7AA" opacity="0.7" />
          {/* Whole juicy orange */}
          <circle cx="66" cy="68" r="30" fill="#F97316" stroke="#C2410C" strokeWidth="2.5" />
          <circle cx="54" cy="56" r="4" fill="#FDBA74" opacity="0.55" />
          <circle cx="52" cy="70" r="1.5" fill="#C2410C" opacity="0.45" />
          <circle cx="62" cy="82" r="1.5" fill="#C2410C" opacity="0.45" />
          {/* Green leaf on top */}
          <path d="M 66 38 Q 80 22 92 32 Q 78 42 66 38 Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
          {/* Juicy sliced half orange */}
          <circle cx="114" cy="80" r="22" fill="#FFFFFF" stroke="#EA580C" strokeWidth="3.5" />
          <circle cx="114" cy="80" r="17" fill="#FB923C" />
          <g stroke="#FFFFFF" strokeWidth="2">
            <line x1="114" y1="63" x2="114" y2="97" />
            <line x1="97" y1="80" x2="131" y2="80" />
            <line x1="102" y1="68" x2="126" y2="92" />
            <line x1="126" y1="68" x2="102" y2="92" />
          </g>
        </svg>
      );

    case 'milk':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          <ellipse cx="82" cy="105" rx="52" ry="7" fill="#BFDBFE" opacity="0.7" />
          {/* Milk carton */}
          <rect x="34" y="42" width="44" height="60" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <polygon points="34,42 56,22 78,42" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="46" y="16" width="20" height="8" rx="2" fill="#0284C7" />
          {/* Carton label & milk drop */}
          <rect x="36" y="60" width="40" height="24" fill="#BAE6FD" />
          <path d="M 56 64 Q 62 72 56 79 Q 50 72 56 64 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          {/* Glass of white milk */}
          <polygon points="94,54 128,54 123,102 99,102" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="96,65 126,65 122,100 100,100" fill="#FFFFFF" />
          <ellipse cx="111" cy="65" rx="15" ry="3.5" fill="#F8FAFC" stroke="#BAE6FD" strokeWidth="1.5" />
        </svg>
      );

    case 'mouse':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <ellipse cx="78" cy="103" rx="50" ry="7" fill="#CBD5E1" opacity="0.5" />
          {/* Long curved pink tail */}
          <path d="M 40 84 Q 16 74 22 50 Q 28 34 40 42" stroke="#F472B6" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Gray furry plump body */}
          <ellipse cx="70" cy="76" rx="28" ry="20" fill="#94A3B8" stroke="#475569" strokeWidth="2.2" />
          {/* Big round ears */}
          <circle cx="80" cy="48" r="11" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <circle cx="80" cy="48" r="6.5" fill="#FBCFE8" />
          <circle cx="102" cy="50" r="11" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <circle cx="102" cy="50" r="6.5" fill="#FBCFE8" />
          {/* Head & pointed nose */}
          <ellipse cx="96" cy="70" rx="20" ry="15" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <circle cx="115" cy="70" r="3.5" fill="#F472B6" />
          <circle cx="96" cy="64" r="2.5" fill="#0F172A" />
          <circle cx="97" cy="63" r="0.9" fill="#FFFFFF" />
          {/* Whiskers */}
          <path d="M 106 72 L 122 68 M 106 75 L 123 76" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
          {/* Yellow cheese wedge */}
          <polygon points="116,96 144,96 138,80" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="132" cy="91" r="2.2" fill="#CA8A04" />
        </svg>
      );

    case 'carrot':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          <ellipse cx="80" cy="105" rx="48" ry="6" fill="#A7F3D0" opacity="0.6" />
          {/* Lush green leafy carrot tops */}
          <path d="M 98 38 Q 108 12 122 18 Q 112 34 98 38 Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
          <path d="M 96 40 Q 94 14 106 12 Q 108 30 96 40 Z" fill="#16A34A" stroke="#15803D" strokeWidth="1.8" />
          <path d="M 100 42 Q 124 26 132 38 Q 116 48 100 42 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
          {/* Vibrant tapered orange carrot body */}
          <path
            d="M 88 32 Q 110 34 108 54 L 44 98 Q 36 102 34 94 Q 32 88 38 83 L 88 32 Z"
            fill="#F97316"
            stroke="#C2410C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Natural carrot ridges */}
          <path d="M 78 46 L 86 55 M 64 60 L 71 68 M 51 74 L 56 80" stroke="#C2410C" strokeWidth="2.2" strokeLinecap="round" />
          {/* Crisp carrot slice coins */}
          <circle cx="114" cy="94" r="9" fill="#FB923C" stroke="#C2410C" strokeWidth="2" />
          <circle cx="114" cy="94" r="3.5" fill="#FDE047" />
          <circle cx="132" cy="98" r="7" fill="#FB923C" stroke="#C2410C" strokeWidth="2" />
          <circle cx="132" cy="98" r="2.5" fill="#FDE047" />
        </svg>
      );

    default:
      return null;
  }
}
