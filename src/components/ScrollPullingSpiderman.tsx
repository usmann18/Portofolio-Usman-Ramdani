import React, { useEffect, useState, useRef } from 'react';
import { soundFx } from '../utils/audio';
import { SpideyMaskIcon } from './SpideyGraphics';

interface SectionMarker {
  id: string;
  name: string;
  fraction: number;
}

const sectionMarkers: SectionMarker[] = [
  { id: 'home', name: 'HOME', fraction: 0 },
  { id: 'tentang', name: 'TENTANG', fraction: 0.18 },
  { id: 'organisasi', name: 'ORGANISASI', fraction: 0.36 },
  { id: 'keahlian', name: 'KEAHLIAN', fraction: 0.54 },
  { id: 'portofolio', name: 'PROYEK', fraction: 0.74 },
  { id: 'kontak', name: 'KONTAK', fraction: 0.95 },
];

export const ScrollPullingSpiderman: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const [dialogue, setDialogue] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const scrollTimeout = useRef<number | null>(null);
  const dialogueTimeout = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = totalScroll > 0 ? Math.min(Math.max(currentScroll / totalScroll, 0), 1) : 0;

      setScrollProgress(progress);
      setIsPulling(true);

      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = window.setTimeout(() => {
        setIsPulling(false);
      }, 150);

      // Determine active section marker
      const marker = [...sectionMarkers].reverse().find((m) => progress >= m.fraction - 0.08);
      if (marker) {
        setActiveSection(marker.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      if (dialogueTimeout.current) clearTimeout(dialogueTimeout.current);
    };
  }, []);

  const handleClickSpidey = () => {
    soundFx.playThwip();
    const quotes = [
      "Thwip! Narik jaring laba-laba!",
      "Web Dev & Data Science on point!",
      "Hup! Jaring sinkron sama scroll!",
      "Klik node di jaring untuk lompat section!",
    ];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setDialogue(randomQuote);

    if (dialogueTimeout.current) clearTimeout(dialogueTimeout.current);
    dialogueTimeout.current = window.setTimeout(() => {
      setDialogue(null);
    }, 2400);
  };

  const scrollToSection = (id: string) => {
    soundFx.playComicPop();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Alternating hand pull calculation based on scroll progress
  const pullPhase = Math.sin(scrollProgress * Math.PI * 18);
  const armOffset1 = isPulling ? pullPhase * 7 : 0;
  const armOffset2 = isPulling ? -pullPhase * 7 : 0;

  return (
    <aside 
      aria-label="Spiderman Web Scroll Elevator" 
      className="hidden lg:flex fixed right-1 sm:right-2 top-18 bottom-6 z-40 pointer-events-none select-none flex-col items-center justify-between"
    >
      {/* Spider-Man Character at the Top of the Web Track */}
      <div className="relative flex flex-col items-center">
        
        {/* Floating speech bubble */}
        {dialogue && (
          <div className="pointer-events-auto absolute -left-48 sm:-left-52 top-1 bg-white text-black px-3 py-1.5 rounded-lg border-2 border-black comic-shadow-sm text-xs font-russo text-center max-w-[180px] animate-bounce z-50">
            <span className="text-[#e52521] block">{dialogue}</span>
            <div className="absolute top-3 -right-2 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-black"></div>
          </div>
        )}

        {/* Top Comic Web Anchor Bracket */}
        <div 
          onClick={handleClickSpidey}
          className="pointer-events-auto cursor-pointer group relative flex flex-col items-center transition-transform hover:scale-105 active:scale-95"
          title="Klik Spider-Man untuk berinteraksi!"
        >
          {/* Ceiling bracket */}
          <div className="w-7 h-2 bg-[#091f47] border-2 border-black rounded-t comic-shadow-sm"></div>

          {/* Spider-Man SVG holding & pulling web line */}
          <svg 
            viewBox="0 0 100 100" 
            className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[2px_3px_0_rgba(0,0,0,0.7)]"
            aria-label="Spider-Man reeling in web"
          >
            {/* Crouched wall-clinging body */}
            <g transform={`rotate(${isPulling ? pullPhase * 3 : 0} 50 40)`}>
              {/* Back Legs */}
              <path d="M35 45 L20 28 L12 36" stroke="#13459c" strokeWidth="7" strokeLinecap="round" />
              <path d="M12 36 L8 44" stroke="#e52521" strokeWidth="6" strokeLinecap="round" />
              <path d="M65 45 L80 28 L88 36" stroke="#13459c" strokeWidth="7" strokeLinecap="round" />
              <path d="M88 36 L92 44" stroke="#e52521" strokeWidth="6" strokeLinecap="round" />

              {/* Torso */}
              <ellipse cx="50" cy="46" rx="14" ry="19" fill="#e52521" stroke="#000000" strokeWidth="2.5" />
              <path d="M40 42 Q36 54 42 61" stroke="#13459c" strokeWidth="5" fill="none" />
              <path d="M60 42 Q64 54 58 61" stroke="#13459c" strokeWidth="5" fill="none" />
              {/* Spider chest icon */}
              <circle cx="50" cy="46" r="2.5" fill="#000" />
              <path d="M50 46 L44 38 M50 46 L56 38 M50 46 L42 54 M50 46 L58 54" stroke="#000" strokeWidth="1.2" />

              {/* Head looking down at web */}
              <circle cx="50" cy="22" r="14" fill="#e52521" stroke="#000000" strokeWidth="2.5" />
              {/* Webbing */}
              <path d="M50 8 L50 36" stroke="#000" strokeWidth="1" />
              <path d="M36 22 L64 22" stroke="#000" strokeWidth="1" />
              {/* Eyes */}
              <path d="M43 20 Q48 16 50 25 C47 28 43 27 43 20 Z" fill="#ffffff" stroke="#000" strokeWidth="1.5" />
              <path d="M57 20 Q52 16 50 25 C53 28 57 27 57 20 Z" fill="#ffffff" stroke="#000" strokeWidth="1.5" />

              {/* Left Pulling Arm */}
              <path 
                d={`M40 40 L34 ${52 + armOffset1} L48 ${66 + armOffset1}`} 
                stroke="#e52521" 
                strokeWidth="6" 
                strokeLinecap="round" 
                fill="none" 
              />
              <circle cx="48" cy={66 + armOffset1} r="4" fill="#e52521" stroke="#000" strokeWidth="1.5" />

              {/* Right Pulling Arm */}
              <path 
                d={`M60 40 L66 ${52 + armOffset2} L52 ${66 + armOffset2}`} 
                stroke="#e52521" 
                strokeWidth="6" 
                strokeLinecap="round" 
                fill="none" 
              />
              <circle cx="52" cy={66 + armOffset2} r="4" fill="#e52521" stroke="#000" strokeWidth="1.5" />
            </g>
          </svg>
        </div>

      </div>

      {/* Full-Height Integrated Comic Web Rail (Matches Page Height Seamlessly) */}
      <div className="relative flex-1 w-6 sm:w-8 my-1 flex items-center justify-center">
        
        {/* Subtle semi-transparent comic rail background */}
        <div className="absolute inset-y-0 w-2.5 sm:w-3 bg-[#081836]/75 border-x-2 border-black rounded-full backdrop-blur-xs comic-inset-shadow pointer-events-auto">
          {/* Internal spider web pattern grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:6px_6px] opacity-15"></div>
        </div>

        {/* The taut glowing spider-web silk string running down the entire height */}
        <div className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_6px_rgba(255,255,255,0.95)]">
          {/* Subtle vibrating wave on scroll */}
          {isPulling && (
            <div className="absolute inset-y-0 -left-1 -right-1 bg-cyan-400/25 blur-xs animate-pulse"></div>
          )}
        </div>

        {/* Section Anchor Knots along the web string (Clickable) */}
        {sectionMarkers.map((marker) => {
          const isCurrent = activeSection === marker.id;
          return (
            <div
              key={marker.id}
              onClick={() => scrollToSection(marker.id)}
              className="pointer-events-auto absolute cursor-pointer group flex items-center -translate-y-1/2"
              style={{ top: `${marker.fraction * 100}%` }}
              title={`Lompat ke bagian ${marker.name}`}
            >
              {/* Web knot bead */}
              <div className={`w-3.5 h-3.5 rounded-full border-2 border-black transition-all ${
                isCurrent 
                  ? 'bg-[#e52521] scale-125 shadow-[0_0_8px_#e52521]' 
                  : 'bg-[#0f3478] hover:bg-[#38bdf8] hover:scale-110'
              }`}>
                <div className="w-1 h-1 bg-white rounded-full mx-auto mt-0.5"></div>
              </div>

              {/* Tooltip on hover */}
              <span className="hidden group-hover:block absolute right-5 bg-black/90 text-white text-[10px] font-mono-code px-2 py-0.5 rounded border border-white/20 whitespace-nowrap shadow-md">
                {marker.name}
              </span>
            </div>
          );
        })}

        {/* Active Moving Spidey Web Slider Node (Directly tracks scroll progress 0% to 100%) */}
        <div 
          className="absolute z-20 pointer-events-auto cursor-grab active:cursor-grabbing flex items-center justify-center transition-all duration-75"
          style={{
            top: `${scrollProgress * 100}%`,
            transform: 'translateY(-50%)'
          }}
        >
          {/* Spidey Head / Web Shuttle Node */}
          <div className="relative group flex items-center">
            {/* Left percentage indicator badge */}
            <span className="hidden sm:inline-block mr-2 px-1.5 py-0.5 bg-[#e52521] text-white text-[9px] font-mono-code font-bold rounded border border-black comic-shadow-sm whitespace-nowrap">
              {Math.round(scrollProgress * 100)}%
            </span>

            {/* Glowing Mask Pin */}
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#e52521] border-2 border-black flex items-center justify-center comic-shadow-sm group-hover:scale-125 transition-transform shadow-[0_0_10px_#e52521]">
              <SpideyMaskIcon size={16} />
            </div>

            {/* Subtle web spray rings when pulling */}
            {isPulling && (
              <div className="absolute inset-0 rounded-full border-2 border-white animate-ping opacity-60"></div>
            )}
          </div>
        </div>

      </div>

      {/* Bottom Comic Web Bracket / Web Shooter Pulley Node */}
      <div className="pointer-events-auto relative flex flex-col items-center">
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer group flex flex-col items-center"
          title="Tarik kembali ke paling atas!"
        >
          {/* Bottom web anchor node */}
          <div className="w-5 h-5 rounded-full bg-[#0c2452] border-2 border-black flex items-center justify-center text-[10px] text-cyan-300 font-bold comic-shadow-sm group-hover:bg-[#e52521] group-hover:text-white transition-colors">
            ▲
          </div>
          {/* Bottom floor bracket */}
          <div className="w-8 h-2 bg-[#091f47] border-2 border-black rounded-b comic-shadow-sm mt-0.5"></div>
        </div>
      </div>

    </aside>
  );
};
