import React, { useState } from 'react';
import { STATIC_PROFILE_IMAGE_PATH } from '../data/portfolioData';

export { STATIC_PROFILE_IMAGE_PATH };

interface GraduationAvatarProps {
  className?: string;
  imageSrc?: string;
}

export const GraduationAvatar: React.FC<GraduationAvatarProps> = ({
  className = '',
  imageSrc = STATIC_PROFILE_IMAGE_PATH,
}) => {
  // Hanya untuk fallback visual jika file /assets/profile/profile-usman.jpg belum ditaruh di folder public/assets/profile/
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      {/* Main Avatar Card Frame (Locked & Static Profile Photo) */}
      <div className="relative w-64 sm:w-72 md:w-80 h-84 sm:h-92 md:h-[400px] rounded-2xl bg-gradient-to-b from-[#144296] via-[#0d2f6d] to-[#071a3d] border-4 border-black comic-shadow-xl overflow-hidden flex flex-col items-center justify-end">
        {/* Halftone dot pattern background */}
        <div className="absolute inset-0 halftone-bg opacity-35 pointer-events-none"></div>

        {/* Ambient comic glow */}
        <div className="absolute top-6 w-64 h-64 rounded-full bg-gradient-to-tr from-amber-400/20 via-red-500/25 to-cyan-400/25 blur-2xl pointer-events-none"></div>

        {/* "MY PORTOFOLIO" comic stickers on top-left */}
        <div className="absolute top-3 left-3 z-25 flex items-center gap-1.5 pointer-events-none">
          <span className="bg-[#e52521] text-white font-bungee text-[10px] sm:text-xs px-2 py-0.5 border-2 border-black comic-shadow -rotate-6">
            MY
          </span>
          <span className="bg-white text-black font-bungee text-xs sm:text-sm px-2.5 py-0.5 border-2 border-black comic-shadow rotate-2">
            PORTOFOLIO
          </span>
        </div>

        {/* STATIC HARDCODED PROFILE IMAGE (TERKUNCI DARI FRONTEND) */}
        <div className="relative z-10 w-full h-full flex items-end justify-center overflow-hidden">
          {!imgError ? (
            <img
              src={imageSrc}
              alt="Usman Ramdani - Foto Profil"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <svg
              viewBox="0 0 280 340"
              className="w-full h-full object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.65)]"
              aria-label="Foto Profil Statis Usman Ramdani"
            >
              <defs>
                <linearGradient id="studioLightingStatic" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#0f172a" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#020617" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="togaRealGradStatic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#242b38" />
                  <stop offset="40%" stopColor="#151b24" />
                  <stop offset="100%" stopColor="#080b0f" />
                </linearGradient>
                <linearGradient id="sashRealGradStatic" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#15803d" />
                  <stop offset="35%" stopColor="#16a34a" />
                  <stop offset="65%" stopColor="#eab308" />
                  <stop offset="100%" stopColor="#15803d" />
                </linearGradient>
                <linearGradient id="realSkinStatic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fde2c7" />
                  <stop offset="55%" stopColor="#f4a873" />
                  <stop offset="100%" stopColor="#df8344" />
                </linearGradient>
              </defs>

              <circle cx="140" cy="130" r="100" fill="url(#studioLightingStatic)" />
              <path
                d="M20 340 L35 195 L80 162 L140 178 L200 162 L245 195 L260 340 Z"
                fill="url(#togaRealGradStatic)"
                stroke="#000000"
                strokeWidth="3.5"
              />
              <path d="M80 162 L96 340" stroke="#0f172a" strokeWidth="3" />
              <path d="M140 178 L140 340" stroke="#05070a" strokeWidth="4" />
              <path d="M200 162 L184 340" stroke="#0f172a" strokeWidth="3" />
              <polygon points="118,148 140,172 162,148 154,140 126,140" fill="#ffffff" stroke="#000" strokeWidth="1.5" />
              <polygon points="136,160 140,192 144,160" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
              <path
                d="M84 165 Q140 250 140 284 Q140 250 196 165 L212 172 Q152 272 140 306 Q128 272 68 172 Z"
                fill="url(#sashRealGradStatic)"
                stroke="#000000"
                strokeWidth="3.5"
              />
              <circle cx="140" cy="300" r="16" fill="#facc15" stroke="#000000" strokeWidth="3" />
              <circle cx="140" cy="300" r="12" fill="#ca8a04" />
              <polygon
                points="140,291 143,297 149,297 144,301 146,307 140,303 134,307 136,301 131,297 137,297"
                fill="#ffffff"
              />
              <path d="M116 156 L140 174 L164 156 L156 132 L124 132 Z" fill="url(#realSkinStatic)" stroke="#000" strokeWidth="2" />
              <ellipse cx="85" cy="124" rx="9" ry="14" fill="#f4a873" stroke="#000" strokeWidth="2.8" />
              <ellipse cx="195" cy="124" rx="9" ry="14" fill="#f4a873" stroke="#000" strokeWidth="2.8" />
              <path
                d="M140 66 C96 66 86 96 86 130 C86 164 108 186 140 188 C172 186 194 164 194 130 C194 96 184 66 140 66 Z"
                fill="url(#realSkinStatic)"
                stroke="#000000"
                strokeWidth="3.5"
              />
              <path d="M88 94 Q140 66 192 94 Q184 76 140 74 Q96 76 88 94 Z" fill="#171717" stroke="#000" strokeWidth="2.5" />
              <path d="M102 108 Q118 102 130 108" fill="none" stroke="#171717" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M150 108 Q162 102 178 108" fill="none" stroke="#171717" strokeWidth="4.2" strokeLinecap="round" />
              <ellipse cx="116" cy="118" rx="8" ry="6" fill="#ffffff" stroke="#000" strokeWidth="2.2" />
              <circle cx="116" cy="118" r="4.2" fill="#24140b" />
              <circle cx="118" cy="116.5" r="1.6" fill="#ffffff" />
              <ellipse cx="164" cy="118" rx="8" ry="6" fill="#ffffff" stroke="#000" strokeWidth="2.2" />
              <circle cx="164" cy="118" r="4.2" fill="#24140b" />
              <circle cx="166" cy="116.5" r="1.6" fill="#ffffff" />
              <path d="M140 112 L138 133 L144 135" fill="none" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M116 148 Q140 169 164 148 Z" fill="#881337" stroke="#000" strokeWidth="2.5" />
              <path d="M121 149 Q140 161 159 149 Z" fill="#ffffff" />
              <g>
                <path d="M108 72 C108 52 172 52 172 72 Z" fill="#0d1117" stroke="#000000" strokeWidth="3" />
                <polygon points="140,20 220,52 140,80 60,52" fill="#161b22" stroke="#000000" strokeWidth="4" />
                <polygon points="140,25 210,52 140,76 70,52" fill="#0a0d12" />
                <circle cx="140" cy="52" r="5" fill="#facc15" stroke="#000000" strokeWidth="2" />
                <path d="M140 52 Q166 56 182 82 L186 120" fill="none" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="186" cy="118" r="3.5" fill="#ca8a04" />
              </g>
            </svg>
          )}
        </div>

        {/* Static bottom identity badge */}
        <div className="absolute bottom-2.5 inset-x-3 z-30 flex justify-center pointer-events-none">
          <div className="bg-black/90 backdrop-blur-sm border-2 border-white px-3 py-1 text-[11px] font-mono-code text-white rounded-full flex items-center gap-1.5 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="text-yellow-300 font-bold">USMAN RAMDANI • AI/ML & WEB DEV</span>
          </div>
        </div>
      </div>
    </div>
  );
};
