import React, { useEffect, useState } from 'react';

/**
 * Animated dynamic comic atmosphere for the Spider-Verse theme.
 * Brings the entire background to life with floating web particles,
 * comic sound effect badges (*THWIP!*, *POW!*, *ZAP!*),
 * neon electric web pulses, searching spider-signal beam, and city skyline.
 */
export const AnimatedSpideyBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Dynamic Reactive Ambient Glows (responds smoothly to mouse) */}
      <div 
        className="absolute w-[650px] h-[650px] rounded-full blur-[140px] opacity-30 transition-transform duration-700 ease-out pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #e52521 0%, rgba(229,37,33,0.3) 40%, transparent 70%)',
          left: `${mousePos.x * 35}%`,
          top: `${mousePos.y * 30}%`,
        }}
      />
      <div 
        className="absolute w-[750px] h-[750px] rounded-full blur-[160px] opacity-25 transition-transform duration-700 ease-out pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #38bdf8 0%, rgba(56,189,248,0.2) 40%, transparent 70%)',
          right: `${(1 - mousePos.x) * 25}%`,
          top: '25%',
        }}
      />
      <div 
        className="absolute w-[500px] h-[500px] rounded-full blur-[130px] opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #facc15 0%, transparent 60%)',
          left: '45%',
          bottom: '10%',
        }}
      />

      {/* 2. Living Halftone Ben-Day Comic Dot Matrix */}
      <div className="absolute inset-0 halftone-bg opacity-25 mix-blend-overlay"></div>

      {/* 3. Spider-Signal Searchlight Beam Sweeping in Background */}
      <div className="absolute -bottom-10 left-1/4 w-32 h-[800px] pointer-events-none opacity-20 animate-searchlight">
        <div className="w-full h-full bg-gradient-to-t from-cyan-300/40 via-red-500/20 to-transparent clip-path-[polygon(40%_100%,60%_100%,100%_0,0_0)]" />
      </div>

      {/* 4. Giant Dynamic Spiderweb Outlines (Upper Left & Bottom Right) */}
      <svg className="absolute -top-16 -left-16 w-96 h-96 opacity-20" viewBox="0 0 200 200" fill="none">
        <path d="M0 0 L200 0 M0 0 L0 200 M0 0 L200 200 M0 0 L140 200 M0 0 L200 140 M0 0 L70 200 M0 0 L200 70" stroke="#ffffff" strokeWidth="1.2" />
        <path d="M50 0 C50 25 25 50 0 50" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 2" />
        <path d="M100 0 C100 55 55 100 0 100" stroke="#ffffff" strokeWidth="1.5" />
        <path d="M150 0 C150 85 85 150 0 150" stroke="#e52521" strokeWidth="1.5" strokeDasharray="6 3" />
        <path d="M200 0 C200 115 115 200 0 200" stroke="#ffffff" strokeWidth="1.5" />
      </svg>

      <svg className="absolute -bottom-20 -right-20 w-[450px] h-[450px] opacity-15" viewBox="0 0 200 200" fill="none">
        <path d="M200 200 L0 200 M200 200 L200 0 M200 200 L0 0 M200 200 L60 0 M200 200 L0 60 M200 200 L130 0 M200 200 L0 130" stroke="#ffffff" strokeWidth="1.2" />
        <path d="M150 200 C150 175 175 150 200 150" stroke="#facc15" strokeWidth="1.5" />
        <path d="M100 200 C100 145 145 100 200 100" stroke="#ffffff" strokeWidth="1.5" />
        <path d="M50 200 C50 115 115 50 200 50" stroke="#e52521" strokeWidth="1.5" strokeDasharray="5 3" />
      </svg>

      {/* 5. Floating Comic Action Text Badges (Spider-Verse Pop Style) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Badge 1: *THWIP!* */}
        <div 
          className="absolute top-[18%] left-[7%] opacity-20 hover:opacity-40 transition-opacity animate-comic-bob"
          style={{ '--rot': '-12deg' } as React.CSSProperties}
        >
          <div className="bg-[#e52521] text-white font-bungee text-xs sm:text-sm px-2.5 py-1 border-2 border-black comic-shadow-sm -rotate-12 tracking-widest">
            *THWIP!*
          </div>
        </div>

        {/* Badge 2: *POW!* */}
        <div 
          className="absolute top-[48%] right-[8%] opacity-15 hover:opacity-35 transition-opacity animate-comic-bob"
          style={{ '--rot': '15deg', animationDelay: '1.2s' } as React.CSSProperties}
        >
          <div className="bg-[#facc15] text-black font-bungee text-xs px-2.5 py-1 border-2 border-black comic-shadow-sm rotate-12 tracking-wider">
            *POW!*
          </div>
        </div>

        {/* Badge 3: *ZAP!* */}
        <div 
          className="absolute top-[75%] left-[12%] opacity-15 hover:opacity-35 transition-opacity animate-comic-bob"
          style={{ '--rot': '-8deg', animationDelay: '2.5s' } as React.CSSProperties}
        >
          <div className="bg-[#38bdf8] text-black font-bungee text-[11px] px-2 py-0.5 border-2 border-black comic-shadow-sm -rotate-6 tracking-wide">
            *ZAP!*
          </div>
        </div>

        {/* Badge 4: *SWING!* */}
        <div 
          className="absolute top-[32%] left-[45%] opacity-15 hover:opacity-35 transition-opacity animate-comic-bob"
          style={{ '--rot': '6deg', animationDelay: '3.8s' } as React.CSSProperties}
        >
          <div className="bg-white text-[#e52521] font-bungee text-[11px] px-2 py-0.5 border-2 border-black comic-shadow-sm rotate-6 tracking-wide">
            *SWING!*
          </div>
        </div>

        {/* Badge 5: *SPIDEY SENSE!* */}
        <div 
          className="absolute top-[82%] right-[18%] opacity-15 hover:opacity-35 transition-opacity animate-comic-bob"
          style={{ '--rot': '-14deg', animationDelay: '4.5s' } as React.CSSProperties}
        >
          <div className="bg-[#e52521] text-yellow-300 font-russo text-[10px] px-2 py-0.5 border-2 border-black comic-shadow-sm -rotate-12 tracking-wider">
            ⚡ SPIDEY SENSE!
          </div>
        </div>
      </div>

      {/* 6. Dynamic Floating Web Sparks, Embers & Spider Dust Particles */}
      <div className="absolute inset-0">
        {[
          { top: '12%', left: '14%', delay: '0s', size: 'w-2 h-2', color: 'bg-white', shadow: 'shadow-[0_0_8px_#ffffff]' },
          { top: '22%', left: '88%', delay: '1.2s', size: 'w-2.5 h-2.5', color: 'bg-red-400', shadow: 'shadow-[0_0_10px_#f87171]' },
          { top: '38%', left: '24%', delay: '2.5s', size: 'w-3 h-3', color: 'bg-cyan-300', shadow: 'shadow-[0_0_12px_#67e8f9]' },
          { top: '55%', left: '80%', delay: '1.8s', size: 'w-2 h-2', color: 'bg-yellow-300', shadow: 'shadow-[0_0_8px_#fde047]' },
          { top: '68%', left: '18%', delay: '3.2s', size: 'w-2.5 h-2.5', color: 'bg-white', shadow: 'shadow-[0_0_8px_#ffffff]' },
          { top: '80%', left: '60%', delay: '0.8s', size: 'w-2 h-2', color: 'bg-red-500', shadow: 'shadow-[0_0_10px_#ef4444]' },
          { top: '42%', left: '52%', delay: '4.1s', size: 'w-2 h-2', color: 'bg-cyan-200', shadow: 'shadow-[0_0_8px_#a5f3fc]' },
          { top: '90%', left: '32%', delay: '2.9s', size: 'w-3 h-3', color: 'bg-amber-400', shadow: 'shadow-[0_0_10px_#fbbf24]' },
          { top: '15%', left: '65%', delay: '3.6s', size: 'w-2 h-2', color: 'bg-red-300', shadow: 'shadow-[0_0_8px_#fca5a5]' },
          { top: '60%', left: '40%', delay: '1.5s', size: 'w-2.5 h-2.5', color: 'bg-white', shadow: 'shadow-[0_0_8px_#ffffff]' },
        ].map((particle, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${particle.size} ${particle.color} ${particle.shadow} opacity-40 animate-drift`}
            style={{
              top: particle.top,
              left: particle.left,
              animationDelay: particle.delay,
              animationDuration: `${5 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      {/* 7. Stylized Comic Night Skyline Silhouette at the Bottom */}
      <div className="absolute bottom-0 inset-x-0 h-28 pointer-events-none opacity-25 overflow-hidden">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full text-[#08152e] fill-current">
          {/* Skyline buildings */}
          <rect x="0" y="45" width="60" height="75" />
          <polygon points="60,45 75,25 90,45" />
          <rect x="60" y="45" width="30" height="75" />
          <rect x="100" y="30" width="55" height="90" />
          <rect x="165" y="15" width="40" height="105" />
          <line x1="185" y1="15" x2="185" y2="0" stroke="currentColor" strokeWidth="2" />
          <rect x="215" y="55" width="70" height="65" />
          <rect x="295" y="35" width="45" height="85" />
          <rect x="350" y="20" width="65" height="100" />
          <polygon points="365,20 382,5 400,20" />
          <rect x="425" y="40" width="50" height="80" />
          <rect x="485" y="10" width="55" height="110" />
          <line x1="512" y1="10" x2="512" y2="0" stroke="currentColor" strokeWidth="2" />
          <rect x="550" y="50" width="60" height="70" />
          <rect x="620" y="30" width="45" height="90" />
          <rect x="675" y="20" width="70" height="100" />
          <rect x="755" y="45" width="50" height="75" />
          <rect x="815" y="15" width="60" height="105" />
          <line x1="845" y1="15" x2="845" y2="2" stroke="currentColor" strokeWidth="2" />
          <rect x="885" y="35" width="45" height="85" />
          <rect x="940" y="25" width="65" height="95" />
          <rect x="1015" y="50" width="50" height="70" />
          <rect x="1075" y="15" width="55" height="105" />
          <rect x="1140" y="35" width="60" height="85" />
        </svg>
      </div>

      {/* 8. Comic Action Vignette & Web Edge Accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-cyan-400/15 via-transparent to-transparent opacity-30 transform rotate-12"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-red-500/15 via-transparent to-transparent opacity-30 transform -rotate-12"></div>
    </div>
  );
};
