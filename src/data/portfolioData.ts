/**
 * ============================================================================
 * PUSAT KONFIGURASI DATA & FOLDER ASSET PORTOFOLIO — USMAN RAMDANI
 * ============================================================================
 * Struktur Folder Asset di dalam proyek Anda:
 *   public/
 *   └── assets/
 *       ├── profile/
 *       │   └── profile-usman.jpg          <-- Foto Profil Utama (Terkunci/Statis)
 *       ├── projects/
 *       │   ├── movieverse.jpg             <-- Screenshot Proyek Aplikasi
 *       │   ├── seblak-jenggot.jpg
 *       │   └── ...
 *       ├── certificates/
 *       │   ├── sertifikat-dqlab-python.jpg <-- Foto/Scan Sertifikat
 *       │   ├── sertifikat-schematics-its.jpg
 *       │   └── ...
 *       └── gallery/
 *           ├── kegiatan-hmps-informatika.jpg <-- Foto Dokumentasi Kegiatan
 *           ├── kegiatan-bem-uf.jpg
 *           ├── kegiatan-kkp-pln.jpg
 *           └── ...
 * ============================================================================
 */

// 1. PATH FOTO PROFIL STATIS (Taruh foto di folder: public/assets/profile/profile-usman.jpg)
export const STATIC_PROFILE_IMAGE_PATH = '/assets/profile/profil.jpeg';

// ============================================================================
// 2. DATA SKILL UTAMA & SKILL BERGERAK (MARQUEE GESER KANAN & KIRI)
// ============================================================================
export interface SkillItem {
  id: string;
  name: string;
  category: 'ai' | 'data' | 'core' | 'web';
  subtitle: string;
  percentage: number;
  iconType: 'ai' | 'ml' | 'python' | 'deeplearning' | 'datascience' | 'laravel' | 'mysql' | 'uiux';
}

export interface MovingToolItem {
  id: string;
  name: string;
  tag: string;
  accentColor: string;
  badgeBg: string;
}

export const skillsData: SkillItem[] = [
  {
    id: '1',
    name: 'Artificial Intelligence',
    category: 'ai',
    subtitle: 'NLP • IndoBERT • Expert Systems • Explainable AI (SHAP)',
    percentage: 90,
    iconType: 'ai',
  },
  {
    id: '2',
    name: 'Machine Learning',
    category: 'ai',
    subtitle: 'Scikit-Learn • LightGBM • Random Forest • Classification',
    percentage: 90,
    iconType: 'ml',
  },
  {
    id: '3',
    name: 'Python',
    category: 'core',
    subtitle: 'AI/ML Pipeline • Data Modeling • Automation & Scripting',
    percentage: 92,
    iconType: 'python',
  },
  {
    id: '4',
    name: 'Deep Learning & NLP',
    category: 'ai',
    subtitle: 'Hybrid IndoBERT-CNN • Bioacoustics Audio ML • Feature Extraction',
    percentage: 88,
    iconType: 'deeplearning',
  },
  {
    id: '5',
    name: 'Data Science',
    category: 'data',
    subtitle: 'Pandas • NumPy • Feature Engineering • Exploratory Data Analysis',
    percentage: 88,
    iconType: 'datascience',
  },
  {
    id: '6',
    name: 'PHP / Laravel',
    category: 'web',
    subtitle: 'MVC Architecture • Eloquent ORM • Full-Stack Web App',
    percentage: 90,
    iconType: 'laravel',
  },
  {
    id: '7',
    name: 'MySQL & Supabase',
    category: 'data',
    subtitle: 'Relational Schema • Supabase BaaS • Query Optimization',
    percentage: 87,
    iconType: 'mysql',
  },
  {
    id: '8',
    name: 'UI/UX & Creative Tools',
    category: 'core',
    subtitle: 'Figma • Canva • CapCut • Prototyping & Visual Design',
    percentage: 89,
    iconType: 'uiux',
  },
];

