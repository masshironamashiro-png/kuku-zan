import React from 'react';

interface YokaiArtProps {
  variant: string;
  sizeClass?: string;
  enraged?: boolean;
}

export const YokaiArt: React.FC<YokaiArtProps> = ({ variant, sizeClass = 'w-20 h-20', enraged = false }) => {
  const enragedGlow = enraged ? 'drop-shadow-[0_0_22px_rgba(255,45,45,0.95)]' : '';

  switch (variant) {
    case 'onibi':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_12px_rgba(255,140,40,0.75)]`}>
          <path d="M44 10 C60 26 68 42 62 60 C58 70 50 76 44 76 C38 76 30 70 26 60 C20 42 28 26 44 10 Z" fill="#C82828" stroke="#FFD166" strokeWidth="2.2" />
          <path d="M44 24 C52 34 56 44 53 56 C50 64 47 68 44 68 C41 68 38 64 35 56 C32 44 36 34 44 24 Z" fill="#FF9E2C" />
          <circle cx="36" cy="48" r="3.5" fill="#090A0F" />
          <circle cx="52" cy="48" r="3.5" fill="#090A0F" />
        </svg>
      );
    case 'chochin':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_10px_rgba(255,209,102,0.55)]`}>
          <rect x="34" y="10" width="20" height="5" rx="2" fill="#8E651B" />
          <ellipse cx="44" cy="44" rx="24" ry="26" fill="#9E2424" stroke="#E5B24C" strokeWidth="2.2" />
          <circle cx="35" cy="42" r="4.5" fill="#FFF7E2" />
          <circle cx="35" cy="42" r="2" fill="#090A0F" />
          <path d="M32 58 Q44 68 56 58 Z" fill="#FFF7E2" />
        </svg>
      );
    case 'karakasa':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_10px_rgba(124,246,255,0.45)]`}>
          <path d="M14 42 Q44 10 74 42 Q59 36 44 42 Q29 36 14 42 Z" fill="#2A486B" stroke="#7CF6FF" strokeWidth="2" />
          <path d="M44 42 L44 68 Q44 75 37 75" stroke="#E5B24C" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="38" cy="52" r="5.5" fill="#FFF7E2" />
          <circle cx="39" cy="52" r="2.2" fill="#E62E2D" />
        </svg>
      );
    case 'hitotsume':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_10px_rgba(180,120,255,0.5)]`}>
          <path d="M24 74 C22 40 28 18 44 18 C60 18 66 40 64 74 Z" fill="#3B2554" stroke="#C084FC" strokeWidth="2.2" />
          <circle cx="44" cy="39" r="9" fill="#FFF7E2" />
          <circle cx="44" cy="39" r="3.5" fill="#FF2A55" />
          <path d="M33 58 Q44 64 55 58" stroke="#FFD166" strokeWidth="2.5" fill="none" />
        </svg>
      );
    case 'kappa':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_10px_rgba(74,222,128,0.45)]`}>
          <ellipse cx="44" cy="48" rx="22" ry="20" fill="#1E563E" stroke="#6EE7B7" strokeWidth="2.2" />
          <ellipse cx="44" cy="28" rx="8" ry="4" fill="#A7F3D0" />
          <circle cx="35" cy="44" r="3.5" fill="#FFD166" />
          <circle cx="53" cy="44" r="3.5" fill="#FFD166" />
        </svg>
      );
    case 'tetsumen':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_14px_rgba(251,146,60,0.75)]`}>
          <polygon points="24,34 14,12 36,26" fill="#EA580C" stroke="#FFD166" strokeWidth="2" />
          <polygon points="64,34 74,12 52,26" fill="#EA580C" stroke="#FFD166" strokeWidth="2" />
          <rect x="22" y="34" width="44" height="40" rx="14" fill="#374151" stroke="#F59E0B" strokeWidth="2.4" />
          <circle cx="35" cy="50" r="4" fill="#FF3B24" />
          <circle cx="53" cy="50" r="4" fill="#FF3B24" />
        </svg>
      );
    case 'karasu':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_16px_rgba(168,85,247,0.85)]`}>
          <polygon points="10,42 32,48 20,66" fill="#4C1D95" stroke="#E879F9" strokeWidth="2" />
          <polygon points="78,42 56,48 68,66" fill="#4C1D95" stroke="#E879F9" strokeWidth="2" />
          <ellipse cx="44" cy="48" rx="20" ry="22" fill="#1E1B4B" stroke="#E879F9" strokeWidth="2.4" />
          <polygon points="40,50 48,50 44,64" fill="#FFD166" />
          <circle cx="37" cy="44" r="3" fill="#7CF6FF" />
          <circle cx="51" cy="44" r="3" fill="#7CF6FF" />
        </svg>
      );
    case 'samurai_lantern':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_14px_rgba(244,63,94,0.75)]`}>
          <ellipse cx="44" cy="46" rx="22" ry="24" fill="#881337" stroke="#FDA4AF" strokeWidth="2.2" />
          <path d="M22 36 L66 36 M22 54 L66 54" stroke="#FDA4AF" strokeWidth="2" />
          <circle cx="35" cy="45" r="3.5" fill="#FFD166" />
          <circle cx="53" cy="45" r="3.5" fill="#FFD166" />
        </svg>
      );
    case 'karakuri_cat':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_15px_rgba(56,189,248,0.8)]`}>
          <polygon points="22,36 16,14 36,26" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <polygon points="66,36 72,14 52,26" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <ellipse cx="44" cy="48" rx="22" ry="18" fill="#1E293B" stroke="#7CF6FF" strokeWidth="2.2" />
          <circle cx="35" cy="46" r="3.5" fill="#7CF6FF" />
          <circle cx="53" cy="46" r="3.5" fill="#7CF6FF" />
        </svg>
      );
    case 'komainu':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_15px_rgba(255,120,60,0.8)]`}>
          <ellipse cx="44" cy="50" rx="24" ry="20" fill="#5C1616" stroke="#FFD166" strokeWidth="2.2" />
          <circle cx="35" cy="46" r="4" fill="#FFD166" />
          <circle cx="53" cy="46" r="4" fill="#FFD166" />
          <path d="M36 62 Q44 57 52 62" stroke="#FF7B47" strokeWidth="2.5" fill="none" />
        </svg>
      );
    case 'kinu':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_16px_rgba(255,209,102,0.95)]`}>
          <circle cx="44" cy="46" r="24" fill="#B45309" stroke="#FFF7E2" strokeWidth="2.5" />
          <circle cx="44" cy="46" r="18" fill="#FBBF24" />
          <path d="M32 42 Q36 37 40 42" stroke="#090A0F" strokeWidth="2.5" fill="none" />
          <path d="M48 42 Q52 37 56 42" stroke="#090A0F" strokeWidth="2.5" fill="none" />
          <ellipse cx="44" cy="54" rx="5" ry="3.5" fill="#D92B2B" />
        </svg>
      );
    case 'kagura':
      return (
        <svg viewBox="0 0 88 88" className={`${sizeClass} drop-shadow-[0_0_18px_rgba(124,246,255,0.9)]`}>
          <polygon points="22,38 14,10 38,26" fill="#7CF6FF" stroke="#FFD166" strokeWidth="2" />
          <polygon points="66,38 74,10 50,26" fill="#7CF6FF" stroke="#FFD166" strokeWidth="2" />
          <ellipse cx="44" cy="50" rx="25" ry="20" fill="#1E1B4B" stroke="#7CF6FF" strokeWidth="2.5" />
          <circle cx="35" cy="48" r="3.5" fill="#FFD166" />
          <circle cx="53" cy="48" r="3.5" fill="#FFD166" />
        </svg>
      );
    case 'b_dan1':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_16px_rgba(255,209,102,0.85)]'}`}>
          <polygon points="24,42 16,12 40,30" fill="#FFF7E2" stroke="#E5B24C" strokeWidth="2.5" />
          <polygon points="76,42 84,12 60,30" fill="#FFF7E2" stroke="#E5B24C" strokeWidth="2.5" />
          <ellipse cx="50" cy="56" rx="28" ry="24" fill="#FFFDF7" stroke={enraged ? '#FF3B24' : '#E5B24C'} strokeWidth="3" />
          <circle cx="38" cy="52" r="4" fill={enraged ? '#FF0033' : '#D92B2B'} />
          <circle cx="62" cy="52" r="4" fill={enraged ? '#FF0033' : '#D92B2B'} />
          <path d="M38 68 Q50 74 62 68" stroke="#D92B2B" strokeWidth="3" fill="none" />
        </svg>
      );
    case 'b_dan2':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_16px_rgba(255,59,36,0.85)]'}`}>
          <path d="M26 36 L14 8 L38 26 Z" fill="#FF3B24" />
          <path d="M74 36 L86 8 L62 26 Z" fill="#FF3B24" />
          <rect x="22" y="34" width="56" height="48" rx="18" fill="#4A0D12" stroke={enraged ? '#FF3B24' : '#FFD166'} strokeWidth="2.8" />
          <circle cx="38" cy="54" r="4" fill={enraged ? '#FF3B24' : '#FFD166'} />
          <circle cx="62" cy="54" r="4" fill={enraged ? '#FF3B24' : '#FFD166'} />
        </svg>
      );
    case 'b_dan3':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_16px_rgba(124,246,255,0.75)]'}`}>
          <path d="M8 46 L30 54 L18 72 Z" fill="#1E293B" stroke="#7CF6FF" strokeWidth="2" />
          <path d="M92 46 L70 54 L82 72 Z" fill="#1E293B" stroke="#7CF6FF" strokeWidth="2" />
          <circle cx="50" cy="48" r="24" fill="#7F1D1D" stroke={enraged ? '#FF3B24' : '#FFD166'} strokeWidth="2.6" />
          <polygon points="45,52 55,52 50,76" fill="#FBBF24" />
          <circle cx="39" cy="45" r="4" fill={enraged ? '#FF3B24' : '#FFF7E2'} />
          <circle cx="61" cy="45" r="4" fill={enraged ? '#FF3B24' : '#FFF7E2'} />
        </svg>
      );
    case 'b_dan4':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_16px_rgba(168,85,247,0.85)]'}`}>
          <path d="M50 8 L60 28 L44 28 L54 44" stroke="#7CF6FF" strokeWidth="3.5" fill="none" />
          <ellipse cx="50" cy="58" rx="30" ry="22" fill="#1E1338" stroke={enraged ? '#FF3B24' : '#C084FC'} strokeWidth="2.8" />
          <circle cx="37" cy="54" r="4.5" fill={enraged ? '#FF3B24' : '#7CF6FF'} />
          <circle cx="63" cy="54" r="4.5" fill={enraged ? '#FF3B24' : '#7CF6FF'} />
        </svg>
      );
    case 'b_dan5':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_16px_rgba(229,178,76,0.85)]'}`}>
          <path d="M22 84 C20 44 28 18 50 18 C72 18 80 44 78 84 Z" fill="#2A2118" stroke={enraged ? '#FF3B24' : '#FFD166'} strokeWidth="2.8" />
          <circle cx="39" cy="46" r="4.5" fill="#FF4D42" />
          <circle cx="61" cy="46" r="4.5" fill="#FF4D42" />
        </svg>
      );
    case 'b_dan6':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_16px_rgba(148,163,184,0.8)]'}`}>
          <path d="M20 38 L50 14 L80 38 L74 82 L26 82 Z" fill="#1E293B" stroke={enraged ? '#FF3B24' : '#E5B24C'} strokeWidth="2.8" />
          <path d="M28 48 L72 48" stroke="#FF3B24" strokeWidth="5" />
          <circle cx="39" cy="48" r="3" fill="#FFD166" />
          <circle cx="61" cy="48" r="3" fill="#FFD166" />
        </svg>
      );
    case 'b_dan7':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_18px_rgba(239,68,68,0.9)]'}`}>
          <path d="M28 38 L12 10 L38 26 L50 8 L62 26 L88 10 L72 38 Z" fill="#991B1B" stroke="#FFD166" strokeWidth="2" />
          <ellipse cx="50" cy="58" rx="28" ry="24" fill="#11131C" stroke={enraged ? '#FFD166' : '#EF4444'} strokeWidth="2.8" />
          <circle cx="39" cy="57" r="3.5" fill="#FF3B24" />
          <circle cx="61" cy="57" r="3.5" fill="#FF3B24" />
        </svg>
      );
    case 'b_dan8':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_18px_rgba(251,191,36,0.85)]'}`}>
          <circle cx="50" cy="52" r="28" fill="#18181B" stroke={enraged ? '#FF3B24' : '#FBBF24'} strokeWidth="3" />
          <polygon points="44,54 56,54 50,74" fill="#FBBF24" />
          <circle cx="38" cy="47" r="4" fill="#EF4444" />
          <circle cx="62" cy="47" r="4" fill="#EF4444" />
        </svg>
      );
    case 'b_dan9':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_22px_rgba(255,61,56,0.95)]'}`}>
          <polygon points="22,36 8,6 38,24" fill="#FF3B24" stroke="#FFD166" strokeWidth="2" />
          <polygon points="78,36 92,6 62,24" fill="#FF3B24" stroke="#FFD166" strokeWidth="2" />
          <ellipse cx="50" cy="56" rx="30" ry="26" fill="#2A070C" stroke={enraged ? '#FF3B24' : '#FFD166'} strokeWidth="3" />
          <circle cx="38" cy="54" r="4.5" fill={enraged ? '#FF3B24' : '#7CF6FF'} />
          <circle cx="62" cy="54" r="4.5" fill={enraged ? '#FF3B24' : '#7CF6FF'} />
        </svg>
      );
    case 'b_hyakki_1':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_18px_rgba(244,63,94,0.85)]'}`}>
          <polygon points="24,38 14,14 38,28" fill="#E11D48" stroke="#FFD166" strokeWidth="2" />
          <polygon points="76,38 86,14 62,28" fill="#E11D48" stroke="#FFD166" strokeWidth="2" />
          <circle cx="50" cy="56" r="26" fill="#3B0A18" stroke="#FDA4AF" strokeWidth="2.6" />
          <circle cx="39" cy="52" r="4" fill="#FFD166" />
          <circle cx="61" cy="52" r="4" fill="#FFD166" />
        </svg>
      );
    case 'b_hyakki_2':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_20px_rgba(251,146,60,0.9)]'}`}>
          <path d="M10 44 L32 52 L18 70 Z" fill="#7C2D12" stroke="#FDBA74" strokeWidth="2" />
          <path d="M90 44 L68 52 L82 70 Z" fill="#7C2D12" stroke="#FDBA74" strokeWidth="2" />
          <circle cx="50" cy="52" r="25" fill="#7F1D1D" stroke="#FFD166" strokeWidth="2.8" />
          <polygon points="45,55 55,55 50,76" fill="#FBBF24" />
          <circle cx="39" cy="48" r="4" fill="#FFF7E2" />
          <circle cx="61" cy="48" r="4" fill="#FFF7E2" />
        </svg>
      );
    case 'b_hyakki_3':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_24px_rgba(255,61,56,0.95)]'}`}>
          <polygon points="20,38 8,6 36,24" fill="#FF3B24" stroke="#FFD166" strokeWidth="2.2" />
          <polygon points="80,38 92,6 64,24" fill="#FF3B24" stroke="#FFD166" strokeWidth="2.2" />
          <circle cx="50" cy="56" r="28" fill="#4C0519" stroke="#FFD166" strokeWidth="3" />
          <circle cx="38" cy="52" r="4.5" fill="#7CF6FF" />
          <circle cx="62" cy="52" r="4.5" fill="#7CF6FF" />
        </svg>
      );
    case 'b_rush_divine':
      return (
        <svg viewBox="0 0 100 100" className={`${sizeClass} ${enragedGlow || 'drop-shadow-[0_0_28px_rgba(255,243,196,0.98)]'}`}>
          <circle cx="50" cy="52" r="40" fill="none" stroke="#FFD166" strokeWidth="2" strokeDasharray="5 4" />
          <polygon points="22,36 8,8 38,24" fill="#FFD166" stroke="#FFF7E2" strokeWidth="2" />
          <polygon points="78,36 92,8 62,24" fill="#FFD166" stroke="#FFF7E2" strokeWidth="2" />
          <ellipse cx="50" cy="56" rx="28" ry="24" fill="#1E1B4B" stroke="#FFF3C4" strokeWidth="3" />
          <circle cx="38" cy="52" r="4.5" fill={enraged ? '#FF3B24' : '#7CF6FF'} />
          <circle cx="62" cy="52" r="4.5" fill={enraged ? '#FF3B24' : '#7CF6FF'} />
        </svg>
      );
    default:
      return null;
  }
};

