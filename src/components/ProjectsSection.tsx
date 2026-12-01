import React, { useState } from 'react';
import { ExternalLink, ArrowRight, X } from 'lucide-react';
import { SpiderWebCorner, SpideyMaskIcon } from './SpideyGraphics';
import { soundFx } from '../utils/audio';
import { projectsList, Project, ProjectCategory } from '../data/portfolioData';

export { projectsList };
export type { Project, ProjectCategory };

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('aplikasi');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = projectsList.filter((p) => p.category === filter);

  const renderProjectMockup = (project: Project) => {
    if (project.image && !failedImages[project.id] && project.mockupTheme === 'default') {
      return (
        <div className="w-full h-36 bg-[#06152e] border-t-2 border-black overflow-hidden relative">
          <img
            src={project.image}
            alt={project.title}
            onError={() => setFailedImages((prev) => ({ ...prev, [project.id]: true }))}
            className="w-full h-full object-cover object-center"
          />
        </div>
      );
    }

    switch (project.mockupTheme) {
      case 'movieverse':
        return (
          <div className="w-full h-36 bg-[#09152b] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-cyan-800/40 text-[9px] text-cyan-300 font-mono-code">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                <span className="font-bold">MOVIEVERSE • EXPO SDK 54</span>
              </div>
              <span>TMDB + SUPABASE</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 py-1">
              <div className="h-14 bg-[#13284c] rounded border border-cyan-700/30 p-1.5 flex flex-col justify-between">
                <span className="text-[7px] text-amber-300 font-bold">★ 8.9 TMDB</span>
                <div className="text-[8px] font-bold text-white leading-tight">Spider-Verse</div>
              </div>
              <div className="h-14 bg-[#13284c] rounded border border-cyan-700/30 p-1.5 flex flex-col justify-between">
                <span className="text-[7px] text-amber-300 font-bold">★ 8.7 TMDB</span>
                <div className="text-[8px] font-bold text-white leading-tight">Interstellar</div>
              </div>
              <div className="h-14 bg-[#13284c] rounded border border-cyan-700/30 p-1.5 flex flex-col justify-between">
                <span className="text-[7px] text-amber-300 font-bold">★ 8.5 TMDB</span>
                <div className="text-[8px] font-bold text-white leading-tight">Oppenheimer</div>
              </div>
            </div>
            <div className="h-3.5 bg-[#0d2040] rounded flex items-center justify-between px-2 text-[8px] text-cyan-200">
              <span>Katalog Film & Watchlist</span>
              <span>Mobile UX →</span>
            </div>
          </div>
        );

      case 'seblak':
        return (
          <div className="w-full h-36 bg-[#2b0f0c] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-red-800/40 text-[9px] text-amber-300 font-mono-code">
              <span className="font-bold">SEBLAK JENGGOT OFFICIAL</span>
              <span className="text-red-400">WEB ORDERING</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 py-1">
              <div className="bg-[#451712] p-1.5 rounded border border-red-700/30 text-[8px] text-amber-100">
                <div className="font-bold text-amber-300">Seblak Spesial Komplit</div>
                <div>Level Pedas: 1 - 5</div>
                <div className="text-emerald-300 font-bold mt-0.5">Pesan Sekarang</div>
              </div>
              <div className="bg-[#451712] p-1.5 rounded border border-red-700/30 text-[8px] text-amber-100">
                <div className="font-bold text-amber-300">Keranjang Pesanan</div>
                <div>Pilih Topping & Kuah</div>
                <div className="text-cyan-300 font-mono-code mt-0.5">Checkout Cepat</div>
              </div>
            </div>
            <div className="h-3.5 bg-[#1c0907] rounded flex items-center justify-between px-2 text-[8px] text-amber-200">
              <span>Katalog Produk & Penjualan</span>
              <span>Order Online →</span>
            </div>
          </div>
        );

      case 'edutech':
        return (
          <div className="w-full h-36 bg-[#0d233a] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-blue-800/40 text-[9px] text-cyan-300 font-mono-code">
              <span className="font-bold">EDUTECH IT FUNDAMENTALS</span>
              <span className="text-emerald-400">MOBILE LEARNING</span>
            </div>
            <div className="space-y-1 py-1">
              <div className="bg-[#153454] p-1.5 rounded border border-cyan-600/30 flex items-center justify-between">
                <div>
                  <div className="text-[9px] font-bold text-white">Modul: Algoritma & Dasar IT</div>
                  <div className="text-[7px] text-cyan-200">Mahasiswa • SMA/SMK • Pemula</div>
                </div>
                <span className="px-1.5 py-0.5 bg-emerald-600 text-white rounded text-[7px] font-bold">Kuis Aktif</span>
              </div>
              <div className="grid grid-cols-3 gap-1 text-[7px] text-cyan-100">
                <div className="bg-[#102a45] p-1 rounded text-center">📚 Materi Ringkas</div>
                <div className="bg-[#102a45] p-1 rounded text-center">📝 Kuis Evaluasi</div>
                <div className="bg-[#102a45] p-1 rounded text-center">👤 Dasbor Profil</div>
              </div>
            </div>
            <div className="h-3.5 bg-[#09192b] rounded flex items-center justify-between px-2 text-[8px] text-cyan-200">
              <span>Edukasi Informatika Interaktif</span>
              <span>Mulai Belajar →</span>
            </div>
          </div>
        );

      case 'pekalongan':
        return (
          <div className="w-full h-36 bg-[#07261f] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-emerald-800/40 text-[9px] text-emerald-300 font-mono-code">
              <span className="font-bold">PORTAL KAMPUNG PEKALONGAN</span>
              <span className="text-amber-300">RBAC SYSTEM</span>
            </div>
            <div className="space-y-1 py-1">
              <div className="grid grid-cols-3 gap-1 text-[7px] font-mono-code">
                <div className="bg-[#0d3b30] p-1 rounded border border-emerald-600/30 text-emerald-200 text-center font-bold">
                  SUPER ADMIN
                </div>
                <div className="bg-[#0d3b30] p-1 rounded border border-emerald-600/30 text-amber-200 text-center font-bold">
                  ADMIN WARGA
                </div>
                <div className="bg-[#0d3b30] p-1 rounded border border-emerald-600/30 text-cyan-200 text-center font-bold">
                  PENGURUS RT
                </div>
              </div>
              <div className="bg-[#0a3027] p-1.5 rounded text-[8px] text-emerald-100 flex justify-between items-center">
                <span>Informasi Kegiatan & Media Masyarakat</span>
                <span className="text-amber-300 font-bold">Konsep & Desain</span>
              </div>
            </div>
            <div className="h-3.5 bg-[#051c16] rounded flex items-center justify-between px-2 text-[8px] text-emerald-200">
              <span>Role-Based Community Portal</span>
              <span>Detail Arsitektur →</span>
            </div>
          </div>
        );

      case 'absensi_pln':
        return (
          <div className="w-full h-36 bg-[#0b2136] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-sky-700/40 text-[9px] text-sky-300 font-mono-code">
              <span className="font-bold">PLN INDONESIA POWER</span>
              <span className="text-amber-300">PLTU BANTEN 2 LABUAN</span>
            </div>
            <div className="space-y-1 py-1">
              <div className="bg-[#123252] p-1.5 rounded border border-sky-600/30 text-[8px] text-white flex justify-between items-center">
                <div>
                  <div className="font-bold text-amber-300">Sistem Absensi Daftar Tamu</div>
                  <div className="text-[7px] text-sky-200">Log Kunjungan Tamu & Verifikasi Identitas</div>
                </div>
                <span className="px-1.5 py-0.5 bg-sky-600 text-white rounded text-[7px] font-bold">PROTOTYPE</span>
              </div>
              <div className="grid grid-cols-2 gap-1 text-[7px] text-sky-200">
                <div className="bg-[#0e2740] p-1 rounded">✔ Check-In Tamu Digital</div>
                <div className="bg-[#0e2740] p-1 rounded">✔ Rekapitulasi Kunjungan</div>
              </div>
            </div>
            <div className="h-3.5 bg-[#081726] rounded flex items-center justify-between px-2 text-[8px] text-sky-200">
              <span>Prototype Web Absensi Tamu</span>
              <span>Lihat Detail →</span>
            </div>
          </div>
        );

      case 'ispu_udara':
        return (
          <div className="w-full h-36 bg-[#0c2430] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-teal-700/40 text-[9px] text-teal-300 font-mono-code">
              <span className="font-bold">ISPU DKI JAKARTA • AI/ML</span>
              <span className="text-emerald-400 font-bold">PUBLISHED</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 py-1">
              <div className="bg-[#13384a] p-1.5 rounded border border-teal-600/30 text-[8px] text-teal-100">
                <div className="font-bold text-white">Parameter Polutan</div>
                <div className="text-[7px] text-teal-200">PM10 • PM2.5 • SO2 • CO • O3 • NO2</div>
              </div>
              <div className="bg-[#13384a] p-1.5 rounded border border-teal-600/30 text-[8px] text-teal-100">
                <div className="font-bold text-amber-300">Klasifikasi ML</div>
                <div className="text-[7px] text-emerald-300">Status: Sudah Publish</div>
              </div>
            </div>
            <div className="h-3.5 bg-[#081921] rounded flex items-center justify-between px-2 text-[8px] text-teal-200">
              <span>Riset Kualitas Udara DKI Jakarta</span>
              <span>Detail Publikasi →</span>
            </div>
          </div>
        );

      case 'komentar_bot':
        return (
          <div className="w-full h-36 bg-[#1e1436] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-purple-700/40 text-[9px] text-purple-300 font-mono-code">
              <span className="font-bold">INDOBERT-LITE-CNN + SHAP</span>
              <span className="text-amber-300">N = 373 KOMENTAR</span>
            </div>
            <div className="space-y-1 py-1">
              <div className="bg-[#2d1e52] p-1.5 rounded border border-purple-500/30 text-[8px] text-purple-100">
                <div className="font-bold text-white">Deteksi Bot Terkoordinasi & Spam</div>
                <div className="text-[7px] text-purple-200">Instagram Kepresidenan RI • Explainable AI (SHAP)</div>
              </div>
              <div className="grid grid-cols-2 gap-1 text-[7px] text-purple-200">
                <div className="bg-[#231740] p-1 rounded">🧠 Hibrida IndoBERT-CNN</div>
                <div className="bg-[#231740] p-1 rounded">📊 Interpretasi SHAP</div>
              </div>
            </div>
            <div className="h-3.5 bg-[#140d26] rounded flex items-center justify-between px-2 text-[8px] text-purple-200">
              <span>Status: Tahap Penyelesaian</span>
              <span>Detail Riset →</span>
            </div>
          </div>
        );

      case 'bioakustik_burung':
        return (
          <div className="w-full h-36 bg-[#0d2618] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-emerald-700/40 text-[9px] text-emerald-300 font-mono-code">
              <span className="font-bold">BIOACOUSTICS AUDIO PIPELINE</span>
              <span className="text-amber-300">SCHEMATICS NPC ITS</span>
            </div>
            <div className="space-y-1 py-1">
              <div className="bg-[#163d28] p-1.5 rounded border border-emerald-600/30 text-[8px] text-emerald-100">
                <div className="font-bold text-white">Klasifikasi Suara Burung Bioakustik</div>
                <div className="text-[7px] text-emerald-200">Spectral Feature Extraction & Audio ML Pipeline</div>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 bg-[#102e1e] rounded text-[7px] text-amber-300 font-mono-code">
                <span>〰️ Mel-Spectrogram / MFCC → Model Klasifikasi AI/ML</span>
              </div>
            </div>
            <div className="h-3.5 bg-[#081a10] rounded flex items-center justify-between px-2 text-[8px] text-emerald-200">
              <span>Kompetisi Schematics NPC ITS</span>
              <span>Detail Pipeline →</span>
            </div>
          </div>
        );

      case 'pakar_kulit':
        return (
          <div className="w-full h-36 bg-[#261424] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-pink-700/40 text-[9px] text-pink-300 font-mono-code">
              <span className="font-bold">WEB EXPERT SYSTEM • AI/ML</span>
              <span className="text-cyan-300">DERMATOLOGY AI</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 py-1">
              <div className="bg-[#3b1e38] p-1.5 rounded border border-pink-600/30 text-[8px] text-pink-100">
                <div className="font-bold text-white">Diagnosis Penyakit Kulit</div>
                <div className="text-[7px] text-pink-200">Inferensi Gejala & Prediksi ML</div>
              </div>
              <div className="bg-[#3b1e38] p-1.5 rounded border border-pink-600/30 text-[8px] text-pink-100">
                <div className="font-bold text-amber-300">Berbasis Web</div>
                <div className="text-[7px] text-cyan-200">Artificial Intelligence & ML</div>
              </div>
            </div>
            <div className="h-3.5 bg-[#1a0d18] rounded flex items-center justify-between px-2 text-[8px] text-pink-200">
              <span>Sistem Pakar Penyakit Kulit</span>
              <span>Detail Sistem →</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-36 bg-[#0a1d3b] p-2.5 flex flex-col justify-between border-t-2 border-black">
            <div className="flex items-center justify-between pb-1 border-b border-cyan-700/40 text-[9px] text-cyan-300 font-mono-code">
              <span className="font-bold truncate">{project.title.toUpperCase()}</span>
              <span className="text-amber-300 shrink-0 ml-2">{project.status}</span>
            </div>
            <div className="bg-[#122e5c] p-2 rounded border border-cyan-600/30 text-[8px] text-white my-auto">
              <div className="font-bold text-yellow-300 truncate">{project.previewDetails.client}</div>
              <div className="text-cyan-200 truncate mt-0.5">{project.previewDetails.role}</div>
            </div>
            <div className="h-3.5 bg-[#071429] rounded flex items-center justify-between px-2 text-[8px] text-cyan-200">
              <span className="truncate">{project.tech.slice(0, 3).join(' • ')}</span>
              <span className="shrink-0">Detail Proyek →</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="portofolio" className="relative w-full bg-[#1852c0] pt-12 pb-20 overflow-hidden border-b-4 border-black">
      
      {/* Spider-web corner decorations */}
      <SpiderWebCorner position="top-left" className="top-0 left-0 w-36 h-36 opacity-25" />
      <SpiderWebCorner position="top-right" className="top-0 right-0 w-36 h-36 opacity-25" />

      {/* DUAL CROSSED DIAGONAL MARQUEE RIBBONS */}
      <div className="relative w-full py-8 mb-6 overflow-hidden">
        
        {/* Ribbon 1: Red with white text */}
        <div className="w-full bg-[#e52521] border-y-3 border-black py-2.5 transform -rotate-1 shadow-[0_4px_10px_rgba(0,0,0,0.5)] relative z-10">
          <div className="animate-marquee-left flex items-center whitespace-nowrap">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center space-x-6 px-4 font-russo text-base sm:text-lg md:text-xl text-white uppercase select-none tracking-wider">
                <span>PORTOFOLIO & RISET</span>
                <SpideyMaskIcon size={20} className="filter drop-shadow" />
                <span>PROYEK APLIKASI</span>
                <SpideyMaskIcon size={20} className="filter drop-shadow" />
                <span>HASIL PENELITIAN AI/ML</span>
                <SpideyMaskIcon size={20} className="filter drop-shadow" />
              </div>
            ))}
          </div>
        </div>

        {/* Ribbon 2: Dark/Black with red text */}
        <div className="w-full bg-[#0a1120] border-y-3 border-black py-2.5 transform rotate-1 shadow-[0_4px_10px_rgba(0,0,0,0.5)] -mt-3 relative z-20">
          <div className="animate-marquee-right flex items-center whitespace-nowrap">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center space-x-6 px-4 font-russo text-sm sm:text-base md:text-lg text-[#e52521] uppercase select-none tracking-wider">
                <span>ARTIFICIAL INTELLIGENCE</span>
                <span className="text-white">★</span>
                <span>MACHINE LEARNING</span>
                <span className="text-white">★</span>
                <span>WEB & MOBILE DEVELOPMENT</span>
                <span className="text-white">★</span>
                <span>DATA SCIENCE</span>
                <span className="text-white">★</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30">
        
        {/* Category Filter Tabs — HANYA DUA KATEGORI: Proyek Aplikasi & Hasil Penelitian */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          
          {/* Kategori 1: Proyek Aplikasi */}
          <button
            onClick={() => {
              soundFx.playComicPop();
              setFilter('aplikasi');
            }}
            className={`flex items-center gap-2.5 font-russo text-xs sm:text-sm md:text-base uppercase tracking-wider px-6 py-3 border-3 border-black transition-all comic-shadow cursor-pointer ${
              filter === 'aplikasi'
                ? 'bg-[#e52521] text-white scale-105'
                : 'bg-[#0b214d] text-white/80 hover:bg-[#102d66] hover:text-white'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-300"></span>
            <span>Proyek Aplikasi</span>
          </button>

          {/* Kategori 2: Hasil Penelitian */}
          <button
            onClick={() => {
              soundFx.playComicPop();
              setFilter('penelitian');
            }}
            className={`flex items-center gap-2.5 font-russo text-xs sm:text-sm md:text-base uppercase tracking-wider px-6 py-3 border-3 border-black transition-all comic-shadow cursor-pointer ${
              filter === 'penelitian'
                ? 'bg-[#e52521] text-white scale-105'
                : 'bg-[#0b214d] text-white/80 hover:bg-[#102d66] hover:text-white'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300"></span>
            <span>Hasil Penelitian</span>
          </button>

        </div>

        {/* 3-Column Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#0b214a] border-3 border-black rounded-xl overflow-hidden comic-shadow-lg flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:border-[#e52521]"
            >
              {/* Card Header & Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Top Badge & Corner Web */}
                  <div className="flex items-center justify-between mb-4">
                    {/* Status Badge */}
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono-code font-bold border-2 border-black ${
                      project.category === 'penelitian'
                        ? 'bg-amber-600 text-white'
                        : 'bg-emerald-600 text-white'
                    }`}>
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                      <span>{project.status}</span>
                    </span>

                    {/* Corner Web Icon */}
                    <svg className="w-6 h-6 text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" strokeWidth="1.5"/>
                      <circle cx="12" cy="12" r="5" strokeWidth="1.5"/>
                    </svg>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-russo text-xl sm:text-2xl text-white tracking-wide mb-2 group-hover:text-yellow-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-white/85 text-xs sm:text-sm leading-relaxed mb-4 min-h-[48px]">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-[#06152e] border border-black/60 rounded text-[10px] font-mono-code text-cyan-200 font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* DETAIL Button */}
                  <button
                    onClick={() => {
                      soundFx.playComicPop();
                      setSelectedProject(project);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 bg-[#e52521] hover:bg-[#c91815] text-white font-russo text-xs sm:text-sm uppercase tracking-wider border-2 border-black comic-shadow-sm transition-transform active:translate-y-0.5 cursor-pointer"
                  >
                    <span>LIHAT DETAIL</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Bottom Preview Mockup */}
              {renderProjectMockup(project)}
            </div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#0c2452] border-4 border-black rounded-xl p-6 sm:p-8 comic-shadow-xl text-white max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-1.5 bg-[#e52521] hover:bg-black border-2 border-black rounded text-white cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <div className="flex flex-wrap items-center gap-3 mb-4 pr-8">
              <span className={`px-2.5 py-0.5 text-xs font-mono-code font-bold rounded border border-black ${
                selectedProject.category === 'penelitian' ? 'bg-amber-600' : 'bg-emerald-600'
              }`}>
                {selectedProject.status}
              </span>
              <h3 className="font-russo text-2xl sm:text-3xl text-white">
                {selectedProject.title}
              </h3>
            </div>

            {/* Client & Role */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 bg-[#071633] p-4 rounded-lg border-2 border-black">
              <div>
                <span className="text-xs font-mono-code text-cyan-300 block">KONTEKS / INSTANSI:</span>
                <span className="font-russo text-sm text-white">{selectedProject.previewDetails.client}</span>
              </div>
              <div>
                <span className="text-xs font-mono-code text-cyan-300 block">PERAN:</span>
                <span className="font-russo text-sm text-white">{selectedProject.previewDetails.role}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-white/90 leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            {/* Mockup Preview in modal */}
            <div className="mb-6 rounded-lg overflow-hidden border-2 border-black">
              {renderProjectMockup(selectedProject)}
            </div>

            {/* Key Features List */}
            <div className="space-y-2 mb-6">
              <h4 className="font-russo text-sm text-yellow-300 uppercase tracking-wide">
                Highlight & Spesifikasi Utama:
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-white/85 font-medium">
                {selectedProject.previewDetails.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#e52521] font-bold">🕷</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.tech.map((t, idx) => (
                <span key={idx} className="px-3 py-1 bg-[#06152e] border-2 border-black rounded text-xs font-mono-code text-cyan-300 font-bold">
                  {t}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 border-2 border-black bg-neutral-700 hover:bg-neutral-600 font-russo text-xs uppercase cursor-pointer"
              >
                Tutup
              </button>
              {selectedProject.url && (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => soundFx.playThwip()}
                  className="flex items-center gap-1.5 px-5 py-2 bg-[#e52521] hover:bg-[#cc1815] border-2 border-black font-russo text-xs uppercase comic-shadow-sm text-white"
                >
                  <span>Buka Tautan</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