// Baris 1 (Bergerak Geser Kiri): Bahasa Pemrograman, Framework & Development Tools
export const movingSkillsRow1: MovingToolItem[] = [
  { id: 'py', name: 'Python', tag: 'AI / Machine Learning', accentColor: '#facc15', badgeBg: '#1e3a8a' },
  { id: 'js', name: 'JavaScript', tag: 'Frontend & Web Logic', accentColor: '#fde047', badgeBg: '#422006' },
  { id: 'css', name: 'CSS', tag: 'Responsive Styling & UI', accentColor: '#38bdf8', badgeBg: '#0c4a6e' },
  { id: 'react', name: 'React', tag: 'Component UI Library', accentColor: '#67e8f9', badgeBg: '#083344' },
  { id: 'php', name: 'PHP', tag: 'Backend & Laravel MVC', accentColor: '#c084fc', badgeBg: '#3b0764' },
  { id: 'github', name: 'GitHub', tag: 'Version Control & Collab', accentColor: '#f8fafc', badgeBg: '#0f172a' },
  { id: 'expogo', name: 'Expo Go', tag: 'Mobile SDK 54 Runtime', accentColor: '#a5f3fc', badgeBg: '#111827' },
];

// Baris 2 (Bergerak Geser Kanan): Creative Design, Mobile & AI Stack
export const movingSkillsRow2: MovingToolItem[] = [
  { id: 'figma', name: 'Figma', tag: 'UI/UX & Prototyping', accentColor: '#f472b6', badgeBg: '#500724' },
  { id: 'canva', name: 'Canva', tag: 'Visual & Graphic Design', accentColor: '#2dd4bf', badgeBg: '#042f2e' },
  { id: 'capcut', name: 'CapCut', tag: 'Video Editing & Motion', accentColor: '#f8fafc', badgeBg: '#171717' },
  { id: 'expogo2', name: 'Expo Go', tag: 'Cross-Platform Mobile', accentColor: '#38bdf8', badgeBg: '#0b214a' },
  { id: 'python2', name: 'Python', tag: 'IndoBERT • SHAP • ML', accentColor: '#4ade80', badgeBg: '#052e16' },
  { id: 'react2', name: 'React', tag: 'Interactive Frontend', accentColor: '#22d3ee', badgeBg: '#164e63' },
  { id: 'github2', name: 'GitHub', tag: 'Open Source & Repositories', accentColor: '#fbbf24', badgeBg: '#1f2937' },
];

// ============================================================================
// 3. DATA RIWAYAT ORGANISASI (HANYA TINGKAT KAMPUS & PROFESIONAL)
// ============================================================================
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

// ============================================================================
// 4. DATA PROYEK PORTOFOLIO (2 KATEGORI: 'aplikasi' | 'penelitian')
// ============================================================================
export type ProjectCategory = 'aplikasi' | 'penelitian';

export interface Project {
  id: string;
  title: string;
  status: string;
  description: string;
  tech: string[];
  mockupTheme:
    | 'movieverse'
    | 'seblak'
    | 'edutech'
    | 'pekalongan'
    | 'absensi_pln'
    | 'ispu_udara'
    | 'komentar_bot'
    | 'bioakustik_burung'
    | 'pakar_kulit'
    | 'default';
  category: ProjectCategory;
  url?: string;
  image?: string; // Path di folder public/assets/projects/...
  previewDetails: {
    client: string;
    role: string;
    features: string[];
  };
}

