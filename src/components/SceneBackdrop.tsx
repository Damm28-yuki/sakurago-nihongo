import React from 'react';
import { SceneType } from '../types/learning';

interface SceneBackdropProps {
  sceneType: SceneType;
  className?: string;
}

export const SceneBackdrop: React.FC<SceneBackdropProps> = ({ sceneType, className = '' }) => {
  return (
    <svg viewBox="0 0 400 220" className={`w-full h-full object-cover ${className}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sky-${sceneType}`} x1="0" y1="0" x2="0" y2="1">
          {sceneType === 'konbini' || sceneType === 'restoran' ? (
            <>
              <stop offset="0%" stopColor="#2A3256" />
              <stop offset="100%" stopColor="#4A4E7A" />
            </>
          ) : sceneType === 'pasar' ? (
            <>
              <stop offset="0%" stopColor="#F5A864" />
              <stop offset="100%" stopColor="#FDE2B8" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#8FD0F8" />
              <stop offset="65%" stopColor="#D8F0FF" />
              <stop offset="100%" stopColor="#FFF5E8" />
            </>
          )}
        </linearGradient>
      </defs>

      <rect width="400" height="220" fill={`url(#sky-${sceneType})`} />

      {sceneType === 'sekolah' && (
        <g>
          {/* Clouds */}
          <g className="animate-cloud" fill="#FFFFFF" opacity="0.88">
            <ellipse cx="75" cy="40" rx="28" ry="12" />
            <ellipse cx="98" cy="36" rx="22" ry="11" />
            <ellipse cx="315" cy="48" rx="30" ry="11" />
          </g>
          {/* School building */}
          <rect x="60" y="74" width="280" height="106" fill="#FBF5E9" stroke="#D9CBB8" strokeWidth="2" />
          <rect x="56" y="66" width="288" height="12" fill="#465C88" />
          {/* Clock */}
          <circle cx="200" cy="96" r="13" fill="#FFFFFF" stroke="#465C88" strokeWidth="2.5" />
          <line x1="200" y1="96" x2="200" y2="88" stroke="#1B2A4A" strokeWidth="2" strokeLinecap="round" />
          <line x1="200" y1="96" x2="207" y2="99" stroke="#E03E52" strokeWidth="2" strokeLinecap="round" />
          {/* Windows */}
          {[80, 118, 156, 224, 262, 300].map((x) => (
            <rect key={x} x={x} y="118" width="26" height="24" rx="2" fill="#A9DCF8" stroke="#FFFFFF" strokeWidth="2" />
          ))}
          <rect x="176" y="148" width="48" height="32" fill="#8C6239" />
          {/* Ground */}
          <rect x="0" y="178" width="400" height="42" fill="#E6DFD3" />
          {/* Sakura trees */}
          <rect x="24" y="110" width="12" height="72" fill="#6D4C3D" />
          <circle cx="28" cy="92" r="34" fill="#F9B8C6" />
          <circle cx="52" cy="102" r="24" fill="#FCD2DC" />
          <rect x="366" y="114" width="12" height="68" fill="#6D4C3D" />
          <circle cx="372" cy="94" r="32" fill="#F9B8C6" />
          {/* Drifting sakura petals */}
          {[35, 110, 190, 270, 340].map((x, i) => (
            <ellipse
              key={x}
              cx={x}
              cy={15}
              rx="4"
              ry="2.5"
              fill="#F78FA6"
              className="animate-sakura"
              style={{ animationDelay: `${i * 1.1}s` }}
            />
          ))}
        </g>
      )}

      {sceneType === 'rumah' && (
        <g>
          {/* Warm interior wall */}
          <rect width="400" height="162" fill="#F8EEDC" />
          {/* Shoji window */}
          <rect x="255" y="28" width="115" height="92" fill="#FFFDF6" stroke="#8C6239" strokeWidth="5" />
          <rect x="260" y="33" width="105" height="82" fill="#DDF1FF" />
          <circle cx="332" cy="58" r="14" fill="#FCD34D" />
          <line x1="292" y1="28" x2="292" y2="120" stroke="#8C6239" strokeWidth="3" />
          <line x1="330" y1="28" x2="330" y2="120" stroke="#8C6239" strokeWidth="3" />
          <line x1="255" y1="74" x2="370" y2="74" stroke="#8C6239" strokeWidth="3" />
          {/* Wall scroll */}
          <rect x="44" y="28" width="52" height="84" fill="#FFFFFF" stroke="#28966A" strokeWidth="4" />
          <text x="70" y="76" fontSize="26" fontWeight="700" textAnchor="middle" fill="#1B2A4A">和</text>
          {/* Tatami floor */}
          <rect x="0" y="160" width="400" height="60" fill="#D8C894" />
          <line x1="0" y1="160" x2="400" y2="160" stroke="#6B5A34" strokeWidth="4" />
          <line x1="133" y1="160" x2="100" y2="220" stroke="#5A6C42" strokeWidth="3" />
          <line x1="266" y1="160" x2="300" y2="220" stroke="#5A6C42" strokeWidth="3" />
          {/* Chabudai table + steaming tea */}
          <rect x="135" y="146" width="130" height="10" rx="3" fill="#8C5430" />
          <rect x="150" y="156" width="8" height="20" fill="#6B3D22" />
          <rect x="242" y="156" width="8" height="20" fill="#6B3D22" />
          <rect x="182" y="135" width="18" height="11" rx="2" fill="#FFFFFF" stroke="#28966A" strokeWidth="1.5" />
          <path d="M188 130 Q186 122 190 116" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" className="animate-steam" />
          <path d="M195 130 Q197 122 193 115" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" className="animate-steam" style={{ animationDelay: '0.8s' }} />
        </g>
      )}

      {sceneType === 'jalan' && (
        <g>
          {/* Tokyo buildings */}
          <rect x="20" y="54" width="66" height="112" fill="#E3D7C8" />
          <rect x="92" y="34" width="76" height="132" fill="#C9D8EB" />
          <rect x="180" y="64" width="84" height="102" fill="#F2DDD0" />
          <rect x="274" y="42" width="104" height="124" fill="#D4DFE9" />
          {/* Distant Mt Fuji */}
          <path d="M125 166 L205 90 L285 166 Z" fill="#6B8BB8" opacity="0.25" />
          {/* Vending machine */}
          <rect x="330" y="106" width="44" height="60" rx="3" fill="#E03E52" stroke="#1B2A4A" strokeWidth="1.5" />
          <rect x="335" y="112" width="34" height="26" fill="#FFFFFF" />
          <circle cx="342" cy="120" r="3" fill="#2E6FBF" />
          <circle cx="352" cy="120" r="3" fill="#28966A" />
          <circle cx="362" cy="120" r="3" fill="#F2A52C" />
          <rect x="336" y="148" width="32" height="10" rx="2" fill="#1B2A4A" />
          {/* Street & crosswalk */}
          <rect x="0" y="164" width="400" height="56" fill="#646C7A" />
          <rect x="0" y="162" width="400" height="8" fill="#DCD4C6" />
          {[35, 95, 155, 215, 275, 335].map((x) => (
            <rect key={x} x={x} y="182" width="38" height="12" rx="1" fill="#FFFFFF" opacity="0.92" />
          ))}
          {/* Clouds */}
          <ellipse cx="90" cy="24" rx="26" ry="9" fill="#FFFFFF" className="animate-cloud" />
        </g>
      )}

      {sceneType === 'konbini' && (
        <g>
          {/* Night sky stars */}
          {[30, 82, 160, 230, 310, 370].map((x, i) => (
            <circle key={x} cx={x} cy={22 + (i % 3) * 14} r="1.8" fill="#FFF7D6" opacity="0.85" />
          ))}
          {/* Glowing Konbini Storefront */}
          <rect x="36" y="56" width="328" height="118" rx="4" fill="#FFFDF6" stroke="#1B2A4A" strokeWidth="2" />
          {/* Iconic 3-stripe fascia */}
          <rect x="34" y="48" width="332" height="12" fill="#28966A" />
          <rect x="34" y="60" width="332" height="8" fill="#F2A52C" />
          <rect x="34" y="68" width="332" height="8" fill="#E03E52" />
          <rect x="135" y="45" width="130" height="28" rx="4" fill="#FFFFFF" stroke="#28966A" strokeWidth="2" />
          <text x="200" y="64" fontSize="13" fontWeight="800" textAnchor="middle" fill="#1B2A4A">コンビニ 24H</text>
          {/* Bright interior glass */}
          <rect x="52" y="88" width="110" height="74" fill="#FFF4C8" stroke="#D5C8B0" strokeWidth="2" />
          <rect x="172" y="96" width="56" height="78" fill="#E6F5FF" stroke="#B6C7D6" strokeWidth="2" />
          <rect x="238" y="88" width="110" height="74" fill="#FFF4C8" stroke="#D5C8B0" strokeWidth="2" />
          {/* Bento shelf hints */}
          <rect x="64" y="128" width="84" height="6" fill="#E03E52" opacity="0.45" />
          <rect x="250" y="128" width="84" height="6" fill="#28966A" opacity="0.45" />
          {/* Sidewalk */}
          <rect x="0" y="174" width="400" height="46" fill="#9DA3B4" />
        </g>
      )}

      {sceneType === 'stasiun' && (
        <g>
          {/* Station roof */}
          <rect x="0" y="26" width="400" height="26" fill="#1B2A4A" />
          <rect x="0" y="52" width="400" height="6" fill="#28966A" />
          {/* Signboard */}
          <rect x="120" y="68" width="160" height="38" rx="6" fill="#FFFFFF" stroke="#28966A" strokeWidth="3.5" />
          <rect x="122" y="84" width="156" height="6" fill="#28966A" />
          <text x="200" y="81" fontSize="14" fontWeight="800" textAnchor="middle" fill="#1B2A4A">渋谷 · SHIBUYA</text>
          <text x="200" y="100" fontSize="9" fontWeight="700" textAnchor="middle" fill="#5A6478">3番線 · Platform 3</text>
          {/* Tracks & arriving train */}
          <rect x="0" y="138" width="400" height="32" fill="#96A0B0" />
          <g className="animate-train-scroll">
            {[0, 140, 280, 420].map((tx) => (
              <g key={tx} transform={`translate(${tx}, 116)`}>
                <rect x="0" y="0" width="130" height="44" rx="5" fill="#E9EDF2" stroke="#5A6478" strokeWidth="1.5" />
                <rect x="0" y="26" width="130" height="7" fill="#28966A" />
                <rect x="12" y="8" width="26" height="14" rx="2" fill="#8FD0F8" />
                <rect x="48" y="8" width="32" height="14" rx="2" fill="#8FD0F8" />
                <rect x="90" y="8" width="28" height="14" rx="2" fill="#8FD0F8" />
              </g>
            ))}
          </g>
          {/* Platform & yellow tactile strip */}
          <rect x="0" y="164" width="400" height="56" fill="#E5DEC9" />
          <rect x="0" y="168" width="400" height="7" fill="#F2B705" />
        </g>
      )}

      {sceneType === 'kereta' && (
        <g>
          {/* Train interior wall */}
          <rect width="400" height="220" fill="#F3EFE6" />
          {/* Big windows showing scrolling city */}
          {[22, 142, 262].map((wx) => (
            <g key={wx}>
              <rect x={wx} y="42" width="108" height="78" rx="8" fill="#8FD0F8" stroke="#6B7487" strokeWidth="3" />
              <clipPath id={`win-${wx}`}>
                <rect x={wx + 2} y="44" width="104" height="74" rx="6" />
              </clipPath>
              <g clipPath={`url(#win-${wx})`}>
                <g className="animate-train-scroll">
                  {[0, 60, 120, 180, 240, 300, 360].map((bx, i) => (
                    <rect
                      key={bx}
                      x={wx + bx}
                      y={66 + (i % 3) * 10}
                      width="38"
                      height="60"
                      fill={i % 2 === 0 ? '#7CA3C8' : '#96B5D2'}
                    />
                  ))}
                </g>
              </g>
            </g>
          ))}
          {/* Hanging straps */}
          <line x1="0" y1="22" x2="400" y2="22" stroke="#9AA3B2" strokeWidth="3.5" />
          {[55, 115, 175, 235, 295, 355].map((sx) => (
            <g key={sx}>
              <line x1={sx} y1="22" x2={sx} y2="42" stroke="#9AA3B2" strokeWidth="2" />
              <circle cx={sx} cy="48" r="6" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>
          ))}
          {/* Priority green bench */}
          <rect x="0" y="138" width="400" height="32" fill="#28966A" />
          <rect x="0" y="168" width="400" height="52" fill="#C9C2B6" />
        </g>
      )}

      {sceneType === 'halte-bus' && (
        <g>
          <ellipse cx="100" cy="36" rx="34" ry="12" fill="#FFFFFF" className="animate-cloud" />
          {/* Background houses */}
          <rect x="20" y="96" width="84" height="68" fill="#EFE4D6" />
          <path d="M12 98 L62 66 L112 98 Z" fill="#6F8FAF" />
          <rect x="280" y="92" width="96" height="72" fill="#E8DDD2" />
          {/* Bus stop shelter */}
          <rect x="135" y="76" width="128" height="10" rx="3" fill="#2E6FBF" />
          <rect x="145" y="86" width="6" height="78" fill="#465C88" />
          <rect x="247" y="86" width="6" height="78" fill="#465C88" />
          {/* Classic round Japanese bus stop sign */}
          <rect x="86" y="102" width="5" height="62" fill="#1B2A4A" />
          <circle cx="88.5" cy="96" r="18" fill="#FFFFFF" stroke="#E03E52" strokeWidth="3.5" />
          <text x="88.5" y="100" fontSize="11" fontWeight="800" textAnchor="middle" fill="#1B2A4A">バス</text>
          {/* Road */}
          <rect x="0" y="164" width="400" height="56" fill="#646C7A" />
          <rect x="0" y="190" width="400" height="3" fill="#FFFFFF" strokeDasharray="16 14" opacity="0.7" />
          {/* Animated approaching bus */}
          <g className="animate-bus-drive" transform="translate(-80, 122)">
            <rect x="0" y="0" width="108" height="48" rx="8" fill="#F2A52C" stroke="#1B2A4A" strokeWidth="1.5" />
            <rect x="0" y="28" width="108" height="10" fill="#2E6FBF" />
            <rect x="12" y="8" width="22" height="16" rx="2" fill="#D8F0FF" />
            <rect x="42" y="8" width="22" height="16" rx="2" fill="#D8F0FF" />
            <rect x="72" y="8" width="28" height="16" rx="2" fill="#D8F0FF" />
            <circle cx="24" cy="48" r="8" fill="#1B2A4A" />
            <circle cx="84" cy="48" r="8" fill="#1B2A4A" />
          </g>
        </g>
      )}

      {sceneType === 'pasar' && (
        <g>
          {/* Warm Shotengai lantern arcade */}
          <rect x="0" y="0" width="400" height="34" fill="#8A3324" />
          {[42, 106, 170, 234, 298, 362].map((lx) => (
            <g key={lx}>
              <line x1={lx} y1="34" x2={lx} y2="48" stroke="#1B2A4A" strokeWidth="2" />
              <ellipse cx={lx} cy="62" rx="14" ry="18" fill="#E03E52" stroke="#1B2A4A" strokeWidth="1.5" />
              <line x1={lx - 13} y1="62" x2={lx + 13} y2="62" stroke="#F2A52C" strokeWidth="1.5" />
            </g>
          ))}
          {/* Market stall awning */}
          <path d="M20 96 L380 96 L392 122 L8 122 Z" fill="#28966A" />
          {[40, 100, 160, 220, 280, 340].map((ax) => (
            <rect key={ax} x={ax} y="96" width="28" height="26" fill="#FFFFFF" opacity="0.25" />
          ))}
          {/* Fruit crates */}
          <rect x="44" y="138" width="312" height="36" fill="#B57B48" stroke="#6D4C3D" strokeWidth="2" />
          {[68, 92, 116, 140].map((fx) => (
            <circle key={fx} cx={fx} cy="136" r="10" fill="#E03E52" />
          ))}
          {[190, 214, 238].map((fx) => (
            <circle key={fx} cx={fx} cy="136" r="10" fill="#F2A52C" />
          ))}
          {[282, 306, 330].map((fx) => (
            <circle key={fx} cx={fx} cy="136" r="10" fill="#28966A" />
          ))}
          <rect x="0" y="174" width="400" height="46" fill="#DCCBB2" />
        </g>
      )}

      {sceneType === 'bandara' && (
        <g>
          {/* Terminal glass wall */}
          <rect x="0" y="0" width="400" height="162" fill="#BCE1FB" />
          {/* Flying airplane */}
          <g transform="translate(260, 48)" className="animate-cloud">
            <path d="M0 10 L42 6 L56 12 L42 16 L0 14 Z" fill="#FFFFFF" stroke="#2E6FBF" strokeWidth="1" />
            <path d="M20 8 L32 -4 L38 -4 L30 8 Z" fill="#E03E52" />
            <path d="M20 14 L30 24 L36 24 L28 14 Z" fill="#E03E52" />
          </g>
          {/* Glass mullions */}
          {[80, 160, 240, 320].map((mx) => (
            <line key={mx} x1={mx} y1="0" x2={mx} y2="162" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.7" />
          ))}
          {/* Departure board */}
          <rect x="115" y="20" width="170" height="52" rx="6" fill="#1B2A4A" />
          <text x="200" y="41" fontSize="11" fontWeight="800" textAnchor="middle" fill="#F2A52C">出発 · DEPARTURES</text>
          <text x="200" y="59" fontSize="10" fontWeight="600" textAnchor="middle" fill="#FFFFFF">GATE 12 · 14:30 · HND → CGK</text>
          {/* Check-in counter */}
          <rect x="0" y="138" width="400" height="32" fill="#2E6FBF" />
          <rect x="0" y="168" width="400" height="52" fill="#ECEEF2" />
        </g>
      )}

      {sceneType === 'restoran' && (
        <g>
          {/* Cozy ramen shop wall */}
          <rect width="400" height="160" fill="#3B2922" />
          {/* Noren curtains */}
          {[28, 118, 208, 298].map((nx, i) => (
            <g key={nx}>
              <rect x={nx} y="16" width="76" height="56" rx="2" fill="#E03E52" />
              <text x={nx + 38} y="52" fontSize="22" fontWeight="800" textAnchor="middle" fill="#FFFDF8">
                {['ら', 'ー', 'め', 'ん'][i]}
              </text>
            </g>
          ))}
          {/* Hanging warm lights */}
          {[100, 300].map((lx) => (
            <g key={lx}>
              <line x1={lx} y1="0" x2={lx} y2="96" stroke="#1B2A4A" strokeWidth="2" />
              <circle cx={lx} cy="100" r="14" fill="#FCD34D" opacity="0.35" />
              <circle cx={lx} cy="100" r="7" fill="#FFF5C2" />
            </g>
          ))}
          {/* Wooden counter */}
          <rect x="0" y="148" width="400" height="72" fill="#B67C46" />
          <rect x="0" y="144" width="400" height="10" fill="#8C5430" />
          {/* Steaming ramen bowl */}
          <path d="M174 134 Q200 162 226 134 Z" fill="#FFFFFF" stroke="#E03E52" strokeWidth="2.5" />
          <rect x="176" y="128" width="48" height="6" rx="3" fill="#F2A52C" />
          <path d="M190 122 Q188 112 192 104" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" className="animate-steam" />
          <path d="M206 122 Q208 112 204 104" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" className="animate-steam" style={{ animationDelay: '0.7s' }} />
        </g>
      )}
    </svg>
  );
};
