/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { OrganizationSection } from './components/OrganizationSection';
import { SkillsSection } from './components/SkillsSection';
import { GithubHeatmap } from './components/GithubHeatmap';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationSection } from './components/CertificationSection';
import { GallerySection } from './components/GallerySection';
import { SpideyMeme } from './components/SpideyMeme';
import { ContactSection } from './components/ContactSection';
import { SpideyTracker } from './components/SpideyTracker';
import { ScrollPullingSpiderman } from './components/ScrollPullingSpiderman';
import { AnimatedSpideyBackground } from './components/AnimatedSpideyBackground';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'home',
        'tentang',
        'organisasi',
        'keahlian',
        'portofolio',
        'sertifikasi',
        'galeri',
        'kontak',
      ];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#12429e] text-white flex flex-col font-sans selection:bg-[#e52521] selection:text-white relative">
      {/* Living animated Spider-Verse comic background */}
      <AnimatedSpideyBackground />

      {/* Sticky Comic Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Spider-Man pulling web on scroll (top right corner) */}
      <ScrollPullingSpiderman />

      {/* Main Content Sections (100% Static / Read-Only on Frontend; Edited only via Backend / Source Code Folder) */}
      <main className="flex-1 w-full">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Tentang / About Section */}
        <AboutSection />

        {/* 3. Pengalaman Organisasi Section */}
        <OrganizationSection />

        {/* 4. Skill Saya & Moving Tech Stack Section */}
        <SkillsSection />

        {/* 5. GitHub Heatmap Section */}
        <GithubHeatmap />

        {/* 6. Portofolio (Proyek Aplikasi & Hasil Penelitian) Section */}
        <ProjectsSection />

        {/* 7. Sertifikasi & Achievement Section */}
        <CertificationSection />

        {/* 8. Galeri Kegiatan & Dokumentasi Section */}
        <GallerySection />

        {/* 9. 3 Spider-Men Pointing Meme */}
        <SpideyMeme />

        {/* 10. Hubungi Saya / Contact Section */}
        <ContactSection />

        {/* 11. Spidey Tracker HUD Map Section */}
        <SpideyTracker />
      </main>

      {/* 12. Footer */}
      <Footer />
    </div>
  );
}
