import React, { useState } from 'react';
import { Award, Calendar, CheckCircle2, Eye, X, ExternalLink, FileText } from 'lucide-react';
import { SpiderWebCorner, SpideyMaskIcon } from './SpideyGraphics';
import { soundFx } from '../utils/audio';

export type CertificateCategory = 'all' | 'pelatihan' | 'seminar' | 'kompetisi';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificateCategory, 'all'>;
  categoryLabel: string;
  skills: string[];
  fileType: 'image' | 'pdf';
  fileCandidates: string[];
}

/**
 * DAFTAR 8 SERTIFIKAT SESUAI ISI FOLDER public/assets/certificates/
 */
export const certificationsData: CertificationItem[] = [
  {
    id: 'sertif-etik',
    title: 'Webinar dan Pelatihan Etik UF',
    issuer: 'LPPM Universitas Faletehan',
    date: '2026',
    category: 'seminar',
    categoryLabel: 'SEMINAR & WEBINAR',
    skills: ['Etika Penelitian', 'Akademik', 'Universitas Faletehan'],
    fileType: 'image',
    fileCandidates: [
      '/assets/certificates/SERTIF-ETIK.jpg',
      '/assets/certificates/SERTIF-ETIK.jpeg',
      '/assets/certificates/SERTIF-ETIK.JPG',
      '/assets/certificates/SERTIF-ETIK.JPEG',
    ],
  },
  {
    id: 'spm-usman',
    title: 'Sertifikat Sekolah Pasar Modal (SPM)',
    issuer: 'Sekolah Pasar Modal / BEI',
    date: '2026',
    category: 'seminar',
    categoryLabel: 'SEMINAR & PELATIHAN',
    skills: ['Pasar Modal', 'Investasi', 'Edukasi Finansial'],
    fileType: 'image',
    fileCandidates: [
      '/assets/certificates/SPM USMAN.jpg',
      '/assets/certificates/SPM USMAN.jpeg',
      '/assets/certificates/SPM USMAN.JPG',
      '/assets/certificates/SPM USMAN.JPEG',
    ],
  },
  {
    id: 'loa-jitet-1',
    title: 'Letter of Acceptance (LoA) Jurnal JITET',
    issuer: 'JITET (Jurnal Informatika dan Teknik Elektro Terapan)',
    date: '2026',
    category: 'kompetisi',
    categoryLabel: 'PUBLIKASI JURNAL',
    skills: ['Jurnal Ilmiah', 'Machine Learning', 'ISPU DKI Jakarta'],
    fileType: 'pdf',
    fileCandidates: ['/assets/certificates/LOA JITET 1.pdf'],
  },
  {
    id: 'sertifikat-magang-pln',
    title: 'Sertifikat Magang (KKP) PLN Indonesia Power UBP Labuan',
    issuer: 'PT PLN Indonesia Power UBP Banten 2 Labuan',
    date: '2026',
    category: 'kompetisi',
    categoryLabel: 'MAGANG & INDUSTRI',
    skills: ['KKP / Internship', 'PLN Indonesia Power', 'Web & IT Support'],
    fileType: 'pdf',
    // Jika nama file PDF Anda di folder sedikit berbeda, sesuaikan baris pertama di bawah ini:
    fileCandidates: [
      '/assets/certificates/SERTIFIKAT MAGANG UBP LABUAN USMAN R.pdf',
    ],
  },
  {
    id: 'dqlab-python',
    title: 'Certificate DQLab Python for Data Science',
    issuer: 'DQLab',
    date: '2024',
    category: 'pelatihan',
    categoryLabel: 'KURSUS & PELATIHAN',
    skills: ['Python', 'Data Science', 'Machine Learning'],
    fileType: 'pdf',
    fileCandidates: ['/assets/certificates/certificate-DQLABPYTHON.pdf'],
  },
  {
    id: 'dqlab-ai',
    title: 'Certificate DQLab Artificial Intelligence',
    issuer: 'DQLab',
    date: '2024',
    category: 'pelatihan',
    categoryLabel: 'KURSUS & PELATIHAN',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Data Science'],
    fileType: 'pdf',
    fileCandidates: ['/assets/certificates/certificate-DQLABAI.pdf'],
  },
  {
    id: 'dqlab-aisql',
    title: 'Certificate DQLab AI & SQL for Data Analysis',
    issuer: 'DQLab',
    date: '2024',
    category: 'pelatihan',
    categoryLabel: 'KURSUS & PELATIHAN',
    skills: ['SQL', 'Database', 'Data Analysis'],
    fileType: 'pdf',
    fileCandidates: ['/assets/certificates/certificate-DQLABAISQL.pdf'],
  },
  {
    id: 'dqlab-learnto-r',
    title: 'Certificate DQLab Learn to R for Data Science',
    issuer: 'DQLab',
    date: '2024',
    category: 'pelatihan',
    categoryLabel: 'KURSUS & PELATIHAN',
    skills: ['R Programming', 'Statistical Analysis', 'Data Science'],
    fileType: 'pdf',
    fileCandidates: ['/assets/certificates/certificate-DQLABLEARNTO_R.pdf'],
  },
];

