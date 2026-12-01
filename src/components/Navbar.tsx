import React, { useState } from 'react';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Phone, 
  Volume2, 
  VolumeX, 
  Menu, 
  X,
  Facebook,
  ArrowRight
} from 'lucide-react';
import { soundFx } from '../utils/audio';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'HOME', href: '#home', id: 'home' },
    { label: 'TENTANG', href: '#tentang', id: 'tentang' },
    { label: 'ORGANISASI', href: '#organisasi', id: 'organisasi' },
    { label: 'KEAHLIAN', href: '#keahlian', id: 'keahlian' },
    { label: 'PORTOFOLIO', href: '#portofolio', id: 'portofolio' },
    { label: 'SERTIFIKASI', href: '#sertifikasi', id: 'sertifikasi' },
    { label: 'GALERI', href: '#galeri', id: 'galeri' },
  ];

  const handleAudioToggle = () => {
    const playing = soundFx.toggleBgm((state) => setIsPlayingAudio(state));
    setIsPlayingAudio(playing);
  };

  const scrollTo = (href: string) => {
    soundFx.playComicPop();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1648a6] border-b-4 border-black halftone-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          
          {/* Left: Navigation links */}
          <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.href)}
                  className={`font-russo tracking-wider text-xs xl:text-sm uppercase transition-all duration-200 relative py-1 cursor-pointer ${
                    isActive 
                      ? 'text-white drop-shadow-[0_2px_0_#000]' 
                      : 'text-white/80 hover:text-white hover:translate-y-[-1px]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#e52521] rounded-full border border-black shadow-[0_1px_0_#000]"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-[#0c2a63] border-2 border-black rounded text-white comic-shadow-sm cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <span className="font-russo text-sm tracking-wider">USMAN RAMDANI</span>
          </div>

          {/* Right: Social icons, Audio toggle & KONTAK button (No Frontend Edit Menu) */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Audio Theme Player Toggle */}
            <div className="relative flex items-center">
              <button
                onClick={handleAudioToggle}
                title={isPlayingAudio ? "Matikan Musik: Bye Bye (Altare Remix)" : "Putar Musik: Bye Bye (Altare Remix)"}
                className={`p-2 rounded border-2 border-black transition-all flex items-center gap-1.5 cursor-pointer ${
                  isPlayingAudio 
                    ? 'bg-[#e52521] text-white comic-shadow-sm animate-pulse' 
                    : 'bg-[#0f3478] text-white/90 hover:bg-[#12429e] comic-shadow-sm'
                }`}
              >
                {isPlayingAudio ? <Volume2 size={16} /> : <VolumeX size={16} />}
                {isPlayingAudio && (
                  <span className="hidden xl:inline text-[10px] font-mono-code font-bold tracking-tight">
                    Bye Bye (Altare)
                  </span>
                )}
              </button>
            </div>

            {/* Social Icons */}
            <div className="hidden sm:flex items-center space-x-2">
              <a
                href="https://github.com/usmanramdani"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                title="GitHub Profile"
                className="w-8 h-8 rounded-full bg-[#0d234d] hover:bg-[#000] border-2 border-black flex items-center justify-center text-white transition-transform hover:scale-110 comic-shadow-sm"
              >
                <Github size={15} />
              </a>
              <a
                href="https://linkedin.com/in/usmanramdani"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                title="LinkedIn Profile"
                className="w-8 h-8 rounded-full bg-[#0d234d] hover:bg-[#0077b5] border-2 border-black flex items-center justify-center text-white transition-transform hover:scale-110 comic-shadow-sm"
              >
                <Linkedin size={15} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                title="Facebook Profile"
                className="w-8 h-8 rounded-full bg-[#0d234d] hover:bg-[#1877f2] border-2 border-black flex items-center justify-center text-white transition-transform hover:scale-110 comic-shadow-sm"
              >
                <Facebook size={15} />
              </a>
              <a
                href="https://instagram.com/usmanramdani"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                title="Instagram Profile"
                className="w-8 h-8 rounded-full bg-[#0d234d] hover:bg-[#e1306c] border-2 border-black flex items-center justify-center text-white transition-transform hover:scale-110 comic-shadow-sm"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://wa.me/6289612012840"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                title="WhatsApp (089612012840)"
                className="w-8 h-8 rounded-full bg-[#0d234d] hover:bg-[#25d366] border-2 border-black flex items-center justify-center text-white transition-transform hover:scale-110 comic-shadow-sm"
              >
                <Phone size={15} />
              </a>
            </div>

            {/* KONTAK Button */}
            <button
              onClick={() => scrollTo('#kontak')}
              className="group relative flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 bg-[#e52521] hover:bg-[#d01c18] text-white font-russo text-xs sm:text-sm tracking-wider uppercase border-2 border-black comic-shadow transition-transform active:translate-x-1 active:translate-y-1 cursor-pointer"
            >
              <span>KONTAK</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t-2 border-black bg-[#0d2c6c] px-2 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left px-3 py-2 font-russo text-sm text-white hover:bg-[#1648a6] rounded border border-black/30 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <div className="flex items-center gap-3 pt-2 px-3">
              <a href="https://github.com/usmanramdani" target="_blank" rel="noreferrer" className="text-white hover:text-[#facc15]"><Github size={18} /></a>
              <a href="https://linkedin.com/in/usmanramdani" target="_blank" rel="noreferrer" className="text-white hover:text-[#facc15]"><Linkedin size={18} /></a>
              <a href="https://instagram.com/usmanramdani" target="_blank" rel="noreferrer" className="text-white hover:text-[#facc15]"><Instagram size={18} /></a>
              <a href="https://wa.me/6289612012840" target="_blank" rel="noreferrer" className="text-white hover:text-[#facc15]"><Phone size={18} /></a>
            </div>
          </div>
        )}
      </div>

      {/* Red accent bottom border strip */}
      <div className="h-1 bg-[#e52521] border-b border-black"></div>
    </header>
  );
};
