import React from 'react';

/**
 * High-fidelity vector illustrations and icons for the Spider-Man comic theme.
 */

export const SpideyMaskIcon: React.FC<{ className?: string; size?: number }> = ({ 
  className = "w-6 h-6", 
  size = 24 
}) => (
  <svg 
    viewBox="0 0 100 100" 
    width={size} 
    height={size} 
    className={`inline-block shrink-0 ${className}`}
    aria-hidden="true"
  >
    {/* Mask base */}
    <path 
      d="M50 6 C24 6 10 30 10 58 C10 80 32 94 50 98 C68 94 90 80 90 58 C90 30 76 6 50 6 Z" 
      fill="#e52521" 
      stroke="#000000" 
      strokeWidth="5" 
      strokeLinejoin="round"
    />
    {/* Web lines */}
    <path d="M50 6 L50 98" stroke="#000000" strokeWidth="2.5" />
    <path d="M10 58 Q50 68 90 58" fill="none" stroke="#000000" strokeWidth="2.5" />
    <path d="M16 40 Q50 50 84 40" fill="none" stroke="#000000" strokeWidth="2.5" />
    <path d="M22 75 Q50 82 78 75" fill="none" stroke="#000000" strokeWidth="2.5" />
    <path d="M50 58 L20 25" stroke="#000000" strokeWidth="2.5" />
    <path d="M50 58 L80 25" stroke="#000000" strokeWidth="2.5" />
    <path d="M50 58 L24 85" stroke="#000000" strokeWidth="2.5" />
    <path d="M50 58 L76 85" stroke="#000000" strokeWidth="2.5" />
    {/* Left Eye */}
    <path 
      d="M22 42 Q38 38 46 56 C40 64 30 64 22 42 Z" 
      fill="#ffffff" 
      stroke="#000000" 
      strokeWidth="5" 
      strokeLinejoin="round"
    />
    {/* Right Eye */}
    <path 
      d="M78 42 Q62 38 54 56 C60 64 70 64 78 42 Z" 
      fill="#ffffff" 
      stroke="#000000" 
      strokeWidth="5" 
      strokeLinejoin="round"
    />
  </svg>
);

export const SpiderWebCorner: React.FC<{ 
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  color?: string;
}> = ({ position = 'top-left', className = "w-20 h-20 opacity-30", color = "#ffffff" }) => {
  const getTransform = () => {
    switch (position) {
      case 'top-right': return 'scaleX(-1)';
      case 'bottom-left': return 'scaleY(-1)';
      case 'bottom-right': return 'scale(-1, -1)';
      default: return 'none';
    }
  };

  return (
    <svg 
      viewBox="0 0 100 100" 
      className={`pointer-events-none select-none absolute ${className}`}
      style={{ transform: getTransform() }}
      aria-hidden="true"
    >
      <path d="M0 0 L100 0" stroke={color} strokeWidth="1.5" />
      <path d="M0 0 L0 100" stroke={color} strokeWidth="1.5" />
      <path d="M0 0 L80 80" stroke={color} strokeWidth="1.5" />
      <path d="M0 0 L95 40" stroke={color} strokeWidth="1.2" />
      <path d="M0 0 L40 95" stroke={color} strokeWidth="1.2" />
      {/* Arcs */}
      <path d="M25 0 Q22 22 0 25" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M50 0 Q45 45 0 50" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M75 0 Q68 68 0 75" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M100 0 Q90 90 0 100" fill="none" stroke={color} strokeWidth="1.5" />
    </svg>
  );
};

