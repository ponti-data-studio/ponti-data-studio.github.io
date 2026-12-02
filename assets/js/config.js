/**
 * =====================================================================
 *  PONTI DATA ID — KONFIGURASI WEBSITE
 * =====================================================================
 *  Semua konten yang sering berubah ada di file ini.
 *  Ubah nilai di bawah, simpan, lalu muat ulang halaman.
 *  Tidak perlu mengubah index.html, CSS, atau main.js.
 *
 *  Teks dwibahasa ditulis sebagai { id: '...', en: '...' }.
 *  Kolom yang dibiarkan kosong ('') akan disembunyikan otomatis.
 *  Panduan lengkap: lihat README.md
 * =====================================================================
 */
window.SITE_CONFIG = {

  /* ---------------------------------------------------------------
   * 1. INFORMASI PERUSAHAAN & KONTAK  (WAJIB diisi sebelum publish)
   * ------------------------------------------------------------- */
  company: {
    name: 'Ponti Data ID',
    email: '',            // contoh: 'hello@domainanda.com'
    whatsapp: '',         // format internasional TANPA + / spasi, contoh: '6281xxxxxxxxx'
    phoneDisplay: '',     // opsional, teks yang ditampilkan, contoh: '+62 81x-xxxx-xxxx'
    address: { id: 'Indonesia', en: 'Indonesia' },
    mapsUrl: '',          // opsional, link Google Maps kantor
    // Pesan awal otomatis saat pengunjung membuka WhatsApp
    whatsappMessage: {
      id: 'Halo Ponti Data ID, saya ingin berdiskusi tentang kebutuhan proyek saya.',
      en: 'Hello Ponti Data ID, I would like to discuss my project needs.'
    }
  },

  /* ---------------------------------------------------------------
   * 2. ASET (logo, favicon)
   *    Ganti file di folder assets/img atau ubah path di sini.
   * ------------------------------------------------------------- */
  assets: {
    logo: 'assets/img/logo-mark-160.png',          // logo resmi (navbar, hero badge, footer)
    favicon: 'assets/img/favicon-32.png'
  },

  /* ---------------------------------------------------------------
   * 3. VIDEO PERKENALAN (16:9) — tampil di HERO (menggantikan ilustrasi),
   *    autoplay TANPA SUARA. Lihat README bagian "Menambahkan Video"
   *
   *    url: cukup tempel salah satu:
   *      - YouTube : 'https://www.youtube.com/watch?v=XXXXXXXXXXX'  atau 'https://youtu.be/XXXXXXXXXXX'
   *      - Vimeo   : 'https://vimeo.com/123456789'  (unlisted: 'https://vimeo.com/123456789/abcdef1234')
   *      - MP4     : 'assets/video/company-profile.mp4'  (file di server sendiri)
   *    Biarkan '' bila video belum tersedia → tampil thumbnail "segera hadir".
   *
   *    thumbnail: gambar 16:9 (disarankan 1920x1080, WebP/JPG).
   *      Kosongkan ('') untuk otomatis: YouTube → thumbnail YouTube,
   *      lainnya → thumbnail placeholder Ponti Data ID.
   * ------------------------------------------------------------- */
  video: {
    url: 'assets/video/ponti_data_id_landscape.mp4',
    thumbnail: '',
    autoplay: true,       // true = putar otomatis tanpa suara & berulang; false = tunggu tombol play
    webm: '',             // opsional (khusus MP4): versi .webm untuk ukuran lebih kecil
    captions: '',         // opsional (khusus MP4): file subtitle .vtt, contoh 'assets/video/company-profile.id.vtt'
    duration: '',         // opsional, contoh '2:30' — tampil di bawah judul video
    title: { id: 'Video perkenalan Ponti Data ID', en: 'Ponti Data ID introduction video' }
  },

  /* ---------------------------------------------------------------
   * 4. MEDIA SOSIAL — isi URL; yang kosong tidak ditampilkan.
   *    platform yang didukung: linkedin, instagram, facebook, youtube, x, tiktok
   * ------------------------------------------------------------- */
  social: [
    { platform: 'linkedin',  url: '' },
    { platform: 'instagram', url: '' },
    { platform: 'facebook',  url: '' },
    { platform: 'youtube',   url: '' },
    { platform: 'x',         url: '' },
    { platform: 'tiktok',    url: '' }
  ],

  /* ---------------------------------------------------------------
   * 5. LINK TAMBAHAN
   *    contactPage: bila diisi, tombol "Contact Our Team" menuju halaman ini
   *    (mis. form kontak / Google Form). Bila kosong → email → WhatsApp.
   * ------------------------------------------------------------- */
  links: {
    contactPage: '',
    faq: 'faq.html',
    privacy: 'privacy-policy.html',
    terms: 'terms.html'
  },

  /* ---------------------------------------------------------------
   * 6. LAYANAN (Section "Our Services")
   *    icon: nama ikon dari sprite (lihat README → "Daftar ikon")
   *    link: kosongkan → tombol "Learn More" membuka WhatsApp dengan
   *          pesan tentang layanan tsb. (atau ke bagian Kontak)
   * ------------------------------------------------------------- */
  services: [
    {
      icon: 'code-xml',
      title: 'Custom Software Development',
      description: {
        id: 'Pengembangan aplikasi dan sistem sesuai kebutuhan spesifik bisnis.',
        en: 'Applications and systems built around your specific business needs.'
      },
      link: ''
    },
    {
      icon: 'layers',
      title: 'Enterprise Resource Planning (ERP)',
      description: {
        id: 'Sistem ERP terintegrasi untuk mengelola berbagai proses operasional perusahaan.',
        en: 'Integrated ERP systems to manage operational processes across your company.'
      },
      link: ''
    },
    {
      icon: 'app-window',
      title: 'Web Application Development',
      description: {
        id: 'Pengembangan aplikasi berbasis web yang modern, responsif, dan scalable.',
        en: 'Modern, responsive, and scalable web-based applications.'
      },
      link: ''
    },
    {
      icon: 'workflow',
      title: 'Business Process Automation',
      description: {
        id: 'Otomatisasi proses bisnis untuk meningkatkan efisiensi operasional.',
        en: 'Automating business processes to improve operational efficiency.'
      },
      link: ''
    },
    {
      icon: 'database',
      title: 'Database & System Integration',
      description: {
        id: 'Integrasi data, aplikasi, dan sistem informasi.',
        en: 'Connecting your data, applications, and information systems.'
      },
      link: ''
    },
    {
      icon: 'rocket',
      title: 'Digital Product Development',
      description: {
        id: 'Perancangan dan pengembangan produk digital dari konsep hingga implementasi.',
        en: 'Designing and building digital products from concept to launch.'
      },
      link: ''
    }
  ],

  /* ---------------------------------------------------------------
   * 7. TEKNOLOGI (chip di section "Built with the Right Technology")
   *    logo opsional: path ikon/logo kecil (SVG/PNG ~24px)
   * ------------------------------------------------------------- */
  technologies: [
    { name: 'JavaScript' },
    { name: 'HTML5' },
    { name: 'CSS3' },
    { name: 'Tailwind CSS' },
    { name: 'Google Apps Script' },
    { name: 'Google Workspace' },
    { name: 'PostgreSQL' },
    { name: 'Supabase' },
    { name: 'Firebase' },
    { name: 'REST API' }
  ],

  /* ---------------------------------------------------------------
   * 8. PRODUK (Section "Our Products")
   *    Biarkan [] bila belum ada produk yang diluncurkan →
   *    tampil empty state yang elegan. JANGAN isi produk fiktif.
   *
   *    status: 'live' | 'beta' | 'development'
   *
   *    Contoh (hapus tanda // untuk memakai):
   *    {
   *      name: 'Nama Produk',
   *      logo: 'assets/img/products/nama-produk.webp',   // persegi, min 128x128
   *      category: { id: 'Manajemen Inventori', en: 'Inventory Management' },
   *      description: { id: 'Deskripsi singkat produk.', en: 'Short product description.' },
   *      status: 'live',
   *      url: 'https://produk.domainanda.com'
   *    }
   * ------------------------------------------------------------- */
  products: [
    // { name: '...', logo: '...', category: {...}, description: {...}, status: 'live', url: '...' }
  ],

  /* ---------------------------------------------------------------
   * 9. PORTOFOLIO (Section "Our Work")
   *    Isi hanya dengan proyek NYATA (dengan izin klien bila perlu).
   *    Biarkan [] → tampil empty state.
   *
   *    Contoh:
   *    {
   *      name: 'Sistem ERP Distribusi',
   *      thumbnail: 'assets/img/portfolio/erp-distribusi.webp',   // 16:10, disarankan 1200x750 WebP
   *      category: { id: 'ERP', en: 'ERP' },
   *      description: { id: 'Ringkasan proyek 1–2 kalimat.', en: 'One–two sentence summary.' },
   *      technologies: ['PostgreSQL', 'REST API'],
   *      url: 'portfolio/erp-distribusi.html'     // halaman detail / studi kasus (opsional)
   *    }
   * ------------------------------------------------------------- */
  portfolio: [
    // { name: '...', thumbnail: '...', category: {...}, description: {...}, technologies: [...], url: '...' }
  ]
};
