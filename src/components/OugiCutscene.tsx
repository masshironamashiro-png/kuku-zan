import React from 'react';
import { ResolvedLoadout } from '../utils/storage';
import { TsubaPatternOverlay } from './YokaiArt';

interface OugiCutsceneProps {
  loadout: ResolvedLoadout;
  effectSummary: string;
}

export const OugiCutscene: React.FC<OugiCutsceneProps> = ({ loadout, effectSummary }) => {
  const { sword, tsuba, saya } = loadout;
  const [c1, c2, c3] = sword.colors;
  const ougiType = tsuba.ougiType;

  const particles = Array.from({ length: 36 }).map((_, i) => {
    const ang = (Math.PI * 2 * i) / 36 + (i % 3) * 0.14;
    const dist = 140 + (i % 5) * 62;
    const colors = [c1, c2, c3, saya.trailTint, tsuba.tsubaBorder];
    return {
      tx: Math.cos(ang) * dist,
      ty: Math.sin(ang) * dist,
      color: colors[i % colors.length],
      size: 10 + (i % 4) * 4,
      delay: 420 + (i % 6) * 28,
    };
  });

  return (
    <div className="fixed inset-0 z-50 bg-[#04050B]/92 overflow-hidden flex items-center justify-center pointer-events-none ougi-stage-overlay">
      {/* Ambient Radial Aura */}
      <div
        className="absolute inset-0 opacity-55"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${tsuba.tsubaGlow} 0%, rgba(10,12,20,0.92) 64%)`,
        }}
      />

      {/* Screen Flash on Impact */}
      <div
        className="absolute inset-0 ougi-flash-white"
        style={{ background: `radial-gradient(circle, #FFFFFF 0%, ${saya.trailTint} 60%, transparent 100%)` }}
      />

      {/* Spinning Giant Tsuba Crest */}
      <div
        className="absolute left-1/2 top-1/2 w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] rounded-full ougi-crest-spin"
        style={{
          border: `4px solid ${tsuba.tsubaBorder}`,
          boxShadow: `0 0 60px ${tsuba.tsubaGlow}, inset 0 0 40px ${tsuba.tsubaGlow}`,
        }}
      >
        <TsubaPatternOverlay pattern={tsuba.svgPattern} color={tsuba.tsubaBorder} />
      </div>

      {/* Type-Specific Visual Choreography */}
      {ougiType === 'guren_flash' && (
        <>
          {[-32, 28, -4, 62].map((rot, idx) => (
            <div
              key={idx}
              className="absolute left-1/2 top-1/2 w-[140vw] h-5 sm:h-7 rounded-full ougi-slash-massive"
              style={
                {
                  '--rot': `${rot}deg`,
                  background: `linear-gradient(90deg, transparent, ${c1} 20%, ${c2} 50%, ${c3} 82%, transparent)`,
                  boxShadow: `0 0 38px ${c2}, 0 0 70px ${c3}`,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      {ougiType === 'raijin_freeze' && (
        <>
          <svg
            viewBox="0 0 400 600"
            className="absolute inset-0 w-full h-full ougi-lightning"
            preserveAspectRatio="none"
          >
            <polyline
              points="180,0 130,140 210,190 120,340 230,390 160,600"
              fill="none"
              stroke="#7CF6FF"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <polyline
              points="260,0 210,160 290,210 190,370 280,430 220,600"
              fill="none"
              stroke="#C084FC"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
          <div
            className="absolute left-1/2 top-1/2 w-[140vw] h-6 ougi-slash-massive"
            style={
              {
                '--rot': '-20deg',
                background: 'linear-gradient(90deg, transparent, #FFFFFF 30%, #7CF6FF 55%, #A855F7 80%, transparent)',
                boxShadow: '0 0 44px #7CF6FF',
              } as React.CSSProperties
            }
          />
        </>
      )}

      {ougiType === 'hyouka_time' && (
        <>
          <svg
            viewBox="0 0 240 240"
            className="absolute left-1/2 top-1/2 w-[360px] h-[360px] -ml-[180px] -mt-[180px] opacity-85 ougi-crest-spin"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 60} 120 120)`}>
                <line x1="120" y1="15" x2="120" y2="120" stroke="#7CF6FF" strokeWidth="4" />
                <polyline points="96,45 120,72 144,45" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
                <polyline points="102,78 120,96 138,78" fill="none" stroke="#38BDF8" strokeWidth="3" />
              </g>
            ))}
          </svg>
          {[-26, 26].map((rot, idx) => (
            <div
              key={idx}
              className="absolute left-1/2 top-1/2 w-[140vw] h-5 ougi-slash-massive"
              style={
                {
                  '--rot': `${rot}deg`,
                  background: 'linear-gradient(90deg, transparent, #FFFFFF 28%, #A5F3FC 55%, #38BDF8 82%, transparent)',
                  boxShadow: '0 0 36px #7CF6FF',
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      {ougiType === 'youko_charm' && (
        <>
          <div className="absolute left-1/2 top-1/2">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-7 h-7 -ml-3.5 -mt-3.5 rounded-full ougi-fox-orb"
                style={
                  {
                    '--ang': `${i * 40}deg`,
                    background: 'radial-gradient(circle, #FFF7E2 10%, #F472B6 55%, #D92B2B 100%)',
                    boxShadow: '0 0 24px #F472B6, 0 0 42px #FF4D42',
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
          <div
            className="absolute left-1/2 top-1/2 w-[140vw] h-6 ougi-slash-massive"
            style={
              {
                '--rot': '-18deg',
                background: 'linear-gradient(90deg, transparent, #FFD166 25%, #F472B6 55%, #FF4D42 82%, transparent)',
                boxShadow: '0 0 44px #F472B6',
              } as React.CSSProperties
            }
          />
        </>
      )}

      {/* Saya-Matched Particle Explosion */}
      {particles.map((sp, idx) => (
        <div
          key={idx}
          className="over-spark"
          style={
            {
              '--tx': `${sp.tx}px`,
              '--ty': `${sp.ty}px`,
              width: `${sp.size}px`,
              height: `${sp.size}px`,
              top: '50%',
              left: '50%',
              animationDelay: `${sp.delay}ms`,
              animationDuration: '0.85s',
              background: sp.color,
              boxShadow: `0 0 14px ${sp.color}`,
              borderRadius:
                saya.particleShape === 'circle'
                  ? '9999px'
                  : saya.particleShape === 'petal'
                  ? '80% 0 80% 0'
                  : '2px',
              clipPath:
                saya.particleShape === 'diamond'
                  ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                  : saya.particleShape === 'spark'
                  ? 'polygon(50% 0%, 64% 36%, 100% 50%, 64% 64%, 50% 100%, 36% 64%, 0% 50%, 36% 36%)'
                  : undefined,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Dramatic Calligraphy Technique Banner */}
      <div className="relative z-20 w-full max-w-lg px-4 text-center ougi-title-slam">
        <div
          className="inline-block px-4 py-1 rounded-full text-xs font-black tracking-[0.25em] mb-2 border"
          style={{
            backgroundColor: 'rgba(9,10,15,0.88)',
            borderColor: tsuba.tsubaBorder,
            color: '#FFD166',
          }}
        >
          秘奥義発動 · {sword.name} × {tsuba.name} × {saya.name}
        </div>
        <div
          className="py-4 px-5 border-y-4 bg-[#07080E]/88 shadow-[0_0_50px_rgba(0,0,0,0.95)]"
          style={{ borderColor: tsuba.tsubaBorder }}
        >
          <div
            className="font-wafu text-3xl sm:text-5xl font-extrabold tracking-widest text-[#FFF7E2]"
            style={{ textShadow: `0 0 26px ${saya.trailTint}, 0 4px 14px #000` }}
          >
            {tsuba.ougiName}
          </div>
          <div className="text-sm sm:text-base font-black text-[#7CF6FF] mt-2 tracking-wider">
            {effectSummary}
          </div>
        </div>
      </div>
    </div>
  );
};
