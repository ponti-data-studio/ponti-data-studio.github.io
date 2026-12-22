# PWA OGS Story Development App

Pembungkus agar aplikasi bisa dipasang di layar utama HP dan komputer.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Halaman pembuka: layar pembuka, aplikasi (iframe), popup pasang, bilah offline |
| `manifest.json` | Nama, warna, dan ikon aplikasi untuk dipasang |
| `sw.js` | Service worker: menyimpan file pembungkus agar cepat dan tetap terbuka saat offline |
| `favicon.ico`, `icons/` | Ikon tab browser, layar utama Android/iPhone, dan ikon maskable |

URL Web App sudah terisi di `index.html` (variabel `APP_URL`).

## Langkah

1. **Perbarui deployment Apps Script.** Salin `Code.gs` versi terbaru, lalu **Deploy > Manage deployments > Edit > New version**. Versi ini mengizinkan aplikasi tampil di dalam PWA; tanpa langkah ini halaman PWA kosong.
2. **Unggah isi folder ini ke hosting HTTPS**, misalnya GitHub Pages, Netlify, Cloudflare Pages, atau Firebase Hosting. Semua file harus berada di folder yang sama seperti di sini.
3. **Opsional:** isi **Pengaturan aplikasi > Alamat aplikasi** dengan alamat PWA, misalnya `https://ogs.github.io/story/`. Tombol di email akun dan tautan reset password akan membuka PWA.
4. Buka alamat PWA di HP. Android/Chrome menawarkan **Pasang**; di iPhone ketuk **Bagikan > Tambahkan ke Layar Utama**.

Bila `index.html`, `manifest.json`, atau ikon diubah, naikkan `VERSION` di `sw.js` (misalnya `ogs-pwa-v2`) supaya perangkat mengambil versi baru.

## Catatan

- Data aplikasi tidak pernah disimpan oleh service worker. Saat offline, PWA terbuka dengan pemberitahuan, tetapi data baru tampil setelah online.
- Pengaturan aplikasi kini mengizinkan halaman Apps Script ditampilkan di situs lain. Siapa pun bisa memasang aplikasi ini di dalam situs mereka, tetapi login dan semua izin tetap diperiksa di server.
- Uji sekali di iPhone (Safari). Safari membatasi penyimpanan situs di dalam iframe; bila sesi tidak bertahan setelah aplikasi ditutup, pengguna cukup masuk lagi.
- Pratinjau tautan di WhatsApp: ganti `./icons/icon-512.png` pada `og:image` di `index.html` dengan alamat lengkap setelah situs online.
