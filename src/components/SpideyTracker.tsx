import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  Navigation, 
  Volume2, 
  VolumeX, 
  Radio, 
  ZoomIn, 
  ZoomOut,
  Target,
  ExternalLink
} from 'lucide-react';
import { soundFx } from '../utils/audio';

export const SpideyTracker: React.FC = () => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>("SENSORS ACTIVE • TARGET ACQUIRED IN CILEGON, BANTEN");

  const handleZoom = (delta: number) => {
    soundFx.playComicPop();
    setZoomLevel((prev) => Math.min(Math.max(prev + delta, 0.8), 1.8));
  };

  const handleGetDirections = () => {
    soundFx.playThwip();
    setStatusMessage("CALCULATING WEB-SLINGING ROUTE TO CILEGON, BANTEN...");
    window.open('https://maps.google.com/?q=Cilegon,+Banten', '_blank');
  };

  const toggleSound = () => {
    const isPlaying = soundFx.toggleBgm();
    setIsAudioMuted(!isPlaying);
  };

  return (
    <section className="relative w-full bg-[#0a1e45] py-12 px-4 sm:px-6 lg:px-8 border-b-4 border-black overflow-hidden">
      
      {/* Background cyber grid */}
      <div className="absolute inset-0 spider-web-grid opacity-30 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Futuristic HUD Outer Frame */}
        <div className="relative bg-[#06142e] border-4 border-[#38bdf8] rounded-xl overflow-hidden comic-shadow-xl shadow-[0_0_20px_rgba(56,189,248,0.3)]">
          
          {/* Top HUD Bar */}
          <div className="bg-[#0b2452] border-b-2 border-[#38bdf8] p-3 flex flex-wrap items-center justify-between gap-3">
            
            {/* Left: Tab Title */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1 bg-[#06142e] border border-cyan-400 rounded text-cyan-300 font-mono-code text-xs font-bold uppercase tracking-wider">
                <Radio size={14} className="text-[#e52521] animate-pulse" />
                <span>SPIDEY TRACKER</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono-code text-cyan-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>RADAR LIVE FEED</span>
              </div>
            </div>

            {/* Right: Location Pill */}
            <div className="flex items-center gap-2 bg-[#06142e] border border-cyan-500/40 px-3 py-1 rounded text-xs font-mono-code text-white">
              <MapPin size={13} className="text-[#e52521]" />
              <span className="font-semibold">Cilegon, Banten, Indonesia</span>
              <a 
                href="https://maps.google.com/?q=Cilegon,+Banten" 
                target="_blank" 
                rel="noreferrer"
                className="text-cyan-400 hover:text-white ml-1"
                title="Buka Peta Luar"
              >
                <ExternalLink size={12} />
              </a>
            </div>

          </div>

          {/* Map Viewport Area */}
          <div className="relative w-full h-[360px] sm:h-[420px] bg-[#1a2332] overflow-hidden cursor-grab active:cursor-grabbing select-none">
            
            {/* Stylized Vector Radar Map Graphic Centered on Cilegon & Banten */}
            <div 
              className="absolute inset-0 transition-transform duration-300 flex items-center justify-center"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <svg 
                viewBox="0 0 1000 650" 
                className="w-full h-full object-cover filter contrast-125"
                aria-label="Cilegon Banten Cyber Map"
              >
                <defs>
                  {/* Radar Gradient */}
                  <radialGradient id="radarSweepGrad2" cx="42%" cy="48%" r="48%">
                    <stop offset="0%" stopColor="rgba(56, 189, 248, 0.28)" />
                    <stop offset="70%" stopColor="rgba(229, 37, 33, 0.18)" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                  
                  {/* Grid Pattern */}
                  <pattern id="hudGrid2" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="1" />
                  </pattern>
                </defs>

                {/* Base Landmass (Banten Coastline, Cilegon, Merak, Sunda Strait) */}
                <rect width="1000" height="650" fill="#202938" />
                <rect width="1000" height="650" fill="url(#hudGrid2)" />

                {/* Sunda Strait / Selat Sunda water mass on the west & north */}
                <path 
                  d="M0 0 L1000 0 L1000 110 Q700 130 550 100 Q380 140 280 200 Q150 280 120 450 Q90 560 0 650 Z" 
                  fill="#141e2b" 
                  stroke="#38bdf8" 
                  strokeWidth="2" 
                />
                <text x="70" y="200" fill="#38bdf8" opacity="0.45" fontSize="18" fontFamily="monospace" letterSpacing="4" transform="rotate(-35 70 200)">
                  SELAT SUNDA (SUNDA STRAIT)
                </text>

                {/* Main Expressways / Arterial Road Lines */}
                <g stroke="#475569" strokeWidth="3" fill="none">
                  {/* Tangerang - Merak Toll Road (Tol Tangerang-Merak) */}
                  <path d="M300 160 Q440 320 620 400 L950 430" stroke="#64748b" strokeWidth="6" />
                  <path d="M300 160 Q440 320 620 400 L950 430" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="6 4" />

                  {/* Jalan Raya Anyer - Cilegon Coastal Road */}
                  <path d="M140 560 Q200 450 380 340 L520 330" stroke="#38bdf8" strokeWidth="3.5" />
                  
                  {/* Cilegon to Merak Port Arterial */}
                  <path d="M380 340 L300 160" stroke="#64748b" strokeWidth="4.5" />

                  {/* Cilegon to Serang Highway */}
                  <path d="M440 320 Q620 360 820 420" stroke="#334155" strokeWidth="3" />
                  <path d="M380 340 Q520 460 700 520" stroke="#334155" strokeWidth="2.5" />
                </g>

                {/* Cilegon City Administrative Boundary (Red Dashed Border) */}
                <path 
                  d="M260 220 Q440 180 540 280 Q560 420 460 480 Q320 460 220 350 Z" 
                  fill="rgba(229, 37, 33, 0.1)" 
                  stroke="#e52521" 
                  strokeWidth="2.5" 
                  strokeDasharray="8 4" 
                />

                {/* Key Geographic Landmarks in Banten */}
                
                {/* 1. CILEGON CENTER (BASE HQ) */}
                <g transform="translate(410, 320)">
                  <circle cx="0" cy="0" r="22" fill="rgba(229, 37, 33, 0.3)" className="animate-ping" />
                  <circle cx="0" cy="0" r="11" fill="#e52521" stroke="#fff" strokeWidth="2.5" />
                  <circle cx="0" cy="0" r="3.5" fill="#fff" />
                  <text x="20" y="6" fill="#ffffff" fontWeight="bold" fontSize="24" fontFamily="sans-serif">Cilegon</text>
                  <text x="20" y="26" fill="#38bdf8" fontSize="13" fontFamily="monospace" fontWeight="bold">BASE HQ • USMAN</text>
                  <text x="20" y="42" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">Kota Baja • Banten</text>
                </g>

                {/* 2. Pelabuhan Merak */}
                <g transform="translate(290, 160)">
                  <rect x="-10" y="-10" width="20" height="20" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" transform="rotate(45)" />
                  <text x="20" y="-2" fill="#e2e8f0" fontWeight="bold" fontSize="13" fontFamily="sans-serif">Pelabuhan Merak</text>
                  <text x="20" y="14" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">Gerbang Selat Sunda</text>
                </g>

                {/* 3. Kawasan Industri Krakatau Steel */}
                <g transform="translate(320, 380)">
                  <circle cx="0" cy="0" r="6" fill="#f59e0b" stroke="#000" strokeWidth="1.5" />
                  <text x="14" y="4" fill="#fbbf24" fontSize="12" fontFamily="sans-serif" fontWeight="bold">Krakatau Steel Industrial Hub</text>
                </g>

                {/* 4. Universitas Faletehan & Kota Serang */}
                <g transform="translate(760, 420)">
                  <circle cx="0" cy="0" r="9" fill="#38bdf8" stroke="#fff" strokeWidth="2" />
                  <text x="16" y="2" fill="#f8fafc" fontWeight="bold" fontSize="17" fontFamily="sans-serif">Serang</text>
                  <text x="16" y="20" fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">🎓 UNIVERSITAS FALETEHAN</text>
                  <text x="16" y="34" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">Fakultas Sains & Informatika</text>
                </g>

                {/* 5. SMA Negeri 5 Cilegon */}
                <g transform="translate(480, 260)">
                  <circle cx="0" cy="0" r="6" fill="#facc15" stroke="#000" strokeWidth="1.5" />
                  <text x="12" y="4" fill="#fef08a" fontSize="11" fontFamily="sans-serif">🏫 SMAN 5 Cilegon (Alumni IPS)</text>
                </g>

                {/* 6. Anyer Beach Coastline */}
                <g transform="translate(180, 520)">
                  <circle cx="0" cy="0" r="6" fill="#38bdf8" />
                  <text x="14" y="4" fill="#cbd5e1" fontSize="13" fontFamily="sans-serif">Pantai Anyer</text>
                </g>

                {/* Rotating Cyber Radar Circles centered on Cilegon HQ */}
                <g transform="translate(410, 320)">
                  <circle cx="0" cy="0" r="85" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="0" cy="0" r="160" fill="none" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1" />
                  <circle cx="0" cy="0" r="240" fill="none" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1" strokeDasharray="8 6" />

                  {/* Sweeping Radar Arm */}
                  <g className="radar-sweep-anim">
                    <line x1="0" y1="0" x2="240" y2="0" stroke="#38bdf8" strokeWidth="2" />
                    <path d="M0 0 L230 60 A 240 240 0 0 0 240 0 Z" fill="url(#radarSweepGrad2)" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Left HUD Control Badges */}
            <div className="absolute top-4 left-4 z-20 flex flex-col space-y-2">
              <div className="w-7 h-7 rounded bg-[#06142e] border-2 border-emerald-400 flex items-center justify-center text-emerald-400">
                <Target size={14} className="animate-spin" />
              </div>
              <div className="w-7 h-7 rounded bg-[#06142e] border-2 border-[#e52521] flex items-center justify-center text-[#e52521]">
                <Radio size={14} />
              </div>
              <div className="w-7 h-7 rounded bg-[#06142e] border-2 border-cyan-400 flex items-center justify-center text-cyan-400">
                <Compass size={14} />
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="absolute top-4 right-4 z-20 flex flex-col space-y-1">
              <button
                onClick={() => handleZoom(0.2)}
                className="w-8 h-8 rounded bg-[#06142e] border-2 border-cyan-400 text-white flex items-center justify-center hover:bg-cyan-900 transition-colors"
                title="Zoom In"
              >
                <ZoomIn size={16} />
              </button>
              <button
                onClick={() => handleZoom(-0.2)}
                className="w-8 h-8 rounded bg-[#06142e] border-2 border-cyan-400 text-white flex items-center justify-center hover:bg-cyan-900 transition-colors"
                title="Zoom Out"
              >
                <ZoomOut size={16} />
              </button>
            </div>

            {/* Center Hint Overlay */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 pointer-events-none bg-black/60 backdrop-blur-sm px-3 py-1 rounded border border-white/20 text-[11px] font-mono-code text-white/80">
              Cilegon & Banten Radar Active
            </div>

            {/* Bottom-Left GET DIRECTIONS Button */}
            <div className="absolute bottom-4 left-4 z-20">
              <button
                onClick={handleGetDirections}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#e52521] hover:bg-[#c91815] text-white font-russo text-xs sm:text-sm tracking-wider uppercase border-2 border-black comic-shadow transition-transform active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
              >
                <Navigation size={15} />
                <span>GET DIRECTIONS (CILEGON)</span>
              </button>
            </div>

            {/* Bottom-Right Audio & Mute Toggle */}
            <div className="absolute bottom-4 right-4 z-20">
              <button
                onClick={toggleSound}
                className="p-2 rounded bg-[#06142e] border-2 border-cyan-400 text-white hover:bg-[#0c2a5e] transition-colors"
                title={isAudioMuted ? "Unmute Radar Beeps" : "Mute Radar Beeps"}
              >
                {isAudioMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>

          </div>

          {/* Bottom HUD Ticker Bar */}
          <div className="bg-[#0b2452] border-t-2 border-[#38bdf8] py-2 px-4 flex items-center justify-between overflow-hidden">
            <div className="flex items-center space-x-6 text-[11px] font-mono-code text-cyan-300 uppercase tracking-widest whitespace-nowrap overflow-x-auto">
              <span>CILEGON RADAR TRACKER</span>
              <span className="text-[#e52521]">◆</span>
              <span>KRAKATAU STEEL & MERAK ROUTE</span>
              <span className="text-[#e52521]">◆</span>
              <span>UNIVERSITAS FALETEHAN CONNECTED</span>
              <span className="text-[#e52521]">◆</span>
              <span className="text-emerald-400 font-bold">{statusMessage}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
