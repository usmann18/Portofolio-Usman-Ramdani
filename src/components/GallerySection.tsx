import React, { useState } from 'react';
import {
  Camera,
  MapPin,
  Calendar,
  X,
  Maximize2,
  Users,
  Award,
  Sparkles,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Images,
} from 'lucide-react';
import { SpiderWebCorner, SpideyMaskIcon } from './SpideyGraphics';
import { soundFx } from '../utils/audio';

export type GalleryAlbumCategory = 'all' | 'bem' | 'hmps' | 'kepanitiaan' | 'kkp';

export interface GalleryAlbum {
  id: string;
  title: string;
  category: Exclude<GalleryAlbumCategory, 'all'>;
  categoryLabel: string;
  date: string;
  location: string;
  tags: string[];
  accentTheme: 'amber' | 'red' | 'emerald' | 'cyan';
  photos: string[];
}

/**
 * 4 JENDELA ALBUM KEGIATAN (Tanpa caption, cukup masukkan daftar path foto di dalam array `photos`)
 * Taruh file foto Anda di folder: public/assets/gallery/
 */
export const galleryAlbumsData: GalleryAlbum[] = [
  {
    id: 'album-bem',
    title: 'Kegiatan BEM Universitas Faletehan',
    category: 'bem',
    categoryLabel: 'BEM UNIVERSITAS',
    date: '2025–2026',
    location: 'Universitas Faletehan',
    tags: ['BEM UF', 'Kemendagri', 'Organisasi'],
    accentTheme: 'amber',
    photos: [
      '/assets/gallery/bem.jpeg',
      '/assets/gallery/bem (2).jpeg',
      '/assets/gallery/bem (3).jpeg',
      '/assets/gallery/bem (4).jpeg',
    ],
  },
  {
    id: 'album-hmps',
    title: 'Kegiatan HMPS Informatika',
    category: 'hmps',
    categoryLabel: 'HMPS INFORMATIKA',
    date: '2024–2025',
    location: 'Universitas Faletehan',
    tags: ['HMPS Informatika', 'Infor Fair', 'Pelatihan'],
    accentTheme: 'red',
    photos: [
      '/assets/gallery/hm.jpeg',
      '/assets/gallery/hm (2).jpeg',
      '/assets/gallery/hm (3).jpeg',
      '/assets/gallery/hm (4).jpeg',
    ],
  },
  {
    id: 'album-kepanitiaan',
    title: 'Kegiatan Kepanitiaan',
    category: 'kepanitiaan',
    categoryLabel: 'KEPANITIAAN',
    date: '2024–2026',
    location: 'Cilegon & Serang',
    tags: ['Kepanitiaan', 'Event', 'Komunitas'],
    accentTheme: 'emerald',
    photos: [
      '/assets/gallery/kepanitiaan.jpeg',
      '/assets/gallery/kepanitiaan (2).jpeg',
      '/assets/gallery/kepanitiaan (3).jpeg'
    ],
  },
  {
    id: 'album-kkp',
    title: 'Kegiatan KKP',
    category: 'kkp',
    categoryLabel: 'KKP',
    date: '2026',
    location: 'PLN Indonesia Power PLTU Banten 2 Labuan',
    tags: ['KKP', 'PLN Indonesia Power', 'Informatika'],
    accentTheme: 'cyan',
    photos: [
      '/assets/gallery/kkp.jpeg',
      '/assets/gallery/kkp (2).jpeg',
      '/assets/gallery/kkp (3).jpeg',
    ],
  },
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryAlbumCategory>('all');
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<Record<string, number>>({});
  const [modalPhotoIndex, setModalPhotoIndex] = useState<number>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredAlbums = galleryAlbumsData.filter((album) => {
    if (activeCategory === 'all') return true;
    return album.category === activeCategory;
  });

  const getCardPhotoIdx = (album: GalleryAlbum) => {
    const idx = activePhotoIndex[album.id] ?? 0;
    return idx % album.photos.length;
  };

  const handleCardSlide = (e: React.MouseEvent, album: GalleryAlbum, dir: 'prev' | 'next') => {
    e.stopPropagation();
    soundFx.playComicPop();
    const current = getCardPhotoIdx(album);
    const total = album.photos.length;
    const nextIdx = dir === 'next' ? (current + 1) % total : (current - 1 + total) % total;
    setActivePhotoIndex((prev) => ({ ...prev, [album.id]: nextIdx }));
  };

  const handleModalSlide = (dir: 'prev' | 'next') => {
    if (!selectedAlbum) return;
    soundFx.playComicPop();
    const total = selectedAlbum.photos.length;
    setModalPhotoIndex((prev) => (dir === 'next' ? (prev + 1) % total : (prev - 1 + total) % total));
  };

  const handleImageError = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  const renderAlbumIcon = (category: GalleryAlbum['category']) => {
    switch (category) {
      case 'bem':
        return <Award size={26} />;
      case 'hmps':
        return <Users size={26} />;
      case 'kepanitiaan':
        return <Sparkles size={26} />;
      default:
        return <Briefcase size={26} />;
    }
  };

  const renderAlbumVisual = (album: GalleryAlbum, photoIdx: number, isLarge = false) => {
    const currentSrc = album.photos[photoIdx] || album.photos[0];
    const hasCustomPhoto = currentSrc && !failedImages[currentSrc];

    const bgMap: Record<GalleryAlbum['accentTheme'], string> = {
      red: 'from-[#6b1414] via-[#3d0a0a] to-[#1a0505]',
      amber: 'from-[#6b420b] via-[#3d2405] to-[#1c1002]',
      cyan: 'from-[#0b4f6b] via-[#062d3d] to-[#03161f]',
      emerald: 'from-[#0b5c3b] via-[#063622] to-[#031a10]',
    };

    return (
      <div
        className={`relative w-full ${
          isLarge ? 'h-72 sm:h-96' : 'h-56 sm:h-60'
        } bg-gradient-to-br ${bgMap[album.accentTheme]} border-b-3 border-black overflow-hidden flex flex-col justify-between`}
      >
        {/* Background Image or Stylized Fallback */}
        {hasCustomPhoto ? (
          <img
            src={currentSrc}
            alt={album.title}
            onError={() => handleImageError(currentSrc)}
            className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <>
            <div className="absolute inset-0 halftone-bg opacity-30 pointer-events-none"></div>
            <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center px-4 pt-8">
              <div className="w-14 h-14 rounded-2xl bg-black/50 border-2 border-white/80 flex items-center justify-center text-yellow-300 mb-2 comic-shadow-sm group-hover:scale-110 transition-transform">
                {renderAlbumIcon(album.category)}
              </div>
              <span className="font-russo text-xs sm:text-sm text-white drop-shadow-[2px_2px_0_#000] line-clamp-1">
                {album.title}
              </span>
              <span className="text-[10px] font-mono-code text-cyan-200/80 mt-0.5">
                Foto {photoIdx + 1} / {album.photos.length}
              </span>
            </div>
          </>
        )}

        {/* Top Bar: Category Badge & Photo Counter */}
        <div className="relative z-20 p-3 flex items-center justify-between">
          <span className="px-2.5 py-0.5 bg-[#e52521] text-white font-russo text-[10px] rounded border-2 border-black comic-shadow-sm">
            {album.categoryLabel}
          </span>

          <div className="flex items-center gap-1.5">
            <span className="px-2.5 py-0.5 bg-black/75 text-yellow-300 font-mono-code text-[10px] font-bold rounded-full border border-white/25 flex items-center gap-1">
              <Images size={11} />
              <span>
                {photoIdx + 1}/{album.photos.length}
              </span>
            </span>
            {!isLarge && (
              <span className="p-1.5 bg-black/70 text-white rounded-lg border border-white/20">
                <Maximize2 size={12} />
              </span>
            )}
          </div>
        </div>

        {/* Left / Right Photo Navigation Buttons inside Window */}
        {album.photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) =>
                isLarge ? (e.stopPropagation(), handleModalSlide('prev')) : handleCardSlide(e, album, 'prev')
              }
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/75 hover:bg-[#e52521] text-white border-2 border-black flex items-center justify-center transition-colors cursor-pointer comic-shadow-sm"
              title="Foto Sebelumnya"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={(e) =>
                isLarge ? (e.stopPropagation(), handleModalSlide('next')) : handleCardSlide(e, album, 'next')
              }
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/75 hover:bg-[#e52521] text-white border-2 border-black flex items-center justify-center transition-colors cursor-pointer comic-shadow-sm"
              title="Foto Berikutnya"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}

        {/* Bottom Bar: Dots Indicator Only (No Caption) */}
        <div className="relative z-20 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-center">
          <div className="flex items-center gap-1.5">
            {album.photos.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === photoIdx ? 'w-5 bg-[#facc15]' : 'w-1.5 bg-white/45'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="galeri"
      className="relative w-full bg-[#103887] py-16 md:py-20 halftone-bg overflow-hidden border-b-4 border-black"
    >
      {/* Spiderweb corners */}
      <SpiderWebCorner position="top-right" className="top-0 right-0 w-36 h-36 opacity-25 pointer-events-none" />
      <SpiderWebCorner position="bottom-left" className="bottom-0 left-0 w-36 h-36 opacity-25 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-3 px-7 py-3 bg-[#e52521] text-white font-russo text-xl sm:text-2xl md:text-3xl uppercase tracking-wider border-3 border-black comic-shadow-lg rotate-1 mb-2">
            <Camera size={26} className="text-yellow-300" />
            <span>GALERI KEGIATAN</span>
            <SpideyMaskIcon size={24} />
          </div>
        </div>

        {/* Filter Buttons (4 Jendela: BEM, HMPS, Kepanitiaan, KKP) */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'bem', label: 'BEM Universitas' },
            { id: 'hmps', label: 'HMPS Informatika' },
            { id: 'kepanitiaan', label: 'Kepanitiaan' },
            { id: 'kkp', label: 'KKP' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                soundFx.playComicPop();
                setActiveCategory(tab.id as GalleryAlbumCategory);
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

        {/* 4 JENDELA ALBUM GRID (2x2 di Desktop, Tanpa Caption & Tanpa Deskripsi) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredAlbums.map((album) => {
            const currentIdx = getCardPhotoIdx(album);
            return (
              <div
                key={album.id}
                onClick={() => {
                  soundFx.playComicPop();
                  setSelectedAlbum(album);
                  setModalPhotoIndex(currentIdx);
                }}
                className="group relative bg-[#0b214a] border-3 border-black rounded-2xl overflow-hidden comic-shadow-lg flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:border-[#facc15] cursor-pointer"
              >
                {/* Jendela Multi-Foto */}
                {renderAlbumVisual(album, currentIdx)}

                {/* Card Footer Ringkas */}
                <div className="p-5 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-russo text-lg sm:text-xl text-white group-hover:text-yellow-300 transition-colors leading-snug">
                      {album.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono-code text-cyan-200/90 mt-1.5">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-[#e52521]" />
                        {album.location}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-amber-300 font-bold">
                        <Calendar size={12} className="text-[#e52521]" />
                        {album.date}
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                    {album.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 bg-[#06152e] border border-black/60 rounded text-[10px] font-mono-code text-cyan-200 font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal untuk Melihat Foto di Dalam Jendela Album */}
      {selectedAlbum && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-[#0c2452] border-4 border-black rounded-2xl p-5 sm:p-7 comic-shadow-xl text-white max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setSelectedAlbum(null)}
              className="absolute top-4 right-4 p-1.5 bg-[#e52521] hover:bg-black border-2 border-black rounded text-white cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-2 pr-8">
              <span className="px-2.5 py-0.5 bg-[#e52521] text-white font-russo text-xs rounded border border-black">
                {selectedAlbum.categoryLabel}
              </span>
              <span className="text-xs font-mono-code text-amber-300 flex items-center gap-1">
                <Calendar size={12} />
                {selectedAlbum.date}
              </span>
              <span className="text-xs font-mono-code text-cyan-300 flex items-center gap-1">
                <MapPin size={12} />
                {selectedAlbum.location}
              </span>
            </div>

            <h3 className="font-russo text-xl sm:text-2xl text-white mb-4">
              {selectedAlbum.title}
            </h3>

            {/* Main Photo Slider inside Modal */}
            <div className="mb-4 rounded-xl overflow-hidden border-3 border-black">
              {renderAlbumVisual(selectedAlbum, modalPhotoIndex, true)}
            </div>

            {/* Selector Nomor Foto (Tanpa Caption) */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {selectedAlbum.photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    soundFx.playComicPop();
                    setModalPhotoIndex(idx);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg border-2 font-russo text-xs transition-all cursor-pointer ${
                    modalPhotoIndex === idx
                      ? 'bg-[#e52521] border-yellow-300 text-white scale-105'
                      : 'bg-[#071633] border-black text-white/75 hover:text-white'
                  }`}
                >
                  Foto #{idx + 1}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex flex-wrap gap-1.5">
                {selectedAlbum.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-[#06152e] border-2 border-black rounded text-xs font-mono-code text-yellow-300 font-bold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setSelectedAlbum(null)}
                className="px-5 py-2 bg-[#e52521] hover:bg-[#c91815] border-2 border-black font-russo text-xs uppercase comic-shadow-sm cursor-pointer rounded-lg"
              >
                Tutup Album
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};