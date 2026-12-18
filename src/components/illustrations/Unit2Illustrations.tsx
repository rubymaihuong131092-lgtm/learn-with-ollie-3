import React from 'react';

export function renderUnit2Illustration(
  word: string,
  className: string,
  uid: string,
): React.ReactNode | null {
  switch (word) {
    case 'bear':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEF3C7" />
          {/* Forest grass */}
          <rect x="14" y="88" width="132" height="22" rx="8" fill="#86EFAC" />
          {/* Full-body standing brown bear */}
          <ellipse cx="80" cy="76" rx="28" ry="24" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <ellipse cx="80" cy="79" rx="15" ry="14" fill="#D97706" opacity="0.6" />
          {/* Legs & paws */}
          <rect x="58" y="88" width="14" height="16" rx="6" fill="#78350F" />
          <rect x="88" y="88" width="14" height="16" rx="6" fill="#78350F" />
          {/* Arms */}
          <ellipse cx="48" cy="70" rx="9" ry="14" transform="rotate(24 48 70)" fill="#78350F" />
          <ellipse cx="112" cy="70" rx="9" ry="14" transform="rotate(-24 112 70)" fill="#78350F" />
          {/* Ears & Head */}
          <circle cx="58" cy="24" r="9" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          <circle cx="58" cy="24" r="4.5" fill="#FDE68A" />
          <circle cx="102" cy="24" r="9" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          <circle cx="102" cy="24" r="4.5" fill="#FDE68A" />
          <circle cx="80" cy="40" r="23" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <ellipse cx="80" cy="46" rx="11" ry="8.5" fill="#FDE68A" />
          <circle cx="71" cy="34" r="2.8" fill="#0F172A" />
          <circle cx="89" cy="34" r="2.8" fill="#0F172A" />
          <ellipse cx="80" cy="42" rx="4.5" ry="3.2" fill="#1E293B" />
          <path d="M 75 49 Q 80 53 85 49" stroke="#451A03" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'elephant':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          <rect x="14" y="90" width="132" height="18" rx="7" fill="#BBF7D0" />
          {/* Tiny tail */}
          <path d="M 38 66 Q 26 70 24 80" stroke="#64748B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Sturdy legs */}
          <rect x="48" y="76" width="14" height="24" rx="5" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <rect x="86" y="76" width="14" height="24" rx="5" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          {/* Body */}
          <ellipse cx="74" cy="64" rx="34" ry="24" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
          {/* Big flapping ear */}
          <ellipse cx="88" cy="46" rx="16" ry="21" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <ellipse cx="89" cy="47" rx="9" ry="13" fill="#FBCFE8" />
          {/* Head */}
          <circle cx="106" cy="44" r="19" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
          <circle cx="111" cy="39" r="2.8" fill="#0F172A" />
          {/* Curved trunk & tusk */}
          <path d="M 118 48 Q 138 56 132 76 Q 128 84 120 78" fill="none" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
          <path d="M 112 56 Q 124 62 126 56" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
          {/* Water splash */}
          <circle cx="118" cy="68" r="2.5" fill="#38BDF8" />
          <circle cx="128" cy="64" r="2.5" fill="#38BDF8" />
        </svg>
      );

    case 'tiger':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <rect x="14" y="88" width="132" height="20" rx="7" fill="#86EFAC" />
          {/* Long striped tail */}
          <path d="M 38 66 Q 20 52 26 36" fill="none" stroke="#F97316" strokeWidth="7" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="74" cy="70" rx="34" ry="20" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
          <rect x="46" y="78" width="12" height="20" rx="5" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
          <rect x="88" y="78" width="12" height="20" rx="5" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
          {/* Tiger stripes on body */}
          <path d="M 56 53 L 58 67 M 70 51 L 70 67 M 84 52 L 82 67" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          {/* Head */}
          <circle cx="106" cy="34" r="7" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
          <circle cx="124" cy="34" r="7" fill="#F97316" stroke="#9A3412" strokeWidth="2" />
          <circle cx="112" cy="48" r="20" fill="#FB923C" stroke="#9A3412" strokeWidth="2.5" />
          <path d="M 112 29 L 112 37 M 94 48 L 102 49 M 122 49 L 130 48" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="114" cy="55" rx="10" ry="7" fill="#FFFBEB" />
          <circle cx="106" cy="44" r="2.6" fill="#0F172A" />
          <circle cx="120" cy="44" r="2.6" fill="#0F172A" />
          <polygon points="111,51 117,51 114,55" fill="#EA580C" />
        </svg>
      );

    case 'giraffe':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <rect x="14" y="94" width="132" height="16" rx="6" fill="#86EFAC" />
          {/* Acacia tree top on right */}
          <rect x="122" y="42" width="10" height="58" fill="#92400E" />
          <ellipse cx="122" cy="34" rx="28" ry="15" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          {/* Tall Giraffe full body */}
          <rect x="48" y="76" width="8" height="26" rx="3" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
          <rect x="74" y="76" width="8" height="26" rx="3" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
          <ellipse cx="64" cy="70" rx="20" ry="13" fill="#FDE047" stroke="#A16207" strokeWidth="2.2" />
          {/* Long neck reaching leaves */}
          <path d="M 68 62 L 82 24 L 94 26 L 82 68 Z" fill="#FDE047" stroke="#A16207" strokeWidth="2.2" />
          {/* Brown spots */}
          <circle cx="58" cy="69" r="4" fill="#92400E" />
          <circle cx="70" cy="72" r="3.5" fill="#92400E" />
          <circle cx="79" cy="48" r="3.5" fill="#92400E" />
          <circle cx="85" cy="36" r="3" fill="#92400E" />
          {/* Head & ossicones */}
          <line x1="84" y1="16" x2="82" y2="9" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="82" cy="9" r="2.5" fill="#92400E" />
          <line x1="92" y1="16" x2="94" y2="9" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="94" cy="9" r="2.5" fill="#92400E" />
          <ellipse cx="90" cy="22" rx="11" ry="8" fill="#FDE047" stroke="#A16207" strokeWidth="2.2" />
          <circle cx="92" cy="20" r="2" fill="#0F172A" />
        </svg>
      );

    case 'kangaroo':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <rect x="14" y="92" width="132" height="16" rx="6" fill="#86EFAC" />
          {/* Big strong tail */}
          <path d="M 58 84 Q 30 96 20 82" fill="none" stroke="#B45309" strokeWidth="10" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="78" cy="68" rx="22" ry="26" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          {/* Pouch + cute baby joey */}
          <path d="M 65 68 Q 80 90 95 68 Z" fill="#B45309" />
          <ellipse cx="76" cy="56" rx="2.5" ry="6" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
          <ellipse cx="84" cy="56" rx="2.5" ry="6" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
          <circle cx="80" cy="64" r="8" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <circle cx="78" cy="63" r="1.5" fill="#0F172A" />
          <circle cx="83" cy="63" r="1.5" fill="#0F172A" />
          {/* Mother head & long ears */}
          <ellipse cx="78" cy="18" rx="4.5" ry="12" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="90" cy="18" rx="4.5" ry="12" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="86" cy="34" rx="14" ry="12" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="91" cy="32" r="2.3" fill="#0F172A" />
          {/* Big jumping feet */}
          <path d="M 74 92 L 74 102 L 100 102" fill="none" stroke="#92400E" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'lion':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <rect x="14" y="90" width="132" height="18" rx="7" fill="#FDE047" opacity="0.55" />
          {/* Long tail with fluffy tuft */}
          <path d="M 44 68 Q 22 64 24 44" fill="none" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="24" cy="40" rx="7" ry="5" fill="#92400E" />
          {/* Body & legs */}
          <ellipse cx="70" cy="70" rx="28" ry="19" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
          <rect x="48" y="80" width="11" height="20" rx="4" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          <rect x="82" y="80" width="11" height="20" rx="4" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          {/* Big fluffy mane */}
          <circle cx="104" cy="48" r="28" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
          {/* Ears & face */}
          <circle cx="88" cy="30" r="6" fill="#FBBF24" stroke="#78350F" strokeWidth="2" />
          <circle cx="120" cy="30" r="6" fill="#FBBF24" stroke="#78350F" strokeWidth="2" />
          <circle cx="104" cy="48" r="18" fill="#FDE047" stroke="#92400E" strokeWidth="2" />
          <circle cx="97" cy="44" r="2.6" fill="#0F172A" />
          <circle cx="111" cy="44" r="2.6" fill="#0F172A" />
          <polygon points="100,52 108,52 104,57" fill="#78350F" />
          <path d="M 98 60 Q 104 64 110 60" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'hippo':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          {/* River water */}
          <rect x="12" y="76" width="136" height="32" rx="10" fill="#38BDF8" />
          {/* Chunky hippo body */}
          <ellipse cx="64" cy="64" rx="38" ry="26" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <rect x="38" y="80" width="14" height="16" rx="5" fill="#64748B" />
          <rect x="74" y="80" width="14" height="16" rx="5" fill="#64748B" />
          {/* Head & wide snout */}
          <circle cx="96" cy="32" r="6" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <circle cx="118" cy="32" r="6" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          <ellipse cx="106" cy="52" rx="22" ry="18" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="114" cy="64" rx="24" ry="15" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
          <circle cx="98" cy="46" r="2.8" fill="#0F172A" />
          <circle cx="114" cy="46" r="2.8" fill="#0F172A" />
          <circle cx="106" cy="60" r="3" fill="#475569" />
          <circle cx="122" cy="60" r="3" fill="#475569" />
          <rect x="103" y="71" width="6" height="6" rx="1.5" fill="#FFFFFF" />
          <rect x="119" y="71" width="6" height="6" rx="1.5" fill="#FFFFFF" />
          {/* Water ripple */}
          <path d="M 28 92 Q 50 86 72 92 T 118 92" stroke="#E0F2FE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'crocodile':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          <rect x="12" y="84" width="136" height="24" rx="8" fill="#7DD3FC" opacity="0.65" />
          {/* Scaly tail */}
          <path d="M 20 72 Q 36 56 54 62 L 54 78 Q 34 82 20 72 Z" fill="#15803D" stroke="#14532D" strokeWidth="2" />
          {/* Back ridges */}
          <polygon points="44,58 50,48 56,58" fill="#166534" />
          <polygon points="58,56 64,46 70,56" fill="#166534" />
          <polygon points="72,56 78,46 84,56" fill="#166534" />
          {/* Body + long snout */}
          <path
            d="M 46 60 L 138 56 Q 146 66 136 74 L 94 78 L 46 78 Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Short legs */}
          <rect x="56" y="76" width="11" height="14" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          <rect x="84" y="76" width="11" height="14" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          {/* Sharp white teeth */}
          <polygon points="100,71 105,79 110,71" fill="#FFFFFF" />
          <polygon points="113,70 118,78 123,70" fill="#FFFFFF" />
          <polygon points="126,69 131,77 136,69" fill="#FFFFFF" />
          {/* Eye */}
          <circle cx="88" cy="50" r="8" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <circle cx="90" cy="50" r="3" fill="#0F172A" />
        </svg>
      );

    case 'snake':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0FDF4" />
          <rect x="14" y="90" width="132" height="18" rx="6" fill="#BBF7D0" />
          {/* Coiled S-shaped snake body */}
          <path
            d="M 28 88 Q 52 48 76 76 T 118 44"
            fill="none"
            stroke="#16A34A"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M 28 88 Q 52 48 76 76 T 118 44"
            fill="none"
            stroke="#86EFAC"
            strokeWidth="5"
            strokeDasharray="6 10"
            strokeLinecap="round"
          />
          {/* Head */}
          <ellipse cx="122" cy="40" rx="15" ry="11" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <circle cx="124" cy="37" r="3" fill="#FACC15" />
          <circle cx="125" cy="37" r="1.5" fill="#0F172A" />
          <path d="M 136 42 L 148 42 L 152 37 M 148 42 L 152 47" stroke="#EF4444" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'tall':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <circle cx="28" cy="24" r="10" fill="#FACC15" />
          <rect x="12" y="94" width="136" height="16" rx="6" fill="#86EFAC" />
          {/* Tiny mouse on left for clear height comparison */}
          <ellipse cx="36" cy="90" rx="11" ry="7" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <circle cx="42" cy="83" r="4" fill="#FBCFE8" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="44" cy="89" r="1.4" fill="#0F172A" />
          {/* TALL giraffe reaching the very top */}
          <rect x="66" y="76" width="7" height="24" rx="3" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
          <rect x="86" y="76" width="7" height="24" rx="3" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
          <ellipse cx="80" cy="70" rx="16" ry="11" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <path d="M 80 62 L 86 20 L 95 22 L 90 65 Z" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <circle cx="88" cy="42" r="3" fill="#92400E" />
          <circle cx="77" cy="70" r="3.5" fill="#92400E" />
          <line x1="87" y1="14" x2="85" y2="8" stroke="#92400E" strokeWidth="2" />
          <circle cx="85" cy="8" r="2" fill="#92400E" />
          <ellipse cx="92" cy="20" rx="10" ry="7" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <circle cx="94" cy="19" r="1.8" fill="#0F172A" />
          {/* Vertical height ruler + ticks + arrow */}
          <line x1="126" y1="96" x2="126" y2="16" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
          <path d="M 120 38 L 126 38 M 120 56 L 126 56 M 120 74 L 126 74" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          <polyline points="117,28 126,14 135,28" fill="none" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'long':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          {/* Short worm above for clear contrast */}
          <rect x="24" y="24" width="30" height="14" rx="7" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <circle cx="48" cy="29" r="2" fill="#0F172A" />
          {/* Super LONG smiling caterpillar stretched across whole card */}
          <circle cx="28" cy="64" r="11" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <circle cx="45" cy="64" r="11" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <circle cx="62" cy="64" r="11" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <circle cx="79" cy="64" r="11" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <circle cx="96" cy="64" r="11" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <circle cx="113" cy="64" r="11" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <circle cx="130" cy="60" r="13" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <circle cx="134" cy="57" r="2.2" fill="#0F172A" />
          <path d="M 130 64 Q 134 67 137 64" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Long length double arrow */}
          <path d="M 20 94 L 140 94 M 28 88 L 18 94 L 28 100 M 132 88 L 142 94 L 132 100" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'short':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Long pencil on top faded */}
          <rect x="20" y="24" width="104" height="16" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <polygon points="124,24 140,32 124,40" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
          {/* SHORT orange pencil below + highlighting arrow */}
          <rect x="24" y="64" width="38" height="20" rx="3" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <rect x="16" y="64" width="9" height="20" rx="3" fill="#FB7185" stroke="#BE123C" strokeWidth="2" />
          <polygon points="62,64 78,74 62,84" fill="#FDE68A" stroke="#CA8A04" strokeWidth="2" />
          <polygon points="73,71 78,74 73,77" fill="#1E293B" />
          {/* Short span bracket */}
          <path d="M 18 96 L 76 96 M 18 90 L 18 102 M 76 90 L 76 102" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'small':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          <rect x="12" y="92" width="136" height="16" rx="6" fill="#BBF7D0" />
          {/* Huge gray elephant leg on left for dramatic scale */}
          <rect x="22" y="18" width="38" height="80" rx="12" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
          <ellipse cx="32" cy="94" rx="5" ry="3.5" fill="#FFFFFF" />
          <ellipse cx="44" cy="94" rx="5" ry="3.5" fill="#FFFFFF" />
          {/* Tiny cute SMALL mouse highlighted inside magnifying glass */}
          <circle cx="106" cy="74" r="25" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <line x1="124" y1="92" x2="138" y2="106" stroke="#EA580C" strokeWidth="7" strokeLinecap="round" />
          <path d="M 94 78 Q 86 73 89 67" stroke="#F472B6" strokeWidth="2" fill="none" strokeLinecap="round" />
          <ellipse cx="104" cy="78" rx="10" ry="6.5" fill="#F97316" stroke="#9A3412" strokeWidth="1.8" />
          <circle cx="108" cy="72" r="4.2" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          <circle cx="111" cy="77" r="1.6" fill="#0F172A" />
          <circle cx="115" cy="78" r="1.6" fill="#F43F5E" />
        </svg>
      );

    case 'big':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-u2-big-ball`} cx="36%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FED7AA" />
              <stop offset="55%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <rect x="12" y="94" width="136" height="14" rx="6" fill="#BBF7D0" />
          {/* Giant BIG beach ball */}
          <circle cx="64" cy="56" r="40" fill={`url(#${uid}-u2-big-ball)`} stroke="#9A3412" strokeWidth="3" />
          <path d="M 64 16 Q 82 56 64 96" fill="#FACC15" opacity="0.92" />
          <path d="M 28 38 Q 64 56 100 38" fill="none" stroke="#FFFFFF" strokeWidth="6" opacity="0.7" />
          <circle cx="48" cy="36" r="7" fill="#FFFFFF" opacity="0.45" />
          {/* Tiny marble ball beside it */}
          <circle cx="128" cy="88" r="9" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          {/* Outward expansion arrows */}
          <path d="M 24 22 L 15 13 M 104 22 L 113 13" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'stripes':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <rect x="14" y="92" width="132" height="16" rx="6" fill="#86EFAC" />
          {/* Cute Zebra full body clearly showing bold stripes */}
          <rect x="44" y="76" width="10" height="24" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <rect x="88" y="76" width="10" height="24" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <ellipse cx="70" cy="68" rx="30" ry="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M 52 52 L 52 84 M 64 50 L 64 86 M 76 50 L 76 86 M 88 53 L 88 83" stroke="#0F172A" strokeWidth="5.5" />
          {/* Neck & Head */}
          <path d="M 86 58 L 102 26 L 116 32 L 98 66 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="94" y1="42" x2="108" y2="48" stroke="#0F172A" strokeWidth="4.5" />
          <ellipse cx="114" cy="30" rx="15" ry="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="115" cy="28" r="2.2" fill="#0F172A" />
        </svg>
      );

    case 'spots':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <rect x="14" y="92" width="132" height="16" rx="6" fill="#86EFAC" />
          {/* Cute spotted puppy / leopard clearly showing spots */}
          <rect x="46" y="76" width="10" height="24" rx="4" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <rect x="92" y="76" width="10" height="24" rx="4" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <ellipse cx="74" cy="68" rx="30" ry="19" fill="#FDE047" stroke="#A16207" strokeWidth="2.5" />
          {/* Distinct brown spots */}
          <circle cx="56" cy="64" r="5.5" fill="#92400E" />
          <circle cx="72" cy="58" r="4.5" fill="#92400E" />
          <circle cx="88" cy="68" r="5.5" fill="#92400E" />
          <circle cx="68" cy="75" r="4.5" fill="#92400E" />
          {/* Head */}
          <circle cx="110" cy="44" r="18" fill="#FDE047" stroke="#A16207" strokeWidth="2.5" />
          <circle cx="102" cy="36" r="4" fill="#92400E" />
          <circle cx="108" cy="42" r="2.5" fill="#0F172A" />
          <circle cx="118" cy="42" r="2.5" fill="#0F172A" />
          <ellipse cx="114" cy="50" rx="4" ry="3" fill="#78350F" />
        </svg>
      );

    case 'tail':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <rect x="14" y="92" width="132" height="16" rx="6" fill="#BBF7D0" />
          {/* Expressive orange tabby cat with spotlighted curving striped TAIL */}
          <rect x="34" y="76" width="9" height="22" rx="4" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          <rect x="64" y="76" width="9" height="22" rx="4" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          <ellipse cx="52" cy="68" rx="22" ry="15" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
          {/* Cat face & ears */}
          <polygon points="24,38 27,23 36,34" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          <polygon points="36,34 45,23 48,38" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          <circle cx="36" cy="46" r="14" fill="#FBBF24" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="31" cy="44" r="2" fill="#0F172A" />
          <circle cx="41" cy="44" r="2" fill="#0F172A" />
          <polygon points="34,48 38,48 36,51" fill="#F43F5E" />
          <path d="M 22 47 L 28 48 M 22 51 L 28 50 M 44 48 L 50 47 M 44 50 L 50 51" stroke="#92400E" strokeWidth="1.4" strokeLinecap="round" />
          {/* Prominent curving striped TAIL highlighted */}
          <path d="M 74 66 Q 114 72 118 40 Q 120 26 108 28" fill="none" stroke="#EA580C" strokeWidth="10" strokeLinecap="round" />
          <path d="M 74 66 Q 114 72 118 40 Q 120 26 108 28" fill="none" stroke="#FDE047" strokeWidth="3.5" strokeDasharray="5 8" strokeLinecap="round" />
          <circle cx="114" cy="48" r="24" fill="none" stroke="#0284C7" strokeWidth="3" strokeDasharray="5 4" />
        </svg>
      );

    case 'between':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          <rect x="12" y="90" width="136" height="18" rx="7" fill="#86EFAC" />
          {/* Left leafy tree */}
          <rect x="27" y="66" width="10" height="28" rx="2" fill="#92400E" />
          <circle cx="32" cy="54" r="19" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          {/* Right leafy tree */}
          <rect x="123" y="66" width="10" height="28" rx="2" fill="#92400E" />
          <circle cx="128" cy="54" r="19" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          {/* Cute cheerful bunny sitting RIGHT BETWEEN the two trees */}
          <ellipse cx="74" cy="56" rx="4" ry="11" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
          <ellipse cx="86" cy="56" rx="4" ry="11" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
          <circle cx="80" cy="76" r="15" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.2" />
          <circle cx="75" cy="73" r="2.2" fill="#0F172A" />
          <circle cx="85" cy="73" r="2.2" fill="#0F172A" />
          <ellipse cx="80" cy="77" rx="2.5" ry="1.8" fill="#FB7185" />
          <path d="M 76 82 Q 80 85 84 82" stroke="#92400E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Clear downward arrow pointing right BETWEEN */}
          <path d="M 80 14 L 80 38 M 70 29 L 80 40 L 90 29" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    default:
      return null;
  }
}
