import React from 'react';

export function renderUnit4Illustration(
  word: string,
  className: string,
  _uid: string,
): React.ReactNode | null {
  switch (word) {
    case 'job':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <ellipse cx="80" cy="100" rx="60" ry="6" fill="#FED7AA" opacity="0.7" />
          {/* 3 cheerful community helpers showing "JOBS" clearly */}
          {/* Mini Doctor */}
          <circle cx="38" cy="40" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <circle cx="38" cy="27" r="4.5" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
          <circle cx="34" cy="39" r="1.8" fill="#0F172A" />
          <circle cx="42" cy="39" r="1.8" fill="#0F172A" />
          <path d="M 34 45 Q 38 48 42 45" stroke="#9A3412" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M 22 96 L 26 56 L 50 56 L 54 96 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <path d="M 32 58 Q 38 72 44 58" fill="none" stroke="#0284C7" strokeWidth="2.2" />
          {/* Mini Chef / Baker */}
          <circle cx="80" cy="44" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <rect x="68" y="20" width="24" height="12" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
          <circle cx="76" cy="43" r="1.8" fill="#0F172A" />
          <circle cx="84" cy="43" r="1.8" fill="#0F172A" />
          <path d="M 76 49 Q 80 52 84 49" stroke="#9A3412" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M 64 96 L 68 60 L 92 60 L 96 96 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <circle cx="80" cy="70" r="2.2" fill="#FFFFFF" />
          <circle cx="80" cy="80" r="2.2" fill="#FFFFFF" />
          {/* Mini Firefighter */}
          <circle cx="122" cy="42" r="14" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 106 36 Q 122 18 138 36 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="1.8" />
          <circle cx="118" cy="41" r="1.8" fill="#0F172A" />
          <circle cx="126" cy="41" r="1.8" fill="#0F172A" />
          <path d="M 118 47 Q 122 50 126 47" stroke="#9A3412" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M 106 96 L 110 58 L 134 58 L 138 96 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
          <rect x="110" y="74" width="24" height="5" fill="#DC2626" />
        </svg>
      );

    case 'doctor':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          {/* Friendly doctor in white coat with stethoscope & medical bag */}
          <circle cx="70" cy="36" r="18" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 52 30 Q 70 14 88 30" fill="#1E293B" />
          <circle cx="70" cy="21" r="6" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
          <circle cx="64" cy="36" r="2.2" fill="#0F172A" />
          <circle cx="76" cy="36" r="2.2" fill="#0F172A" />
          <path d="M 65 44 Q 70 49 75 44" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 44 106 L 48 58 L 92 58 L 96 106 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          {/* Stethoscope */}
          <path d="M 56 58 Q 56 84 70 84 Q 84 84 84 58" fill="none" stroke="#0284C7" strokeWidth="4" />
          <circle cx="70" cy="88" r="5.5" fill="#EA580C" stroke="#9A3412" strokeWidth="1.8" />
          {/* First-aid medical bag */}
          <rect x="98" y="68" width="38" height="30" rx="6" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.5" />
          <rect x="114" y="75" width="6" height="16" fill="#EF4444" />
          <rect x="109" y="80" width="16" height="6" fill="#EF4444" />
        </svg>
      );

    case 'dentist':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#ECFEFF" />
          {/* Dentist character on left */}
          <circle cx="52" cy="40" r="18" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 34 34 Q 52 18 70 34" fill="#451A03" />
          <circle cx="46" cy="38" r="2.2" fill="#0F172A" />
          <circle cx="58" cy="38" r="2.2" fill="#0F172A" />
          {/* Surgical mask */}
          <rect x="40" y="42" width="24" height="12" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <path d="M 30 106 L 34 62 L 70 62 L 74 106 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          {/* Shiny happy tooth model + dental mirror */}
          <path
            d="M 92 42 Q 92 28 106 32 Q 112 35 118 32 Q 132 28 132 42 Q 132 64 123 84 Q 118 89 114 74 Q 112 68 110 74 Q 106 89 101 84 Q 92 64 92 42 Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="2.5"
          />
          <circle cx="106" cy="48" r="2.2" fill="#0F172A" />
          <circle cx="118" cy="48" r="2.2" fill="#0F172A" />
          <path d="M 108 55 Q 112 59 116 55" stroke="#0284C7" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Dental mirror */}
          <line x1="72" y1="78" x2="96" y2="62" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="98" cy="60" r="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );

    case 'nurse':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF1F2" />
          {/* Nurse cap with red cross */}
          <polygon points="56,34 64,14 96,14 104,34" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          <rect x="77" y="18" width="6" height="12" fill="#EF4444" />
          <rect x="74" y="21" width="12" height="6" fill="#EF4444" />
          <circle cx="80" cy="50" r="19" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="73" cy="48" r="2.4" fill="#0F172A" />
          <circle cx="87" cy="48" r="2.4" fill="#0F172A" />
          <path d="M 74 57 Q 80 62 86 57" stroke="#BE123C" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Teal scrubs & thermometer */}
          <path d="M 50 108 L 56 70 L 104 70 L 110 108 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" />
          <path d="M 80 94 C 73 87 73 80 80 84 C 87 80 87 87 80 94 Z" fill="#EF4444" />
          {/* Clipboard in hand */}
          <rect x="106" y="72" width="26" height="32" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <line x1="112" y1="82" x2="126" y2="82" stroke="#EA580C" strokeWidth="2.5" />
          <line x1="112" y1="90" x2="126" y2="90" stroke="#94A3B8" strokeWidth="2" />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          {/* Red postbox on right */}
          <rect x="108" y="42" width="32" height="64" rx="12" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <rect x="114" y="54" width="20" height="5" rx="2" fill="#1E293B" />
          {/* Friendly postman */}
          <path d="M 38 34 Q 62 14 86 34 Z" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <rect x="36" y="32" width="56" height="6" rx="3" fill="#0369A1" />
          <circle cx="62" cy="50" r="18" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="56" cy="48" r="2.2" fill="#0F172A" />
          <circle cx="68" cy="48" r="2.2" fill="#0F172A" />
          <path d="M 56 57 Q 62 61 68 57" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 36 106 L 42 70 L 82 70 L 88 106 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" />
          {/* Letter being mailed */}
          <rect x="76" y="64" width="30" height="20" rx="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <polyline points="76,66 91,76 106,66" fill="none" stroke="#EA580C" strokeWidth="2" />
        </svg>
      );

    case 'baker':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Baker wearing tall white hat */}
          <circle cx="50" cy="24" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="64" cy="20" r="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="78" cy="24" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="46" y="28" width="36" height="10" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="64" cy="52" r="17" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="58" cy="50" r="2.2" fill="#0F172A" />
          <circle cx="70" cy="50" r="2.2" fill="#0F172A" />
          <path d="M 58 58 Q 64 62 70 58" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 38 106 L 44 70 L 84 70 L 90 106 Z" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          {/* Tray of fresh golden bread & cupcake */}
          <rect x="86" y="76" width="54" height="8" rx="3" fill="#94A3B8" />
          <ellipse cx="106" cy="68" rx="18" ry="10" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <circle cx="130" cy="66" r="8" fill="#EC4899" />
          <rect x="124" y="68" width="12" height="8" fill="#FDE68A" />
        </svg>
      );

    case 'firefighter':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEF2F2" />
          {/* Bright fire flames on right */}
          <path d="M 122 104 Q 106 80 120 60 Q 126 72 132 52 Q 146 76 134 104 Z" fill="#F97316" />
          <path d="M 124 104 Q 116 88 126 74 Q 134 88 130 104 Z" fill="#FACC15" />
          {/* Firefighter */}
          <path d="M 30 38 Q 54 10 78 38 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="2.2" />
          <path d="M 22 40 L 86 40 Q 84 45 76 44 L 32 44 Z" fill="#B91C1C" />
          <circle cx="54" cy="54" r="16" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <circle cx="49" cy="52" r="2" fill="#0F172A" />
          <circle cx="59" cy="52" r="2" fill="#0F172A" />
          <path d="M 32 106 L 36 70 L 72 70 L 76 106 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" />
          <rect x="34" y="84" width="40" height="7" fill="#FACC15" />
          {/* Water hose spraying blue water onto fire */}
          <path d="M 72 80 L 94 74" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <path d="M 96 74 Q 110 66 122 72" stroke="#38BDF8" strokeWidth="6" strokeDasharray="6 4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'tools':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F8FAFC" />
          {/* Red open toolbox */}
          <rect x="28" y="62" width="104" height="42" rx="8" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <rect x="64" y="54" width="32" height="10" rx="4" fill="none" stroke="#991B1B" strokeWidth="4" />
          {/* Hammer sticking out */}
          <g transform="rotate(-24 54 46)">
            <rect x="50" y="34" width="9" height="46" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
            <rect x="36" y="22" width="36" height="14" rx="3" fill="#475569" stroke="#1E293B" strokeWidth="2" />
          </g>
          {/* Wrench sticking out */}
          <g transform="rotate(24 106 46)">
            <rect x="101" y="30" width="10" height="46" rx="4" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <circle cx="106" cy="24" r="11" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <rect x="102" y="12" width="8" height="11" fill="#F8FAFC" />
          </g>
          {/* Screwdriver */}
          <rect x="77" y="28" width="6" height="36" fill="#CBD5E1" />
          <rect x="73" y="16" width="14" height="18" rx="4" fill="#0284C7" />
        </svg>
      );

    case 'grow up':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0FDF4" />
          <rect x="12" y="96" width="136" height="14" rx="6" fill="#86EFAC" />
          {/* Stage 1: Baby */}
          <circle cx="32" cy="76" r="8" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
          <rect x="25" y="85" width="14" height="15" rx="5" fill="#38BDF8" />
          {/* Stage 2: Kid */}
          <circle cx="68" cy="58" r="10" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.8" />
          <rect x="58" y="69" width="20" height="31" rx="6" fill="#F97316" />
          {/* Stage 3: Grown-up Adult */}
          <circle cx="112" cy="34" r="12" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <path d="M 100 30 Q 112 18 124 30" fill="#1E293B" />
          <rect x="98" y="48" width="28" height="52" rx="7" fill="#0284C7" />
          {/* Growth rising arrow */}
          <path d="M 24 56 L 94 22 M 84 18 L 96 21 L 90 32" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'help':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          <rect x="12" y="94" width="136" height="14" rx="6" fill="#BBF7D0" />
          {/* Heart above two children helping each other */}
          <path d="M 80 34 C 70 24 70 14 80 20 C 90 14 90 24 80 34 Z" fill="#EF4444" />
          {/* Standing child reaching hand down to help friend */}
          <circle cx="52" cy="40" r="12" fill="#FDBA74" stroke="#9A3412" strokeWidth="2" />
          <rect x="40" y="54" width="24" height="28" rx="6" fill="#0284C7" />
          <rect x="43" y="82" width="8" height="18" rx="3" fill="#1E293B" />
          <rect x="53" y="82" width="8" height="18" rx="3" fill="#1E293B" />
          {/* Second child holding hand */}
          <circle cx="106" cy="54" r="12" fill="#FDE68A" stroke="#9A3412" strokeWidth="2" />
          <rect x="94" y="68" width="24" height="24" rx="6" fill="#EA580C" />
          {/* Joined helping hands */}
          <path d="M 64 62 L 94 70" stroke="#FDBA74" strokeWidth="7.5" strokeLinecap="round" />
        </svg>
      );

    case 'work':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#EFF6FF" />
          {/* Bright office window */}
          <rect x="108" y="16" width="34" height="30" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <circle cx="131" cy="25" r="5" fill="#FACC15" />
          {/* Friendly worker at desk */}
          <circle cx="72" cy="32" r="15" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 57 28 Q 72 14 87 28" fill="#451A03" />
          <circle cx="66" cy="32" r="2" fill="#0F172A" />
          <circle cx="78" cy="32" r="2" fill="#0F172A" />
          <path d="M 67 39 Q 72 43 77 39" stroke="#9A3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M 48 82 L 54 48 L 90 48 L 96 82 Z" fill="#0284C7" />
          {/* Desk + open laptop + mug & folder */}
          <rect x="18" y="82" width="124" height="14" rx="5" fill="#B45309" />
          <rect x="44" y="54" width="56" height="28" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="2" />
          <rect x="49" y="58" width="46" height="20" rx="2" fill="#E0F2FE" />
          <rect x="54" y="63" width="16" height="10" rx="2" fill="#38BDF8" />
          <line x1="74" y1="65" x2="90" y2="65" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="74" y1="71" x2="88" y2="71" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          <rect x="114" y="68" width="14" height="14" rx="3" fill="#EA580C" stroke="#9A3412" strokeWidth="1.5" />
          <rect x="24" y="70" width="14" height="12" rx="2" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
        </svg>
      );

    case 'want':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEFCE8" />
          {/* Kid dreaming with excited sparkling eyes & reaching hand */}
          <circle cx="48" cy="64" r="18" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 30 58 Q 48 42 66 58" fill="#451A03" />
          <circle cx="43" cy="62" r="2.6" fill="#0F172A" />
          <circle cx="55" cy="62" r="2.6" fill="#0F172A" />
          <circle cx="44" cy="61" r="0.9" fill="#FFFFFF" />
          <circle cx="56" cy="61" r="0.9" fill="#FFFFFF" />
          <path d="M 44 71 Q 50 75 56 71" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 30 106 L 34 84 L 62 84 L 66 106 Z" fill="#EA580C" />
          <path d="M 60 88 L 76 74" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" />
          {/* Dream bubble showing gift box & gold star */}
          <circle cx="72" cy="52" r="4" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
          <circle cx="82" cy="42" r="5.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
          <ellipse cx="116" cy="34" rx="28" ry="20" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
          <rect x="103" y="26" width="26" height="18" rx="3" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <rect x="114" y="26" width="4" height="18" fill="#FACC15" />
          <rect x="103" y="33" width="26" height="4" fill="#FACC15" />
          <circle cx="132" cy="20" r="3" fill="#FACC15" />
        </svg>
      );

    case 'letter':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FFF7ED" />
          {/* Cream letter page peeking out of opened envelope */}
          <rect x="38" y="16" width="84" height="48" rx="4" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2" />
          <line x1="50" y1="28" x2="110" y2="28" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="50" y1="38" x2="98" y2="38" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          {/* Envelope */}
          <rect x="24" y="42" width="112" height="62" rx="8" fill="#FFFFFF" stroke="#EA580C" strokeWidth="3" />
          <polyline points="26,45 80,78 134,45" fill="none" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          {/* Red heart seal & stamp */}
          <circle cx="80" cy="76" r="8" fill="#EF4444" />
          <rect x="108" y="50" width="18" height="18" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
        </svg>
      );

    case 'bread':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#FEF3C7" />
          {/* Wooden bread board */}
          <ellipse cx="80" cy="94" rx="58" ry="12" fill="#D97706" opacity="0.45" />
          {/* Golden artisan loaf */}
          <path
            d="M 24 68 Q 22 34 76 34 Q 126 34 124 68 L 118 90 Q 76 94 30 90 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="2.8"
          />
          <path d="M 46 44 Q 54 56 50 68 M 72 42 Q 80 54 76 68 M 98 44 Q 106 56 102 68" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Fresh slice of bread in front */}
          <path d="M 102 64 Q 118 54 134 64 L 132 94 L 104 94 Z" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );

    case 'say aloud':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
          <rect width="160" height="120" rx="14" fill="#F0F9FF" />
          {/* Cheerful child cupping hand & speaking aloud */}
          <circle cx="48" cy="54" r="21" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M 27 48 Q 48 28 69 48" fill="#451A03" />
          <circle cx="54" cy="48" r="2.6" fill="#0F172A" />
          <ellipse cx="48" cy="55" rx="3.2" ry="1.8" fill="#FB7185" opacity="0.65" />
          <ellipse cx="60" cy="60" rx="5.5" ry="6.5" fill="#BE123C" />
          <path d="M 28 106 L 32 76 L 64 76 L 68 106 Z" fill="#EA580C" />
          {/* Cupped hand beside mouth */}
          <path d="M 60 80 L 72 64" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
          {/* Speech bubble + clear rainbow sound waves */}
          <rect x="86" y="18" width="56" height="36" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <polygon points="90,48 76,56 96,54" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" strokeLinejoin="round" />
          <text x="114" y="42" textAnchor="middle" fill="#EA580C" fontSize="16" fontWeight="900">ABC!</text>
          <path d="M 78 58 Q 88 68 78 78" fill="none" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 90 52 Q 104 68 90 84" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 102 47 Q 118 68 102 89" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}
