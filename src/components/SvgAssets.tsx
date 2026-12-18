import React, {useId} from 'react';
import {renderUnit1Illustration} from './illustrations/Unit1Illustrations';
import {renderUnit2Illustration} from './illustrations/Unit2Illustrations';
import {renderUnit3Illustration} from './illustrations/Unit3Illustrations';
import {renderUnit4Illustration} from './illustrations/Unit4Illustrations';
import {renderUnit5Illustration} from './illustrations/Unit5Illustrations';
import {renderUnit6Illustration} from './illustrations/Unit6Illustrations';
import {renderUnit7Illustration} from './illustrations/Unit7Illustrations';
import {renderUnit8Illustration} from './illustrations/Unit8Illustrations';

// Official S.K.G English Center Vector Logo
export const SkgLogo: React.FC<{className?: string}> = ({className = 'h-16 w-auto'}) => (
  <svg
    viewBox="0 0 220 205"
    className={className}
    role="img"
    aria-label="TRUNG TÂM NGOẠI NGỮ S.K.G - Success Knowledge Gateway"
  >
    <polygon
      points="110,12 115,27 131,27 118,36 123,51 110,42 97,51 102,36 89,27 105,27"
      fill="#F95700"
    />
    <path d="M 101 30 C 72 34, 62 56, 62 76 L 76 76 C 76 58, 84 44, 102 41 Z" fill="#F95700" />
    <path d="M 119 30 C 148 34, 158 56, 158 76 L 144 76 C 144 58, 136 44, 118 41 Z" fill="#F95700" />
    <rect x="57" y="74" width="24" height="8" rx="1.5" fill="#F95700" />
    <rect x="139" y="74" width="24" height="8" rx="1.5" fill="#F95700" />
    <rect x="61" y="84" width="16" height="22" fill="#F95700" />
    <rect x="143" y="84" width="16" height="22" fill="#F95700" />
    <path d="M 109 124 C 84 113, 58 107, 34 107 L 44 76 C 66 80, 90 92, 109 116 Z" fill="#F95700" />
    <path d="M 111 124 C 136 113, 162 107, 186 107 L 176 76 C 154 80, 130 92, 111 116 Z" fill="#F95700" />
    <path
      d="M 109 127 C 81 113, 52 108, 28 111 L 34 83 L 26 83 L 18 117 C 49 114, 79 119, 109 133 Z"
      fill="#F95700"
    />
    <path
      d="M 111 127 C 139 113, 168 108, 192 111 L 186 83 L 194 83 L 202 117 C 171 114, 141 119, 111 133 Z"
      fill="#F95700"
    />
    <path d="M 109 136 C 78 123, 46 121, 14 128 C 46 117, 78 120, 109 134 Z" fill="#F95700" />
    <path d="M 111 136 C 142 123, 174 121, 206 128 C 174 117, 142 120, 111 134 Z" fill="#F95700" />
    <text
      x="110"
      y="174"
      textAnchor="middle"
      fill="#F95700"
      fontFamily="Georgia, 'Times New Roman', serif"
      fontWeight="700"
      fontSize="44"
      letterSpacing="2"
    >
      S.K.G
    </text>
    <text
      x="110"
      y="196"
      textAnchor="middle"
      fill="#F95700"
      fontFamily="Georgia, 'Times New Roman', serif"
      fontWeight="700"
      fontSize="13.5"
      letterSpacing="0.4"
    >
      Success Knowledge Gateway
    </text>
  </svg>
);

// The ONLY UI icon retained across the app: small vector speaker for audio pronunciation
export const SpeakerIcon: React.FC<{className?: string}> = ({className = 'w-4 h-4'}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);

