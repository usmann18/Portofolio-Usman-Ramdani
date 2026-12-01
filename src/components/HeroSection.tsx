import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Sparkles, MapPin, Code2 } from 'lucide-react';
import { 
  SpiderWebCorner, 
  SpideyMaskIcon,
  SwingingSpidermanGraphic 
} from './SpideyGraphics';
import { GraduationAvatar, STATIC_PROFILE_IMAGE_PATH } from './GraduationAvatar';
import { soundFx } from '../utils/audio';
import confetti from 'canvas-confetti';

export const HeroSection: React.FC = () => {
  const [typedSubtext, setTypedSubtext] = useState('');
  const fullSubtext = "// hello, saya";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedSubtext(fullSubtext.slice(0, index + 1));
      index++;
      if (index >= fullSubtext.length) {
        clearInterval(interval);
      }
    }, 90);
    return () => clearInterval(interval);
  }, []);

  const triggerWebShoot = () => {
    soundFx.playThwip();
    confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#e52521', '#12429e', '#ffffff', '#facc15']
    });

    const aboutSection = document.getElementById('tentang');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative w-full min-h-[calc(100svh-72px)] bg-gradient-to-b from-[#1852c0] via-[#1447a8] to-[#103d94] flex flex-col justify-between overflow-x-hidden overflow-y-visible"
    >
      {/* Spiderweb corners with comic styling */}
      <SpiderWebCorner position="top-left" className="top-0 left-0 w-32 h-32 md:w-48 md:h-48 opacity-30 pointer-events-none" />
      <SpiderWebCorner position="top-right" className="top-0 right-0 w-32 h-32 md:w-48 md:h-48 opacity-30 pointer-events-none" />

      {/* Floating background comic sparks & embers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 left-[18%] w-2 h-2 rounded-full bg-white opacity-40 shadow-[0_0_8px_#ffffff] animate-float" />
        <div className="absolute top-28 right-[24%] w-2.5 h-2.5 rounded-full bg-yellow-300 opacity-40 shadow-[0_0_10px_#fde047] animate-float" style={{ animationDelay: '1.4s' }} />
        <div className="absolute top-44 left-[32%] w-2 h-2 rounded-full bg-red-400 opacity-35 shadow-[0_0_8px_#f87171] animate-float" style={{ animationDelay: '2.8s' }} />
      </div>

      {/* Dynamic swinging Spiderman at top right background */}
      <div className="hidden xl:block absolute top-1 right-20 z-20 pointer-events-none">
        <SwingingSpidermanGraphic className="w-24 h-32 animate-float" />
      </div>

      {/* ========================================================= */}
      {/* MAIN HERO CONTAINER (STRICTLY CENTERED IN VIEWPORT)       */}
      {/* ========================================================= */}
      <div className="w-full flex-1 flex items-center justify-center py-6 sm:py-8 lg:py-10 px-4 sm:px-6 md:px-10 lg:px-12 box-border relative z-10">
        <div className="w-full max-w-[1240px] mx-auto box-border">
          
          {/* Symmetrical 3-Column Grid centered horizontally & vertically */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.95fr)_minmax(270px,0.9fr)] gap-8 sm:gap-10 lg:gap-8 xl:gap-10 items-center justify-center">
            
            {/* ========================================================= */}
            {/* COLUMN 1: LEFT — IDENTITAS (EDITORIAL & STRONG)           */}
            {/* ========================================================= */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 w-full z-20">
              
              {/* Monospace Code Greeting */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0c285e] border-2 border-black rounded comic-shadow-sm">
                <span className="font-mono-code text-xs sm:text-sm text-cyan-300 font-semibold tracking-wide">
                  {typedSubtext}
                </span>
                <span className="inline-block w-2 h-4 bg-cyan-300 animate-pulse"></span>
              </div>

              {/* Huge Stacked Comic Name: USMAN RAMDANI */}
              <div className="relative flex flex-col items-center lg:items-start">
                <h1 className="font-russo text-4xl sm:text-5xl md:text-5xl lg:text-[40px] xl:text-[48px] tracking-tight leading-[1.04] text-white select-none drop-shadow-[4px_4px_0_#000000]">
                  <span className="block hover:text-[#facc15] transition-colors">
                    USMAN
                  </span>
                  <span className="block hover:text-[#facc15] transition-colors whitespace-nowrap">
                    RAMDANI
                  </span>
                </h1>
                
                {/* Red comic underline accent bar */}
                <div className="w-28 sm:w-36 h-2 bg-[#e52521] border-2 border-black comic-shadow-sm mt-2 rounded-full"></div>
              </div>

              {/* Education & Location Badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#092150] border-2 border-black rounded comic-shadow-sm text-xs font-mono-code text-cyan-300 font-bold">
                  <Code2 size={13} className="text-[#e52521]" /> S1 Informatika
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#092150] border-2 border-black rounded comic-shadow-sm text-xs font-mono-code text-amber-300 font-bold">
                  <MapPin size={13} className="text-[#e52521]" /> Cilegon, Banten
                </span>
              </div>

              {/* CTA Action Button */}
              <div className="pt-2">
                <button
                  onClick={triggerWebShoot}
                  className="group relative inline-flex items-center gap-3 px-6 py-3 bg-[#e52521] hover:bg-[#cc1b18] text-white font-russo text-sm md:text-base uppercase tracking-wider border-3 border-black comic-shadow-lg transition-all active:translate-x-1 active:translate-y-1 hover:brightness-105 cursor-pointer"
                >
                  <span>TENTANG SAYA</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                </button>
              </div>

            </div>

            {/* ========================================================= */}
            {/* COLUMN 2: CENTER — FOTO PROFIL STATIS (HARDCODED PATH)    */}
            {/* ========================================================= */}
            <div className="flex flex-col items-center justify-center w-full z-10 py-2">
              <GraduationAvatar imageSrc={STATIC_PROFILE_IMAGE_PATH} />
            </div>

            {/* ========================================================= */}
            {/* COLUMN 3: RIGHT — DESKRIPSI & SOCIALS (BALANCED & NEAT)   */}
            {/* ========================================================= */}
            <div className="flex flex-col items-center lg:items-end w-full space-y-4 z-20">
              
              {/* Bio Card in Comic Speech Container */}
              <div className="w-full max-w-[340px] bg-[#0d2a66]/90 backdrop-blur-sm border-3 border-black p-5 rounded-xl comic-shadow-lg halftone-bg">
                {/* Header badge */}
                <div className="flex items-center gap-2 mb-2.5 text-amber-300 font-russo text-xs tracking-wider">
                  <Sparkles size={14} />
                  <span>AI / ML & WEB DEVELOPMENT</span>
                </div>

                <p className="text-white text-xs sm:text-sm leading-relaxed font-medium text-left">
                  Mahasiswa Informatika yang berfokus pada riset Artificial Intelligence, Machine Learning, serta arsitektur Web Development modern. Berkomitmen membangun model cerdas yang terukur dan aplikasi digital yang berdampak nyata.
                </p>

                {/* Accent footer */}
                <div className="mt-3.5 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-code text-cyan-200">
                  <span>⚡ Cilegon, Banten</span>
                  <span className="text-red-400 font-bold">#AI #MachineLearning #Python</span>
                </div>
              </div>

              {/* "Find me on" Box */}
              <div className="w-full max-w-[340px] bg-[#0b2457] border-2 border-black p-3.5 rounded-lg comic-shadow">
                <span className="block font-russo text-xs uppercase tracking-wider text-white/90 mb-2 text-left">
                  Find me on
                </span>
                <div className="flex items-center space-x-3">
                  <a
                    href="https://github.com/usmanramdani"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => soundFx.playThwip()}
                    className="w-9 h-9 rounded bg-black/60 hover:bg-black border-2 border-black flex items-center justify-center text-white transition-all hover:scale-105 comic-shadow-sm cursor-pointer"
                    title="GitHub"
                  >
                    <Github size={17} />
                  </a>
                  <a
                    href="https://linkedin.com/in/usmanramdani"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => soundFx.playThwip()}
                    className="w-9 h-9 rounded bg-[#0077b5]/80 hover:bg-[#0077b5] border-2 border-black flex items-center justify-center text-white transition-all hover:scale-105 comic-shadow-sm cursor-pointer"
                    title="LinkedIn"
                  >
                    <Linkedin size={17} />
                  </a>
                  <a
                    href="mailto:usmanbaelah91@gmail.com"
                    onClick={() => soundFx.playThwip()}
                    className="w-9 h-9 rounded bg-[#ea4335]/80 hover:bg-[#ea4335] border-2 border-black flex items-center justify-center text-white transition-all hover:scale-105 comic-shadow-sm cursor-pointer"
                    title="Email"
                  >
                    <Mail size={17} />
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* BOTTOM RED MARQUEE STRIP BANNER (FULL WIDTH TICKER)       */}
      {/* ========================================================= */}
      <div className="w-full bg-[#e52521] border-y-3 border-black py-2.5 overflow-hidden shadow-[0_4px_10px_rgba(0,0,0,0.4)] relative z-20">
        <div className="animate-marquee-left flex items-center whitespace-nowrap">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center space-x-8 px-4 font-russo text-sm sm:text-base md:text-lg tracking-wider text-white uppercase select-none">
              <span className="hover:text-yellow-300 transition-colors">★ ARTIFICIAL INTELLIGENCE</span>
              <SpideyMaskIcon size={20} className="filter drop-shadow" />
              <span className="hover:text-yellow-300 transition-colors">MACHINE LEARNING & DATA SCIENCE</span>
              <SpideyMaskIcon size={20} className="filter drop-shadow" />
              <span className="hover:text-yellow-300 transition-colors">★ PYTHON & LARAVEL DEVELOPER</span>
              <SpideyMaskIcon size={20} className="filter drop-shadow" />
              <span className="hover:text-yellow-300 transition-colors">AI / ML RESEARCHER</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