export const CertificationSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('all');
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [candidateIndex, setCandidateIndex] = useState<Record<string, number>>({});

  const filteredCertificates = certificationsData.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const getActiveFileUrl = (item: CertificationItem) => {
    const idx = candidateIndex[item.id] ?? 0;
    const raw = item.fileCandidates[idx] || item.fileCandidates[0];
    return encodeURI(raw);
  };

  const handleImageError = (item: CertificationItem) => {
    setCandidateIndex((prev) => {
      const current = prev[item.id] ?? 0;
      return { ...prev, [item.id]: current + 1 };
    });
  };

  const renderCertificateGraphic = (item: CertificationItem, isModal = false) => {
    const idx = candidateIndex[item.id] ?? 0;
    const fileUrl = getActiveFileUrl(item);

    // 1. TAMPILAN FILE GAMBAR (JPEG / JPG)
    if (item.fileType === 'image' && idx < item.fileCandidates.length) {
      return (
        <div
          className={`relative w-full ${
            isModal ? 'h-80 sm:h-96' : 'h-48'
          } bg-[#071633] border-b-3 border-black overflow-hidden`}
        >
          <img
            src={fileUrl}
            alt={item.title}
            onError={() => handleImageError(item)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 bg-[#e52521] text-white font-russo text-[10px] rounded border-2 border-black comic-shadow-sm">
            {item.categoryLabel}
          </div>
        </div>
      );
    }

    // 2. TAMPILAN FILE PDF (Preview PDF Langsung + Badge PDF)
    if (item.fileType === 'pdf') {
      return (
        <div
          className={`relative w-full ${
            isModal ? 'h-96 sm:h-[460px]' : 'h-48'
          } bg-[#071633] border-b-3 border-black overflow-hidden flex flex-col justify-between`}
        >
          <iframe
            src={`${fileUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={item.title}
            className={`w-full h-full border-0 ${isModal ? '' : 'pointer-events-none'}`}
          />
          <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 bg-[#e52521] text-white font-russo text-[10px] rounded border-2 border-black comic-shadow-sm z-10">
            {item.categoryLabel}
          </div>
          <div className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-black/80 text-yellow-300 font-mono-code text-[10px] font-bold rounded border border-white/20 flex items-center gap-1 z-10">
            <FileText size={11} />
            <span>PDF</span>
          </div>
        </div>
      );
    }

    // Fallback jika file gambar belum ditemukan
    return (
      <div className="relative w-full h-48 bg-gradient-to-br from-[#0d3b66] via-[#0a244d] to-[#07152e] border-b-3 border-black p-4 flex flex-col justify-between overflow-hidden">
        <div className="relative z-10 flex items-center justify-between">
          <span className="px-2.5 py-0.5 bg-[#e52521] text-white font-russo text-[10px] rounded border-2 border-black comic-shadow-sm">
            {item.categoryLabel}
          </span>
          <span className="text-[11px] font-mono-code text-yellow-300 font-bold bg-black/50 px-2 py-0.5 rounded border border-white/20">
            {item.date}
          </span>
        </div>
        <div className="relative z-10 my-auto text-center">
          <div className="font-russo text-sm text-white">{item.title}</div>
          <div className="text-xs font-mono-code text-cyan-300 mt-1">{item.issuer}</div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="sertifikasi"
      className="relative w-full bg-[#13439e] py-16 md:py-20 halftone-bg overflow-hidden border-b-4 border-black"
    >
      {/* Spiderweb corners */}
      <SpiderWebCorner position="top-left" className="top-0 left-0 w-36 h-36 opacity-25 pointer-events-none" />
      <SpiderWebCorner position="bottom-right" className="bottom-0 right-0 w-36 h-36 opacity-25 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (Tanpa Deskripsi) */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-3 px-7 py-3 bg-[#e52521] text-white font-russo text-xl sm:text-2xl md:text-3xl uppercase tracking-wider border-3 border-black comic-shadow-lg -rotate-1">
            <Award size={26} className="text-yellow-300" />
            <span>ACHIEVEMENTS</span>
            <SpideyMaskIcon size={24} />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {[
            { id: 'all', label: `Semua Sertifikat (${certificationsData.length})` },
            { id: 'pelatihan', label: 'Pelatihan & Course' },
            { id: 'seminar', label: 'Seminar & Webinar' },
            { id: 'kompetisi', label: 'Publikasi & Magang' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                soundFx.playComicPop();
                setActiveCategory(tab.id as CertificateCategory);
              }}
              className={`font-russo text-xs sm:text-sm uppercase tracking-wider px-5 py-2.5 border-3 border-black transition-all comic-shadow cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-[#e52521] text-white scale-105'
                  : 'bg-[#0b214d] text-white/80 hover:bg-[#102d66] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Certificates Grid (Hanya Caption/Judul, Penerbit, Tag & Tombol) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => {
                soundFx.playComicPop();
                setSelectedCert(cert);
              }}
              className="group relative bg-[#0b214a] border-3 border-black rounded-xl overflow-hidden comic-shadow-lg flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:border-[#facc15] cursor-pointer"
            >
              {/* Top Visual Certificate Preview */}
              {renderCertificateGraphic(cert)}

              {/* Card Body (Tanpa Deskripsi) */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-code text-amber-300 font-bold mb-1.5">
                    <span className="flex items-center gap-1.5 truncate">
                      <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                      <span className="truncate">{cert.issuer}</span>
                    </span>
                    <span className="text-[11px] text-cyan-200 shrink-0">{cert.date}</span>
                  </div>

                  {/* Caption / Judul Sertifikat */}
                  <h3 className="font-russo text-base sm:text-lg text-white group-hover:text-yellow-300 transition-colors mb-3 leading-snug">
                    {cert.title}
                  </h3>
                </div>

                <div>
                  {/* Skill tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cert.skills.map((sk, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-[#06152e] border border-black/60 rounded text-[10px] font-mono-code text-cyan-200 font-semibold"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-2 py-2 bg-[#0e2d66] group-hover:bg-[#e52521] text-white font-russo text-xs uppercase tracking-wider border-2 border-black comic-shadow-sm transition-colors"
                  >
                    <Eye size={14} />
                    <span>LIHAT SERTIFIKAT</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Certificate Lightbox Modal (Tanpa Deskripsi) */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-[#0c2452] border-4 border-black rounded-xl p-6 sm:p-8 comic-shadow-xl text-white max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 p-1.5 bg-[#e52521] hover:bg-black border-2 border-black rounded text-white cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 bg-[#e52521] text-white font-russo text-xs rounded border border-black">
                {selectedCert.categoryLabel}
              </span>
              <span className="text-xs font-mono-code text-amber-300 flex items-center gap-1">
                <Calendar size={12} />
                {selectedCert.date}
              </span>
            </div>

            <h3 className="font-russo text-xl sm:text-2xl text-white mb-1">
              {selectedCert.title}
            </h3>
            <p className="text-xs sm:text-sm font-mono-code text-cyan-300 mb-5">
              {selectedCert.issuer}
            </p>

            {/* Preview Frame inside Modal */}
            <div className="mb-5 rounded-xl overflow-hidden border-3 border-black">
              {renderCertificateGraphic(selectedCert, true)}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedCert.skills.map((sk, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-[#06152e] border-2 border-black rounded text-xs font-mono-code text-yellow-300 font-bold"
                >
                  {sk}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <a
                href={getActiveFileUrl(selectedCert)}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-[#071633] hover:bg-black border-2 border-black font-russo text-xs uppercase comic-shadow-sm text-cyan-300 flex items-center gap-1.5"
              >
                <span>Buka File Asli</span>
                <ExternalLink size={14} />
              </a>
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2 bg-[#e52521] hover:bg-[#c91815] border-2 border-black font-russo text-xs uppercase comic-shadow-sm cursor-pointer"
              >
                Tutup Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};