// Ollie the Owl Mascot
export const OllieMascot: React.FC<{
  mood?: 'happy' | 'excited' | 'singing' | 'jumping';
  className?: string;
}> = ({mood = 'happy', className = 'w-28 h-28'}) => {
  const isJumping = mood === 'jumping';
  const isSinging = mood === 'singing' || mood === 'excited';
  return (
    <svg
      viewBox="0 0 160 150"
      className={`${className} ${isJumping ? 'animate-hop' : ''}`}
      role="img"
      aria-label="Ollie the Owl"
    >
      <path
        d={isJumping ? 'M 34 78 Q 8 42 22 28 Q 40 44 46 68 Z' : 'M 36 74 Q 10 82 20 108 Q 42 102 48 82 Z'}
        fill="#0D9488"
        stroke="#115E59"
        strokeWidth="3"
      />
      <path
        d={isJumping ? 'M 126 78 Q 152 42 138 28 Q 120 44 114 68 Z' : 'M 124 74 Q 150 82 140 108 Q 118 102 112 82 Z'}
        fill="#0D9488"
        stroke="#115E59"
        strokeWidth="3"
      />
      <polygon points="44,36 30,14 60,26" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
      <polygon points="116,36 130,14 100,26" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
      <ellipse cx="80" cy="82" rx="46" ry="48" fill="#14B8A6" stroke="#115E59" strokeWidth="3.5" />
      <ellipse cx="80" cy="96" rx="28" ry="26" fill="#CCFBF1" />
      <path
        d="M 66 90 Q 73 96 80 90 Q 87 96 94 90"
        fill="none"
        stroke="#0F766E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 70 104 Q 80 110 90 104"
        fill="none"
        stroke="#0F766E"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="62" cy="58" r="22" fill="#FFFBEB" stroke="#115E59" strokeWidth="2.5" />
      <circle cx="98" cy="58" r="22" fill="#FFFBEB" stroke="#115E59" strokeWidth="2.5" />
      {isSinging ? (
        <>
          <path d="M 52 58 Q 62 48 72 58" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <path d="M 88 58 Q 98 48 108 58" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="62" cy="58" r="10" fill="#FACC15" />
          <circle cx="98" cy="58" r="10" fill="#FACC15" />
          <circle cx="63" cy="58" r="5.5" fill="#0F172A" />
          <circle cx="97" cy="58" r="5.5" fill="#0F172A" />
          <circle cx="65" cy="55" r="2" fill="#FFFFFF" />
          <circle cx="99" cy="55" r="2" fill="#FFFFFF" />
        </>
      )}
      <ellipse cx="44" cy="70" rx="6" ry="3.5" fill="#FB7185" opacity="0.65" />
      <ellipse cx="116" cy="70" rx="6" ry="3.5" fill="#FB7185" opacity="0.65" />
      <polygon
        points="71,66 89,66 80,80"
        fill="#F97316"
        stroke="#9A3412"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M 60 128 L 54 140 M 64 128 L 64 141 M 68 128 L 72 139" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
      <path d="M 92 128 L 88 139 M 96 128 L 96 141 M 100 128 L 106 140" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
};

// Vivid, realistic storybook-style vector illustrations for all Units 1–8 vocabulary words
export const VocabIllustration: React.FC<{word: string; className?: string}> = ({
  word,
  className = 'w-full h-full',
}) => {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');
  const normalized = word.toLowerCase();

  const illustration =
    renderUnit1Illustration(normalized, className, uid) ||
    renderUnit2Illustration(normalized, className, uid) ||
    renderUnit3Illustration(normalized, className, uid) ||
    renderUnit4Illustration(normalized, className, uid) ||
    renderUnit5Illustration(normalized, className, uid) ||
    renderUnit6Illustration(normalized, className, uid) ||
    renderUnit7Illustration(normalized, className, uid) ||
    renderUnit8Illustration(normalized, className, uid);

  if (illustration) return <>{illustration}</>;

  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      <rect width="160" height="120" rx="14" fill="#FFF7ED" />
      <text x="80" y="68" textAnchor="middle" fill="#EA580C" fontSize="22" fontWeight="800">
        {word}
      </text>
    </svg>
  );
};
