import React from 'react';
import { 
  Building2, 
  Users, 
  Calendar
} from 'lucide-react';
import { SpiderWebCorner, SpideyMaskIcon } from './SpideyGraphics';
import { soundFx } from '../utils/audio';

export interface OrganizationItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  level: string;
  levelBadge: string;
  category: string; 
  institution: string;
  isUniversityLevel?: boolean;
}

export const organizationData: OrganizationItem[] = [
  {
    id: 'bem-uf',
    organization: 'Badan Eksekutif Mahasiswa (BEM) Universitas Faletehan',
    role: 'Staff Kementerian Dalam Negeri (Kemendagri)',
    period: '2025–2026',
    level: 'Tingkat Universitas',
    levelBadge: 'UNIVERSITY LEVEL',
    category: 'Student Government / University Organization',
    institution: 'Universitas Faletehan',
    isUniversityLevel: true,
  },
  {
    id: 'hmps-if',
    organization: 'Himpunan Mahasiswa Program Studi (HMPS) Informatika',
    role: 'Ketua Umum',
    period: '2024–2025',
    level: 'Tingkat Program Studi',
    levelBadge: 'DEPARTMENT LEVEL',
    category: 'Student Association / Department Level',
    institution: 'Universitas Faletehan',
    isUniversityLevel: false,
  },
];

export const OrganizationSection: React.FC = () => {
  return (
    <section id="organisasi" className="relative w-full bg-[#103d94] py-16 md:py-20 halftone-bg overflow-hidden border-b-4 border-black">
      {/* Spiderweb corners */}
      <SpiderWebCorner position="top-left" className="top-0 left-0 w-36 h-36 opacity-25 pointer-events-none" />
      <SpiderWebCorner position="bottom-right" className="bottom-0 right-0 w-36 h-36 opacity-25 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header: Angled Comic Ribbon */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2.5 px-6 py-2.5 bg-[#e52521] text-white font-russo text-lg sm:text-xl md:text-2xl uppercase tracking-wider border-3 border-black comic-shadow-lg -rotate-1 mb-3">
            <SpideyMaskIcon size={24} className="filter drop-shadow" />
            <span>PENGALAMAN ORGANISASI</span>
          </div>
          <p className="font-mono-code text-xs sm:text-sm text-cyan-200 tracking-wide max-w-xl">
            Rekam jejak kepemimpinan, kontribusi institusional, dan kolaborasi aktif tingkat kampus
          </p>
        </div>

        {/* Organization Timeline & Cards */}
        <div className="space-y-5">
          {organizationData.map((item, index) => {
            return (
              <div
                key={item.id}
                onMouseEnter={() => soundFx.playComicPop()}
                className={`relative bg-[#0c265a] border-3 border-black p-5 sm:p-6 rounded-xl comic-shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#facc15] ${
                  item.isUniversityLevel ? 'ring-2 ring-yellow-400/60 shadow-[0_0_20px_rgba(250,204,21,0.2)]' : ''
                }`}
              >
                {/* Comic Card Tagline Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    {/* Index Number Badge */}
                    <span className="w-7 h-7 rounded bg-[#e52521] text-white font-bungee text-xs flex items-center justify-center border-2 border-black comic-shadow-sm">
                      #{index + 1}
                    </span>

                    {/* Level Badge */}
                    <span 
                      className={`px-3 py-1 font-russo text-[11px] sm:text-xs rounded border-2 border-black tracking-wider uppercase comic-shadow-sm ${
                        item.isUniversityLevel 
                          ? 'bg-gradient-to-r from-[#facc15] to-amber-400 text-black font-black animate-pulse'
                          : 'bg-[#091b40] text-cyan-300'
                      }`}
                    >
                      {item.isUniversityLevel ? '★ ' + item.levelBadge : item.levelBadge}
                    </span>

                    <span className="text-xs font-mono-code text-white/70 hidden md:inline">
                      • {item.level}
                    </span>
                  </div>

                  {/* Period with Calendar Icon */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#061533] border border-black rounded text-xs font-mono-code text-amber-300 font-bold">
                    <Calendar size={13} className="text-[#e52521]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Organization Name & Role */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  
                  {/* Left (8 cols): Organization & Role Title */}
                  <div className="lg:col-span-8 space-y-1.5">
                    <h3 className="font-russo text-lg sm:text-xl md:text-2xl text-white tracking-wide flex items-center gap-2">
                      {item.isUniversityLevel && (
                        <span className="text-yellow-400 text-lg">⚡</span>
                      )}
                      <span>{item.organization}</span>
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <span className="text-sm sm:text-base font-bold text-yellow-300 font-mono-code">
                        Jabatan: {item.role}
                      </span>
                      <span className="text-white/40 hidden sm:inline">•</span>
                      <span className="text-xs font-mono-code text-cyan-200">
                        {item.institution}
                      </span>
                    </div>
                  </div>

                  {/* Right (4 cols): Category Metadata Box */}
                  <div className="lg:col-span-4 flex lg:justify-end">
                    <div className="w-full lg:w-auto px-3.5 py-2 bg-[#081b40] border-2 border-black rounded-lg comic-shadow-sm flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded bg-[#e52521] border border-black flex items-center justify-center text-white shrink-0">
                        {item.isUniversityLevel ? (
                          <Building2 size={16} />
                        ) : (
                          <Users size={16} />
                        )}
                      </div>
                      <div className="text-left">
                        <span className="block text-[10px] font-mono-code text-white/60 uppercase">Kategori Organisasi</span>
                        <span className="block text-xs font-mono-code text-white font-semibold">{item.category}</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Banner Accent */}
        <div className="mt-8 p-4 bg-[#091f47] border-2 border-black rounded-xl comic-shadow text-center">
          <p className="font-russo text-xs sm:text-sm text-cyan-200 tracking-wide">
            ★ DEDIKASI KEPEMIMPINAN BERKELANJUTAN — DARI TINGKAT PROGRAM STUDI (HMPS INFORMATIKA) HINGGA TINGKAT UNIVERSITAS DI BEM UNIVERSITAS FALETEHAN
          </p>
        </div>

      </div>
    </section>
  );
};