export const HangingSpiderman: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative flex flex-col items-center select-none pointer-events-none ${className}`}>
    {/* Spider web string */}
    <div className="w-[2px] h-20 md:h-28 bg-white/70 shadow-[0_0_4px_white]"></div>
    
    {/* Upside-down hanging Spidey SVG */}
    <svg 
      viewBox="0 0 120 180" 
      className="w-20 h-32 md:w-28 md:h-40 -mt-2 animate-float"
      aria-hidden="true"
    >
      {/* Hanging Web Hand */}
      <circle cx="60" cy="8" r="7" fill="#e52521" stroke="#000000" strokeWidth="2.5" />
      
      {/* Arms reaching up */}
      <path d="M60 8 L44 34 L52 56" fill="none" stroke="#e52521" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 8 L76 34 L68 56" fill="none" stroke="#e52521" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Web sleeves overlay */}
      <path d="M60 8 L44 34 L52 56" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
      <path d="M60 8 L76 34 L68 56" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" />

      {/* Torso */}
      <path d="M42 54 C38 75 44 95 50 102 C56 102 64 102 70 102 C76 95 82 75 78 54 Z" fill="#e52521" stroke="#000000" strokeWidth="3" />
      {/* Blue sides */}
      <path d="M44 64 C41 78 45 88 48 96 C45 88 44 78 45 66 Z" fill="#13459c" stroke="#000000" strokeWidth="1.5" />
      <path d="M76 64 C79 78 75 88 72 96 C75 88 76 78 75 66 Z" fill="#13459c" stroke="#000000" strokeWidth="1.5" />
      {/* Spider chest logo */}
      <ellipse cx="60" cy="74" rx="4" ry="5" fill="#000000" />
      <path d="M60 72 L50 64 M60 72 L70 64 M60 76 L48 84 M60 76 L72 84" stroke="#000000" strokeWidth="2" />

      {/* Inverted Head (hanging down) */}
      <g transform="translate(60, 134) rotate(180) translate(-60, -134)">
        {/* Head */}
        <path 
          d="M60 106 C42 106 32 122 32 142 C32 158 46 168 60 170 C74 168 88 158 88 142 C88 122 78 106 60 106 Z" 
          fill="#e52521" 
          stroke="#000000" 
          strokeWidth="3" 
        />
        {/* Webbing on head */}
        <path d="M60 106 L60 170" stroke="#000000" strokeWidth="1.8" />
        <path d="M34 135 Q60 142 86 135" fill="none" stroke="#000000" strokeWidth="1.8" />
        <path d="M38 120 Q60 126 82 120" fill="none" stroke="#000000" strokeWidth="1.8" />
        <path d="M40 152 Q60 156 80 152" fill="none" stroke="#000000" strokeWidth="1.8" />
        {/* Big comic eyes */}
        <path d="M42 130 Q52 128 57 142 C52 148 45 147 42 130 Z" fill="#ffffff" stroke="#000000" strokeWidth="3" />
        <path d="M78 130 Q68 128 63 142 C68 148 75 147 78 130 Z" fill="#ffffff" stroke="#000000" strokeWidth="3" />
      </g>
    </svg>
  </div>
);

export const SwingingSpidermanGraphic: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 160 200" className={`w-36 h-44 drop-shadow-[4px_4px_0_rgba(0,0,0,0.8)] ${className}`} aria-hidden="true">
    {/* Web diagonal line */}
    <line x1="150" y1="0" x2="90" y2="70" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="4 2" />
    <line x1="150" y1="0" x2="90" y2="70" stroke="#000000" strokeWidth="1" />
    
    {/* Swinging Spiderman Body */}
    <g transform="rotate(-15 80 100)">
      {/* Right arm holding web */}
      <path d="M85 85 L95 65 L105 45" stroke="#e52521" strokeWidth="10" strokeLinecap="round" />
      <circle cx="105" cy="45" r="7" fill="#e52521" stroke="#000000" strokeWidth="2.5" />

      {/* Legs dynamic kicked back */}
      <path d="M55 125 L35 150 L20 170" stroke="#13459c" strokeWidth="11" strokeLinecap="round" />
      <path d="M20 170 L10 185" stroke="#e52521" strokeWidth="9" strokeLinecap="round" />
      <path d="M65 125 L75 155 L90 175" stroke="#13459c" strokeWidth="10" strokeLinecap="round" />
      <path d="M90 175 L102 185" stroke="#e52521" strokeWidth="9" strokeLinecap="round" />

      {/* Torso */}
      <ellipse cx="65" cy="110" rx="18" ry="24" fill="#e52521" stroke="#000000" strokeWidth="3" />
      <path d="M52 105 Q48 120 54 130" stroke="#13459c" strokeWidth="7" fill="none" />
      <path d="M78 105 Q82 120 76 130" stroke="#13459c" strokeWidth="7" fill="none" />
      
      {/* Chest Spider */}
      <circle cx="65" cy="110" r="4" fill="#000" />
      <path d="M65 110 L55 98 M65 110 L75 98 M65 110 L52 122 M65 110 L78 122" stroke="#000" strokeWidth="2" />

      {/* Head */}
      <circle cx="75" cy="80" r="17" fill="#e52521" stroke="#000000" strokeWidth="3" />
      {/* Mask webbing */}
      <path d="M75 63 L75 97" stroke="#000" strokeWidth="1.5" />
      <path d="M58 80 L92 80" stroke="#000" strokeWidth="1.5" />
      {/* Eyes */}
      <path d="M67 76 Q73 72 75 83 C71 87 68 85 67 76 Z" fill="#ffffff" stroke="#000" strokeWidth="2" />
      <path d="M85 76 Q79 72 77 83 C81 87 84 85 85 76 Z" fill="#ffffff" stroke="#000" strokeWidth="2" />

      {/* Left arm swinging out */}
      <path d="M50 95 L30 85 L18 70" stroke="#e52521" strokeWidth="9" strokeLinecap="round" />
      <path d="M18 70 L14 62" stroke="#e52521" strokeWidth="7" strokeLinecap="round" />
      <line x1="14" y1="62" x2="0" y2="45" stroke="#ffffff" strokeWidth="2" />
    </g>
  </svg>
);

export const MilesCrouchingSilhouette: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 100 80" className={`w-20 h-16 pointer-events-none select-none ${className}`} aria-hidden="true">
    {/* Dark superhero crouching silhouette with glowing red eyes */}
    <g fill="#0b101b" stroke="#000000" strokeWidth="2">
      {/* Crouched back and head */}
      <path d="M20 50 C22 35 35 25 50 25 C62 25 72 32 82 45 C78 52 70 56 60 56 C52 56 42 62 30 65 L20 50 Z" />
      {/* Bent knees */}
      <path d="M15 62 L25 45 L38 58 L32 72 Z" />
      <path d="M65 52 L80 42 L92 60 L80 72 Z" />
      {/* Hands on ground */}
      <circle cx="28" cy="73" r="5" fill="#0b101b" />
      <circle cx="78" cy="73" r="5" fill="#0b101b" />
    </g>
    {/* Red/White glowing eyes */}
    <ellipse cx="68" cy="35" rx="4" ry="2.5" fill="#e52521" transform="rotate(-15 68 35)" />
    <ellipse cx="68" cy="35" rx="2" ry="1.2" fill="#ffffff" transform="rotate(-15 68 35)" />
    <ellipse cx="76" cy="37" rx="3.5" ry="2" fill="#e52521" transform="rotate(-15 76 37)" />
  </svg>
);

/**
 * Graduation Avatar with Spiderman Mask and Mortarboard Academic Cap
 */
export const GraduationSpideyAvatar: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative flex items-center justify-center select-none ${className}`}>
    <div className="relative w-72 h-80 sm:w-84 sm:h-96 md:w-96 md:h-[420px] rounded-2xl bg-gradient-to-b from-[#144296] to-[#0c2a63] border-4 border-black comic-shadow-xl overflow-hidden flex flex-col items-center justify-end group">
      {/* Halftone dot pattern background */}
      <div className="absolute inset-0 halftone-bg opacity-30"></div>
      
      {/* Comic burst behind the character */}
      <div className="absolute top-12 w-64 h-64 rounded-full bg-gradient-to-tr from-amber-400/20 via-red-500/30 to-blue-400/20 blur-xl"></div>
      
      {/* "MY PORTOFOLIO" comic stickers on top */}
      <div className="absolute top-4 z-20 flex items-center gap-2">
        <span className="bg-[#e52521] text-white font-bungee text-xs sm:text-sm px-2.5 py-1 border-2 border-black comic-shadow -rotate-6">
          MY
        </span>
        <span className="bg-white text-black font-bungee text-sm sm:text-base px-3 py-1 border-2 border-black comic-shadow rotate-2">
          PORTOFOLIO
        </span>
      </div>

      {/* Character illustration */}
      <svg 
        viewBox="0 0 280 340" 
        className="relative z-10 w-full h-[88%] object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-105"
        aria-label="Usman Ramdani Spiderman Graduation Avatar"
      >
        <defs>
          <linearGradient id="togaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e2430" />
            <stop offset="100%" stopColor="#0b0e14" />
          </linearGradient>
          <linearGradient id="sashGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16a34a" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
        </defs>

        {/* Graduation Robe / Toga Body */}
        <path 
          d="M40 340 L50 200 L85 170 L140 185 L195 170 L230 200 L240 340 Z" 
          fill="url(#togaGrad)" 
          stroke="#000000" 
          strokeWidth="4" 
        />
        {/* Toga folds and pleats */}
        <path d="M100 210 L105 340" stroke="#000" strokeWidth="2.5" />
        <path d="M140 190 L140 340" stroke="#000" strokeWidth="3" />
        <path d="M175 210 L170 340" stroke="#000" strokeWidth="2.5" />
        <path d="M70 240 L78 340" stroke="#2a3344" strokeWidth="2" />
        <path d="M210 240 L202 340" stroke="#2a3344" strokeWidth="2" />

        {/* Graduation Sash (Samir/Kalung Kelulusan Hijau-Kuning) */}
        <path 
          d="M90 172 Q140 250 140 280 Q140 250 190 172 L205 178 Q150 265 140 300 Q130 265 75 178 Z" 
          fill="url(#sashGrad)" 
          stroke="#000000" 
          strokeWidth="3.5" 
        />
        {/* Sash Medallion / Liontin Kelulusan */}
        <circle cx="140" cy="295" r="14" fill="#facc15" stroke="#000000" strokeWidth="3" />
        <circle cx="140" cy="295" r="10" fill="#ca8a04" />
        <path d="M140 288 L142 293 L147 293 L143 296 L145 301 L140 298 L135 301 L137 296 L133 293 L138 293 Z" fill="#ffffff" />

        {/* Neck / Collar */}
        <path d="M115 160 L140 178 L165 160 L155 140 L125 140 Z" fill="#b91c1c" stroke="#000" strokeWidth="2.5" />

        {/* Head with Spider-Man Mask */}
        <path 
          d="M140 70 C105 70 85 100 85 138 C85 168 110 185 140 188 C170 185 195 168 195 138 C195 100 175 70 140 70 Z" 
          fill="#e52521" 
          stroke="#000000" 
          strokeWidth="4" 
        />
        {/* Spider Webbing on Mask */}
        <path d="M140 70 L140 188" stroke="#000000" strokeWidth="2.5" />
        <path d="M85 138 Q140 152 195 138" fill="none" stroke="#000000" strokeWidth="2.5" />
        <path d="M92 115 Q140 128 188 115" fill="none" stroke="#000000" strokeWidth="2.5" />
        <path d="M100 160 Q140 170 180 160" fill="none" stroke="#000000" strokeWidth="2.5" />
        <path d="M140 138 L95 95" stroke="#000" strokeWidth="2.2" />
        <path d="M140 138 L185 95" stroke="#000" strokeWidth="2.2" />
        <path d="M140 138 L100 175" stroke="#000" strokeWidth="2.2" />
        <path d="M140 138 L180 175" stroke="#000" strokeWidth="2.2" />

        {/* Mask White Comic Eyes */}
        <path 
          d="M102 118 Q124 112 135 136 C126 148 112 148 102 118 Z" 
          fill="#ffffff" 
          stroke="#000000" 
          strokeWidth="4.5" 
          strokeLinejoin="round"
        />
        <path 
          d="M178 118 Q156 112 145 136 C154 148 168 148 178 118 Z" 
          fill="#ffffff" 
          stroke="#000000" 
          strokeWidth="4.5" 
          strokeLinejoin="round"
        />

        {/* Academic Mortarboard Cap (Topi Toga Sarjana) */}
        <g id="graduationCap">
          {/* Cap Skull Base */}
          <path d="M108 76 C108 55 172 55 172 76 Z" fill="#0d1117" stroke="#000000" strokeWidth="3" />
          
          {/* Diamond Mortarboard top tilted slightly */}
          <polygon 
            points="140,25 215,55 140,82 65,55" 
            fill="#161b22" 
            stroke="#000000" 
            strokeWidth="4" 
          />
          {/* Cap Rim Shadow */}
          <polygon points="140,30 205,55 140,78 75,55" fill="#0b0e14" />
          
          {/* Center Button */}
          <circle cx="140" cy="55" r="5" fill="#facc15" stroke="#000000" strokeWidth="2" />
          
          {/* Tassel (Kuncir Kuning) */}
          <path d="M140 55 Q165 60 178 85 L182 120" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
          {/* Tassel Fringe */}
          <path d="M182 118 L180 135 M182 118 L183 136 M182 118 L185 134" stroke="#eab308" strokeWidth="3" strokeLinecap="round" />
          <circle cx="182" cy="118" r="3.5" fill="#ca8a04" />
        </g>
      </svg>

      {/* Graduation badge ribbon on corner */}
      <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-sm border-2 border-white px-2 py-0.5 text-[10px] font-mono-code text-white rounded">
        S.Kom. INCOMING 🕷️
      </div>
    </div>
  </div>
);

