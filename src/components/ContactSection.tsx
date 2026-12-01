import React, { useState } from 'react';
import { 
  Mail, 
  Linkedin, 
  Github, 
  Facebook, 
  Instagram, 
  Phone, 
  Briefcase, 
  ArrowRight,
  CheckCircle2,
  Copy,
  Check
} from 'lucide-react';
import { SpideyMaskIcon, SpiderWebCorner } from './SpideyGraphics';
import { soundFx } from '../utils/audio';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    soundFx.playComicPop();
    navigator.clipboard.writeText('wafyputrapangestu@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    soundFx.playThwip();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#e52521', '#12429e', '#ffffff', '#facc15']
      });

      // Construct WhatsApp message redirect
      const waText = encodeURIComponent(
        `Halo Usman! Saya ${name} (${email || 'No email'}).\n\nPesan: ${message}`
      );
      window.open(`https://wa.me/6289612012840?text=${waText}`, '_blank');
    }, 600);
  };

  return (
    <section id="kontak" className="relative w-full bg-[#133f99] pt-12 pb-16 halftone-bg overflow-hidden border-b-4 border-black">
      {/* Spiderweb corners */}
      <SpiderWebCorner position="top-left" className="top-0 left-0 w-32 h-32 opacity-25" />
      <SpiderWebCorner position="top-right" className="top-0 right-0 w-32 h-32 opacity-25" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header: Red comic ribbon */}
        <div className="flex justify-center mb-12">
          <div className="relative inline-flex items-center gap-3 px-8 sm:px-12 py-3 bg-[#e52521] border-3 border-black comic-shadow-lg transform -rotate-1 hover:rotate-0 transition-transform">
            <SpideyMaskIcon size={26} className="filter drop-shadow" />
            <h2 className="font-russo text-2xl sm:text-3xl md:text-4xl text-white uppercase tracking-wider select-none drop-shadow-[2px_2px_0_#000]">
              HUBUNGI SAYA
            </h2>
            <SpideyMaskIcon size={26} className="filter drop-shadow" />
          </div>
        </div>

        {/* 2-Column Contact Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: MARI BEKERJASAMA! (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            <div>
              <h3 className="font-russo text-2xl sm:text-3xl text-[#e52521] tracking-wider mb-3 drop-shadow-[2px_2px_0_#000]">
                MARI BEKERJASAMA!
              </h3>
              <p className="text-white text-sm sm:text-base leading-relaxed font-medium">
                Punya proyek impian, atau sekadar ingin berdiskusi soal teknologi? Jangan ragu untuk menghubungi saya. Jaring komunikasi saya selalu terbuka untuk Anda!
              </p>
            </div>

            {/* Direct Channels List */}
            <div className="space-y-3 pt-2">
              
              {/* Email */}
              <div 
                onClick={handleCopyEmail}
                className="group flex items-center justify-between p-3 bg-[#0a2352] hover:bg-[#0c2c69] border-2 border-black rounded-lg comic-shadow-sm cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3 text-sm text-white">
                  <div className="w-8 h-8 rounded bg-[#e52521] border border-black flex items-center justify-center text-white shrink-0">
                    <Mail size={16} />
                  </div>
                  <span className="font-mono-code text-xs sm:text-sm text-cyan-200 truncate max-w-[220px] sm:max-w-[280px]">
                    usmanbaelah91@gmail.com
                  </span>
                </div>
                <button className="text-white/70 group-hover:text-white p-1">
                  {copiedEmail ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/usman-ramdani-b34a76303/"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                className="flex items-center gap-3 p-3 bg-[#0a2352] hover:bg-[#0077b5] border-2 border-black rounded-lg comic-shadow-sm transition-all text-white"
              >
                <div className="w-8 h-8 rounded bg-[#0077b5] border border-black flex items-center justify-center text-white shrink-0">
                  <Linkedin size={16} />
                </div>
                <span className="font-russo text-xs sm:text-sm tracking-wide">
                  LinkedIn Profile
                </span>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/usmann18"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                className="flex items-center gap-3 p-3 bg-[#0a2352] hover:bg-black border-2 border-black rounded-lg comic-shadow-sm transition-all text-white"
              >
                <div className="w-8 h-8 rounded bg-black border border-black flex items-center justify-center text-white shrink-0">
                  <Github size={16} />
                </div>
                <span className="font-russo text-xs sm:text-sm tracking-wide">
                  GitHub Profile
                </span>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/usman.46803"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                className="flex items-center gap-3 p-3 bg-[#0a2352] hover:bg-[#1877f2] border-2 border-black rounded-lg comic-shadow-sm transition-all text-white"
              >
                <div className="w-8 h-8 rounded bg-[#1877f2] border border-black flex items-center justify-center text-white shrink-0">
                  <Facebook size={16} />
                </div>
                <span className="font-russo text-xs sm:text-sm tracking-wide">
                  Facebook
                </span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/usmanramd/"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                className="flex items-center gap-3 p-3 bg-[#0a2352] hover:bg-[#e1306c] border-2 border-black rounded-lg comic-shadow-sm transition-all text-white"
              >
                <div className="w-8 h-8 rounded bg-[#e1306c] border border-black flex items-center justify-center text-white shrink-0">
                  <Instagram size={16} />
                </div>
                <span className="font-russo text-xs sm:text-sm tracking-wide">
                  Instagram
                </span>
              </a>

              {/* WhatsApp Phone */}
              <a
                href="https://wa.me/6289612012840"
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playThwip()}
                className="flex items-center gap-3 p-3 bg-[#0a2352] hover:bg-[#25d366] border-2 border-black rounded-lg comic-shadow-sm transition-all text-white"
              >
                <div className="w-8 h-8 rounded bg-[#25d366] border border-black flex items-center justify-center text-white shrink-0">
                  <Phone size={16} />
                </div>
                <span className="font-mono-code text-xs sm:text-sm tracking-wide font-bold">
                  089612012840
                </span>
              </a>

              {/* Lokasi Cilegon Badge */}
              <div className="flex items-center gap-3 p-3 bg-[#071633] border-2 border-black rounded-lg comic-shadow-sm text-cyan-200">
                <div className="w-8 h-8 rounded bg-[#e52521] border border-black flex items-center justify-center text-white shrink-0">
                  <span className="font-bold text-xs">📍</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-russo text-xs uppercase tracking-wide text-white">Domisili</span>
                  <span className="text-xs font-mono-code text-cyan-300">Cilegon, Banten, Indonesia</span>
                </div>
              </div>

              {/* Jasa Pembuatan Web Badge */}
              <div className="flex items-center gap-3 p-3 bg-[#071633] border-2 border-black rounded-lg comic-shadow-sm text-yellow-300">
                <div className="w-8 h-8 rounded bg-yellow-500 border border-black flex items-center justify-center text-black shrink-0">
                  <Briefcase size={16} />
                </div>
                <span className="font-russo text-xs sm:text-sm tracking-wide">
                  Jasa Pembuatan Web, Android & Data
                </span>
              </div>

            </div>

          </div>

          {/* Right Column: Comic Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative bg-[#0d2757] border-4 border-black p-6 sm:p-8 rounded-xl comic-shadow-xl">
              
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="inline-flex p-3 rounded-full bg-emerald-500 border-2 border-black comic-shadow">
                    <CheckCircle2 size={36} className="text-white" />
                  </div>
                  <h4 className="font-russo text-2xl text-white">SINYAL TERKIRIM!</h4>
                  <p className="text-sm text-white/90 max-w-md mx-auto">
                    Terima kasih, Peter Parker! Pesan Anda telah diteruskan ke WhatsApp & email Usman. Bersiaplah untuk kolaborasi hebat berikutnya!
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setMessage('');
                    }}
                    className="px-6 py-2.5 bg-[#e52521] border-2 border-black font-russo text-xs uppercase tracking-wider comic-shadow"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* NAMA */}
                  <div>
                    <label className="block font-russo text-xs sm:text-sm uppercase tracking-wider text-white mb-1.5">
                      NAMA
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Peter Parker"
                      className="w-full px-4 py-3 bg-[#081b3d] border-2 border-black rounded font-mono-code text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#e52521] focus:ring-2 focus:ring-[#e52521] comic-inset-shadow"
                    />
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="block font-russo text-xs sm:text-sm uppercase tracking-wider text-white mb-1.5">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="spidey@dailybugle.com"
                      className="w-full px-4 py-3 bg-[#081b3d] border-2 border-black rounded font-mono-code text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#e52521] focus:ring-2 focus:ring-[#e52521] comic-inset-shadow"
                    />
                  </div>

                  {/* PESAN */}
                  <div>
                    <label className="block font-russo text-xs sm:text-sm uppercase tracking-wider text-white mb-1.5">
                      PESAN
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Kirimkan sinyal laba-laba Anda di sini..."
                      className="w-full px-4 py-3 bg-[#081b3d] border-2 border-black rounded font-mono-code text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#e52521] focus:ring-2 focus:ring-[#e52521] comic-inset-shadow resize-none"
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#e52521] hover:bg-[#ce1815] text-white font-russo text-base uppercase tracking-wider border-3 border-black comic-shadow transition-transform active:translate-x-1 active:translate-y-1 cursor-pointer disabled:opacity-50"
                    >
                      <span>{isSubmitting ? 'MENGIRIM SINYAL...' : 'KIRIM PESAN'}</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
