import React, { useState } from 'react';
import { Download, Github, MapPin, GraduationCap, Code2, Check, ExternalLink, X, Calendar, Users } from 'lucide-react';
import { SpiderWebCorner, SwingingSpidermanGraphic } from './SpideyGraphics';
import { soundFx } from '../utils/audio';
import { organizationData } from './OrganizationSection';

interface EducationItem {
  id: string;
  badge: string;
  degree: string;
  institution: string;
  period: string;
  major: string;
  location: string;
}

const educationHistory: EducationItem[] = [
  {
    id: 's1-uf',
    badge: 'PENDIDIKAN TINGGI (S1)',
    degree: 'Sarjana Komputer (S1)',
    institution: 'Universitas Faletehan',
    period: '2023 — Sekarang (Mahasiswa Aktif)',
    major: 'Informatika',
    location: 'Serang / Banten',
  },
  {
    id: 'sma5-cilegon',
    badge: 'PENDIDIKAN MENENGAH (SMA)',
    degree: 'Sekolah Menengah Atas (SMA)',
    institution: 'SMA Negeri 5 Cilegon',
    period: '2020 - 2023 (Alumni)',
    major: 'Ilmu Pengetahuan Sosial (IPS)',
    location: 'Cilegon, Banten',
  },
];

export const AboutSection: React.FC = () => {
  const [showCvModal, setShowCvModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'profil' | 'pendidikan' | 'organisasi'>('profil');

  const handleDownloadCv = () => {
    soundFx.playComicPop();
    setShowCvModal(true);
  };

  return (
    <section id="tentang" className="relative w-full bg-[#13459c] py-16 md:py-24 halftone-bg overflow-hidden border-b-4 border-black">
      {/* Spider-web corner decorations */}
      <SpiderWebCorner position="top-left" className="top-0 left-0 w-32 h-32 opacity-20" />
      <SpiderWebCorner position="bottom-right" className="bottom-0 right-0 w-32 h-32 opacity-20" />

      {/* Spiderman swinging from the top corner */}
      <div className="absolute top-2 right-4 md:right-16 z-20 pointer-events-none hidden md:block">
        <SwingingSpidermanGraphic className="w-28 h-36" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Comic Card Container */}
        <div className="relative bg-[#0d2a66] border-4 border-black rounded-2xl p-6 sm:p-8 md:p-10 comic-shadow-xl overflow-hidden">

          {/* Subtle inside web lines */}
          <div className="absolute inset-0 spider-web-grid opacity-30 pointer-events-none"></div>

          {/* Red Star Sticker on Top-Left */}
          <div className="absolute top-4 left-4 z-20 bg-[#e52521] text-white p-1.5 rounded border-2 border-black comic-shadow-sm rotate-6">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>

          {/* Section Header Name */}
          <div className="pl-10 mb-4 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-russo text-3xl sm:text-4xl md:text-5xl text-white tracking-wider drop-shadow-[2px_2px_0_#000]">
              USMAN RAMDANI
            </h2>

            {/* Toggle Tabs between Profile, Education, and Organization */}
            <div className="flex flex-wrap items-center gap-2 bg-[#081a3d] p-1.5 rounded-lg border-2 border-black comic-shadow-sm">
              <button
                onClick={() => {
                  soundFx.playComicPop();
                  setActiveTab('profil');
                }}
                className={`px-3 py-1 text-xs font-russo uppercase tracking-wider rounded border transition-all cursor-pointer ${
                  activeTab === 'profil'
                    ? 'bg-[#e52521] text-white border-black'
                    : 'text-white/70 hover:text-white border-transparent'
                }`}
              >
                PROFIL & VISI
              </button>
              <button
                onClick={() => {
                  soundFx.playComicPop();
                  setActiveTab('pendidikan');
                }}
                className={`px-3 py-1 text-xs font-russo uppercase tracking-wider rounded border transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'pendidikan'
                    ? 'bg-[#e52521] text-white border-black'
                    : 'text-white/70 hover:text-white border-transparent'
                }`}
              >
                <GraduationCap size={14} />
                <span>PENDIDIKAN</span>
              </button>
              <button
                onClick={() => {
                  soundFx.playComicPop();
                  setActiveTab('organisasi');
                }}
                className={`px-3 py-1 text-xs font-russo uppercase tracking-wider rounded border transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'organisasi'
                    ? 'bg-[#e52521] text-white border-black shadow-[0_0_8px_rgba(229,37,33,0.5)]'
                    : 'text-white/70 hover:text-white border-transparent'
                }`}
              >
                <Users size={14} />
                <span>ORGANISASI</span>
              </button>
            </div>
          </div>

          {/* Comic Hero Quote Banner */}
          <div className="mb-8 p-3 sm:p-4 bg-[#0a1f47] border-2 border-black rounded-lg comic-shadow">
            <p className="font-russo text-xs sm:text-sm md:text-base leading-snug tracking-wide text-white uppercase">
              KEKUATAN SEJATI BUKAN DATANG DARI GIGITAN LABA-LABA, TAPI DARI{' '}
              <span className="inline-block bg-[#e52521] text-white px-2 py-0.5 border border-black rounded comic-shadow-sm font-black mx-1">
                KETEKUNAN DAN DISIPLIN DIRI
              </span>{' '}
              UNTUK TERUS BERKEMBANG.
            </p>
          </div>

          {/* TAB 1: PROFIL & VISI */}
          {activeTab === 'profil' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

              {/* Left Column: Foto Profil (5 cols) */}
              <div className="md:col-span-5 flex justify-center">
                <div className="w-full max-w-sm">
                  <div className="relative border-4 border-black rounded-lg comic-shadow overflow-hidden bg-[#081a3d]">
                    {/* Star sticker */}
                    <div className="absolute top-2 left-2 z-10 bg-[#e52521] text-white p-1 rounded border-2 border-black rotate-6">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>

                    <img
                      src="/assets/profile/profil.jpeg"
                      alt="Usman Ramdani"
                      className="w-full aspect-[4/5] object-cover object-top"
                    />

                    {/* Caption */}
                    <div className="absolute bottom-2 left-2 right-2 bg-black/80 border border-white/30 text-center text-[10px] sm:text-xs font-mono-code text-white py-1 tracking-wider">
                      S1 INFORMATIKA • UNIVERSITAS FALETEHAN
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Concise Bio, Stat Cards, and Action CTAs (7 cols) */}
              <div className="md:col-span-7 flex flex-col space-y-5">

                {/* Deskripsi Singkat & Padat */}
                <p className="text-white/95 text-sm sm:text-base leading-relaxed font-normal">
                  Saya <span className="font-bold text-white">Usman Ramdani</span>, mahasiswa S1 Informatika di <span className="text-cyan-300 font-semibold">Universitas Faletehan</span> asal Cilegon, Banten yang berfokus pada <span className="text-yellow-300 font-semibold">Artificial Intelligence & Machine Learning</span>, <span className="text-yellow-300 font-semibold">Web/Mobile Development</span>, dan <span className="text-yellow-300 font-semibold">UI/UX Design</span>.
                </p>

                {/* 3 Info Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">

                  {/* 1. ASAL */}
                  <div className="bg-[#0b214f] border-2 border-black p-3 rounded-lg comic-shadow-sm flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-russo text-cyan-300 uppercase tracking-wider mb-1">
                      <MapPin size={14} className="text-[#e52521]" />
                      <span>ASAL</span>
                    </div>
                    <span className="font-russo text-xs sm:text-sm text-white tracking-wide">
                      CILEGON, BANTEN - INDONESIA
                    </span>
                  </div>

                  {/* 2. PENDIDIKAN */}
                  <div className="bg-[#0b214f] border-2 border-black p-3 rounded-lg comic-shadow-sm flex flex-col justify-between gap-1">
                    <div className="flex items-center gap-1.5 text-xs font-russo text-cyan-300 uppercase tracking-wider mb-1">
                      <GraduationCap size={14} className="text-[#e52521]" />
                      <span>PENDIDIKAN</span>
                    </div>
                    <span className="font-russo text-xs sm:text-sm text-white tracking-wide">
                      S1 INFORMATIKA (UF)
                    </span>
                    <span className="font-russo text-[11px] text-cyan-200 tracking-wide">
                      IPS (SMA NEGERI 5 CILEGON)
                    </span>
                  </div>

                  {/* 3. FOKUS UTAMA */}
                  <div className="bg-[#0b214f] border-2 border-black p-3 rounded-lg comic-shadow-sm flex flex-col justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-russo text-cyan-300 uppercase tracking-wider mb-1">
                      <Code2 size={14} className="text-[#e52521]" />
                      <span>FOKUS UTAMA</span>
                    </div>
                    <span className="font-russo text-xs sm:text-sm text-white tracking-wide">
                      AI / ML / WEB DEV / DESIGN
                    </span>
                  </div>

                </div>

                {/* Action Buttons: DOWNLOAD CV & GITHUB */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={handleDownloadCv}
                    className="flex items-center gap-2 px-6 py-2.5 bg-[#e52521] hover:bg-[#cf1a17] text-white font-russo text-sm uppercase tracking-wider border-2 border-black comic-shadow transition-transform active:translate-x-1 active:translate-y-1 cursor-pointer"
                  >
                    <Download size={16} />
                    <span>DOWNLOAD CV →</span>
                  </button>

                  <a
                    href="https://github.com/usmann18"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => soundFx.playThwip()}
                    className="flex items-center gap-2 px-5 py-2.5 bg-[#0b172d] hover:bg-[#000000] text-white font-russo text-sm uppercase tracking-wider border-2 border-black comic-shadow transition-transform active:translate-x-1 active:translate-y-1"
                  >
                    <Github size={16} />
                    <span>GITHUB</span>
                  </a>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: RIWAYAT PENDIDIKAN (TANPA DESKRIPSI) */}
          {activeTab === 'pendidikan' && (
            <div className="space-y-6 pt-2">
              <div className="flex items-center justify-between border-b border-white/20 pb-3">
                <div className="flex items-center gap-2">
                  <GraduationCap className="text-[#e52521] w-6 h-6" />
                  <h3 className="font-russo text-xl sm:text-2xl text-white tracking-wide">
                    RIWAYAT PENDIDIKAN
                  </h3>
                </div>
              </div>

              {/* Education Timeline Cards (2 Kolom: Universitas Faletehan & SMA Negeri 5 Cilegon) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {educationHistory.map((edu) => (
                  <div
                    key={edu.id}
                    className="relative bg-[#091f47] border-3 border-black p-6 rounded-xl comic-shadow-lg flex flex-col justify-between hover:border-[#e52521] transition-all"
                  >
                    {/* Corner badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-2.5 py-1 bg-[#e52521] text-white font-bungee text-xs rounded border border-black comic-shadow-sm">
                        {edu.badge}
                      </span>
                      <span className="text-xs font-mono-code text-cyan-300 flex items-center gap-1">
                        <Calendar size={13} />
                        {edu.period}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-russo text-xl text-white mb-1">
                        {edu.institution}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-yellow-300 font-bold">
                        <span>{edu.degree}</span>
                        <span>•</span>
                        <span className="text-cyan-200">{edu.major}</span>
                      </div>
                    </div>

                    {/* Bottom Location */}
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono-code text-white/60">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-[#e52521]" />
                        {edu.location}
                      </span>
                      <span className="text-emerald-400 font-semibold">Terverifikasi</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PENGALAMAN ORGANISASI */}
          {activeTab === 'organisasi' && (
            <div className="space-y-6 pt-2">
              <div className="flex items-center justify-between border-b border-white/20 pb-3">
                <div className="flex items-center gap-2">
                  <Users className="text-[#e52521] w-6 h-6" />
                  <h3 className="font-russo text-xl sm:text-2xl text-white tracking-wide">
                    PENGALAMAN ORGANISASI KAMPUS & KEPEMIMPINAN
                  </h3>
                </div>
                <span className="text-xs font-mono-code text-cyan-300 hidden sm:inline">
                  Tingkat Program Studi & Universitas
                </span>
              </div>

              Organization Cards Grid
              <div className="space-y-4">
                {organizationData.map((org, idx) => (
                  <div
                    key={org.id}
                    className={`relative bg-[#091f47] border-3 border-black p-5 rounded-xl comic-shadow-lg transition-all hover:border-[#facc15] ${
                      org.isUniversityLevel ? 'ring-2 ring-yellow-400/50 shadow-[0_0_15px_rgba(250,204,21,0.25)]' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-[#e52521] text-white font-bungee text-xs rounded border border-black">
                          #{idx + 1}
                        </span>
                        <span className={`px-2.5 py-0.5 font-russo text-xs rounded border border-black uppercase ${
                          org.isUniversityLevel 
                            ? 'bg-yellow-400 text-black font-black' 
                            : 'bg-[#061533] text-cyan-300'
                        }`}>
                          {org.isUniversityLevel ? '★ ' + org.levelBadge : org.levelBadge}
                        </span>
                        <span className="text-xs font-mono-code text-white/70 hidden sm:inline">
                          - {org.level}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-mono-code text-amber-300 font-bold bg-[#061533] px-2.5 py-0.5 rounded border border-black">
                        <Calendar size={12} className="text-[#e52521]" />
                        <span>{org.period}</span>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div>
                        <h4 className="font-russo text-lg sm:text-xl text-white">
                          {org.organization}
                        </h4>
                        <div className="text-sm font-bold text-yellow-300 font-mono-code mt-0.5">
                          Jabatan: {org.role}
                        </div>
                      </div>
                      <div className="text-xs font-mono-code text-cyan-200 bg-[#081a3d] px-3 py-1.5 rounded border border-black shrink-0">
                        {org.category}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* CV Download / Preview Modal */}
      {showCvModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-[#0e2759] border-4 border-black rounded-xl p-6 comic-shadow-xl text-white">
            <button
              onClick={() => setShowCvModal(false)}
              className="absolute top-4 right-4 p-1.5 bg-[#e52521] border-2 border-black rounded hover:bg-black text-white cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <span className="bg-[#e52521] text-white font-bungee text-xs px-2 py-0.5 border border-black">CV</span>
              <h3 className="font-russo text-xl text-white">Curriculum Vitae Usman Ramdani</h3>
            </div>

            <div className="space-y-3 text-sm text-white/90 bg-[#071633] p-4 rounded-lg border-2 border-black mb-6">
              <div className="flex items-center gap-2 text-cyan-300 font-semibold">
                <Check size={16} />
                <span>Usman Ramdani - AI/ML Researcher & Web Developer</span>
              </div>
              <p className="text-xs text-white/80">
                Pendidikan: S1 Informatika (Universitas Faletehan) & SMA Negeri 5 Cilegon (IPS).
                Keahlian: Artificial Intelligence, Machine Learning, Python, Data Science, UI/UX, serta Web Development.
              </p>
              <div className="text-xs text-amber-300 font-mono-code pt-1">
                Lokasi: Cilegon, Banten • WhatsApp: 089612012840
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowCvModal(false)}
                className="px-4 py-2 border-2 border-black bg-neutral-700 font-russo text-xs uppercase cursor-pointer"
              >
                Tutup
              </button>
              <a
                href="#kontak"
                onClick={() => setShowCvModal(false)}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#e52521] border-2 border-black font-russo text-xs uppercase comic-shadow-sm hover:bg-[#c91815]"
              >
                <span>Hubungi Langsung</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
