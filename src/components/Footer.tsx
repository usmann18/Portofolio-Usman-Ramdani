import React from 'react';
import { Github, Linkedin, Instagram, Phone, ArrowUp, Heart } from 'lucide-react';
import { SpideyMaskIcon } from './SpideyGraphics';
import { soundFx } from '../utils/audio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundFx.playThwip();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#08152e] border-t-4 border-black text-white py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Spiderweb backdrop */}
      <div className="absolute inset-0 spider-web-grid opacity-20 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/15">
          
          {/* Left: Brand Identity & Quote */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-bungee text-2xl text-[#e52521] tracking-wider">
                USMAN://
              </span>
              <SpideyMaskIcon size={22} />
            </div>
            <p className="font-mono-code text-xs sm:text-sm text-cyan-300 italic">
              "With great power comes great responsibility."
            </p>
          </div>

          {/* Center / Right: Social Links & Back To Top */}
          <div className="flex items-center gap-4">
            
            {/* Social Icons */}
            <div className="flex items-center space-x-3">
              <a
                href="https://github.com/usmanramdani"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                title="GitHub"
                className="w-9 h-9 rounded-full bg-[#0d234d] hover:bg-black border-2 border-black flex items-center justify-center text-white transition-all hover:scale-110 comic-shadow-sm"
              >
                <Github size={16} />
              </a>
              <a
                href="https://linkedin.com/in/usmanramdani"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                title="LinkedIn"
                className="w-9 h-9 rounded-full bg-[#0d234d] hover:bg-[#0077b5] border-2 border-black flex items-center justify-center text-white transition-all hover:scale-110 comic-shadow-sm"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://instagram.com/usmanramdani"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                title="Instagram"
                className="w-9 h-9 rounded-full bg-[#0d234d] hover:bg-[#e1306c] border-2 border-black flex items-center justify-center text-white transition-all hover:scale-110 comic-shadow-sm"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://wa.me/6289612012840"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                title="WhatsApp (089612012840)"
                className="w-9 h-9 rounded-full bg-[#0d234d] hover:bg-[#25d366] border-2 border-black flex items-center justify-center text-white transition-all hover:scale-110 comic-shadow-sm"
              >
                <Phone size={16} />
              </a>
            </div>

            {/* Back to top web button */}
            <button
              onClick={scrollToTop}
              title="Kembali ke atas"
              className="p-2.5 rounded bg-[#e52521] hover:bg-[#ca1916] border-2 border-black text-white comic-shadow-sm transition-transform active:translate-y-1 cursor-pointer"
            >
              <ArrowUp size={16} />
            </button>

          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono-code text-white/70 gap-2">
          <p>© 2026 Usman Ramdani. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Built with</span>
            <Heart size={13} className="text-[#e52521] fill-current animate-pulse" />
            <span>& Laravel / React logic</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
