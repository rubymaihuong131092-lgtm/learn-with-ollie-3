import React from 'react';

export function renderUnit3Illustration(
  word: string,
  className: string,
  uid: string,
): React.ReactNode | null {
  switch (word) {
    case 'mummy':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF1F2" />
          {/* Flowing chestnut hair */}
          <path d="M 46 46 Q 46 14 80 14 Q 114 14 114 46 L 118 82 L 42 82 Z" fill="#7C2D12" />
          {/* Warm portrait face */}
          <circle cx="80" cy="46" r="22" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 59 38 Q 70 26 80 30 Q 90 26 101 38" fill="#7C2D12" />
          <circle cx="72" cy="46" r="2.6" fill="#0F172A" />
          <circle cx="88" cy="46" r="2.6" fill="#0F172A" />
          <ellipse cx="66" cy="52" rx="3.5" ry="2" fill="#FB7185" opacity="0.6" />
          <ellipse cx="94" cy="52" rx="3.5" ry="2" fill="#FB7185" opacity="0.6" />
          <path d="M 73 55 Q 80 61 87 55" stroke="#BE123C" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Pearl earrings */}
          <circle cx="57" cy="50" r="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.2" />
          <circle cx="103" cy="50" r="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.2" />
          {/* Warm dress + bouquet of flowers */}
          <path d="M 52 108 L 58 70 Q 80 64 102 70 L 108 108 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2.2" />
          <path d="M 80 92 C 72 84 72 76 80 80 C 88 76 88 84 80 92 Z" fill="#FFF1F2" />
          <circle cx="114" cy="82" r="7" fill="#EC4899" />
          <circle cx="122" cy="90" r="6" fill="#FACC15" />
          <circle cx="114" cy="96" r="6" fill="#F43F5E" />
        </svg>
      );

    case 'daddy':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          {/* Head & neat hair */}
          <circle cx="80" cy="44" r="23" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 57 37 Q 62 15 80 15 Q 98 15 103 37 Q 92 26 80 28 Q 68 26 57 37 Z" fill="#1E293B" />
          {/* Eyebrows & friendly eyes */}
          <path d="M 67 37 Q 72 34 77 37 M 83 37 Q 88 34 93 37" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="72" cy="43" r="2.6" fill="#0F172A" />
          <circle cx="88" cy="43" r="2.6" fill="#0F172A" />
          <path d="M 73 53 Q 80 60 87 53" stroke="#9A3412" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {/* Collared shirt, jacket & tie */}
          <path d="M 44 108 L 52 70 Q 80 64 108 70 L 116 108 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2.2" />
          <polygon points="68,68 80,78 92,68" fill="#FFFFFF" />
          <polygon points="75,72 85,72 83,98 80,104 77,98" fill="#EA580C" />
        </svg>
      );

    case 'sister':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FDF2F8" />
          {/* Pigtails + orange bows */}
          <circle cx="44" cy="40" r="11" fill="#92400E" />
          <circle cx="116" cy="40" r="11" fill="#92400E" />
          <circle cx="53" cy="38" r="4.5" fill="#F97316" />
          <circle cx="107" cy="38" r="4.5" fill="#F97316" />
          <circle cx="80" cy="44" r="20" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 60 38 Q 80 18 100 38" fill="#92400E" />
          <circle cx="72" cy="44" r="2.5" fill="#0F172A" />
          <circle cx="88" cy="44" r="2.5" fill="#0F172A" />
          <path d="M 74 52 Q 80 57 86 52" stroke="#BE123C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M 54 104 L 60 66 L 100 66 L 106 104 Z" fill="#EC4899" stroke="#BE185D" strokeWidth="2.2" />
          {/* Reading a storybook (matches example sentence!) */}
          <path d="M 52 78 Q 66 74 80 80 L 80 102 Q 66 96 52 100 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <path d="M 108 78 Q 94 74 80 80 L 80 102 Q 94 96 108 100 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );

    case 'brother':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0FDF4" />
          {/* Baseball cap */}
          <path d="M 56 32 Q 80 12 104 32 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <path d="M 54 32 L 116 32 Q 114 37 104 36 L 56 36 Z" fill="#C2410C" />
          <circle cx="80" cy="48" r="19" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="73" cy="47" r="2.5" fill="#0F172A" />
          <circle cx="87" cy="47" r="2.5" fill="#0F172A" />
          <path d="M 74 56 Q 80 61 86 56" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Striped tee + toy car in hand */}
          <path d="M 52 106 L 56 70 L 104 70 L 108 106 Z" fill="#16A34A" stroke="#166534" strokeWidth="2.2" />
          <line x1="54" y1="84" x2="106" y2="84" stroke="#FACC15" strokeWidth="5" />
          {/* Little toy plane/car */}
          <rect x="102" y="84" width="28" height="14" rx="5" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="109" cy="99" r="4" fill="#1E293B" />
          <circle cx="123" cy="99" r="4" fill="#1E293B" />
        </svg>
      );

    case 'grandma':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEF3C7" />
          {/* Silver bun */}
          <circle cx="80" cy="19" r="11" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
          <circle cx="80" cy="46" r="22" fill="#FDE68A" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 58 40 Q 80 22 102 40" fill="#CBD5E1" />
          {/* Round glasses */}
          <circle cx="71" cy="46" r="6.5" fill="#FFFFFF" fillOpacity="0.4" stroke="#475569" strokeWidth="2.2" />
          <circle cx="89" cy="46" r="6.5" fill="#FFFFFF" fillOpacity="0.4" stroke="#475569" strokeWidth="2.2" />
          <line x1="77.5" y1="46" x2="82.5" y2="46" stroke="#475569" strokeWidth="2" />
          <circle cx="71" cy="46" r="2" fill="#0F172A" />
          <circle cx="89" cy="46" r="2" fill="#0F172A" />
          <path d="M 74 57 Q 80 62 86 57" stroke="#9A3412" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Purple cardigan & pearls */}
          <path d="M 50 108 L 56 70 L 104 70 L 110 108 Z" fill="#A855F7" stroke="#6B21A8" strokeWidth="2.2" />
          <circle cx="72" cy="72" r="2.8" fill="#FFFFFF" />
          <circle cx="80" cy="74" r="2.8" fill="#FFFFFF" />
          <circle cx="88" cy="72" r="2.8" fill="#FFFFFF" />
        </svg>
      );

    case 'grandpa':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          <circle cx="57" cy="42" r="7" fill="#CBD5E1" />
          <circle cx="103" cy="42" r="7" fill="#CBD5E1" />
          <circle cx="80" cy="44" r="22" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="71" cy="42" r="6.5" fill="#FFFFFF" fillOpacity="0.4" stroke="#334155" strokeWidth="2.2" />
          <circle cx="89" cy="42" r="6.5" fill="#FFFFFF" fillOpacity="0.4" stroke="#334155" strokeWidth="2.2" />
          <line x1="77.5" y1="42" x2="82.5" y2="42" stroke="#334155" strokeWidth="2" />
          <circle cx="71" cy="42" r="2" fill="#0F172A" />
          <circle cx="89" cy="42" r="2" fill="#0F172A" />
          {/* Warm white mustache */}
          <path d="M 68 53 Q 74 49 80 53 Q 86 49 92 53" stroke="#F8FAFC" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          {/* Sweater vest & cane */}
          <path d="M 48 108 L 54 70 L 106 70 L 112 108 Z" fill="#0D9488" stroke="#115E59" strokeWidth="2.2" />
          <path d="M 122 106 L 122 68 Q 122 58 130 64" fill="none" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'baby':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          {/* Soft pastel blanket */}
          <ellipse cx="80" cy="94" rx="46" ry="14" fill="#BAE6FD" />
          {/* Swaddled body */}
          <ellipse cx="80" cy="84" rx="28" ry="18" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.2" />
          {/* Baby rattle */}
          <line x1="112" y1="84" x2="124" y2="66" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
          <circle cx="126" cy="63" r="8" fill="#FACC15" stroke="#EA580C" strokeWidth="2" />
          {/* Cute rosy baby head */}
          <path d="M 80 20 Q 86 10 90 20" fill="none" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          <circle cx="80" cy="44" r="23" fill="#FDE68A" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="71" cy="42" r="2.8" fill="#0F172A" />
          <circle cx="89" cy="42" r="2.8" fill="#0F172A" />
          <ellipse cx="64" cy="49" rx="4" ry="2.5" fill="#FB7185" opacity="0.65" />
          <ellipse cx="96" cy="49" rx="4" ry="2.5" fill="#FB7185" opacity="0.65" />
          <circle cx="80" cy="54" r="5.5" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.8" />
        </svg>
      );

    case 'family':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Warm home roof + loving heart */}
          <path d="M 18 46 L 80 14 L 142 46" fill="none" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 80 42 C 72 34, 72 26, 80 30 C 88 26, 88 34, 80 42 Z" fill="#EF4444" />
          {/* Daddy */}
          <circle cx="44" cy="46" r="13" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 32 42 Q 44 30 56 42" fill="#1E293B" />
          <circle cx="40" cy="45" r="1.8" fill="#0F172A" />
          <circle cx="48" cy="45" r="1.8" fill="#0F172A" />
          <path d="M 40 51 Q 44 54 48 51" stroke="#9A3412" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M 28 104 L 32 62 L 56 62 L 60 104 Z" fill="#0284C7" />
          {/* Mummy */}
          <circle cx="116" cy="48" r="13" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 103 44 Q 116 30 129 44" fill="#7C2D12" />
          <circle cx="112" cy="47" r="1.8" fill="#0F172A" />
          <circle cx="120" cy="47" r="1.8" fill="#0F172A" />
          <path d="M 112 53 Q 116 56 120 53" stroke="#BE123C" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M 100 104 L 104 64 L 128 64 L 132 104 Z" fill="#F97316" />
          {/* Son & Daughter in front */}
          <circle cx="68" cy="68" r="10.5" fill="#FDE68A" stroke="#9A3412" strokeWidth="1.8" />
          <circle cx="65" cy="67" r="1.5" fill="#0F172A" />
          <circle cx="71" cy="67" r="1.5" fill="#0F172A" />
          <path d="M 65 72 Q 68 74.5 71 72" stroke="#9A3412" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M 56 104 L 60 80 L 76 80 L 80 104 Z" fill="#22C55E" />
          <circle cx="94" cy="70" r="10" fill="#FDE68A" stroke="#9A3412" strokeWidth="1.8" />
          <circle cx="91" cy="69" r="1.5" fill="#0F172A" />
          <circle cx="97" cy="69" r="1.5" fill="#0F172A" />
          <path d="M 91 74 Q 94 76.5 97 74" stroke="#BE123C" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M 82 104 L 86 82 L 102 82 L 106 104 Z" fill="#EC4899" />
        </svg>
      );

    case 'brush my hair':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FDF4FF" />
          {/* Mirror background */}
          <ellipse cx="64" cy="60" rx="40" ry="44" fill="#E0F2FE" stroke="#F472B6" strokeWidth="4" />
          {/* Smiling child brushing hair */}
          <path d="M 38 56 Q 38 24 64 24 Q 90 24 90 56 L 92 78 L 36 78 Z" fill="#78350F" />
          <circle cx="64" cy="54" r="20" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <circle cx="58" cy="52" r="2.3" fill="#0F172A" />
          <circle cx="70" cy="52" r="2.3" fill="#0F172A" />
          <path d="M 58 61 Q 64 66 70 61" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Big clear hairbrush stroking hair */}
          <g transform="rotate(-24 114 48)">
            <ellipse cx="108" cy="36" rx="15" ry="20" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
            <rect x="103" y="54" width="10" height="36" rx="4" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
            <line x1="94" y1="28" x2="84" y2="28" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
            <line x1="94" y1="36" x2="84" y2="36" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
            <line x1="94" y1="44" x2="84" y2="44" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'brush my teeth':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFEFF" />
          {/* Smiling kid face brushing teeth */}
          <circle cx="64" cy="54" r="28" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
          <path d="M 36 46 Q 64 20 92 46" fill="#451A03" />
          <circle cx="54" cy="48" r="2.8" fill="#0F172A" />
          <circle cx="74" cy="48" r="2.8" fill="#0F172A" />
          {/* Bright white toothy smile */}
          <path d="M 48 62 Q 64 76 80 62 Z" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2.5" />
          {/* Toothbrush + toothpaste foam */}
          <rect x="64" y="64" width="76" height="10" rx="5" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <rect x="66" y="55" width="22" height="10" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="72" cy="54" r="5" fill="#BAE6FD" />
          <circle cx="80" cy="52" r="5" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.5" />
          <text x="118" y="34" fontSize="18" fill="#0284C7" fontWeight="800">✨</text>
        </svg>
      );

    case 'flush the toilet':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          {/* Bathroom tile floor */}
          <rect x="14" y="96" width="132" height="12" rx="4" fill="#BAE6FD" />
          {/* Toilet tank & lid */}
          <rect x="44" y="20" width="52" height="36" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <rect x="40" y="16" width="60" height="7" rx="3" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
          {/* Orange flush lever + pressing arrow */}
          <rect x="86" y="28" width="16" height="7" rx="3" fill="#EA580C" />
          <path d="M 122 18 L 100 28" stroke="#FDBA74" strokeWidth="9" strokeLinecap="round" />
          <path d="M 116 38 L 116 50 M 111 46 L 116 51 L 121 46" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Toilet bowl + pedestal */}
          <path d="M 42 58 L 114 58 Q 112 84 78 86 Q 50 86 46 66 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <rect x="56" y="84" width="38" height="18" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          {/* Sparkling blue swirling water */}
          <path d="M 62 65 Q 78 76 96 65" stroke="#38BDF8" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M 70 74 Q 78 81 88 74" stroke="#0284C7" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <circle cx="80" cy="67" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'get dressed':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Cute child putting on bright T-shirt */}
          <circle cx="80" cy="24" r="13" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 67 21 Q 80 9 93 21" fill="#451A03" />
          <circle cx="75" cy="24" r="2" fill="#0F172A" />
          <circle cx="85" cy="24" r="2" fill="#0F172A" />
          <path d="M 75 30 Q 80 34 85 30" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Arms sliding into sleeves */}
          <path d="M 48 44 L 30 56" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
          <path d="M 112 44 L 130 56" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
          {/* Shirt */}
          <path
            d="M 52 38 L 108 38 L 118 54 L 102 60 L 98 48 L 98 76 L 62 76 L 62 48 L 58 60 L 42 54 Z"
            fill="#F97316"
            stroke="#9A3412"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Blue shorts & legs */}
          <path d="M 62 76 L 98 76 L 102 96 L 83 96 L 80 86 L 77 96 L 58 96 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <rect x="64" y="96" width="8" height="12" rx="3" fill="#FDBA74" />
          <rect x="88" y="96" width="8" height="12" rx="3" fill="#FDBA74" />
        </svg>
      );

    case 'have a bath':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          {/* Happy child inside foamy bathtub */}
          <circle cx="62" cy="40" r="15" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 47 36 Q 62 22 77 36" fill="#451A03" />
          <circle cx="57" cy="40" r="2" fill="#0F172A" />
          <circle cx="67" cy="40" r="2" fill="#0F172A" />
          <path d="M 57 46 Q 62 50 67 46" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Fluffy white bubbles */}
          <circle cx="44" cy="54" r="10" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.8" />
          <circle cx="62" cy="55" r="11" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.8" />
          <circle cx="80" cy="54" r="11" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.8" />
          <circle cx="96" cy="56" r="9" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.8" />
          {/* Yellow rubber ducky */}
          <circle cx="114" cy="50" r="7.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
          <polygon points="121,49 128,51 121,53" fill="#EA580C" />
          {/* Bathtub */}
          <path d="M 24 60 L 136 60 L 126 96 Q 122 104 108 104 L 52 104 Q 38 104 34 96 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <rect x="20" y="55" width="120" height="8" rx="4" fill="#38BDF8" />
        </svg>
      );

    case 'wash my hands':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFEFF" />
          {/* Bathroom sink basin */}
          <path d="M 24 88 L 136 88 L 122 108 L 38 108 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          {/* Chrome faucet */}
          <path d="M 70 16 L 70 28 Q 70 38 80 38 L 90 38" fill="none" stroke="#64748B" strokeWidth="9" strokeLinecap="round" />
          {/* Flowing blue water */}
          <path d="M 80 42 L 80 68" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
          {/* Two realistic hands with fingers rubbing soap bubbles */}
          <ellipse cx="62" cy="74" rx="20" ry="11" transform="rotate(-14 62 74)" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <ellipse cx="98" cy="74" rx="20" ry="11" transform="rotate(14 98 74)" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          {/* Soap suds */}
          <circle cx="80" cy="64" r="9" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="68" cy="63" r="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="92" cy="63" r="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="80" cy="54" r="4" fill="#BAE6FD" />
        </svg>
      );

    case 'porridge':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEF3C7" />
          {/* Warm wooden table */}
          <rect x="14" y="88" width="132" height="20" rx="6" fill="#D97706" opacity="0.45" />
          {/* Steam rising */}
          <path d="M 58 34 Q 53 24 60 16 M 80 30 Q 75 20 82 12 M 102 34 Q 97 24 104 16" stroke="#FB923C" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Creamy oat porridge */}
          <ellipse cx="80" cy="54" rx="44" ry="14" fill="#FEF9C3" stroke="#D97706" strokeWidth="2.5" />
          {/* Berries & honey */}
          <circle cx="68" cy="53" r="4" fill="#EF4444" />
          <circle cx="80" cy="57" r="3.5" fill="#F59E0B" />
          <circle cx="92" cy="52" r="4" fill="#EF4444" />
          {/* Spoon resting in bowl */}
          <path d="M 96 50 L 128 24" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          {/* Ceramic bowl */}
          <path d="M 36 54 Q 36 100 80 100 Q 124 100 124 54 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="3" />
          <ellipse cx="80" cy="76" rx="18" ry="4" fill="#FDBA74" opacity="0.35" />
        </svg>
      );

    case 'hungry':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Kid holding rumbling tummy & dreaming of delicious food */}
          <circle cx="52" cy="40" r="17" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 35 36 Q 52 20 69 36" fill="#451A03" />
          <circle cx="46" cy="39" r="2.2" fill="#0F172A" />
          <circle cx="58" cy="39" r="2.2" fill="#0F172A" />
          <ellipse cx="52" cy="48" rx="4.5" ry="3.5" fill="#BE123C" />
          <path d="M 32 106 L 36 60 L 68 60 L 72 106 Z" fill="#0284C7" />
          {/* Tummy rumble lines + hands */}
          <path d="M 24 80 Q 20 85 24 90 M 78 80 Q 82 85 78 90" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M 36 78 Q 52 86 68 78" stroke="#FDBA74" strokeWidth="6.5" fill="none" strokeLinecap="round" />
          {/* Thought cloud showing burger */}
          <circle cx="76" cy="52" r="4" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
          <circle cx="86" cy="42" r="5.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
          <ellipse cx="118" cy="34" rx="28" ry="20" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          {/* Yummy burger inside thought bubble */}
          <path d="M 103 32 Q 118 20 133 32 Z" fill="#F59E0B" />
          <circle cx="112" cy="27" r="1" fill="#FEF9C3" />
          <circle cx="122" cy="27" r="1" fill="#FEF9C3" />
          <rect x="102" y="32" width="32" height="4" rx="2" fill="#22C55E" />
          <rect x="103" y="36" width="30" height="5" rx="2" fill="#78350F" />
          <rect x="104" y="41" width="28" height="4" rx="2" fill="#F59E0B" />
        </svg>
      );

    case 'tired':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u3-tired-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DBEAFE" />
              <stop offset="100%" stopColor="#EFF6FF" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u3-tired-bg)`} />
          {/* Cozy bed & pillow */}
          <rect x="20" y="68" width="120" height="36" rx="8" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          <ellipse cx="46" cy="64" rx="20" ry="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          {/* Sleepy child resting head on pillow */}
          <circle cx="52" cy="56" r="16" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 38 48 Q 52 36 66 48" fill="#451A03" />
          {/* Droopy closed sleepy eyes + big yawn */}
          <path d="M 44 55 Q 48 58 51 55 M 55 55 Q 59 58 62 55" stroke="#0F172A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="53" cy="63" rx="4" ry="5" fill="#BE123C" />
          {/* Cozy orange blanket */}
          <rect x="68" y="62" width="68" height="36" rx="6" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          {/* Crescent moon + Zzz */}
          <circle cx="122" cy="24" r="10" fill="#FACC15" />
          <circle cx="126" cy="22" r="8" fill={`url(#${uid}-u3-tired-bg)`} />
          <text x="86" y="34" fontSize="18" fill="#0284C7" fontWeight="800">Z</text>
          <text x="100" y="24" fontSize="14" fill="#38BDF8" fontWeight="800">z</text>
        </svg>
      );

    case 'chair':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          <ellipse cx="80" cy="105" rx="40" ry="6" fill="#CBD5E1" opacity="0.5" />
          {/* Warm wooden 3D-perspective classroom chair */}
          <rect x="48" y="16" width="64" height="34" rx="6" fill="#EA580C" stroke="#9A3412" strokeWidth="2.5" />
          <rect x="56" y="24" width="48" height="8" rx="3" fill="#FDBA74" opacity="0.45" />
          <rect x="54" y="50" width="8" height="16" fill="#9A3412" />
          <rect x="98" y="50" width="8" height="16" fill="#9A3412" />
          {/* Seat */}
          <polygon points="46,64 114,64 122,76 38,76" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          {/* 4 sturdy wooden legs */}
          <line x1="44" y1="76" x2="40" y2="104" stroke="#9A3412" strokeWidth="6" strokeLinecap="round" />
          <line x1="116" y1="76" x2="120" y2="104" stroke="#9A3412" strokeWidth="6" strokeLinecap="round" />
          <line x1="58" y1="76" x2="58" y2="98" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <line x1="102" y1="76" x2="102" y2="98" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}