export const projectsList: Project[] = [
  // --- KATEGORI 1: PROYEK APLIKASI ---
  {
    id: 'movieverse',
    title: 'Movieverse',
    status: 'PROYEK APLIKASI',
    category: 'aplikasi',
    description:
      'Aplikasi eksplorasi informasi film dengan teknologi Expo SDK 54, Supabase, dan TMDB API. Fokus pada katalog film dan pengalaman pengguna (UX).',
    tech: ['Expo SDK 54', 'Expo Go', 'Supabase', 'TMDB API', 'React'],
    mockupTheme: 'movieverse',
    image: '/assets/projects/movieverse.jpg',
    previewDetails: {
      client: 'Aplikasi Mobile Eksplorasi Film',
      role: 'Mobile App Developer & UI/UX Designer',
      features: [
        'Integrasi real-time katalog film, rating, dan sinopsis melalui TMDB API',
        'Manajemen autentikasi dan penyimpanan daftar favorit berbasis Supabase',
        'Antarmuka mobile responsif berbasis Expo SDK 54 dengan fokus kenyamanan UX',
      ],
    },
  },
  {
    id: 'seblak-jenggot',
    title: 'Website Seblak Jenggot',
    status: 'PROYEK APLIKASI',
    category: 'aplikasi',
    description:
      'Website untuk pemesanan dan penjualan produk seblak secara digital dengan katalog menu interaktif dan manajemen pesanan.',
    tech: ['PHP / Laravel', 'JavaScript', 'CSS', 'MySQL'],
    mockupTheme: 'seblak',
    image: '/assets/projects/seblak-jenggot.jpg',
    previewDetails: {
      client: 'Kuliner Seblak Jenggot',
      role: 'Full-Stack Web Developer',
      features: [
        'Katalog menu produk seblak dengan pilihan varian topping dan tingkat kepedasan',
        'Sistem pemesanan online dan rekapitulasi keranjang belanja pelanggan',
        'Panel pengelolaan produk dan pencatatan penjualan harian',
      ],
    },
  },
  {
    id: 'edutech-it',
    title: 'Edutech IT Fundamentals',
    status: 'PROYEK APLIKASI',
    category: 'aplikasi',
    description:
      'Aplikasi edukasi mobile untuk membantu pengguna memahami materi dasar informatika secara ringkas, terstruktur, dan interaktif (berisi materi pembelajaran, kuis evaluasi, dasbor profil). Target pengguna: mahasiswa, siswa SMA/SMK, pemula.',
    tech: ['Expo Go', 'React', 'Figma', 'Interactive Quiz'],
    mockupTheme: 'edutech',
    image: '/assets/projects/edutech-it.jpg',
    previewDetails: {
      client: 'Platform Edukasi Mahasiswa, Siswa SMA/SMK & Pemula',
      role: 'Mobile Developer & Instructional UX Designer',
      features: [
        'Materi pembelajaran dasar informatika yang ringkas, terstruktur, dan mudah dipahami',
        'Modul kuis evaluasi interaktif dengan umpan balik skor langsung',
        'Dasbor profil pengguna untuk memantau perkembangan dan riwayat belajar',
      ],
    },
  },
  {
    id: 'portal-pekalongan',
    title: 'Portal Kampung Pekalongan',
    status: 'KONSEP & DESAIN',
    category: 'aplikasi',
    description:
      'Tahap perancangan dan pengembangan konsep. Portal informasi masyarakat dengan konsep pengelolaan akses Role-Based (Admin, RT, Super Admin), informasi kegiatan, dan media.',
    tech: ['Role-Based Access (RBAC)', 'Figma', 'System Design', 'Web Portal'],
    mockupTheme: 'pekalongan',
    image: '/assets/projects/portal-pekalongan.jpg',
    previewDetails: {
      client: 'Komunitas & Warga Kampung Pekalongan',
      role: 'System Analyst & Web Architect',
      features: [
        'Konsep manajemen hak akses bertingkat Role-Based (Admin, RT, dan Super Admin)',
        'Modul publikasi informasi kegiatan warga dan pengumuman lingkungan',
        'Pusat dokumentasi media dan galeri aktivitas masyarakat',
      ],
    },
  },
  {
    id: 'absensi-tamu-pln',
    title: 'Sistem Absensi Daftar Tamu',
    status: 'PROTOTYPE WEB',
    category: 'aplikasi',
    description:
      'Prototype web untuk sistem absensi tamu di PLN Indonesia Power PLTU Banten 2 Labuan.',
    tech: ['PHP / Laravel', 'MySQL', 'CSS', 'Web Prototype'],
    mockupTheme: 'absensi_pln',
    image: '/assets/projects/absensi-tamu-pln.jpg',
    previewDetails: {
      client: 'PLN Indonesia Power PLTU Banten 2 Labuan',
      role: 'Web Developer',
      features: [
        'Registrasi dan pencatatan digital daftar hadir tamu kunjungan operasional',
        'Monitoring status kunjungan dan riwayat daftar tamu secara terpusat',
        'Reproduksi laporan data kunjungan tamu untuk kebutuhan administrasi dan keamanan',
      ],
    },
  },

  // --- KATEGORI 2: HASIL PENELITIAN ---
  {
    id: 'klasifikasi-kualitas-udara',
    title: 'Klasifikasi Kualitas Udara',
    status: 'SUDAH PUBLISH',
    category: 'penelitian',
    description: 'Berdasarkan data ISPU DKI Jakarta (Status: Sudah Publish).',
    tech: ['Python', 'Machine Learning', 'Random Forest', 'SHAP', 'Data ISPU'],
    mockupTheme: 'ispu_udara',
    image: '/assets/projects/klasifikasi-kualitas-udara.jpg',
    previewDetails: {
      client: 'Publikasi Jurnal Ilmiah (Data ISPU DKI Jakarta)',
      role: 'AI / Machine Learning Researcher',
      features: [
        'Klasifikasi kategori kualitas udara berbasis dataset Indeks Standar Pencemar Udara (ISPU) DKI Jakarta',
        'Analisis parameter polutan utama (PM10, PM2.5, SO2, CO, O3, NO2) dan evaluasi akurasi model',
        'Status Penelitian: Sudah Publish pada jurnal ilmiah',
      ],
    },
  },
  {
    id: 'klasifikasi-komentar-bot',
    title: 'Klasifikasi Komentar Bot Terkoordinasi dan Spam',
    status: 'TAHAP PENYELESAIAN',
    category: 'penelitian',
    description:
      'Pada Instagram Kepresidenan RI menggunakan hibrida IndoBERT-Lite-CNN dengan interpretasi SHAP pada 373 komentar (Status: Masih dalam tahap penyelesaian).',
    tech: ['Python', 'IndoBERT-Lite-CNN', 'SHAP (XAI)', 'NLP'],
    mockupTheme: 'komentar_bot',
    image: '/assets/projects/klasifikasi-komentar-bot.jpg',
    previewDetails: {
      client: 'Riset NLP Media Sosial (Instagram Kepresidenan RI)',
      role: 'AI / NLP Researcher',
      features: [
        'Arsitektur hibrida IndoBERT-Lite-CNN untuk deteksi komentar bot terkoordinasi dan spam',
        'Evaluasi dan interpretasi kontribusi fitur menggunakan SHAP pada 373 komentar Instagram Kepresidenan RI',
        'Status Penelitian: Masih dalam tahap penyelesaian',
      ],
    },
  },
  {
    id: 'klasifikasi-suara-burung',
    title: 'Pipeline Klasifikasi Suara Burung Bioakustik',
    status: 'KOMPETISI AI/ML',
    category: 'penelitian',
    description: 'Riset AI/ML untuk kompetisi Schematics NPC ITS.',
    tech: ['Python', 'Bioacoustics', 'Audio Classification', 'Machine Learning'],
    mockupTheme: 'bioakustik_burung',
    image: '/assets/projects/klasifikasi-suara-burung.jpg',
    previewDetails: {
      client: 'Kompetisi Schematics NPC — ITS',
      role: 'AI / Machine Learning Researcher',
      features: [
        'Pra-pemrosesan sinyal audio bioakustik dan ekstraksi fitur spektral suara burung',
        'Perancangan pipeline klasifikasi multi-spesies berbasis Artificial Intelligence & Machine Learning',
        'Dikembangkan untuk kompetisi nasional Schematics National Programming Contest (NPC) ITS',
      ],
    },
  },
  {
    id: 'sistem-pakar-kulit',
    title: 'Web Sistem Pakar Penyakit Kulit',
    status: 'RISET AI & ML',
    category: 'penelitian',
    description: 'Sistem pakar berbasis web dengan AI dan Machine Learning.',
    tech: ['Artificial Intelligence', 'Machine Learning', 'Python', 'Web Expert System'],
    mockupTheme: 'pakar_kulit',
    image: '/assets/projects/sistem-pakar-kulit.jpg',
    previewDetails: {
      client: 'Riset Sistem Pakar & Inteligensi Buatan',
      role: 'AI Engineer & Web Developer',
      features: [
        'Integrasi basis pengetahuan sistem pakar dengan model Machine Learning untuk identifikasi penyakit kulit',
        'Antarmuka konsultasi berbasis web yang memudahkan penelusuran gejala secara interaktif',
        'Rekomendasi hasil diagnosis awal yang cepat dan terukur',
      ],
    },
  },
];

