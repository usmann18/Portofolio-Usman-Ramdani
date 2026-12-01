import React, { useState } from 'react';
import { soundFx } from '../utils/audio';

export const SpideyMeme: React.FC = () => {
  const [activeDialogue, setActiveDialogue] = useState<number>(0);

  const dialogues = [
    { spidey: 1, text: "ITU DIA YANG NGE-DEPLOY CODE-NYA!" },
    { spidey: 2, text: "BUKAN GUA! DIA YANG BIKIN QUERY MYSQL-NYA!" },
    { spidey: 3, text: "TUNGGU DULU, KITA SEMUA KAN FULL STACK DEV?!" },
  ];

  const handleSpideyClick = (index: number) => {
    soundFx.playComicPop();
    setActiveDialogue(index);
  };

  return (
    <div className="relative w-full bg-[#1648a6] py-10 flex flex-col items-center justify-center overflow-hidden border-b-4 border-black">
      {/* Halftone texture */}
      <div className="absolute inset-0 halftone-bg opacity-30 pointer-events-none"></div>

      {/* Floating interactive speech bubble */}
      <div className="relative z-20 mb-3 px-4 py-2 bg-white text-black border-3 border-black rounded-xl comic-shadow text-center max-w-md animate-bounce">
        <span className="font-bungee text-xs sm:text-sm tracking-wide text-[#e52521]">
          {dialogues[activeDialogue].text}
        </span>
        {/* Speech triangle */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-black"></div>
      </div>

      {/* Comic Illustration of 3 Spider-Men Pointing Meme */}
      <div className="relative z-10 w-full max-w-xl h-44 sm:h-56 flex items-center justify-center select-none cursor-pointer">
        <svg viewBox="0 0 500 240" className="w-full h-full max-h-56 drop-shadow-[4px_6px_0_rgba(0,0,0,0.7)]">
          
          {/* Spidey 1 (Left - Classic Animated Suit, pointing right) */}
          <g 
            onClick={() => handleSpideyClick(0)}
            className="cursor-pointer transition-transform hover:scale-105"
            transform="translate(40, 20)"
          >
            {/* Legs */}
            <path d="M70 140 L60 210 L50 215" stroke="#13459c" strokeWidth="14" strokeLinecap="round" />
            <path d="M50 215 L35 220" stroke="#e52521" strokeWidth="12" strokeLinecap="round" />
            <path d="M90 140 L105 210 L120 215" stroke="#13459c" strokeWidth="14" strokeLinecap="round" />
            <path d="M120 215 L135 220" stroke="#e52521" strokeWidth="12" strokeLinecap="round" />

            {/* Torso */}
            <ellipse cx="80" cy="100" rx="24" ry="34" fill="#e52521" stroke="#000" strokeWidth="4" />
            <path d="M62 90 Q58 115 65 130" stroke="#13459c" strokeWidth="10" fill="none" />
            <path d="M98 90 Q102 115 95 130" stroke="#13459c" strokeWidth="10" fill="none" />
            
            {/* Spider logo */}
            <circle cx="80" cy="100" r="5" fill="#000" />
            <path d="M80 100 L70 88 M80 100 L90 88 M80 100 L68 112 M80 100 L92 112" stroke="#000" strokeWidth="2.5" />

            {/* Head */}
            <circle cx="80" cy="50" r="22" fill="#e52521" stroke="#000" strokeWidth="4" />
            {/* Eyes */}
            <path d="M70 48 Q82 42 86 54 C80 60 74 58 70 48 Z" fill="#fff" stroke="#000" strokeWidth="3" />
            <path d="M90 48 Q98 42 100 54 C95 60 92 58 90 48 Z" fill="#fff" stroke="#000" strokeWidth="2" />

            {/* Pointing Arm (Right arm extended pointing right) */}
            <path d="M95 85 L145 80 L185 80" stroke="#e52521" strokeWidth="12" strokeLinecap="round" />
            {/* Finger pointing */}
            <circle cx="185" cy="80" r="6" fill="#e52521" stroke="#000" strokeWidth="2" />
            <path d="M185 80 L205 80" stroke="#e52521" strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* Spidey 2 (Center-Back - Dark/Miles Suit, pointing left & center) */}
          <g 
            onClick={() => handleSpideyClick(1)}
            className="cursor-pointer transition-transform hover:scale-105"
            transform="translate(190, 10)"
          >
            {/* Standing Back-facing pose */}
            <path d="M55 150 L45 220 L35 225" stroke="#1e293b" strokeWidth="13" strokeLinecap="round" />
            <path d="M75 150 L85 220 L95 225" stroke="#1e293b" strokeWidth="13" strokeLinecap="round" />

            {/* Torso back */}
            <ellipse cx="65" cy="110" rx="22" ry="32" fill="#0f172a" stroke="#000" strokeWidth="4" />
            {/* Red Spider Back Symbol */}
            <path d="M65 95 L65 125" stroke="#e52521" strokeWidth="6" />
            <path d="M65 105 L45 92 M65 105 L85 92 M65 115 L45 128 M65 115 L85 128" stroke="#e52521" strokeWidth="4" />

            {/* Head turned sideways */}
            <circle cx="65" cy="62" r="20" fill="#0f172a" stroke="#000" strokeWidth="4" />
            <ellipse cx="56" cy="60" rx="6" ry="4" fill="#fff" stroke="#000" strokeWidth="2" transform="rotate(-15 56 60)" />

            {/* Pointing Arms spread out */}
            <path d="M45 98 L10 95 L-20 95" stroke="#0f172a" strokeWidth="11" strokeLinecap="round" />
            <path d="M-20 95 L-35 95" stroke="#e52521" strokeWidth="5" strokeLinecap="round" />

            <path d="M85 98 L120 95 L145 95" stroke="#0f172a" strokeWidth="11" strokeLinecap="round" />
            <path d="M145 95 L160 95" stroke="#e52521" strokeWidth="5" strokeLinecap="round" />
          </g>

          {/* Spidey 3 (Right - Raimi/Comic Suit, pointing left towards Spidey 1) */}
          <g 
            onClick={() => handleSpideyClick(2)}
            className="cursor-pointer transition-transform hover:scale-105"
            transform="translate(320, 20)"
          >
            {/* Legs */}
            <path d="M60 140 L45 210 L30 215" stroke="#13459c" strokeWidth="14" strokeLinecap="round" />
            <path d="M30 215 L15 220" stroke="#e52521" strokeWidth="12" strokeLinecap="round" />
            <path d="M80 140 L95 210 L110 215" stroke="#13459c" strokeWidth="14" strokeLinecap="round" />
            <path d="M110 215 L125 220" stroke="#e52521" strokeWidth="12" strokeLinecap="round" />

            {/* Torso */}
            <ellipse cx="70" cy="100" rx="24" ry="34" fill="#e52521" stroke="#000" strokeWidth="4" />
            <path d="M52 90 Q48 115 55 130" stroke="#13459c" strokeWidth="10" fill="none" />
            <path d="M88 90 Q92 115 85 130" stroke="#13459c" strokeWidth="10" fill="none" />

            {/* Head facing left */}
            <circle cx="70" cy="50" r="22" fill="#e52521" stroke="#000" strokeWidth="4" />
            {/* Eyes */}
            <path d="M60 48 Q48 42 44 54 C50 60 56 58 60 48 Z" fill="#fff" stroke="#000" strokeWidth="3" />
            <path d="M78 48 Q70 42 68 54 C73 60 76 58 78 48 Z" fill="#fff" stroke="#000" strokeWidth="2" />

            {/* Pointing Arm extending left */}
            <path d="M50 85 L0 80 L-40 80" stroke="#e52521" strokeWidth="12" strokeLinecap="round" />
            <circle cx="-40" cy="80" r="6" fill="#e52521" stroke="#000" strokeWidth="2" />
            <path d="M-40 80 L-60 80" stroke="#e52521" strokeWidth="6" strokeLinecap="round" />
          </g>

        </svg>
      </div>

      <p className="text-white/70 text-xs font-mono-code mt-2 tracking-wider">
        [Klik salah satu Spider-Man untuk memicu dialog]
      </p>
    </div>
  );
};
