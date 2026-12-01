import React, { useState, useRef } from 'react';
import { 
  SpideyMaskIcon, 
  SpiderWebCorner, 
  HangingSpiderman 
} from './SpideyGraphics';
import { soundFx } from '../utils/audio';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { 
  skillsData, 
  movingSkillsRow1, 
  movingSkillsRow2, 
  SkillItem, 
  MovingToolItem 
} from '../data/portfolioData';

export { skillsData };

export const SkillsSection: React.FC = () => {
  const [activeFilter] = useState<'all' | 'ai' | 'data' | 'core' | 'web'>('all');
  const [isPaused, setIsPaused] = useState(false);
  const [manualOffset, setManualOffset] = useState(0);
  const trackContainerRef = useRef<HTMLDivElement | null>(null);

  const filteredSkills = skillsData.filter((s) => {
    if (activeFilter === 'all') return true;
    return s.category === activeFilter;
  });

  const handleManualSlide = (direction: 'left' | 'right') => {
    soundFx.playComicPop();
    setManualOffset((prev) => (direction === 'left' ? prev - 180 : prev + 180));
  };

  const renderSkillIcon = (type: SkillItem['iconType']) => {
    switch (type) {
      case 'ai':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white" strokeWidth="2">
            <path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3v2a3 3 0 0 1-2 2.83V17a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3v-2.17A3 3 0 0 1 5 12v-2a3 3 0 0 1 3-3V6a4 4 0 0 1 4-4z" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 11h6M9 15h6M12 7v10" strokeLinecap="round"/>
          </svg>
        );
      case 'ml':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white" strokeWidth="2">
            <circle cx="6" cy="6" r="2.5" fill="white" />
            <circle cx="6" cy="18" r="2.5" fill="white" />
            <circle cx="18" cy="12" r="2.5" fill="white" />
            <path d="M8.5 7l7 4M8.5 17l7-4M6 8.5v7" strokeLinecap="round" />
          </svg>
        );
      case 'deeplearning':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white" strokeWidth="2">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
        );
      case 'datascience':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white" strokeWidth="2">
            <path d="M3 3v18h18" strokeLinecap="round" />
            <path d="M18 9l-5 5-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="18" cy="9" r="2" fill="white" />
            <circle cx="13" cy="14" r="2" fill="white" />
            <circle cx="9" cy="10" r="2" fill="white" />
          </svg>
        );
      case 'uiux':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white" strokeWidth="2">
            <path d="M12 19l7-7 3 3-7 7-3-3z"/>
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
            <path d="M2 2l7.586 7.586"/>
            <circle cx="11" cy="11" r="2"/>
          </svg>
        );
      case 'python':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
            <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.006 2.752h5.808v.824H3.85S0 5.79 0 11.905c0 6.115 3.36 5.892 3.36 5.892h2.006v-2.822s-.11-3.36 3.305-3.36h5.698s3.197.054 3.197-3.14V3.14S18.062 0 11.914 0zm-3.2 1.696a.99.99 0 110 1.98.99.99 0 010-1.98zm3.372 22.304c6.094 0 5.714-2.656 5.714-2.656l-.006-2.752H11.986v-.824h8.164s3.85.442 3.85-5.673c0-6.115-3.36-5.892-3.36-5.892h-2.006v2.822s.11 3.36-3.305 3.36H9.631s-3.197-.054-3.197 3.14v5.335s-.496 3.14 5.652 3.14zm3.2-1.696a.99.99 0 110-1.98.99.99 0 010 1.98z"/>
          </svg>
        );
      case 'laravel':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        );
      case 'mysql':
        return (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-white" strokeWidth="2">
            <ellipse cx="12" cy="5" rx="9" ry="3"/>
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const renderToolEmblem = (name: string, accentColor: string) => {
    const key = name.toLowerCase();
    if (key.includes('javascript')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-[#facc15] border-2 border-black flex items-center justify-center font-mono-code font-black text-black text-xs shrink-0">
          JS
        </div>
      );
    }
    if (key.includes('css')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-[#0284c7] border-2 border-black flex items-center justify-center font-mono-code font-black text-white text-xs shrink-0">
          CSS
        </div>
      );
    }
    if (key.includes('react')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-[#082f49] border-2 border-black flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-[#38bdf8] fill-none" strokeWidth="1.8">
            <circle cx="12" cy="12" r="2" fill="#38bdf8" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          </svg>
        </div>
      );
    }
    if (key.includes('php')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-[#6d28d9] border-2 border-black flex items-center justify-center font-mono-code font-black text-white text-[11px] shrink-0">
          PHP
        </div>
      );
    }
    if (key.includes('python')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-[#1d4ed8] border-2 border-black flex items-center justify-center font-mono-code font-black text-yellow-300 text-xs shrink-0">
          PY
        </div>
      );
    }
    if (key.includes('github')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-[#0f172a] border-2 border-black flex items-center justify-center text-white shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
          </svg>
        </div>
      );
    }
    if (key.includes('canva')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-400 to-blue-600 border-2 border-black flex items-center justify-center font-russo text-white text-xs shrink-0">
          Cv
        </div>
      );
    }
    if (key.includes('capcut')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-black border-2 border-white/80 flex items-center justify-center font-mono-code font-black text-white text-xs shrink-0">
          CC
        </div>
      );
    }
    if (key.includes('figma')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-[#be185d] border-2 border-black flex items-center justify-center font-russo text-white text-xs shrink-0">
          Fg
        </div>
      );
    }
    if (key.includes('expo')) {
      return (
        <div className="w-9 h-9 rounded-lg bg-[#111827] border-2 border-black flex items-center justify-center font-russo text-cyan-300 text-xs shrink-0">
          ▲
        </div>
      );
    }
    return (
      <div
        className="w-9 h-9 rounded-lg border-2 border-black flex items-center justify-center font-russo text-xs text-black shrink-0"
        style={{ backgroundColor: accentColor }}
      >
        ★
      </div>
    );
  };

  const renderMarqueePill = (tool: MovingToolItem, idx: number) => (
    <div
      key={`${tool.id}-${idx}`}
      onMouseEnter={() => soundFx.playComicPop()}
      className="group flex items-center gap-3 px-4 py-2.5 bg-[#091d42] hover:bg-[#0f2d66] border-3 border-black rounded-xl comic-shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#facc15] shrink-0 select-none cursor-pointer"
    >
      {renderToolEmblem(tool.name, tool.accentColor)}
      <div className="text-left pr-1">
        <div className="font-russo text-sm sm:text-base text-white group-hover:text-yellow-300 transition-colors tracking-wide">
          {tool.name}
        </div>
        <div className="text-[10px] font-mono-code text-cyan-200/80">
          {tool.tag}
        </div>
      </div>
    </div>
  );

  return (
    <section id="keahlian" className="relative w-full bg-[#164cb6] pt-12 pb-16 halftone-bg overflow-hidden border-b-4 border-black">
      {/* Spider-web corner decorations */}
      <SpiderWebCorner position="top-right" className="top-0 right-0 w-36 h-36 opacity-25" />
      <SpiderWebCorner position="bottom-left" className="bottom-0 left-0 w-36 h-36 opacity-25" />

      {/* Hanging upside down Spiderman illustration on the left */}
      <div className="absolute top-0 left-4 md:left-12 z-20 pointer-events-none">
        <HangingSpiderman className="hidden sm:flex" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SKILL SAYA Banner Header */}
        <div className="flex justify-center mb-10">
          <div className="relative inline-flex items-center gap-3 px-8 sm:px-12 py-3 bg-[#e52521] border-3 border-black comic-shadow-lg transform -rotate-1 hover:rotate-0 transition-transform">
            <SpideyMaskIcon size={26} className="filter drop-shadow" />
            <h2 className="font-russo text-2xl sm:text-3xl md:text-4xl text-white uppercase tracking-wider select-none drop-shadow-[2px_2px_0_#000]">
              SKILL SAYA
            </h2>
            <SpideyMaskIcon size={26} className="filter drop-shadow" />
          </div>
        </div>

        {/* 8 Core Skill Cards in a Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              onMouseEnter={() => soundFx.playComicPop()}
              className="group relative bg-[#0b214a] border-3 border-black p-5 rounded-xl comic-shadow-lg transition-all duration-200 hover:-translate-y-1.5 hover:border-[#e52521] flex flex-col justify-between"
            >
              {/* Top Row: Icon & Skill Name */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#e52521] border-2 border-black flex items-center justify-center comic-shadow-sm group-hover:scale-110 transition-transform shrink-0">
                    {renderSkillIcon(skill.iconType)}
                  </div>
                  <div>
                    <h3 className="font-russo text-base sm:text-lg text-white tracking-wide leading-tight">
                      {skill.name}
                    </h3>
                  </div>
                </div>

                {/* Subtitle Tech Specification */}
                <p className="text-[11px] font-mono-code text-cyan-200/80 mb-4 min-h-[30px] line-clamp-2">
                  {skill.subtitle}
                </p>
              </div>

              {/* Glowing Orange-Red Progress Bar with Slider Pin */}
              <div className="space-y-2 mt-auto">
                <div className="relative w-full h-3 bg-[#06142e] border-2 border-black rounded-full overflow-visible comic-inset-shadow">
                  {/* Active Fill Bar */}
                  <div
                    className="h-full bg-gradient-to-r from-[#d97706] via-[#ea580c] to-[#e52521] rounded-full transition-all duration-700 relative"
                    style={{ width: `${skill.percentage}%` }}
                  >
                    {/* Glowing slider thumb pin */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3.5 h-3.5 bg-white border-2 border-black rounded-full shadow-[0_0_8px_#f97316] group-hover:scale-125 transition-transform"></div>
                  </div>
                </div>

                {/* Percentage label in bottom right */}
                <div className="flex justify-between items-center pt-1 text-xs font-mono-code">
                  <span className="text-white/60 text-[10px] uppercase font-bold">Proficiency</span>
                  <span className="font-bold text-white bg-[#06142e] px-2 py-0.5 rounded border border-black/60">
                    {skill.percentage}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ===================================================================== */}
        {/* BAGIAN BAWAH: INTERACTIVE MOVING TOOLS & TECH STACK (GESER KANAN/KIRI) */}
        {/* ===================================================================== */}
        <div className="mt-10 bg-[#081a3d]/90 border-4 border-black rounded-2xl p-5 sm:p-6 comic-shadow-xl relative overflow-hidden">
          
          {/* Header & Manual Slide Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 bg-[#e52521] text-white font-russo text-xs sm:text-sm uppercase tracking-wider border-2 border-black rounded comic-shadow-sm flex items-center gap-1.5">
                <Sparkles size={14} className="text-yellow-300" />
                <span>TECH STACK & CREATIVE TOOLS</span>
              </span>
              <span className="text-xs font-mono-code text-cyan-200 hidden sm:inline">
                • Bergerak otomatis & dapat digeser kanan / kiri
              </span>
            </div>

            {/* Tombol Geser Kiri, Pause/Play, Geser Kanan */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleManualSlide('left')}
                className="px-3 py-1.5 bg-[#0d2a63] hover:bg-[#e52521] text-white border-2 border-black rounded-lg comic-shadow-sm flex items-center gap-1 text-xs font-russo cursor-pointer transition-colors"
                title="Geser ke Kiri"
              >
                <ChevronLeft size={15} />
                <span className="hidden sm:inline">GESER KIRI</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playComicPop();
                  setIsPaused((prev) => !prev);
                }}
                className="p-1.5 bg-[#facc15] hover:bg-amber-400 text-black border-2 border-black rounded-lg comic-shadow-sm cursor-pointer transition-transform active:scale-95"
                title={isPaused ? 'Jalankan Animasi Geser' : 'Hentikan Sementara'}
              >
                {isPaused ? <Play size={15} /> : <Pause size={15} />}
              </button>

              <button
                onClick={() => handleManualSlide('right')}
                className="px-3 py-1.5 bg-[#0d2a63] hover:bg-[#e52521] text-white border-2 border-black rounded-lg comic-shadow-sm flex items-center gap-1 text-xs font-russo cursor-pointer transition-colors"
                title="Geser ke Kanan"
              >
                <span className="hidden sm:inline">GESER KANAN</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          {/* 2-Row Dual Direction Sliding Tracks */}
          <div ref={trackContainerRef} className="space-y-4 overflow-hidden">
            
            {/* BARIS 1: BERGERAK KE KIRI (JavaScript, CSS, React, PHP, Python, GitHub, Expo Go) */}
            <div className="w-full overflow-hidden py-1">
              <div
                className="transition-transform duration-500 ease-out"
                style={{ transform: `translateX(${manualOffset}px)` }}
              >
                <div
                  className="animate-marquee-left flex items-center gap-4 w-max"
                  style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                >
                  {[...movingSkillsRow1, ...movingSkillsRow1, ...movingSkillsRow1].map((tool, idx) =>
                    renderMarqueePill(tool, idx)
                  )}
                </div>
              </div>
            </div>

            {/* BARIS 2: BERGERAK KE KANAN (Figma, Canva, CapCut, Expo Go, Python, React, GitHub) */}
            <div className="w-full overflow-hidden py-1">
              <div
                className="transition-transform duration-500 ease-out"
                style={{ transform: `translateX(${-manualOffset}px)` }}
              >
                <div
                  className="animate-marquee-right flex items-center gap-4 w-max"
                  style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                >
                  {[...movingSkillsRow2, ...movingSkillsRow2, ...movingSkillsRow2].map((tool, idx) =>
                    renderMarqueePill(tool, idx)
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
