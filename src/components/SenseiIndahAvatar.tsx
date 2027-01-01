import React, { useEffect, useState } from 'react';
import { SenseiMood, SenseiOutfit } from '../types/learning';

interface SenseiIndahAvatarProps {
  mood?: SenseiMood;
  outfit?: SenseiOutfit;
  isSpeaking?: boolean;
  accessory?: 'antlers' | 'sakura';
  size?: number;
  className?: string;
}

type MouthShape = 'closed' | 'smile' | 'o' | 'open' | 'wide';

/**
 * Multi-outfit, 8-expression fluid Live2D-style animated avatar modeled after Sensei Indah's 4 photos + 2 Japanese costumes:
 * 1. antlers-striped     — White open-collar shirt + striped tee + earphone + reindeer antlers (Foto 1)
 * 2. charcoal-knit       — Dark charcoal-plum ribbed knit sweater, soft side-parted hair (Foto 2)
 * 3. white-shirt-antlers — Crisp buttoned-up white collared shirt + reindeer antlers (Foto 3)
 * 4. olive-crochet       — Warm olive open-knit crochet sweater + pink smartphone prop (Foto 4)
 * 5. sakura-kimono       — Blush-pink Japanese Yukata with sakura print & gold obi (Bonus JP)
 * 6. sensei-blazer       — Formal navy-indigo teacher blazer + crimson ribbon (Bonus JP)
 *
 * CRITICAL SVG RULE: every animated group uses an outer <g transform="translate(...)">
 * and an inner <g className="..."> so CSS transform animations never override SVG positioning.
 */
