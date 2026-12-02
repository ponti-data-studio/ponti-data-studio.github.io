# Ponti Data ID — Corporate Homepage

Website corporate Ponti Data ID: statis, mobile-first, dwibahasa (Indonesia/English), tanpa build step.
Cukup unggah isi folder ini ke hosting mana pun.

---

## Daftar isi

1. [Struktur folder](#1-struktur-folder)
2. [Menjalankan di komputer](#2-menjalankan-di-komputer)
3. [Checklist sebelum publish](#3-checklist-sebelum-publish)
4. [**Menambahkan video perkenalan**](#4-menambahkan-video-perkenalan)
5. [Mengubah konten lain](#5-mengubah-konten-lain)
6. [Domain & SEO](#6-domain--seo)
7. [Deploy](#7-deploy)
8. [Catatan teknis](#8-catatan-teknis)

---

## 1. Struktur folder

```
ponti-data-id/
├── index.html               ← homepage
├── faq.html                 ← FAQ
├── privacy-policy.html      ← Kebijakan Privasi
├── terms.html               ← Syarat & Ketentuan
├── 404.html                 ← halaman 404
├── robots.txt, sitemap.xml, site.webmanifest, .htaccess
└── assets/
    ├── css/styles.css       ← semua style (mobile-first)
    ├── js/config.js         ← ★ SEMUA KONTEN YANG BISA DIUBAH ADA DI SINI
    ├── js/i18n.js           ← terjemahan bahasa Inggris
    ├── js/main.js           ← logika (tidak perlu diubah)
    ├── fonts/               ← Plus Jakarta Sans & Inter (self-hosted)
    ├── img/                 ← logo, favicon, OG image, thumbnail video
    │   ├── products/        ← taruh logo produk di sini
    │   └── portfolio/       ← taruh thumbnail portofolio di sini
    └── video/               ← taruh file video MP4 di sini (opsional)
```

> **Aturan utama:** hampir semua perubahan cukup dilakukan di `assets/js/config.js`.

---

## 2. Menjalankan di komputer

Membuka `index.html` langsung dengan klik dua kali sudah bisa, tetapi beberapa fitur (video MP4, path absolut di 404) lebih akurat lewat server lokal:

```bash
# di dalam folder website
python3 -m http.server 8080
# lalu buka http://localhost:8080
```

Alternatif: ekstensi **Live Server** di VS Code, atau `npx serve .`

---

## 3. Checklist sebelum publish

| # | Yang harus diisi | Lokasi |
|---|---|---|
| 1 | Email resmi | `config.js` → `company.email` |
| 2 | Nomor WhatsApp (format `62812...`, tanpa `+`/spasi) | `config.js` → `company.whatsapp` |
| 3 | Alamat / kota kantor | `config.js` → `company.address` |
| 4 | URL media sosial | `config.js` → `social` |
| 5 | Video perkenalan | `config.js` → `video` (lihat bagian 4) |
| 6 | Domain resmi | ganti `https://www.domain-anda.com` di semua file (bagian 6) |
| 7 | Produk & portofolio nyata (bila sudah ada) | `config.js` → `products`, `portfolio` |
| 8 | Tinjau Kebijakan Privasi & Syarat Ketentuan bersama tim legal | `privacy-policy.html`, `terms.html` |

Bila ada yang belum diisi, browser akan menampilkan pengingat di **Console** (F12 → Console): `[Ponti Data ID] Konfigurasi belum lengkap: ...`

Kolom yang kosong otomatis disembunyikan (mis. ikon media sosial tanpa URL tidak tampil).

---

## 4. Menambahkan video perkenalan

Video perkenalan tampil di **hero** (bagian paling atas homepage, di sebelah judul), menggantikan ilustrasi dashboard.

**Perilaku autoplay**
- Setelah halaman selesai dimuat, video **otomatis diputar tanpa suara (muted)** dan berulang (loop). Pengunjung bisa menyalakan suara lewat kontrol bawaan player.
- Video baru dimuat setelah halaman siap, sehingga tampilan awal tetap cepat. Sebelum itu yang terlihat adalah thumbnail.
- Browser modern hanya mengizinkan autoplay bila video muted — karena itu autoplay dengan suara memang tidak dilakukan.
- Pengunjung yang mengaktifkan *"reduce motion"* di perangkatnya **tidak** diputarkan otomatis; mereka melihat thumbnail dengan tombol play (klik = diputar dengan suara).
- Ingin menonaktifkan autoplay? Set `autoplay: false` di config.

Selama `video.url` masih kosong, hero menampilkan thumbnail placeholder bertuliskan *"Video perkenalan segera hadir"* tanpa tombol play.

Semua pengaturan ada di `assets/js/config.js`:

```js
video: {
  url: '',          // ← tempel link video di sini
  thumbnail: '',    // ← gambar sampul 16:9 (opsional)
  autoplay: true,   // true = otomatis & tanpa suara; false = tunggu tombol play
  webm: '',         // opsional, khusus MP4
  captions: '',     // opsional, subtitle .vtt khusus MP4
  duration: '',     // opsional, mis. '2:30'
  title: { id: 'Video perkenalan Ponti Data ID', en: 'Ponti Data ID introduction video' }
},
```

Jenis video **terdeteksi otomatis** dari isi `url`. Pilih salah satu opsi berikut.

### Opsi A — YouTube (paling mudah, direkomendasikan)

1. Unggah video ke channel YouTube Ponti Data ID (visibilitas **Public** atau **Unlisted**).
2. Salin link videonya, lalu tempel:

   ```js
   video: {
     url: 'https://www.youtube.com/watch?v=AbCdEfGhIjK',
     thumbnail: '',
     duration: '2:30',
     ...
   }
   ```

   Semua format link YouTube diterima:
   `https://www.youtube.com/watch?v=ID`, `https://youtu.be/ID`, `https://www.youtube.com/embed/ID`, `https://www.youtube.com/shorts/ID`.
3. Jika `thumbnail` dikosongkan, website memakai thumbnail resmi dari YouTube secara otomatis.
4. Pastikan pengaturan **"Allow embedding"** di YouTube Studio aktif (Details → Show more → License → *Allow embedding*).

Video diputar melalui domain `youtube-nocookie.com` (mode privasi yang lebih ketat).

### Opsi B — Vimeo

```js
video: {
  url: 'https://vimeo.com/123456789',
  ...
}
```

- Untuk video **unlisted**, gunakan link lengkap yang memuat hash privasi, contoh `https://vimeo.com/123456789/abcdef1234` — hash ikut diteruskan ke player.
- Di pengaturan Vimeo → *Privacy* → *Where can this video be embedded?*, pilih **Anywhere** atau tambahkan domain website Anda.
- Vimeo tidak menyediakan thumbnail otomatis di sini, jadi isi `thumbnail` dengan gambar sendiri (lihat "Thumbnail kustom" di bawah). Bila dikosongkan, dipakai thumbnail placeholder Ponti Data ID.

### Opsi C — File MP4 di server sendiri (self-hosted)

1. Siapkan video **16:9, 1920×1080, H.264 + AAC**. Usahakan ukuran file ≤ 20–30 MB untuk video 1–3 menit.
   Konversi/kompres dengan [FFmpeg](https://ffmpeg.org/) (gratis):

   ```bash
   ffmpeg -i video-asli.mov \
     -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
     -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p \
     -c:a aac -b:a 128k -movflags +faststart \
     company-profile.mp4
   ```

   - `-crf 23`: kualitas (angka lebih kecil = lebih tajam & lebih besar; 20–26 wajar).
   - `-movflags +faststart`: **penting** — video bisa mulai diputar sebelum selesai diunduh.
   - Ganti `-preset veryfast` menjadi `-preset slow` bila ingin file sedikit lebih kecil (proses lebih lama).
   - Tanpa FFmpeg, bisa memakai [HandBrake](https://handbrake.fr/) preset *"Fast 1080p30"* dan centang *Web Optimized*.

2. Salin file ke `assets/video/company-profile.mp4`.
3. Atur config:

   ```js
   video: {
     url: 'assets/video/company-profile.mp4',
     thumbnail: 'assets/img/video-thumbnail.webp',
     duration: '2:30',
     ...
   }
   ```

4. **Opsional — versi WebM** (lebih kecil di Chrome/Firefox/Android). Browser akan memilih yang didukung:

   ```bash
   ffmpeg -i company-profile.mp4 -c:v libvpx-vp9 -crf 34 -b:v 0 -c:a libopus -b:a 96k company-profile.webm
   ```
   ```js
   webm: 'assets/video/company-profile.webm',
   ```

5. **Opsional — subtitle**: buat file WebVTT (`.vtt`), simpan di `assets/video/`, lalu isi
   `captions: 'assets/video/company-profile.id.vtt'`. Contoh isi file:

   ```
   WEBVTT

   00:00:00.000 --> 00:00:04.000
   Ponti Data ID membantu bisnis bertransformasi secara digital.
   ```

Untuk autoplay yang lancar di HP, **ukuran file MP4 sebaiknya kecil (di bawah ±10 MB)** — pertimbangkan versi 1280×720 atau durasi singkat/looping. Video MP4 baru diunduh setelah halaman selesai dimuat.

> **Batas hosting:** GitHub Pages menolak file > 100 MB; beberapa shared hosting membatasi ukuran unggah. Untuk video besar, YouTube/Vimeo lebih aman.

### Thumbnail kustom

- Thumbnail terlihat sebelum video mulai dan saat autoplay dinonaktifkan.
- Rasio **16:9**, ukuran **1920×1080** (minimal 1280×720), format **WebP** (atau JPG), usahakan < 250 KB.
- Hindari teks penting di pojok kiri-bawah (tertutup judul) dan di tengah (tertutup tombol play, bila tampil).
- Simpan sebagai `assets/img/video-thumbnail.webp`, lalu isi `thumbnail: 'assets/img/video-thumbnail.webp'`.
- Membuat thumbnail dari frame detik ke-5 video:

  ```bash
  ffmpeg -ss 5 -i company-profile.mp4 -frames:v 1 -vf scale=1920:1080 -c:v libwebp -quality 82 assets/img/video-thumbnail.webp
  ```

### Urutan thumbnail yang dipakai

| `video.url` | `video.thumbnail` | Yang tampil |
|---|---|---|
| kosong | kosong | placeholder Ponti Data ID + label "segera hadir" |
| YouTube | kosong | thumbnail resmi YouTube |
| YouTube/Vimeo/MP4 | diisi | gambar Anda |
| Vimeo/MP4 | kosong | placeholder Ponti Data ID (tombol play aktif) |

### Menyembunyikan / mengganti video

- **Ganti video:** cukup ubah `url` (dan `thumbnail` bila perlu).
- **Kembali ke status "segera hadir":** kosongkan `url: ''`.

### Troubleshooting video

| Gejala | Penyebab & solusi |
|---|---|
| Tombol play tidak muncul | `video.url` masih kosong, atau ada salah ketik (cek Console). Saat autoplay aktif, tombol memang hanya terlihat sebentar sebelum video mulai. |
| Video tidak autoplay | Pengunjung memakai *reduce motion*, `autoplay: false`, atau hemat data/baterai di browser HP. Tombol play tetap tersedia. |
| YouTube: *"Video unavailable"* / *"Playback on other websites has been disabled"* | Aktifkan *Allow embedding* di YouTube Studio; pastikan video tidak Private. |
| Vimeo: *"Because of its privacy settings…"* | Ubah pengaturan embed Vimeo ke *Anywhere* atau tambahkan domain Anda. |
| MP4 tidak jalan / layar hitam | Pastikan codec **H.264 + AAC** (bukan HEVC/H.265), path benar dan huruf besar-kecil sama persis (`Company-Profile.mp4` ≠ `company-profile.mp4` di server Linux). |
| MP4 lama mulai diputar | Encode ulang dengan `-movflags +faststart`, perkecil ukuran file. |
| Thumbnail YouTube buram | YouTube belum punya versi resolusi tinggi; isi `thumbnail` dengan gambar sendiri. |
| Video terpotong / tidak 16:9 | Frame website selalu 16:9; video dengan rasio lain akan diberi bingkai hitam (MP4) atau disesuaikan oleh player. Gunakan video 16:9. |

---

## 5. Mengubah konten lain

### Kontak & WhatsApp

```js
company: {
  email: 'hello@domainanda.com',
  whatsapp: '6281234567890',          // 62 + nomor tanpa 0 di depan
  phoneDisplay: '+62 812-3456-7890',  // opsional
  address: { id: 'Jakarta, Indonesia', en: 'Jakarta, Indonesia' },
  mapsUrl: 'https://maps.app.goo.gl/...',
  whatsappMessage: { id: 'Halo Ponti Data ID, ...', en: 'Hello Ponti Data ID, ...' }
}
```

Perilaku tombol:
- **Start a Project** → WhatsApp (dengan pesan awal) → bila kosong: `links.contactPage` → email.
- **Contact Our Team** → `links.contactPage` (mis. Google Form) → email → WhatsApp.
- **Learn More / Pelajari** di kartu layanan → WhatsApp dengan pesan berisi nama layanan (atau `link` kustom per layanan).

### Logo

Logo resmi sudah terpasang dari file yang diberikan (warna & proporsi asli, hanya latar putihnya dibuat transparan agar tampil bersih di footer gelap). File:

| File | Kegunaan |
|---|---|
| `assets/img/logo-original.png` | file asli, tidak diubah |
| `assets/img/logo-mark.png/.webp` | 512 px transparan (structured data, kebutuhan umum) |
| `assets/img/logo-mark-160.png/.webp` | navbar, hero badge, footer |

Untuk mengganti: timpa file `logo-mark-160.png` dan `logo-mark-160.webp` dengan nama yang sama, **atau** isi `assets.logo` di config dengan path baru (bentuk persegi, latar transparan).

### Favicon & OG image

Timpa file di `assets/img/`: `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png`, `og-image.jpg` (1200×630, gambar saat link dibagikan di WhatsApp/LinkedIn).

### Layanan

Edit array `services` di config. Field `icon` memakai nama ikon dari daftar di bawah.

### Produk

Biarkan `products: []` selama belum ada produk yang resmi diluncurkan — section menampilkan empty state yang rapi. Contoh entri:

```js
products: [
  {
    name: 'Nama Produk',
    logo: 'assets/img/products/nama-produk.webp',
    category: { id: 'Manajemen Inventori', en: 'Inventory Management' },
    description: { id: 'Deskripsi singkat.', en: 'Short description.' },
    status: 'live',            // 'live' | 'beta' | 'development'
    url: 'https://produk.domainanda.com'
  }
]
```

### Portofolio

Hanya isi dengan proyek nyata (dan izin klien bila diperlukan). Thumbnail 16:10, disarankan 1200×750 WebP.

```js
portfolio: [
  {
    name: 'Sistem ERP Distribusi',
    thumbnail: 'assets/img/portfolio/erp-distribusi.webp',
    category: { id: 'ERP', en: 'ERP' },
    description: { id: 'Ringkasan proyek.', en: 'Project summary.' },
    technologies: ['PostgreSQL', 'REST API'],
    url: ''                     // link studi kasus (opsional)
  }
]
```

### Teknologi

Array `technologies`. Bila ingin menampilkan logo resmi teknologi, tambahkan `logo: 'assets/img/tech/postgresql.svg'` (ikon kecil ±20 px).

### Media sosial

Isi `url` di array `social`. Platform: `linkedin`, `instagram`, `facebook`, `youtube`, `x`, `tiktok`. Yang kosong tidak ditampilkan.

### Teks & terjemahan

- Teks **Bahasa Indonesia** ada langsung di `index.html` (elemen dengan atribut `data-i18n="..."`).
- Teks **English** ada di `assets/js/i18n.js` dengan kunci yang sama.
- Ubah keduanya bila mengganti copywriting. Pilihan bahasa pengunjung disimpan di browser; link `?lang=en` membuka versi Inggris langsung.

### Daftar ikon

`menu x globe chevron-down arrow-right arrow-up-right arrow-up play message-circle mail map-pin phone code-xml package trending-up layers app-window workflow database rocket building-2 users wallet warehouse handshake scan-barcode factory folder-kanban shopping-cart chart-column layout-template server cloud plug bot target sliders-horizontal network user-check puzzle package-open briefcase briefcase-business check sparkles monitor-smartphone blocks compass shield-check clapperboard`

Ikon berasal dari [Lucide](https://lucide.dev) (lisensi ISC) dan disimpan sebagai sprite SVG di awal `<body>` pada `index.html`. Untuk menambah ikon baru, salin isi SVG dari lucide.dev ke dalam `<symbol id="i-nama-ikon" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">…</g></symbol>`.

---

## 6. Domain & SEO

Semua URL absolut memakai placeholder **`https://www.domain-anda.com`**. Ganti di file berikut dengan *Find & Replace* (VS Code: `Ctrl+Shift+H`):

- `index.html` (canonical, Open Graph, Twitter card, JSON-LD)
- `faq.html`, `privacy-policy.html`, `terms.html` (canonical)
- `robots.txt`, `sitemap.xml`

Yang sudah tersedia: title & meta description, canonical, Open Graph, Twitter/X card, Organization structured data (JSON-LD, `sameAs` otomatis terisi dari URL media sosial), sitemap.xml, robots.txt, alt text gambar, heading hierarchy, favicon & web manifest.

Setelah online:
1. Daftarkan domain di [Google Search Console](https://search.google.com/search-console) dan kirim `sitemap.xml`.
2. Uji link preview di [opengraph.xyz](https://www.opengraph.xyz) dan [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
3. Uji performa di [PageSpeed Insights](https://pagespeed.web.dev).

> Versi bahasa Inggris dialihkan di sisi browser, jadi mesin pencari mengindeks versi Indonesia. Bila nanti ingin versi Inggris terindeks terpisah, buat halaman `/en/` dan tambahkan tag `hreflang`.

---

## 7. Deploy

Website ini 100% statis — unggah **isi** folder (bukan folder induknya) ke root hosting.

### Netlify (gratis, paling cepat)
1. Buka [app.netlify.com/drop](https://app.netlify.com/drop), seret folder website.
2. *Domain management* → tambahkan domain → ikuti instruksi DNS. HTTPS otomatis.
3. Halaman 404 kustom otomatis terpakai (`404.html`).

### Vercel
`npx vercel` di folder website, atau impor repository GitHub di [vercel.com/new](https://vercel.com/new) (Framework preset: **Other**, tanpa build command).

### GitHub Pages
1. Push isi folder ke repository → *Settings → Pages* → *Deploy from a branch* → `main` / root.
2. Untuk domain sendiri isi *Custom domain*. Ingat batas 100 MB per file (gunakan YouTube/Vimeo untuk video besar).

### cPanel / shared hosting
1. *File Manager* → `public_html` → unggah ZIP → *Extract*.
2. File `.htaccess` sudah menyiapkan halaman 404, cache aset, dan kompresi. Aktifkan SSL (AutoSSL / Let's Encrypt).

### Setelah deploy, uji:
- Buka di HP (Android & iPhone), tablet, laptop.
- Menu hamburger, ganti bahasa, tombol WhatsApp/email, tombol play video.
- Halaman `/halaman-tidak-ada` menampilkan 404.

---

## 8. Catatan teknis

- **Tanpa framework & tanpa build step**: HTML5 semantik + CSS (Grid/Flexbox, mobile-first) + Vanilla JS. CSS ditulis manual dengan design token (variabel CSS) agar tidak perlu proses build Tailwind; ukuran total CSS+JS ±75 KB sebelum kompresi (±20 KB setelah gzip).
- **Breakpoint**: mobile 320–767 px, tablet 768–1023 px, desktop 1024–1439 px, large ≥1440 px. Telah diuji pada lebar 320, 375, 390, 768, 1024, 1366, 1920 px tanpa horizontal overflow.
- **Aksesibilitas**: skip link, landmark semantik, label ARIA, indikator fokus, navigasi keyboard (Esc menutup menu, panah atas/bawah di menu bahasa), menghormati `prefers-reduced-motion`, konten tetap tampil bila JavaScript mati.
- **Performa**: font self-hosted + preload, gambar WebP dengan `loading="lazy"`, video dimuat hanya saat diputar, JS `defer`.
- **Warna**: Primary `#2563EB`, Deep `#1E40AF`, Navy `#0F172A`, Text secondary `#64748B`, Border `#E2E8F0` (diatur di bagian `:root` pada `styles.css`).
- **Font**: Plus Jakarta Sans (heading) dan Inter (teks), lisensi SIL Open Font License.