// ============================================================================
// 5. DATA SERTIFIKASI & ACHIEVEMENT (Pelatihan, Seminar, Webinar, Kompetisi)
// ============================================================================
export type CertificateCategory = 'all' | 'pelatihan' | 'seminar' | 'kompetisi';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificateCategory, 'all'>;
  categoryLabel: string;
  credentialCode?: string;
  description: string;
  skills: string[];
  image?: string; // Path di folder public/assets/certificates/...
}

export const certificationsData: CertificationItem[] = [
  {
    id: 'cert-dqlab-python',
    title: 'Python for Data Science & Machine Learning Bootcamp',
    issuer: 'DQLab',
    date: '2025',
    category: 'pelatihan',
    categoryLabel: 'SERTIFIKASI PELATIHAN',
    credentialCode: 'DQLAB-PY-DS',
    description:
      'Pelatihan intensif selama 3 bulan mencakup pemrograman Python untuk analisis data, Exploratory Data Analysis (EDA), prapemrosesan data, serta pemodelan Machine Learning.',
    skills: ['Python', 'Data Science', 'Pandas', 'Machine Learning'],
    image: '/assets/certificates/sertifikat-dqlab-python.jpg',
  },
  {
    id: 'cert-schematics-its',
    title: 'National Programming Contest (NPC) — Schematics ITS',
    issuer: 'Institut Teknologi Sepuluh Nopember (ITS) Surabaya',
    date: '2025',
    category: 'kompetisi',
    categoryLabel: 'KOMPETISI & ACHIEVEMENT',
    credentialCode: 'SCHEMATICS-NPC-ITS',
    description:
      'Partisipasi dan pengembangan pipeline riset AI/ML klasifikasi suara burung berbasis bioakustik pada ajang kompetisi tingkat nasional Schematics ITS.',
    skills: ['Artificial Intelligence', 'Bioacoustics ML', 'Python', 'Problem Solving'],
    image: '/assets/certificates/sertifikat-schematics-its.jpg',
  },
  {
    id: 'cert-jurnal-ispu',
    title: 'Author Publikasi Ilmiah: Klasifikasi Kualitas Udara ISPU DKI Jakarta',
    issuer: 'Publikasi Jurnal Ilmiah Informatika & Sains Data',
    date: '2026',
    category: 'kompetisi',
    categoryLabel: 'PUBLIKASI & ACHIEVEMENT',
    credentialCode: 'PUBLISHED-PAPER-ISPU',
    description:
      'Pencapaian publikasi artikel penelitian ilmiah mengenai pemodelan klasifikasi kualitas udara berdasarkan dataset Indeks Standar Pencemar Udara (ISPU) Provinsi DKI Jakarta.',
    skills: ['Machine Learning', 'Random Forest', 'SHAP', 'Scientific Writing'],
    image: '/assets/certificates/sertifikat-publikasi-ispu.jpg',
  },
  {
    id: 'cert-pelatihan-hmps',
    title: 'Instruktur & Penyelenggara Pelatihan Pemrograman Python',
    issuer: 'HMPS Informatika Universitas Faletehan',
    date: '2025',
    category: 'pelatihan',
    categoryLabel: 'SERTIFIKASI PELATIHAN',
    credentialCode: 'HMPS-IF-UF-2025',
    description:
      'Memimpin dan memfasilitasi program pelatihan pemrograman Python dasar dan pemodelan data bagi mahasiswa Informatika Universitas Faletehan.',
    skills: ['Python', 'Leadership', 'Mentoring', 'Basic Programming'],
    image: '/assets/certificates/sertifikat-pelatihan-python-uf.jpg',
  },
  {
    id: 'cert-seminar-ai',
    title: 'Seminar Nasional Artificial Intelligence & Transformasi Digital',
    issuer: 'Seminar Akademik & Teknologi Informasi',
    date: '2025',
    category: 'seminar',
    categoryLabel: 'SEMINAR & WEBINAR',
    credentialCode: 'SEMNAS-AI-2025',
    description:
      'Mengikuti seminar nasional terkait perkembangan arsitektur Deep Learning, Natural Language Processing (NLP), serta implementasi AI yang bertanggung jawab di industri.',
    skills: ['Artificial Intelligence', 'NLP', 'Tech Trends'],
    image: '/assets/certificates/sertifikat-seminar-ai.jpg',
  },
  {
    id: 'cert-webinar-webdev',
    title: 'Webinar Modern Web & Mobile Application Architecture',
    issuer: 'Komunitas Developer & Praktisi IT Indonesia',
    date: '2025',
    category: 'seminar',
    categoryLabel: 'SEMINAR & WEBINAR',
    credentialCode: 'WEBINAR-DEV-2025',
    description:
      'Webinar pengembangan aplikasi modern lintas platform menggunakan ekosistem React, Expo SDK, Supabase, dan arsitektur backend Laravel.',
    skills: ['React', 'Expo Go', 'PHP / Laravel', 'UI/UX'],
    image: '/assets/certificates/sertifikat-webinar-webdev.jpg',
  },
];

