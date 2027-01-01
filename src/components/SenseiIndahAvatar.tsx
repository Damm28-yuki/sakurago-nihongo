import React, { useEffect, useState } from 'react';
import { SenseiMood } from '../types/learning';

interface SenseiIndahAvatarProps {
  mood?: SenseiMood;
  isSpeaking?: boolean;
  accessory?: 'antlers' | 'sakura';
  size?: number;
  className?: string;
}

type MouthShape = 'closed' | 'smile' | 'o' | 'open' | 'wide';

/**
 * Fluid Live2D-style animated avatar faithfully modeled after Sensei Indah's photo:
 * - Warm Indonesian smiling teacher
 * - Straight shoulder-length dark hair with wispy curtain bangs & chestnut tips
 * - Signature playful brown felt reindeer antler headband with candy-cane hearts (or optional Sakura pin)
 * - White open-collar shirt over dark striped inner tee + black earphone cable
 * - Multi-layered organic motion (breathing, delayed hair sway, head tilt/nod/shake,
 *   natural random blinking, 5-shape lip-sync, waving peace sign hand, pointer & anger steam!)
 */
export const SenseiIndahAvatar: React.FC<SenseiIndahAvatarProps> = ({
  mood = 'greeting',
  isSpeaking = false,
  accessory = 'antlers',
  size = 176,
  className = '',
}) => {
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthShape, setMouthShape] = useState<MouthShape>('smile');

  // Natural randomized eye blinking (with occasional double blink)
  useEffect(() => {
    let timer: number;
    const scheduleBlink = () => {
      const wait = 2600 + Math.random() * 2800;
      timer = window.setTimeout(() => {
        setIsBlinking(true);
        window.setTimeout(() => {
          setIsBlinking(false);
          if (Math.random() < 0.22) {
            window.setTimeout(() => {
              setIsBlinking(true);
              window.setTimeout(() => {
                setIsBlinking(false);
                scheduleBlink();
              }, 115);
            }, 130);
          } else {
            scheduleBlink();
          }
        }, 125);
      }, wait);
    };
    scheduleBlink();
    return () => window.clearTimeout(timer);
  }, []);

  // Organic multi-shape lip-sync while speaking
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

  const headClass =
    mood === 'angry'
      ? 'sensei-head-angry'
      : mood === 'teaching' || mood === 'praising'
      ? 'sensei-head-teaching'
      : 'sensei-head-idle';

  const bgGradient =
    mood === 'angry'
      ? ['#FFE4E6', '#FECDD3']
      : mood === 'strict'
      ? ['#FEF3C7', '#FDE68A']
      : mood === 'praising'
      ? ['#ECFDF5', '#D1FAE5']
      : mood === 'understanding'
      ? ['#EFF6FF', '#DBEAFE']
      : ['#FFF5F7', '#FCE7EA'];

  const gradId = `sensei-bg-${mood}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={`select-none overflow-visible ${className}`}
      aria-label="Animasi Sensei Indah"
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor={bgGradient[0]} />
          <stop offset="100%" stopColor={bgGradient[1]} />
        </radialGradient>
        <linearGradient id="sensei-hair-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E1718" />
          <stop offset="68%" stopColor="#2B2021" />
          <stop offset="100%" stopColor="#5E3A2F" />
        </linearGradient>
        <linearGradient id="sensei-skin-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE0CC" />
          <stop offset="100%" stopColor="#F4C9AD" />
        </linearGradient>
        <clipPath id="sensei-circle-clip">
          <circle cx="100" cy="100" r="94" />
        </clipPath>
      </defs>

      {/* Soft Aura Circle */}
      <circle cx="100" cy="100" r="95" fill={`url(#${gradId})`} stroke="#FFFFFF" strokeWidth="4" />
      <circle
        cx="100"
        cy="100"
        r="95"
        fill="none"
        stroke={mood === 'angry' ? '#E03E52' : mood === 'praising' ? '#28966A' : '#E7DFD3'}
        strokeWidth="2"
      />

      <g clipPath="url(#sensei-circle-clip)">
        {/* Decorative sparkles / angry steam behind head */}
        {(mood === 'greeting' || mood === 'praising') && (
          <g fill="#F2A52C">
            <path d="M28 56 L31 47 L34 56 L43 59 L34 62 L31 71 L28 62 L19 59 Z" className="sensei-sparkle" />
            <path d="M168 48 L170 41 L172 48 L179 50 L172 52 L170 59 L168 52 L161 50 Z" className="sensei-sparkle" style={{ animationDelay: '0.6s' }} />
            <circle cx="164" cy="128" r="4" fill="#F48AA0" className="sensei-sparkle" style={{ animationDelay: '1s' }} />
            <circle cx="32" cy="124" r="3.5" fill="#F48AA0" className="sensei-sparkle" style={{ animationDelay: '0.3s' }} />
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

        {/* TORSO (Breathing layer) */}
        <g className="sensei-torso">
          {/* Shoulders - White open-collar shirt */}
          <path
            d="M42 204 C44 158 64 142 84 139 L116 139 C136 142 156 158 158 204 Z"
            fill="#FFFFFF"
            stroke="#1B2A4A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Striped inner top (matching Sensei Indah's photo!) */}
          <path d="M77 140 L123 140 L118 204 L82 204 Z" fill="#1F2430" />
          <g>
            <rect x="78" y="150" width="44" height="4.5" fill="#FFFFFF" opacity="0.92" />
            <rect x="79" y="158" width="42" height="3.5" fill="#E0523B" />
            <rect x="79" y="167" width="42" height="4" fill="#F2C894" />
            <rect x="80" y="176" width="40" height="4.5" fill="#FFFFFF" opacity="0.9" />
            <rect x="81" y="185" width="38" height="3.5" fill="#2E6FBF" />
            <rect x="82" y="194" width="36" height="4" fill="#FFFFFF" opacity="0.88" />
          </g>
          {/* Open white shirt lapels */}
          <path
            d="M84 139 L70 156 L82 204 L52 204 C54 166 64 146 84 139 Z"
            fill="#FFFFFF"
            stroke="#1B2A4A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M116 139 L130 156 L118 204 L148 204 C146 166 136 146 116 139 Z"
            fill="#FFFFFF"
            stroke="#1B2A4A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Collar folds */}
          <path d="M84 139 L73 148 L81 160 L89 144 Z" fill="#F7F5F2" stroke="#1B2A4A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M116 139 L127 148 L119 160 L111 144 Z" fill="#F7F5F2" stroke="#1B2A4A" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Neck */}
          <rect x="89" y="114" width="22" height="32" rx="8" fill="url(#sensei-skin-grad)" stroke="#1B2A4A" strokeWidth="2.1" />
          <path d="M89 124 Q100 132 111 124 L111 118 L89 118 Z" fill="#E3AD8E" opacity="0.55" />
          {/* Subtle black earphone wire from left ear down shoulder */}
          <path
            d="M129 94 Q134 118 119 142 Q111 160 110 198"
            fill="none"
            stroke="#1B1F24"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect x="108" y="160" width="4.5" height="10" rx="2" fill="#1B1F24" />
        </g>

        {/* HEAD GROUP (organic tilt / nod / shake around neck pivot) */}
        <g className={headClass}>
          {/* Back hair swaying independently */}
          <g className="sensei-hair-back">
            <path
              d="M55 82 C51 114 48 134 56 154 C66 156 76 152 80 144 L120 144 C124 152 134 156 144 154 C152 134 149 114 145 82 Z"
              fill="url(#sensei-hair-grad)"
              stroke="#1B1415"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Warm chestnut inner highlights */}
            <path d="M60 118 Q58 138 62 150" fill="none" stroke="#6E4434" strokeWidth="2.5" opacity="0.65" />
            <path d="M140 118 Q142 138 138 150" fill="none" stroke="#6E4434" strokeWidth="2.5" opacity="0.65" />
          </g>

          {/* SIGNATURE ACCESSORY: Reindeer Antler Headband (from Sensei Indah's photo!) */}
          {accessory === 'antlers' && (
            <g className="sensei-antlers">
              {/* Headband arc */}
              <path
                d="M66 64 Q100 40 134 64"
                fill="none"
                stroke="#F3E6D3"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M66 64 Q100 40 134 64"
                fill="none"
                stroke="#B58E65"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Side felt ears */}
              <path d="M65 62 L51 64 L57 73 L68 69 Z" fill="#B56E2E" stroke="#6B3E17" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M135 62 L149 64 L143 73 L132 69 Z" fill="#B56E2E" stroke="#6B3E17" strokeWidth="1.6" strokeLinejoin="round" />
              {/* Left antler */}
              <path
                d="M84 52 L73 25 C71 20 77 18 80 23 L84 31 L86 21 C88 16 94 18 93 25 L90 48 Z"
                fill="#A8652B"
                stroke="#633814"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M78 38 L66 32 C62 30 64 24 70 26 L79 31"
                fill="#A8652B"
                stroke="#633814"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Candy-cane heart on left antler */}
              <path
                d="M82 37 C79 33 74 37 78 41 L82 44 L86 41 C90 37 85 33 82 37 Z"
                fill="#FFFFFF"
                stroke="#E03E52"
                strokeWidth="2.1"
              />
              {/* Right antler */}
              <path
                d="M116 52 L127 25 C129 20 123 18 120 23 L116 31 L114 21 C112 16 106 18 107 25 L110 48 Z"
                fill="#A8652B"
                stroke="#633814"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M122 38 L134 32 C138 30 136 24 130 26 L121 31"
                fill="#A8652B"
                stroke="#633814"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Candy-cane heart on right antler */}
              <path
                d="M118 37 C115 33 110 37 114 41 L118 44 L122 41 C126 37 121 33 118 37 Z"
                fill="#FFFFFF"
                stroke="#E03E52"
                strokeWidth="2.1"
              />
            </g>
          )}

          {/* Ears + small black earbud in left ear */}
          <ellipse cx="69" cy="94" rx="5.5" ry="8" fill="#F4C9AD" stroke="#1B2A4A" strokeWidth="1.8" />
          <ellipse cx="131" cy="94" rx="5.5" ry="8" fill="#F4C9AD" stroke="#1B2A4A" strokeWidth="1.8" />
          <circle cx="130" cy="95" r="3.4" fill="#1B1F24" />

          {/* Face shape */}
          <path
            d="M69 82 C69 54 131 54 131 82 C131 108 119 125 100 126 C81 125 69 108 69 82 Z"
            fill="url(#sensei-skin-grad)"
            stroke="#1B2A4A"
            strokeWidth="2.3"
          />

          {/* Soft rosy cheeks (stronger when praising or angry) */}
          <ellipse
            cx="79"
            cy="101"
            rx={mood === 'angry' ? 9 : 7.5}
            ry={mood === 'angry' ? 4.8 : 4}
            fill={mood === 'angry' ? '#E03E52' : '#F497A6'}
            opacity={mood === 'angry' ? 0.55 : 0.48}
          />
          <ellipse
            cx="121"
            cy="101"
            rx={mood === 'angry' ? 9 : 7.5}
            ry={mood === 'angry' ? 4.8 : 4}
            fill={mood === 'angry' ? '#E03E52' : '#F497A6'}
            opacity={mood === 'angry' ? 0.55 : 0.48}
          />

          {/* Eyebrows (expressive per mood) */}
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
          ) : mood === 'praising' ? (
            <>
              <path d="M78 80 Q85 75 92 79" fill="none" stroke="#221919" strokeWidth="2.3" strokeLinecap="round" />
              <path d="M108 79 Q115 75 122 80" fill="none" stroke="#221919" strokeWidth="2.3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M78 81 Q85 78 92 81" fill="none" stroke="#221919" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M108 81 Q115 78 122 81" fill="none" stroke="#221919" strokeWidth="2.2" strokeLinecap="round" />
            </>
          )}

          {/* Eyes (random blinking + mood expressions) */}
          {isBlinking || mood === 'praising' ? (
            <>
              <path
                d={mood === 'praising' ? 'M78 93 Q85 85 92 93' : 'M78 92 Q85 95 92 92'}
                fill="none"
                stroke="#1B1F24"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d={mood === 'praising' ? 'M108 93 Q115 85 122 93' : 'M108 92 Q115 95 122 92'}
                fill="none"
                stroke="#1B1F24"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              {/* Left Eye */}
              <ellipse cx="85" cy="91" rx="6.2" ry={mood === 'angry' ? 4.6 : 5.4} fill="#FFFFFF" stroke="#1B1F24" strokeWidth="1.6" />
              <circle cx="85.5" cy="91.5" r={mood === 'angry' ? 3.5 : 4.2} fill="#2A1C1A" />
              <circle cx="87.2" cy="89.5" r="1.6" fill="#FFFFFF" />
              <circle cx="83.6" cy="93.2" r="0.8" fill="#FFFFFF" opacity="0.8" />
              <path d="M77.5 88 Q85 83.5 92.5 88.5" fill="none" stroke="#1B1F24" strokeWidth="2.3" strokeLinecap="round" />
              {/* Right Eye */}
              <ellipse cx="115" cy="91" rx="6.2" ry={mood === 'angry' ? 4.6 : 5.4} fill="#FFFFFF" stroke="#1B1F24" strokeWidth="1.6" />
              <circle cx="114.5" cy="91.5" r={mood === 'angry' ? 3.5 : 4.2} fill="#2A1C1A" />
              <circle cx="116.2" cy="89.5" r="1.6" fill="#FFFFFF" />
              <circle cx="112.6" cy="93.2" r="0.8" fill="#FFFFFF" opacity="0.8" />
              <path d="M107.5 88.5 Q115 83.5 122.5 88" fill="none" stroke="#1B1F24" strokeWidth="2.3" strokeLinecap="round" />
            </>
          )}

          {/* Soft nose */}
          <path d="M99 98 Q97.5 102 100.5 103" fill="none" stroke="#D19A7C" strokeWidth="1.7" strokeLinecap="round" />

          {/* Dynamic 5-Shape Lip-Sync Mouth */}
          {mouthShape === 'open' ? (
            <g>
              <ellipse cx="100" cy="111.5" rx="6.8" ry="5.2" fill="#C94B63" stroke="#1B2A4A" strokeWidth="1.5" />
              <ellipse cx="100" cy="113.5" rx="4.4" ry="2.2" fill="#F08A9B" />
            </g>
          ) : mouthShape === 'o' ? (
            <ellipse cx="100" cy="111.5" rx="4.2" ry="4.5" fill="#C94B63" stroke="#1B2A4A" strokeWidth="1.5" />
          ) : mouthShape === 'wide' ? (
            <path d="M91.5 109.5 Q100 119 108.5 109.5 Z" fill="#C94B63" stroke="#1B2A4A" strokeWidth="1.5" strokeLinejoin="round" />
          ) : mood === 'angry' ? (
            <path d="M93 114 Q100 108.5 107 114" fill="none" stroke="#A63A4E" strokeWidth="2.5" strokeLinecap="round" />
          ) : mood === 'strict' ? (
            <path d="M93.5 112.5 Q100 111 106.5 112.5" fill="none" stroke="#A63A4E" strokeWidth="2.3" strokeLinecap="round" />
          ) : (
            <path
              d={mouthShape === 'closed' ? 'M94 111.5 Q100 113 106 111.5' : 'M92.5 110 Q100 116.5 107.5 110'}
              fill="none"
              stroke="#B84B62"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}

          {/* Wispy Curtain Bangs & Side Hair Framing Face */}
          <path
            d="M64 84 C61 52 139 52 136 84 C132 72 122 63 112 63 C114 73 108 79 104 82 C106 71 101 64 98 61 C95 70 89 77 83 80 C84 71 80 65 76 63 C71 67 66 75 64 84 Z"
            fill="url(#sensei-hair-grad)"
            stroke="#1B1415"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Glossy hair sheen */}
          <path d="M76 60 Q100 52 124 60" fill="none" stroke="#7A5A52" strokeWidth="2.5" opacity="0.55" strokeLinecap="round" />

          {/* Optional Sakura hair clip when antlers toggled off */}
          {accessory === 'sakura' && (
            <g transform="translate(74, 65) scale(1.05)">
              <circle cx="0" cy="-6" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="5.7" cy="-1.8" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="3.5" cy="4.8" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="-3.5" cy="4.8" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="-5.7" cy="-1.8" r="4.5" fill="#F9A8B8" stroke="#E03E52" strokeWidth="1" />
              <circle cx="0" cy="0" r="2.8" fill="#F2A52C" />
            </g>
          )}

          {/* Anger vein mark (💢) when angry */}
          {mood === 'angry' && (
            <g transform="translate(130, 62)">
              <g className="sensei-anger">
                <path d="M-8 -2 Q-2 -2 -2 -8 M2 -8 Q2 -2 8 -2 M8 2 Q2 2 2 8 M-2 8 Q-2 2 -8 2" fill="none" stroke="#E03E52" strokeWidth="3.2" strokeLinecap="round" />
              </g>
            </g>
          )}

          {/* Sweatdrop when strict */}
          {mood === 'strict' && (
            <path
              d="M136 74 Q142 86 136 90 Q130 86 136 74 Z"
              fill="#60B5F5"
              stroke="#1B2A4A"
              strokeWidth="1.4"
            />
          )}
        </g>

        {/* FOREGROUND ARTICULATED HANDS PER MOOD (outer g handles translate so CSS transform never overrides it!) */}
        {(mood === 'greeting' || mood === 'understanding') && (
          <g transform="translate(30, 128)">
            <g className="sensei-hand-wave">
              {/* Cheerful peace-sign / waving hand echoing Sensei Indah's photo! */}
              <rect x="6" y="2" width="8" height="22" rx="4" transform="rotate(-16 10 14)" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="1.9" />
              <rect x="17" y="0" width="8" height="24" rx="4" transform="rotate(14 21 14)" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="1.9" />
              <rect x="5" y="18" width="24" height="22" rx="10" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="2" />
              <path d="M8 26 Q14 22 22 26" fill="none" stroke="#E3AD8E" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          </g>
        )}

        {mood === 'teaching' && (
          <g transform="translate(142, 114)">
            <g className="sensei-hand-point">
              {/* Teacher pointer stick */}
              <line x1="12" y1="48" x2="30" y2="-4" stroke="#8C5430" strokeWidth="4" strokeLinecap="round" />
              <circle cx="30" cy="-4" r="4.5" fill="#E03E52" stroke="#1B2A4A" strokeWidth="1.4" />
              <circle cx="12" cy="48" r="10" fill="#FCE0CC" stroke="#1B2A4A" strokeWidth="2" />
            </g>
          </g>
        )}

        {mood === 'angry' && (
          <g transform="translate(144, 126)">
            <g className="sensei-hand-point">
              {/* Stern raised fist */}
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