/**
 * Graduation ceremony B&W frame photo illustration
 */
export const GraduationCeremonyPhoto: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative bg-neutral-900 border-4 border-black comic-shadow-lg p-2.5 rounded-lg overflow-hidden group ${className}`}>
    {/* Halftone texture overlay */}
    <div className="absolute inset-0 halftone-bg-dark opacity-40 z-10 pointer-events-none"></div>
    
    {/* Red star sticker in top left */}
    <div className="absolute top-2 left-2 z-20 bg-[#e52521] text-white p-1 rounded-sm border-2 border-black comic-shadow-sm rotate-6">
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    </div>

    {/* B&W Stylized Graduation hall ceremony depiction */}
    <div className="relative w-full aspect-[4/3] bg-neutral-800 rounded overflow-hidden flex flex-col justify-end">
      <svg viewBox="0 0 400 300" className="w-full h-full object-cover filter grayscale contrast-125">
        {/* Background graduation hall crowd */}
        <rect width="400" height="300" fill="#1f242d" />
        {/* Auditorium background rows */}
        <path d="M0 80 Q200 60 400 80 L400 160 L0 160 Z" fill="#2c333f" />
        <circle cx="80" cy="110" r="18" fill="#171b22" />
        <circle cx="140" cy="105" r="18" fill="#171b22" />
        <circle cx="200" cy="112" r="18" fill="#171b22" />
        <circle cx="260" cy="108" r="18" fill="#171b22" />
        <circle cx="320" cy="114" r="18" fill="#171b22" />
        {/* Mortarboards in audience */}
        <polygon points="80,95 105,103 80,111 55,103" fill="#0b0e14" />
        <polygon points="140,90 165,98 140,106 115,98" fill="#0b0e14" />
        <polygon points="200,97 225,105 200,113 175,105" fill="#0b0e14" />
        <polygon points="260,93 285,101 260,109 235,101" fill="#0b0e14" />
        <polygon points="320,99 345,107 320,115 295,107" fill="#0b0e14" />

        {/* Foreground graduate: Smiling graduate holding certificate */}
        <g transform="translate(110, 80)">
          {/* Toga robe */}
          <path d="M-30 220 L0 110 L50 90 L90 90 L140 110 L170 220 Z" fill="#0b0e14" />
          <path d="M30 110 L70 190 L110 110" fill="#e2e8f0" stroke="#000" strokeWidth="2" />
          
          {/* Head & face */}
          <ellipse cx="70" cy="65" rx="30" ry="36" fill="#f8fafc" />
          <path d="M50 45 Q70 30 90 45" fill="#0f172a" />
          {/* Smiling features */}
          <ellipse cx="60" cy="62" rx="4" ry="4" fill="#0f172a" />
          <ellipse cx="80" cy="62" rx="4" ry="4" fill="#0f172a" />
          <path d="M58 78 Q70 90 82 78" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          <path d="M68 68 L72 73" stroke="#0f172a" strokeWidth="2" />

          {/* Mortarboard cap */}
          <polygon points="70,10 135,32 70,52 5,32" fill="#000000" stroke="#475569" strokeWidth="1.5" />
          <circle cx="70" cy="32" r="3.5" fill="#e2e8f0" />
          <path d="M70 32 Q95 40 105 60 L108 85" fill="none" stroke="#e2e8f0" strokeWidth="2.5" />

          {/* Graduation folder / certificate held */}
          <polygon points="10 170 45 150 90 200 55 220" fill="#334155" stroke="#000" strokeWidth="2" />
          <text x="35" y="190" fill="#ffffff" fontSize="9" fontWeight="bold" transform="rotate(35 35 190)">DIPLOMA</text>
        </g>
      </svg>
      <div className="absolute bottom-2 left-2 right-2 bg-black/80 px-2 py-1 text-center text-[11px] font-mono-code text-white border border-white/20">
        S1 INFORMATIKA • UNIVERSITAS FALETEHAN
      </div>
    </div>
  </div>
);
