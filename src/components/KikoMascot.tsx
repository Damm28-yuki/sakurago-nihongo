import React from 'react';

export type KikoMood = 'happy' | 'cheering' | 'thinking' | 'proud' | 'encouraging';

interface KikoMascotProps {
  mood?: KikoMood;
  size?: number;
  className?: string;
}

export const KikoMascot: React.FC<KikoMascotProps> = ({ mood = 'happy', size = 64, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`animate-float-slow select-none ${className}`}
      aria-label="Maskot Kiko-chan"
    >
      {/* Tail */}
      <path d="M72 78 Q94 74 91 52 Q82 58 76 68 Z" fill="#F29F38" stroke="#1B2A4A" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M91 52 Q86 56 84 62 Q88 60 90 58 Z" fill="#FFFDF8" />
      {/* Left Ear */}
      <path d="M22 44 L18 14 L42 30 Z" fill="#F29F38" stroke="#1B2A4A" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M25 38 L22 21 L35 30 Z" fill="#FCE7EA" />
      {/* Right Ear */}
      <path d="M78 44 L82 14 L58 30 Z" fill="#F29F38" stroke="#1B2A4A" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M75 38 L78 21 L65 30 Z" fill="#FCE7EA" />
      {/* Head */}
      <ellipse cx="50" cy="54" rx="34" ry="30" fill="#F29F38" stroke="#1B2A4A" strokeWidth="2.6" />
      {/* Cheek fur cream */}
      <path d="M18 56 Q28 48 50 56 Q72 48 82 56 Q80 82 50 84 Q20 82 18 56 Z" fill="#FFFDF8" />
      {/* Sakura pin */}
      <g transform="translate(30,27) scale(0.75)">
        <circle cx="0" cy="-6" r="4.2" fill="#E03E52" />
        <circle cx="5.7" cy="-1.8" r="4.2" fill="#E03E52" />
        <circle cx="3.5" cy="4.8" r="4.2" fill="#E03E52" />
        <circle cx="-3.5" cy="4.8" r="4.2" fill="#E03E52" />
        <circle cx="-5.7" cy="-1.8" r="4.2" fill="#E03E52" />
        <circle cx="0" cy="0" r="3" fill="#F2A52C" />
      </g>
      {/* Blush */}
      <ellipse cx="30" cy="64" rx="6" ry="3.4" fill="#F7A9B4" opacity="0.7" />
      <ellipse cx="70" cy="64" rx="6" ry="3.4" fill="#F7A9B4" opacity="0.7" />
      {/* Eyes */}
      {mood === 'cheering' || mood === 'proud' ? (
        <>
          <path d="M32 54 Q37 47 42 54" fill="none" stroke="#1B2A4A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M58 54 Q63 47 68 54" fill="none" stroke="#1B2A4A" strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : mood === 'thinking' ? (
        <>
          <circle cx="37" cy="53" r="4" fill="#1B2A4A" />
          <circle cx="63" cy="53" r="4" fill="#1B2A4A" />
          <circle cx="38.5" cy="51.5" r="1.4" fill="#FFFFFF" />
          <circle cx="64.5" cy="51.5" r="1.4" fill="#FFFFFF" />
          <path d="M57 44 L68 42" stroke="#1B2A4A" strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="37" cy="54" r="4.3" fill="#1B2A4A" />
          <circle cx="63" cy="54" r="4.3" fill="#1B2A4A" />
          <circle cx="38.5" cy="52.5" r="1.6" fill="#FFFFFF" />
          <circle cx="64.5" cy="52.5" r="1.6" fill="#FFFFFF" />
        </>
      )}
      {/* Nose */}
      <ellipse cx="50" cy="60" rx="3.4" ry="2.4" fill="#1B2A4A" />
      {/* Mouth */}
      {mood === 'cheering' ? (
        <path d="M43 65 Q50 75 57 65 Z" fill="#E03E52" stroke="#1B2A4A" strokeWidth="2" strokeLinejoin="round" />
      ) : mood === 'thinking' ? (
        <path d="M46 67 Q50 65 54 67" fill="none" stroke="#1B2A4A" strokeWidth="2.4" strokeLinecap="round" />
      ) : (
        <path d="M43 65 Q46.5 69 50 66 Q53.5 69 57 65" fill="none" stroke="#1B2A4A" strokeWidth="2.4" strokeLinecap="round" />
      )}
      {/* Scarf */}
      <path d="M27 79 Q50 88 73 79 L70 87 Q50 95 30 87 Z" fill="#E03E52" stroke="#1B2A4A" strokeWidth="2" />
    </svg>
  );
};