export const SenseiIndahAvatar: React.FC<SenseiIndahAvatarProps> = ({
  mood = 'greeting',
  outfit = 'antlers-striped',
  isSpeaking = false,
  accessory,
  size = 176,
  className = '',
}) => {
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthShape, setMouthShape] = useState<MouthShape>('smile');

  // Unique ID prefix to avoid SVG clipPath/gradient collisions when rendering 8 previews simultaneously
  const uid = React.useId().replace(/:/g, '');

  // Randomized natural eye blinking (with occasional realistic double-blink)
  useEffect(() => {
    let timer: number;
    const scheduleBlink = () => {
      const wait = 2600 + Math.random() * 3200;
      timer = window.setTimeout(() => {
        setIsBlinking(true);
        window.setTimeout(() => {
          setIsBlinking(false);
          if (Math.random() < 0.2) {
            window.setTimeout(() => {
              setIsBlinking(true);
              window.setTimeout(() => {
                setIsBlinking(false);
                scheduleBlink();
              }, 115);
            }, 125);
          } else {
            scheduleBlink();
          }
        }, 120);
      }, wait);
    };
    scheduleBlink();
    return () => window.clearTimeout(timer);
  }, []);

  // Multi-shape lip-sync while speaking
  useEffect(() => {
    if (!isSpeaking) {
      setMouthShape(mood === 'angry' || mood === 'strict' ? 'closed' : 'smile');
      return;
    }
    const shapes: MouthShape[] = ['open', 'o', 'wide', 'smile', 'closed', 'open', 'wide'];
    let i = 0;
    const id = window.setInterval(() => {
      i = (i + 1) % shapes.length;
      setMouthShape(shapes[i]);
    }, 125);
    return () => window.clearInterval(id);
  }, [isSpeaking, mood]);

  const showAntlers =
    accessory === 'antlers'
      ? outfit === 'antlers-striped' || outfit === 'white-shirt-antlers'
      : outfit === 'antlers-striped' || outfit === 'white-shirt-antlers';
  const showSakuraPin =
    outfit === 'sakura-kimono' || outfit === 'sensei-blazer' || (accessory === 'sakura' && !showAntlers);

  const headClass =
    mood === 'angry'
      ? 'sensei-head-angry'
      : mood === 'curious'
      ? 'sensei-head-curious'
      : mood === 'happy' || mood === 'praising'
      ? 'sensei-head-happy'
      : mood === 'teaching'
      ? 'sensei-head-teaching'
      : 'sensei-head-idle';

  const bgMap: Record<SenseiMood, [string, string, string]> = {
    greeting: ['#FFF5F7', '#FCE7EA', '#E7DFD3'],
    curious: ['#EFF6FF', '#DBEAFE', '#93C5FD'],
    happy: ['#FFFBEB', '#FEF3C7', '#F2A52C'],
    teaching: ['#F0FDF4', '#DCFCE7', '#86EFAC'],
    praising: ['#ECFDF5', '#D1FAE5', '#28966A'],
    strict: ['#FEF3C7', '#FDE68A', '#D97706'],
    angry: ['#FFE4E6', '#FECDD3', '#E03E52'],
    understanding: ['#FDF2F8', '#FCE7F3', '#F472B6'],
  };
  const [bgA, bgB, ringColor] = bgMap[mood];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={`select-none ${className}`}
      aria-label={`Sensei Indah — ${outfit} (${mood})`}
    >
      <defs>
        <radialGradient id={`sbg-${uid}`} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor={bgA} />
          <stop offset="100%" stopColor={bgB} />
        </radialGradient>
        <linearGradient id={`shair-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E1718" />
          <stop offset="68%" stopColor="#2B2021" />
          <stop offset="100%" stopColor="#5E3A2F" />
        </linearGradient>
        <linearGradient id={`sskin-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE0CC" />
          <stop offset="100%" stopColor="#F4C9AD" />
        </linearGradient>
        <clipPath id={`sclip-${uid}`}>
          <circle cx="100" cy="100" r="94" />
        </clipPath>
      </defs>

      {/* Soft Aura Circle */}
      <circle cx="100" cy="100" r="95" fill={`url(#sbg-${uid})`} stroke="#FFFFFF" strokeWidth="4" />
      <circle cx="100" cy="100" r="95" fill="none" stroke={ringColor} strokeWidth="2.2" />

      <g clipPath={`url(#sclip-${uid})`}>
        {/* Mood Backdrop Particles */}
        {(mood === 'greeting' || mood === 'happy' || mood === 'praising') && (
          <g fill={mood === 'happy' ? '#F2A52C' : '#F48AA0'}>
            <g transform="translate(28, 56)">
              <path d="M0 -8 L2.5 -2.5 L8 0 L2.5 2.5 L0 8 L-2.5 2.5 L-8 0 L-2.5 -2.5 Z" className="sensei-sparkle" />
            </g>
            <g transform="translate(170, 50)">
              <path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" className="sensei-sparkle" style={{ animationDelay: '0.5s' }} />
            </g>
            {mood === 'happy' && (
              <>
                <circle cx="164" cy="118" r="4" fill="#F48AA0" className="sensei-sparkle" style={{ animationDelay: '0.9s' }} />
                <circle cx="34" cy="114" r="3.5" fill="#F2A52C" className="sensei-sparkle" style={{ animationDelay: '0.3s' }} />
              </>
            )}
          </g>
        )}

        {mood === 'angry' && (
          <g opacity="0.85">
            <circle cx="38" cy="70" r="9" fill="#FFFFFF" className="sensei-steam" />
            <circle cx="48" cy="64" r="7" fill="#FFFFFF" className="sensei-steam" style={{ animationDelay: '0.35s' }} />
            <circle cx="162" cy="72" r="10" fill="#FFFFFF" className="sensei-steam" style={{ animationDelay: '0.2s' }} />
            <circle cx="152" cy="65" r="7" fill="#FFFFFF" className="sensei-steam" style={{ animationDelay: '0.55s' }} />
          </g>
        )}

        {/* TORSO & OUTFITS (Breathing layer) */}
        <g className="sensei-torso">
          {/* OUTFIT 1: White open-collar shirt + dark striped tee + earphone (Foto 1) */}
          {outfit === 'antlers-striped' && (
            <>
              <path d="M42 204 C44 158 64 142 84 139 L116 139 C136 142 156 158 158 204 Z" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="2.3" strokeLinejoin="round" />
              <path d="M77 140 L123 140 L118 204 L82 204 Z" fill="#1F2430" />
              <rect x="78" y="150" width="44" height="4.5" fill="#FFFFFF" opacity="0.92" />
              <rect x="79" y="158" width="42" height="3.5" fill="#E0523B" />
              <rect x="79" y="167" width="42" height="4" fill="#F2C894" />
              <rect x="80" y="176" width="40" height="4.5" fill="#FFFFFF" opacity="0.9" />
              <rect x="81" y="185" width="38" height="3.5" fill="#2E6FBF" />
              <path d="M84 139 L70 156 L82 204 L52 204 C54 166 64 146 84 139 Z" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="2.1" strokeLinejoin="round" />
              <path d="M116 139 L130 156 L118 204 L148 204 C146 166 136 146 116 139 Z" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="2.1" strokeLinejoin="round" />
              <path d="M84 139 L73 148 L81 160 L89 144 Z" fill="#F7F5F2" stroke="#1B2A4A" strokeWidth="1.7" />
              <path d="M116 139 L127 148 L119 160 L111 144 Z" fill="#F7F5F2" stroke="#1B2A4A" strokeWidth="1.7" />
              {/* Black earphone cord */}
              <path d="M129 94 Q134 118 119 142 Q111 160 110 198" fill="none" stroke="#1B1F24" strokeWidth="2.1" strokeLinecap="round" />
              <rect x="108" y="160" width="4.5" height="9" rx="2" fill="#1B1F24" />
            </>
          )}

          {/* OUTFIT 2: Dark Charcoal-Plum Ribbed Knit Sweater (Foto 2) */}
          {outfit === 'charcoal-knit' && (
            <>
              <path d="M38 204 C41 154 62 138 84 136 L116 136 C138 138 159 154 162 204 Z" fill="#4B4752" stroke="#1B2A4A" strokeWidth="2.3" strokeLinejoin="round" />
              {/* Subtle white inner strap peek */}
              <path d="M68 140 L73 150 L79 144 Z" fill="#F1EEF4" opacity="0.85" />
              {/* Ribbed crew-neck collar */}
              <path d="M74 137 Q100 154 126 137 L123 147 Q100 163 77 147 Z" fill="#3D3944" stroke="#2D2A33" strokeWidth="1.6" />
              {/* Vertical knit ribs */}
              {[56, 68, 80, 92, 108, 120, 132, 144].map((rx) => (
                <line key={rx} x1={rx} y1="158" x2={rx} y2="202" stroke="#625C6B" strokeWidth="1.6" opacity="0.45" strokeDasharray="4 4" />
              ))}
            </>
          )}

          {/* OUTFIT 3: Crisp Buttoned-Up White Collared Shirt (Foto 3) */}
          {outfit === 'white-shirt-antlers' && (
            <>
              <path d="M40 204 C43 156 64 140 84 138 L116 138 C136 140 157 156 160 204 Z" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="2.3" strokeLinejoin="round" />
              {/* Center button placket */}
              <rect x="96" y="146" width="8" height="58" fill="#F7F5F2" stroke="#D5D1CB" strokeWidth="1" />
              <circle cx="100" cy="158" r="2" fill="#9CA3AF" />
              <circle cx="100" cy="172" r="2" fill="#9CA3AF" />
              <circle cx="100" cy="186" r="2" fill="#9CA3AF" />
              {/* Chest pocket */}
              <path d="M120 166 L140 166 L140 184 Q130 189 120 184 Z" fill="none" stroke="#D5D1CB" strokeWidth="1.5" />
              {/* Crisp shirt collar */}
              <path d="M84 138 L74 149 L92 158 L97 146 Z" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="1.9" strokeLinejoin="round" />
              <path d="M116 138 L126 149 L108 158 L103 146 Z" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="1.9" strokeLinejoin="round" />
            </>
          )}

          {/* OUTFIT 4: Olive Open-Knit Crochet Sweater (Foto 4) */}
          {outfit === 'olive-crochet' && (
            <>
              <path d="M36 204 C39 152 60 138 84 136 L116 136 C140 138 161 152 164 204 Z" fill="#6E6C52" stroke="#1B2A4A" strokeWidth="2.3" strokeLinejoin="round" />
              {/* Ribbed neckline */}
              <path d="M76 137 Q100 152 124 137 L122 145 Q100 159 78 145 Z" fill="#5D5B44" stroke="#3D3C2C" strokeWidth="1.5" />
              {/* Delicate crochet eyelet pattern */}
              {[158, 170, 182, 194].map((ry, r) => (
                <g key={ry} fill="#363529" opacity="0.52">
                  {[58, 72, 86, 100, 114, 128, 142].map((rx) => (
                    <circle key={`${rx}-${ry}`} cx={rx + (r % 2 === 0 ? 0 : 4)} cy={ry} r="1.7" />
                  ))}
                </g>
              ))}
            </>
          )}

          {/* OUTFIT 5: Sakura Yukata / Kimono (Bonus JP) */}
          {outfit === 'sakura-kimono' && (
            <>
              <path d="M40 204 C43 156 64 140 84 138 L116 138 C136 140 157 156 160 204 Z" fill="#F9C6D0" stroke="#1B2A4A" strokeWidth="2.2" />
              {/* Crimson inner collar & overlapping kimono lapels */}
              <path d="M84 138 L108 176 L100 176 L76 140 Z" fill="#E03E52" />
              <path d="M116 138 L88 184 L79 184 L110 138 Z" fill="#FFFFFF" stroke="#1B2A4A" strokeWidth="1.5" />
              {/* Gold Obi sash */}
              <rect x="64" y="182" width="72" height="22" fill="#F2A52C" stroke="#1B2A4A" strokeWidth="1.8" />
              <line x1="64" y1="191" x2="136" y2="191" stroke="#E03E52" strokeWidth="2.5" />
              {/* Mini sakura blossoms on sleeve */}
              <circle cx="64" cy="166" r="4.5" fill="#FFFFFF" opacity="0.85" />
              <circle cx="138" cy="164" r="4.5" fill="#FFFFFF" opacity="0.85" />
            </>
          )}

          {/* OUTFIT 6: Navy-Indigo Teacher Blazer (Bonus JP) */}
          {outfit === 'sensei-blazer' && (
            <>
              <path d="M40 204 C43 156 64 140 84 138 L116 138 C136 140 157 156 160 204 Z" fill="#1B2A4A" stroke="#101A30" strokeWidth="2.2" />
              <path d="M83 138 L117 138 L100 176 Z" fill="#FFFDF8" />
              {/* Red bow ribbon */}
              <path d="M90 148 L100 154 L90 160 Z" fill="#E03E52" />
              <path d="M110 148 L100 154 L110 160 Z" fill="#E03E52" />
              <circle cx="100" cy="154" r="3.4" fill="#B62A3C" />
              {/* Blazer lapels */}
              <path d="M82 138 L68 156 L84 176 L100 176 L88 152 Z" fill="#253860" stroke="#101A30" strokeWidth="1.6" />
              <path d="M118 138 L132 156 L116 176 L100 176 L112 152 Z" fill="#253860" stroke="#101A30" strokeWidth="1.6" />
              <circle cx="100" cy="186" r="2.6" fill="#F2A52C" />
            </>
          )}

          {/* Neck */}
          <rect x="89" y="114" width="22" height="32" rx="8" fill={`url(#sskin-${uid})`} stroke="#1B2A4A" strokeWidth="2.1" />
          <path d="M89 124 Q100 132 111 124 L111 118 L89 118 Z" fill="#E3AD8E" opacity="0.55" />
        </g>

        {/* HEAD GROUP */}
        <g className={headClass}>
          {/* Back hair swaying independently */}
          <g className="sensei-hair-back">
            <path
              d="M54 82 C49 116 46 138 56 156 C66 158 76 152 80 144 L120 144 C124 152 134 158 144 156 C154 138 151 116 146 82 Z"
              fill={`url(#shair-${uid})`}
              stroke="#1B1415"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M60 118 Q58 138 62 152" fill="none" stroke="#6E4434" strokeWidth="2.5" opacity="0.55" />
            <path d="M140 118 Q142 138 138 152" fill="none" stroke="#6E4434" strokeWidth="2.5" opacity="0.55" />
          </g>

          {/* Reindeer Antler Headband (Foto 1 & Foto 3) */}
          {showAntlers && (
            <g className="sensei-antlers">
              <path d="M66 64 Q100 40 134 64" fill="none" stroke="#F3E6D3" strokeWidth="7" strokeLinecap="round" />
              <path d="M66 64 Q100 40 134 64" fill="none" stroke="#B58E65" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M65 62 L51 64 L57 73 L68 69 Z" fill="#B56E2E" stroke="#6B3E17" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M135 62 L149 64 L143 73 L132 69 Z" fill="#B56E2E" stroke="#6B3E17" strokeWidth="1.6" strokeLinejoin="round" />
              {/* Left antler */}
              <path d="M84 52 L73 25 C71 20 77 18 80 23 L84 31 L86 21 C88 16 94 18 93 25 L90 48 Z" fill="#A8652B" stroke="#633814" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M78 38 L66 32 C62 30 64 24 70 26 L79 31" fill="#A8652B" stroke="#633814" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M82 37 C79 33 74 37 78 41 L82 44 L86 41 C90 37 85 33 82 37 Z" fill="#FFFFFF" stroke="#E03E52" strokeWidth="2.1" />
              {/* Right antler */}
              <path d="M116 52 L127 25 C129 20 123 18 120 23 L116 31 L114 21 C112 16 106 18 107 25 L110 48 Z" fill="#A8652B" stroke="#633814" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M122 38 L134 32 C138 30 136 24 130 26 L121 31" fill="#A8652B" stroke="#633814" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M118 37 C115 33 110 37 114 41 L118 44 L122 41 C126 37 121 33 118 37 Z" fill="#FFFFFF" stroke="#E03E52" strokeWidth="2.1" />
            </g>
          )}

          {/* Ears */}
          <ellipse cx="69" cy="94" rx="5.5" ry="8" fill="#F4C9AD" stroke="#1B2A4A" strokeWidth="1.8" />
          <ellipse cx="131" cy="94" rx="5.5" ry="8" fill="#F4C9AD" stroke="#1B2A4A" strokeWidth="1.8" />
          {outfit === 'antlers-striped' && <circle cx="130" cy="95" r="3.2" fill="#1B1F24" />}

          {/* Face */}
          <path
            d="M69 82 C69 54 131 54 131 82 C131 108 119 125 100 126 C81 125 69 108 69 82 Z"
            fill={`url(#sskin-${uid})`}
            stroke="#1B2A4A"
            strokeWidth="2.3"
          />

          {/* Soft rosy cheeks */}
          <ellipse cx="79" cy="101" rx={mood === 'angry' ? 9 : 7.5} ry={mood === 'angry' ? 4.8 : 4} fill={mood === 'angry' ? '#E03E52' : '#F497A6'} opacity={mood === 'angry' || mood === 'happy' ? 0.56 : 0.45} />
          <ellipse cx="121" cy="101" rx={mood === 'angry' ? 9 : 7.5} ry={mood === 'angry' ? 4.8 : 4} fill={mood === 'angry' ? '#E03E52' : '#F497A6'} opacity={mood === 'angry' || mood === 'happy' ? 0.56 : 0.45} />

          {/* Eyebrows per mood */}
          {mood === 'angry' ? (
            <>
              <path d="M77 77 L93 84" stroke="#221919" strokeWidth="3" strokeLinecap="round" />
              <path d="M123 77 L107 84" stroke="#221919" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : mood === 'strict' ? (
            <>
              <path d="M78 80 L92 83" stroke="#221919" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M122 80 L108 83" stroke="#221919" strokeWidth="2.6" strokeLinecap="round" />
            </>
          ) : mood === 'curious' ? (
            <>
              <path d="M78 82 Q85 80 92 82" fill="none" stroke="#221919" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M108 77 Q115 72 122 76" fill="none" stroke="#221919" strokeWidth="2.4" strokeLinecap="round" />
            </>
          ) : mood === 'happy' || mood === 'praising' ? (
            <>
              <path d="M78 79 Q85 74 92 78" fill="none" stroke="#221919" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M108 78 Q115 74 122 79" fill="none" stroke="#221919" strokeWidth="2.3" strokeLinecap="round" />
            </>
          ) : mood === 'understanding' ? (
            <>
              <path d="M78 78 Q85 81 92 81" fill="none" stroke="#221919" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M108 81 Q115 81 122 78" fill="none" stroke="#221919" strokeWidth="2.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M78 81 Q85 78 92 81" fill="none" stroke="#221919" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M108 81 Q115 78 122 81" fill="none" stroke="#221919" strokeWidth="2.2" strokeLinecap="round" />
            </>
          )}

          {/* Eyes per mood + natural blinking */}
          {isBlinking || mood === 'praising' || mood === 'happy' ? (
            <>
              <path
                d={mood === 'praising' || mood === 'happy' ? 'M78 93 Q85 85 92 93' : 'M78 92 Q85 95 92 92'}
                fill="none"
                stroke="#1B1F24"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d={mood === 'praising' || mood === 'happy' ? 'M108 93 Q115 85 122 93' : 'M108 92 Q115 95 122 92'}
                fill="none"
                stroke="#1B1F24"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <ellipse cx="85" cy="91" rx="6.2" ry={mood === 'angry' ? 4.5 : 5.4} fill="#FFFFFF" stroke="#1B1F24" strokeWidth="1.6" />
              <circle cx={mood === 'curious' ? 87.2 : 85.5} cy={mood === 'curious' ? 90.2 : 91.5} r={mood === 'angry' ? 3.5 : 4.2} fill="#2A1C1A" />
              <circle cx={mood === 'curious' ? 88.5 : 87.2} cy="89.4" r="1.6" fill="#FFFFFF" />
              <circle cx="83.6" cy="93.2" r="0.8" fill="#FFFFFF" opacity="0.8" />
              <path d="M77.5 88 Q85 83.5 92.5 88.5" fill="none" stroke="#1B1F24" strokeWidth="2.3" strokeLinecap="round" />

              <ellipse cx="115" cy="91" rx="6.2" ry={mood === 'angry' ? 4.5 : 5.4} fill="#FFFFFF" stroke="#1B1F24" strokeWidth="1.6" />
              <circle cx={mood === 'curious' ? 116.8 : 114.5} cy={mood === 'curious' ? 90.2 : 91.5} r={mood === 'angry' ? 3.5 : 4.2} fill="#2A1C1A" />
              <circle cx={mood === 'curious' ? 118.2 : 116.2} cy="89.4" r="1.6" fill="#FFFFFF" />
              <circle cx="112.6" cy="93.2" r="0.8" fill="#FFFFFF" opacity="0.8" />
              <path d="M107.5 88.5 Q115 83.5 122.5 88" fill="none" stroke="#1B1F24" strokeWidth="2.3" strokeLinecap="round" />
            </>
          )}

          {/* Nose */}
          <path d="M99 98 Q97.5 102 100.5 103" fill="none" stroke="#D19A7C" strokeWidth="1.7" strokeLinecap="round" />

          {/* Dynamic Mouth & 5-shape Lip-Sync */}
          {mouthShape === 'open' ? (
            <g>
              <ellipse cx="100" cy="111.5" rx="6.8" ry="5.2" fill="#C94B63" stroke="#1B2A4A" strokeWidth="1.5" />
              <ellipse cx="100" cy="113.5" rx="4.4" ry="2.2" fill="#F08A9B" />
            </g>
          ) : mouthShape === 'o' || (mood === 'curious' && !isSpeaking) ? (
            <ellipse cx="100" cy="111.5" rx={mood === 'curious' && !isSpeaking ? 3.2 : 4.2} ry={mood === 'curious' && !isSpeaking ? 3.2 : 4.5} fill="#C94B63" stroke="#1B2A4A" strokeWidth="1.5" />
          ) : mouthShape === 'wide' || (mood === 'happy' && !isSpeaking) ? (
            <path d="M91.5 109.5 Q100 119 108.5 109.5 Z" fill="#C94B63" stroke="#1B2A4A" strokeWidth="1.5" strokeLinejoin="round" />
          ) : mood === 'angry' ? (
            <path d="M93 114 Q100 108.5 107 114" fill="none" stroke="#A63A4E" strokeWidth="2.5" strokeLinecap="round" />
          ) : mood === 'strict' ? (
            <path d="M93 112.5 Q100 110.5 107 112.8" fill="none" stroke="#A63A4E" strokeWidth="2.4" strokeLinecap="round" />
          ) : (
            <path
              d={mouthShape === 'closed' ? 'M94 111.5 Q100 113 106 111.5' : 'M92.5 110 Q100 116.5 107.5 110'}
              fill="none"
              stroke="#B84B62"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}

          {/* Hair Bangs styled per photo reference */}
          {outfit === 'charcoal-knit' ? (
            // Side-swept soft curtain hair (Foto 2)
            <path
              d="M64 84 C61 52 139 52 136 84 C128 66 108 61 92 65 C84 72 74 79 64 84 Z"
              fill={`url(#shair-${uid})`}
              stroke="#1B1415"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          ) : (
            // Wispy center curtain bangs (Foto 1, 3, 4)
            <path
              d="M64 84 C61 52 139 52 136 84 C132 72 122 63 112 63 C114 73 108 79 104 82 C106 71 101 64 98 61 C95 70 89 77 83 80 C84 71 80 65 76 63 C71 67 66 75 64 84 Z"
              fill={`url(#shair-${uid})`}
              stroke="#1B1415"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          )}
          <path d="M76 60 Q100 52 124 60" fill="none" stroke="#7A5A52" strokeWidth="2.5" opacity="0.52" strokeLinecap="round" />

          {/* Optional Sakura hair clip */}
          {showSakuraPin && (
            <g transform="translate(74, 65) scale(1.05)">
              <circle cx="0" cy="-6" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="5.7" cy="-1.8" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="3.5" cy="4.8" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="-3.5" cy="4.8" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="-5.7" cy="-1.8" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="0" cy="0" r="2.8" fill="#F2A52C" />
            </g>
          )}

          {/* FLOATING MOOD BADGES (outer g translates, inner g animates!) */}
          {mood === 'angry' && (
            <g transform="translate(132, 62)">
              <g className="sensei-anger">
                <path d="M-8 -2 Q-2 -2 -2 -8 M2 -8 Q2 -2 8 -2 M8 2 Q2 2 2 8 M-2 8 Q-2 2 -8 2" fill="none" stroke="#E03E52" strokeWidth="3.2" strokeLinecap="round" />
              </g>
            </g>
          )}

          {mood === 'strict' && (
            <g transform="translate(137, 74)">
              <path d="M0 0 Q6 12 0 16 Q-6 12 0 0 Z" fill="#60B5F5" stroke="#1B2A4A" strokeWidth="1.4" />
            </g>
          )}

          {mood === 'curious' && (
            <g transform="translate(142, 62)">
              <g className="sensei-sparkle">
                <circle cx="0" cy="0" r="12" fill="#2E6FBF" stroke="#FFFFFF" strokeWidth="2" />
                <text x="0" y="5" fontSize="15" fontWeight="800" fill="#FFFFFF" textAnchor="middle">?</text>
              </g>
            </g>
          )}

          {mood === 'teaching' && (
            <g transform="translate(46, 62)">
              <g className="sensei-sparkle">
                <circle cx="0" cy="0" r="11" fill="#F2A52C" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="0" cy="-1.5" r="4.5" fill="#FFFFFF" />
                <rect x="-2.5" y="3" width="5" height="3.2" rx="1" fill="#1B2A4A" />
              </g>
            </g>
          )}

          {mood === 'understanding' && (
            <g transform="translate(142, 62)">
              <g className="sensei-sparkle">
                <path d="M0 4 C-9 -2 -9 -10 -4 -11 C-1 -11 0 -8 0 -7 C0 -8 1 -11 4 -11 C9 -10 9 -2 0 4 Z" fill="#E03E52" stroke="#FFFFFF" strokeWidth="1.5" />
              </g>
            </g>
          )}
        </g>

        {/* FOREGROUND ARTICULATED HANDS & PROPS */}
        {outfit === 'olive-crochet' && (mood === 'greeting' || mood === 'happy') ? (
          // Signature hot-pink smartphone mirror selfie pose (Foto 4!)
          <g transform="translate(132, 114)">
            <g className="sensei-hand-point">
              <rect x="0" y="0" width="26" height="44" rx="6" fill="#F53D96" stroke="#1B2A4A" strokeWidth="1.8" />
              <rect x="3" y="4" width="12" height="12" rx="3" fill="#F9A8D4" stroke="#B62A70" strokeWidth="1" />
              <circle cx="6.5" cy="7.5" r="2.2" fill="#FFFFFF" />
              <circle cx="11.5" cy="12" r="2.2" fill="#FFFFFF" />
              <rect x="-2" y="20" width="16" height="12" rx="5" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="1.6" />
            </g>
          </g>
        ) : (mood === 'greeting' || mood === 'understanding' || mood === 'happy' || mood === 'praising') ? (
          <g transform="translate(30, 128)">
            <g className="sensei-hand-wave">
              <rect x="6" y="2" width="8" height="22" rx="4" transform="rotate(-16 10 14)" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="1.9" />
              <rect x="17" y="0" width="8" height="24" rx="4" transform="rotate(14 21 14)" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="1.9" />
              <rect x="5" y="18" width="24" height="22" rx="10" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="2" />
              <path d="M8 26 Q14 22 22 26" fill="none" stroke="#E3AD8E" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          </g>
        ) : null}

        {mood === 'curious' && (
          <g transform="translate(108, 124)">
            <g className="sensei-hand-point">
              <rect x="0" y="0" width="9" height="18" rx="4.5" transform="rotate(-20 4 9)" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="1.8" />
              <circle cx="9" cy="16" r="8.5" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="1.8" />
            </g>
          </g>
        )}

        {mood === 'teaching' && (
          <g transform="translate(142, 114)">
            <g className="sensei-hand-point">
              <line x1="12" y1="48" x2="30" y2="-4" stroke="#8C5430" strokeWidth="4" strokeLinecap="round" />
              <circle cx="30" cy="-4" r="4.5" fill="#E03E52" stroke="#1B2A4A" strokeWidth="1.4" />
              <circle cx="12" cy="48" r="10" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="2" />
            </g>
          </g>
        )}

        {mood === 'angry' && (
          <g transform="translate(144, 126)">
            <g className="sensei-hand-point">
              <rect x="0" y="6" width="24" height="24" rx="9" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="2.1" />
              <line x1="6" y1="10" x2="6" y2="18" stroke="#1B2A4A" strokeWidth="1.5" />
              <line x1="12" y1="9" x2="12" y2="18" stroke="#1B2A4A" strokeWidth="1.5" />
              <line x1="18" y1="10" x2="18" y2="18" stroke="#1B2A4A" strokeWidth="1.5" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};
