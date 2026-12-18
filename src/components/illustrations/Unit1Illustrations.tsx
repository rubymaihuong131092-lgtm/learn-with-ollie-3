import React from 'react';

export function renderUnit1Illustration(
  word: string,
  className: string,
  uid: string,
): React.ReactNode | null {
  switch (word) {
    case 'move':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-u1-move-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="70%" stopColor="#FFF7ED" />
              <stop offset="100%" stopColor="#FFEDD5" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-u1-move-bg)`} />
          {/* Sunny park path */}
          <rect x="0" y="92" width="160" height="28" rx="8" fill="#86EFAC" />
          <ellipse cx="86" cy="103" rx="52" ry="7" fill="#16A34A" opacity="0.22" />
          {/* Crisp motion breeze & dust puffs */}
          <path d="M 14 40 L 42 40 M 10 54 L 38 54 M 16 68 L 40 68" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="32" cy="92" r="5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="24" cy="95" r="3.5" fill="#FFFFFF" opacity="0.7" />
          {/* Forward speed arrow */}
          <path d="M 118 28 L 142 28 M 134 21 L 143 28 L 134 35" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Back leg */}
          <path d="M 80 72 L 60 88 L 48 84" stroke="#FDBA74" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="46" cy="84" rx="7" ry="4.5" transform="rotate(-20 46 84)" fill="#1E293B" />
          {/* Front leg */}
          <path d="M 86 72 L 100 84 L 114 98" stroke="#FDBA74" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="117" cy="99" rx="8" ry="4.5" fill="#EA580C" />
          {/* Shorts */}
          <path d="M 72 62 L 94 62 L 98 76 L 85 76 L 82 69 L 76 76 L 68 74 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="1.8" />
          {/* Back arm */}
          <path d="M 74 46 L 54 56" stroke="#FDBA74" strokeWidth="7.5" strokeLinecap="round" />
          {/* Torso */}
          <path d="M 73 40 L 94 40 L 95 64 L 72 64 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          {/* Front arm */}
          <path d="M 92 46 L 114 40 L 122 32" stroke="#FDBA74" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Head */}
          <circle cx="88" cy="26" r="13" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 75 23 Q 84 10 99 20 Q 94 14 78 18 Z" fill="#451A03" />
          <circle cx="93" cy="25" r="2.2" fill="#0F172A" />
          <circle cx="93.7" cy="24.2" r="0.8" fill="#FFFFFF" />
          <ellipse cx="88" cy="29" rx="2.8" ry="1.6" fill="#FB7185" opacity="0.65" />
          <path d="M 90 31 Q 94 34 97 31" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'body':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          <ellipse cx="80" cy="109" rx="30" ry="5" fill="#94A3B8" opacity="0.35" />
          {/* Subtle highlight aura around whole body */}
          <ellipse cx="80" cy="60" rx="38" ry="48" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 4" />
          {/* Arms with hands */}
          <path d="M 62 45 L 40 60" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
          <circle cx="38" cy="62" r="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          <path d="M 98 45 L 120 60" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
          <circle cx="122" cy="62" r="4.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          {/* Legs */}
          <rect x="65" y="74" width="11" height="28" rx="5" fill="#FDBA74" />
          <rect x="84" y="74" width="11" height="28" rx="5" fill="#FDBA74" />
          {/* Shorts */}
          <path d="M 62 66 L 98 66 L 100 80 L 83 80 L 80 73 L 77 80 L 60 80 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          {/* Shoes */}
          <ellipse cx="69" cy="104" rx="8" ry="4.5" fill="#EA580C" stroke="#9A3412" strokeWidth="1.5" />
          <ellipse cx="91" cy="104" rx="8" ry="4.5" fill="#EA580C" stroke="#9A3412" strokeWidth="1.5" />
          {/* T-shirt */}
          <path d="M 58 41 L 102 41 L 100 68 L 60 68 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          <circle cx="80" cy="54" r="6" fill="#FEF08A" />
          {/* Head */}
          <circle cx="80" cy="25" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 66 22 Q 80 8 94 22 Q 86 16 80 18 Q 74 16 66 22 Z" fill="#451A03" />
          <circle cx="75" cy="24" r="2" fill="#0F172A" />
          <circle cx="85" cy="24" r="2" fill="#0F172A" />
          <ellipse cx="71" cy="28" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.6" />
          <ellipse cx="89" cy="28" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.6" />
          <path d="M 75 31 Q 80 35 85 31" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'exercise':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          {/* Gym mat */}
          <ellipse cx="80" cy="102" rx="54" ry="9" fill="#34D399" stroke="#059669" strokeWidth="2" />
          {/* Energy sparkles */}
          <path d="M 26 30 L 32 36 M 134 30 L 128 36" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          {/* Legs */}
          <path d="M 71 72 L 62 98 M 89 72 L 98 98" stroke="#0284C7" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="60" cy="100" rx="7" ry="4" fill="#1E293B" />
          <ellipse cx="100" cy="100" rx="7" ry="4" fill="#1E293B" />
          {/* Sporty top */}
          <rect x="65" y="42" width="30" height="32" rx="8" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          {/* Arms lifting dumbbells */}
          <path d="M 65 48 L 44 48 L 44 33" stroke="#FDBA74" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 95 48 L 116 48 L 116 33" stroke="#FDBA74" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Dumbbells */}
          <rect x="33" y="25" width="22" height="7" rx="3" fill="#334155" />
          <rect x="30" y="22" width="6" height="13" rx="2" fill="#0284C7" />
          <rect x="52" y="22" width="6" height="13" rx="2" fill="#0284C7" />
          <rect x="105" y="25" width="22" height="7" rx="3" fill="#334155" />
          <rect x="102" y="22" width="6" height="13" rx="2" fill="#0284C7" />
          <rect x="124" y="22" width="6" height="13" rx="2" fill="#0284C7" />
          {/* Head with sweatband */}
          <circle cx="80" cy="27" r="13" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <rect x="67" y="18" width="26" height="5" rx="2.5" fill="#10B981" />
          <circle cx="75" cy="27" r="1.9" fill="#0F172A" />
          <circle cx="85" cy="27" r="1.9" fill="#0F172A" />
          <path d="M 75 33 Q 80 37 85 33" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'leg':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          {/* Floor */}
          <ellipse cx="84" cy="105" rx="48" ry="7" fill="#CBD5E1" opacity="0.5" />
          {/* Denim shorts waist */}
          <path d="M 48 16 L 106 16 L 110 38 L 84 38 L 80 30 L 76 38 L 44 38 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
          {/* Realistic bent + standing legs with knees */}
          <path d="M 62 38 L 58 68 L 56 94" stroke="#FDBA74" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 94 38 L 106 64 L 96 92" stroke="#FDBA74" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* White crew socks */}
          <rect x="49" y="82" width="14" height="12" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="89" y="80" width="14" height="12" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Sneakers */}
          <path d="M 48 93 L 72 93 Q 78 100 72 104 L 46 104 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <rect x="46" y="101" width="27" height="3" rx="1.5" fill="#FFFFFF" />
          <path d="M 88 91 L 114 91 Q 120 98 114 102 L 86 102 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <rect x="86" y="99" width="29" height="3" rx="1.5" fill="#FFFFFF" />
          {/* Highlight ring + pointer arrow pointing right at leg */}
          <ellipse cx="60" cy="64" rx="14" ry="18" fill="none" stroke="#EA580C" strokeWidth="3" strokeDasharray="4 3" />
          <path d="M 24 64 L 42 64 M 36 58 L 43 64 L 36 70" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'dance':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF1F2" />
          {/* Stage spotlight & floor */}
          <polygon points="80,4 36,112 124,112" fill="#FEF08A" opacity="0.45" />
          <ellipse cx="80" cy="104" rx="46" ry="7" fill="#FDA4AF" opacity="0.45" />
          {/* Music notes */}
          <text x="22" y="34" fontSize="22" fill="#EA580C" fontWeight="800">♪</text>
          <text x="122" y="32" fontSize="24" fill="#0284C7" fontWeight="800">♫</text>
          <text x="128" y="70" fontSize="18" fill="#EC4899" fontWeight="800">♪</text>
          {/* Twirling legs */}
          <path d="M 73 76 L 64 100" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
          <path d="M 88 76 L 106 88 L 96 98" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="62" cy="102" rx="6" ry="3.5" fill="#BE123C" />
          <ellipse cx="95" cy="99" rx="6" ry="3.5" fill="#BE123C" />
          {/* Arms gracefully posed */}
          <path d="M 68 48 Q 48 34 40 22" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M 92 48 Q 112 42 122 54" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Flowing party dress */}
          <path d="M 68 42 L 92 42 L 106 78 Q 80 84 54 78 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" />
          {/* Head + ponytail */}
          <path d="M 66 20 Q 50 18 48 32" stroke="#78350F" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="80" cy="26" r="12.5" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 68 23 Q 80 10 92 23" fill="#78350F" />
          <circle cx="76" cy="25" r="1.8" fill="#0F172A" />
          <circle cx="84" cy="25" r="1.8" fill="#0F172A" />
          <path d="M 76 31 Q 80 35 84 31" stroke="#BE123C" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'around':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          {/* Sunny meadow */}
          <ellipse cx="80" cy="88" rx="60" ry="20" fill="#BBF7D0" />
          {/* Back half of circular arrow path behind tree */}
          <path
            d="M 30 76 A 50 17 0 0 1 130 76"
            fill="none"
            stroke="#EA580C"
            strokeWidth="4.5"
            strokeDasharray="6 4"
          />
          {/* Lush center tree with apples */}
          <rect x="73" y="54" width="14" height="32" rx="3" fill="#92400E" />
          <circle cx="80" cy="38" r="22" fill="#16A34A" stroke="#14532D" strokeWidth="2.2" />
          <circle cx="67" cy="45" r="13" fill="#22C55E" />
          <circle cx="93" cy="45" r="13" fill="#22C55E" />
          <circle cx="72" cy="36" r="3.5" fill="#EF4444" />
          <circle cx="88" cy="42" r="3.5" fill="#EF4444" />
          {/* Front half of circular arrow path going AROUND the tree */}
          <path
            d="M 130 78 A 50 17 0 0 1 30 78"
            fill="none"
            stroke="#EA580C"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <polygon points="24,74 36,68 36,82" fill="#EA580C" />
          <polygon points="136,76 124,70 124,84" fill="#0284C7" />
          {/* Cheerful puppy running around the tree */}
          <path d="M 98 84 Q 90 78 93 72" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <ellipse cx="110" cy="86" rx="12" ry="7.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <circle cx="121" cy="79" r="7" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="117" cy="76" rx="2.5" ry="4.5" fill="#92400E" />
          <circle cx="123" cy="78" r="1.6" fill="#0F172A" />
          <circle cx="128" cy="80" r="1.8" fill="#0F172A" />
        </svg>
      );

    case 'jump':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0FDF4" />
          {/* Grass & distant shadow showing height */}
          <rect x="14" y="96" width="132" height="14" rx="7" fill="#86EFAC" />
          <ellipse cx="80" cy="102" rx="24" ry="4.5" fill="#166534" opacity="0.28" />
          {/* Springy jump arcs */}
          <path d="M 32 88 Q 28 56 40 34" stroke="#16A34A" strokeWidth="3.5" strokeDasharray="5 4" fill="none" />
          <polygon points="40,26 33,38 45,38" fill="#16A34A" />
          <path d="M 128 88 Q 132 56 120 34" stroke="#16A34A" strokeWidth="3.5" strokeDasharray="5 4" fill="none" />
          <polygon points="120,26 115,38 127,38" fill="#16A34A" />
          {/* Mid-air kid */}
          <path d="M 69 40 L 50 22" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
          <path d="M 91 40 L 110 22" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
          <path d="M 73 62 L 62 76 L 68 84" stroke="#0284C7" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 87 62 L 98 76 L 92 84" stroke="#0284C7" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="68" y="36" width="24" height="28" rx="7" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <circle cx="80" cy="22" r="12" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 68 19 Q 80 8 92 19" fill="#1E293B" />
          <circle cx="75" cy="22" r="1.8" fill="#0F172A" />
          <circle cx="85" cy="22" r="1.8" fill="#0F172A" />
          <path d="M 76 27 Q 80 31 84 27" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'high':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill={`url(#${uid}-sky)`} />
          {/* Fluffy clouds */}
          <ellipse cx="42" cy="40" rx="20" ry="10" fill="#FFFFFF" />
          <ellipse cx="122" cy="48" rx="18" ry="9" fill="#FFFFFF" />
          {/* Tiny ground far below for scale */}
          <rect x="12" y="96" width="136" height="16" rx="6" fill="#22C55E" />
          <rect x="34" y="84" width="5" height="14" fill="#78350F" />
          <circle cx="36.5" cy="80" r="8" fill="#15803D" />
          {/* Hot air balloon HIGH in the sky */}
          <circle cx="78" cy="30" r="20" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <ellipse cx="78" cy="30" rx="9" ry="20" fill="#FACC15" />
          <line x1="71" y1="48" x2="73" y2="57" stroke="#78350F" strokeWidth="2" />
          <line x1="85" y1="48" x2="83" y2="57" stroke="#78350F" strokeWidth="2" />
          <rect x="71" y="56" width="14" height="10" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="1.5" />
          {/* Tall upward HIGH indicator */}
          <path d="M 124 94 L 124 22 M 115 34 L 124 20 L 133 34" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'touch':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-u1-touch-ball`} cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </radialGradient>
          </defs>
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <ellipse cx="104" cy="104" rx="28" ry="5" fill="#CBD5E1" opacity="0.6" />
          {/* Glossy multi-panel beach ball being touched */}
          <circle cx="104" cy="72" r="28" fill={`url(#${uid}-u1-touch-ball)`} stroke="#0369A1" strokeWidth="2.5" />
          <path d="M 104 44 Q 120 72 104 100" fill="#FACC15" opacity="0.92" />
          <path d="M 80 57 Q 104 68 128 57" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.65" />
          <circle cx="94" cy="59" r="5" fill="#FFFFFF" opacity="0.55" />
          {/* Bright contact ripple rings */}
          <circle cx="80" cy="54" r="9" fill="none" stroke="#EA580C" strokeWidth="2.8" />
          <circle cx="80" cy="54" r="16" fill="none" stroke="#F97316" strokeWidth="2" strokeDasharray="3 3" />
          {/* Realistic child hand + index finger touching */}
          <path d="M 18 32 L 50 48 L 76 54" stroke="#FDBA74" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx="42" cy="50" rx="16" ry="12" transform="rotate(20 42 50)" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          {/* Curled fingers */}
          <circle cx="52" cy="58" r="5" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          <circle cx="46" cy="64" r="5" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          {/* Pointing fingertip */}
          <circle cx="77" cy="54" r="5" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
        </svg>
      );

    case 'ground':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          <circle cx="130" cy="24" r="11" fill="#FACC15" />
          {/* Textured earth/soil layer + grass layer */}
          <rect x="14" y="68" width="132" height="38" rx="8" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          <circle cx="42" cy="86" r="4" fill="#78350F" />
          <circle cx="106" cy="92" r="5" fill="#78350F" />
          <circle cx="126" cy="82" r="3" fill="#B45309" />
          <rect x="14" y="60" width="132" height="15" rx="6" fill="#22C55E" />
          {/* Little daisies on ground */}
          <circle cx="38" cy="58" r="4" fill="#FFFFFF" />
          <circle cx="38" cy="58" r="1.8" fill="#FACC15" />
          <circle cx="118" cy="58" r="4" fill="#FFFFFF" />
          <circle cx="118" cy="58" r="1.8" fill="#FACC15" />
          {/* Big clear orange arrow pointing right to the ground */}
          <path d="M 80 18 L 80 54 M 70 44 L 80 56 L 90 44" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'learn':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEF3C7" />
          {/* Glowing idea bulb */}
          <path d="M 122 14 L 122 8 M 136 22 L 142 18 M 108 22 L 102 18" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="122" cy="28" r="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <rect x="118" y="38" width="8" height="5" rx="2" fill="#64748B" />
          {/* Child reading at desk */}
          <circle cx="52" cy="38" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 38 35 Q 52 20 66 35" fill="#451A03" />
          <circle cx="48" cy="38" r="2" fill="#0F172A" />
          <circle cx="57" cy="38" r="2" fill="#0F172A" />
          <path d="M 48 45 Q 53 48 58 45" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M 34 74 L 38 54 L 66 54 L 70 74 Z" fill="#0284C7" />
          {/* Wooden desk */}
          <rect x="20" y="74" width="120" height="12" rx="4" fill="#B45309" />
          {/* Open colorful book with ABC */}
          <path d="M 48 58 Q 68 52 84 60 L 84 86 Q 68 78 48 84 Z" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M 120 58 Q 100 52 84 60 L 84 86 Q 100 78 120 84 Z" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          <text x="65" y="74" textAnchor="middle" fill="#EA580C" fontSize="11" fontWeight="800">ABC</text>
          <text x="102" y="74" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="800">123</text>
        </svg>
      );

    case 'amazing':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Celebration confetti & stars */}
          <circle cx="28" cy="32" r="4" fill="#38BDF8" />
          <circle cx="134" cy="30" r="4.5" fill="#22C55E" />
          <circle cx="24" cy="76" r="3.5" fill="#EC4899" />
          <circle cx="136" cy="78" r="4" fill="#F59E0B" />
          {/* Golden trophy + shining star */}
          <path d="M 52 34 L 108 34 L 100 68 Q 80 80 60 68 Z" fill="#FACC15" stroke="#EA580C" strokeWidth="3" />
          <path d="M 52 40 Q 38 40 42 54 Q 46 62 56 58" fill="none" stroke="#EA580C" strokeWidth="3.5" />
          <path d="M 108 40 Q 122 40 118 54 Q 114 62 104 58" fill="none" stroke="#EA580C" strokeWidth="3.5" />
          <rect x="74" y="72" width="12" height="16" fill="#EA580C" />
          <rect x="60" y="88" width="40" height="12" rx="4" fill="#9A3412" />
          {/* Shining star on trophy */}
          <polygon
            points="80,38 84,48 94,49 86,56 88,66 80,61 72,66 74,56 66,49 76,48"
            fill="#FFFFFF"
            stroke="#EA580C"
            strokeWidth="1.5"
          />
          {/* Sparkle rays */}
          <path d="M 80 14 L 80 24 M 44 18 L 52 26 M 116 18 L 108 26" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'free time':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#E0F2FE" />
          <circle cx="132" cy="24" r="10" fill="#FACC15" />
          {/* Green meadow */}
          <rect x="12" y="76" width="136" height="32" rx="8" fill="#4ADE80" />
          {/* Picnic blanket */}
          <polygon points="34,94 94,88 104,104 26,104" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          {/* Happy kid relaxing & flying kite */}
          <circle cx="58" cy="70" r="10" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 48 67 Q 58 58 68 67" fill="#78350F" />
          <rect x="49" y="80" width="18" height="18" rx="5" fill="#F97316" />
          <path d="M 67 84 L 84 74" stroke="#FDBA74" strokeWidth="5" strokeLinecap="round" />
          {/* Kite in sky */}
          <line x1="84" y1="74" x2="112" y2="44" stroke="#475569" strokeWidth="1.8" />
          <polygon points="116,18 134,34 116,52 98,34" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          <polygon points="116,18 134,34 116,34" fill="#FACC15" />
        </svg>
      );

    case 'activity':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FDF4FF" />
          <ellipse cx="80" cy="105" rx="58" ry="6" fill="#E9D5FF" opacity="0.6" />
          {/* Art easel & sunny landscape painting */}
          <line x1="48" y1="22" x2="32" y2="102" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <line x1="56" y1="22" x2="72" y2="102" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <rect x="28" y="28" width="46" height="38" rx="4" fill="#E0F2FE" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="42" cy="40" r="5.5" fill="#FACC15" />
          <path d="M 30 58 Q 48 48 72 58 L 72 64 L 30 64 Z" fill="#22C55E" />
          {/* Paint palette beside easel */}
          <ellipse cx="64" cy="92" rx="14" ry="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <circle cx="57" cy="90" r="2.6" fill="#EF4444" />
          <circle cx="64" cy="88" r="2.6" fill="#0284C7" />
          <circle cx="71" cy="91" r="2.6" fill="#22C55E" />
          {/* Music notes + detailed soccer ball */}
          <path d="M 100 22 L 100 40 M 100 22 L 116 19 L 116 37" stroke="#EA580C" strokeWidth="3" fill="none" />
          <circle cx="96" cy="41" r="4" fill="#EA580C" />
          <circle cx="112" cy="38" r="4" fill="#0284C7" />
          <circle cx="116" cy="76" r="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="116,66 124,72 121,82 111,82 108,72" fill="#0F172A" />
          <line x1="116" y1="66" x2="116" y2="54" stroke="#0F172A" strokeWidth="2" />
          <line x1="124" y1="72" x2="136" y2="68" stroke="#0F172A" strokeWidth="2" />
          <line x1="108" y1="72" x2="96" y2="68" stroke="#0F172A" strokeWidth="2" />
          <line x1="111" y1="82" x2="104" y2="94" stroke="#0F172A" strokeWidth="2" />
          <line x1="121" y1="82" x2="128" y2="94" stroke="#0F172A" strokeWidth="2" />
        </svg>
      );

    case 'scissors':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEF2F2" />
          {/* Paper sheet being cut */}
          <rect x="86" y="20" width="54" height="80" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <line x1="92" y1="60" x2="134" y2="60" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
          {/* Sharp steel blades */}
          <path d="M 60 54 L 122 36 L 116 48 L 64 62 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M 60 66 L 122 84 L 116 72 L 64 58 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="74" cy="60" r="3.5" fill="#1E293B" />
          {/* Orange handles */}
          <circle cx="38" cy="42" r="14" fill="none" stroke="#EA580C" strokeWidth="7" />
          <circle cx="38" cy="78" r="14" fill="none" stroke="#EA580C" strokeWidth="7" />
        </svg>
      );

    case 'pencil':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          {/* Drawn wave line on paper */}
          <path d="M 28 92 Q 52 78 76 92 T 126 88" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <g transform="rotate(-24 80 54)">
            <rect x="34" y="42" width="76" height="24" rx="2" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
            <line x1="40" y1="50" x2="108" y2="50" stroke="#EAB308" strokeWidth="2" />
            <line x1="40" y1="58" x2="108" y2="58" stroke="#EAB308" strokeWidth="2" />
            <rect x="24" y="42" width="12" height="24" rx="4" fill="#FB7185" stroke="#BE123C" strokeWidth="2.5" />
            <rect x="34" y="42" width="7" height="24" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
            <polygon points="110,42 134,54 110,66" fill="#FDE68A" stroke="#CA8A04" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="126,50 134,54 126,58" fill="#1E293B" />
          </g>
        </svg>
      );

    case 'sing':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Happy singing child holding microphone */}
          <circle cx="64" cy="44" r="20" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.5" />
          <path d="M 44 40 Q 64 20 84 40" fill="#451A03" />
          <path d="M 54 40 Q 58 36 62 40 M 68 40 Q 72 36 76 40" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Open singing mouth */}
          <ellipse cx="66" cy="54" rx="5.5" ry="6.5" fill="#BE123C" />
          <path d="M 40 106 L 46 66 L 82 66 L 88 106 Z" fill="#0284C7" />
          {/* Shiny mic */}
          <g transform="rotate(-18 98 68)">
            <rect x="94" y="58" width="11" height="36" rx="4" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
            <circle cx="99.5" cy="46" r="12" fill="#64748B" stroke="#334155" strokeWidth="2.5" />
            <line x1="88" y1="46" x2="111" y2="46" stroke="#CBD5E1" strokeWidth="2" />
          </g>
          {/* Floating music notes */}
          <text x="116" y="34" fontSize="22" fill="#EA580C" fontWeight="800">♪</text>
          <text x="128" y="64" fontSize="24" fill="#0284C7" fontWeight="800">♫</text>
        </svg>
      );

    case 'play':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFDF5" />
          {/* Sunny soccer pitch */}
          <rect x="12" y="76" width="136" height="32" rx="8" fill="#22C55E" />
          {/* Mini goal net on right */}
          <path d="M 114 50 L 140 50 L 140 84" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
          <line x1="126" y1="50" x2="126" y2="84" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Kid kicking soccer ball */}
          <circle cx="48" cy="30" r="11" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 38 27 Q 48 16 58 27" fill="#1E293B" />
          <rect x="38" y="42" width="20" height="24" rx="6" fill="#EA580C" />
          <path d="M 44 66 L 38 92 M 52 66 L 72 84" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" />
          {/* Soccer ball flying toward goal */}
          <circle cx="94" cy="78" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="94,71 100,76 97,83 91,83 88,76" fill="#0F172A" />
          <path d="M 74 74 L 82 74" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}