export const TsubaPatternOverlay: React.FC<{ pattern: 'kiku' | 'raimon' | 'yuki' | 'sakura'; color: string }> = ({
  pattern,
  color,
}) => {
  if (pattern === 'kiku') {
    return (
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full pointer-events-none opacity-25">
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse
            key={i}
            cx="100"
            cy="35"
            rx="10"
            ry="24"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            transform={`rotate(${i * 30} 100 100)`}
          />
        ))}
      </svg>
    );
  }
  if (pattern === 'raimon') {
    return (
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full pointer-events-none opacity-25">
        <circle cx="100" cy="100" r="76" fill="none" stroke={color} strokeWidth="2" strokeDasharray="10 6" />
        <path d="M100 24 L112 62 L96 62 L108 92" fill="none" stroke={color} strokeWidth="2" />
        <path d="M100 176 L88 138 L104 138 L92 108" fill="none" stroke={color} strokeWidth="2" />
      </svg>
    );
  }
  if (pattern === 'yuki') {
    return (
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full pointer-events-none opacity-25">
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 60} 100 100)`}>
            <line x1="100" y1="22" x2="100" y2="100" stroke={color} strokeWidth="1.5" />
            <polyline points="88,42 100,54 112,42" fill="none" stroke={color} strokeWidth="1.5" />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full pointer-events-none opacity-25">
      {Array.from({ length: 5 }).map((_, i) => (
        <path
          key={i}
          d="M100 26 C112 42 114 60 100 72 C86 60 88 42 100 26 Z"
          fill="none"
          stroke={color}
          strokeWidth="1.6"
          transform={`rotate(${i * 72} 100 100)`}
        />
      ))}
    </svg>
  );
};