// ============================================================================
// 6. DATA GALERI KEGIATAN & DOKUMENTASI
// ============================================================================
export type GalleryCategory = 'all' | 'organisasi' | 'magang' | 'akademik';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  date: string;
  location: string;
  description: string;
  tags: string[];
  accentTheme: 'red' | 'cyan' | 'amber' | 'emerald' | 'purple' | 'blue';
  image?: string; // Path di folder public/assets/gallery/...
}

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-hmps-ketum',
    title: 'Kepemimpinan Ketua Umum HMPS Informatika & Infor Fair',
    category: 'organisasi',
    categoryLabel: 'ORGANISASI KAMPUS',
    date: '2024–2025',
    location: 'Universitas Faletehan, Serang',
    description:
      'Dokumentasi koordinasi pengurus HMPS Informatika Universitas Faletehan dalam pelaksanaan program kerja unggulan seperti Pelatihan Python, MAKRAB, dan Infor Fair.',
    tags: ['Ketua Umum HMPS', 'Infor Fair', 'Leadership'],
    accentTheme: 'red',
    image: '/assets/gallery/kegiatan-hmps-informatika.jpg',
  },
  {
    id: 'gal-bem-kemendagri',
    title: 'Kegiatan Kementerian Dalam Negeri BEM Universitas Faletehan',
    category: 'organisasi',
    categoryLabel: 'BEM UNIVERSITAS',
    date: '2025–2026',
    location: 'Universitas Faletehan, Serang',
    description:
      'Kolaborasi lintas organisasi mahasiswa dan kegiatan kelembagaan internal kampus bersama jajaran Kementerian Dalam Negeri BEM Universitas Faletehan.',
    tags: ['BEM UF', 'Kemendagri', 'Sinergi Ormawa'],
    accentTheme: 'amber',
    image: '/assets/gallery/kegiatan-bem-uf.jpg',
  },
  {
    id: 'gal-kkp-pln',
    title: 'Kuliah Kerja Praktik (KKP) di PLN Indonesia Power PLTU Banten 2 Labuan',
    category: 'magang',
    categoryLabel: 'MAGANG & INDUSTRI',
    date: '2026',
    location: 'PLTU Banten 2 Labuan',
    description:
      'Dokumentasi kegiatan Kuliah Kerja Praktik pada Divisi EKSIS PLN Indonesia Power UBP Banten 2 Labuan: pengembangan prototype sistem web serta dukungan infrastruktur IT.',
    tags: ['PLN Indonesia Power', 'KKP / Internship', 'Web Prototype'],
    accentTheme: 'cyan',
    image: '/assets/gallery/kegiatan-kkp-pln.jpg',
  },
  {
    id: 'gal-aslab-if',
    title: 'Asisten Laboratorium & Praktikum Informatika',
    category: 'akademik',
    categoryLabel: 'AKADEMIK & LAB',
    date: '2025–Sekarang',
    location: 'Laboratorium Komputer Universitas Faletehan',
    description:
      'Mendampingi mahasiswa praktikum pemrograman dan analisis data di Laboratorium Informatika Universitas Faletehan serta diskusi riset pemodelan Machine Learning.',
    tags: ['Teaching Assistant', 'Praktikum Python', 'Mentoring'],
    accentTheme: 'emerald',
    image: '/assets/gallery/kegiatan-asisten-lab.jpg',
  },
  {
    id: 'gal-riset-aiml',
    title: 'Eksperimen Riset AI/ML: IndoBERT, SHAP & Bioakustik',
    category: 'akademik',
    categoryLabel: 'RISET & KOMPETISI',
    date: '2025–2026',
    location: 'Serang & Cilegon, Banten',
    description:
      'Sesi pengembangan model klasifikasi kualitas udara ISPU, deteksi komentar bot Instagram menggunakan IndoBERT-Lite-CNN + SHAP, serta eksperimen bioakustik Schematics NPC ITS.',
    tags: ['AI/ML Research', 'IndoBERT + SHAP', 'Schematics ITS'],
    accentTheme: 'purple',
    image: '/assets/gallery/kegiatan-riset-aiml.jpg',
  },
  {
    id: 'gal-pelatihan-seminar',
    title: 'Partisipasi Pelatihan, Seminar & Workshop Teknologi',
    category: 'akademik',
    categoryLabel: 'SEMINAR & WORKSHOP',
    date: '2024–2026',
    location: 'Banten & Daring',
    description:
      'Dokumentasi keikutsertaan aktif dalam berbagai pelatihan sains data, seminar nasional kecerdasan buatan, dan workshop pengembangan aplikasi web/mobile.',
    tags: ['Seminar AI', 'Workshop Dev', 'Continuous Learning'],
    accentTheme: 'blue',
    image: '/assets/gallery/kegiatan-seminar-workshop.jpg',
  },
];
