# Indeks bukti B2

Build lokal `0.3.0` pada Windows, Node.js 24.20.0, npm 11.19.0, Chrome Headless 158.0.8127.38, Playwright 1.65.1, Vitest 5.1.1 dan Vite 8.3.8. Device scale factor 1. Dua viewport 360 dan 390 memakai emulasi ukuran layar dan sentuhan. Hasil akhir berasal dari build yang sama. [Rekaman HTTP](browser-audit.json) · [Checksum](integrity.json) · [Laporan](REPORT.md)

## Pengujian final

| Perintah | Mulai–selesai WIB, 29 November 2026 | Exit | Hasil |
| --- | --- | ---: | --- |
| `npm.cmd run build -- --outDir test-results/b2/final-build` | 20.32.39–20.32.46 | 0 | 2227 modul. JS 449,95 kB, gzip 110,66 kB. CSS 41,26 kB, gzip 7,14 kB. |
| `npm.cmd run typecheck` | 20.33.09–20.33.30 | 0 | TypeScript clean. |
| `npm.cmd run lint` | 20.33.12–20.33.54 | 0 | ESLint clean. Rerun setelah perluasan tangkapan juga lulus. |
| `npm.cmd test` | 20.33.08–20.33.12 | 0 | 34/34 kasus pada tiga file. |
| `npm.cmd run test:e2e -- --output test-results/b2/final-e2e` | 20.33.07–20.34.38 | 0 | 31/31 E2E. Chrome desktop dan smartphone, serta fixture katalog terisolasi pada desktop. |
| `node tests/b1-browser-audit.cjs` | 20.35.33–20.36.12 | 0 | 24/24 pemeriksaan HTTP, 60 tangkapan, 12/12 reflow, 18/18 dekode, 0 diagnostik dan 0 pembatalan navigasi aset. |

Audit berjalan melalui Vite Preview dengan HTTP loopback. Semua rute utama berfungsi, aset JS obyek build mendapat HTTP 200/mime JavaScript, dan direct route kategori mendapat HTTP 200/mime HTML. Vite Preview mengirim fallback HTML pada contoh URL aset yang hilang. Perilaku hosting Vercel, respons 404, dan header deployment B2 berada di luar cakupan smoke lokal. Rerun akhir menghapus bentrokan variabel warna terminal pada proses uji. Log teknis tersimpan pada direktori terabaikan `test-results/b2/`.

## Tangkapan layar

| Viewport CSS px | Beranda | Halaman penuh | Kategori | Search laptop | Laptop Gaming | Filter gabungan | Rentang invalid | Hasil filter kosong | Search tanpa hasil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 360 × 800 | [Awal](screenshots/360x800-home.png) | [Penuh](screenshots/360x800-home-full.png) | [Buka Laptop](screenshots/360x800-home-expanded.png) | [Search](screenshots/360x800-laptop.png) | [Gaming](screenshots/360x800-gaming.png) | [Acer](screenshots/360x800-filtered.png) | [Invalid](screenshots/360x800-invalid.png) | [Filter kosong](screenshots/360x800-empty.png) | [Kueri kosong hasil](screenshots/360x800-noresult.png) |
| 390 × 844 | [Awal](screenshots/390x844-home.png) | [Penuh](screenshots/390x844-home-full.png) | [Buka Laptop](screenshots/390x844-home-expanded.png) | [Search](screenshots/390x844-laptop.png) | [Gaming](screenshots/390x844-gaming.png) | [Acer](screenshots/390x844-filtered.png) | [Invalid](screenshots/390x844-invalid.png) | [Filter kosong](screenshots/390x844-empty.png) | [Kueri kosong hasil](screenshots/390x844-noresult.png) |
| 768 × 1024 | [Awal](screenshots/768x1024-home.png) | [Penuh](screenshots/768x1024-home-full.png) | [Buka Laptop](screenshots/768x1024-home-expanded.png) | [Search](screenshots/768x1024-laptop.png) | [Gaming](screenshots/768x1024-gaming.png) | [Acer](screenshots/768x1024-filtered.png) | [Invalid](screenshots/768x1024-invalid.png) | [Filter kosong](screenshots/768x1024-empty.png) | [Kueri kosong hasil](screenshots/768x1024-noresult.png) |
| 1024 × 768 | [Awal](screenshots/1024x768-home.png) | [Penuh](screenshots/1024x768-home-full.png) | [Buka Laptop](screenshots/1024x768-home-expanded.png) | [Search](screenshots/1024x768-laptop.png) | [Gaming](screenshots/1024x768-gaming.png) | [Acer](screenshots/1024x768-filtered.png) | [Invalid](screenshots/1024x768-invalid.png) | [Filter kosong](screenshots/1024x768-empty.png) | [Kueri kosong hasil](screenshots/1024x768-noresult.png) |
| 1440 × 900 | [Awal](screenshots/1440x900-home.png) | [Penuh](screenshots/1440x900-home-full.png) | [Buka Laptop](screenshots/1440x900-home-expanded.png) | [Search](screenshots/1440x900-laptop.png) | [Gaming](screenshots/1440x900-gaming.png) | [Acer](screenshots/1440x900-filtered.png) | [Invalid](screenshots/1440x900-invalid.png) | [Filter kosong](screenshots/1440x900-empty.png) | [Kueri kosong hasil](screenshots/1440x900-noresult.png) |
| 1920 × 1080 | [Awal](screenshots/1920x1080-home.png) | [Penuh](screenshots/1920x1080-home-full.png) | [Buka Laptop](screenshots/1920x1080-home-expanded.png) | [Search](screenshots/1920x1080-laptop.png) | [Gaming](screenshots/1920x1080-gaming.png) | [Acer](screenshots/1920x1080-filtered.png) | [Invalid](screenshots/1920x1080-invalid.png) | [Filter kosong](screenshots/1920x1080-empty.png) | [Kueri kosong hasil](screenshots/1920x1080-noresult.png) |

Halaman penuh memperlihatkan kedua rak, semua ilustrasi yang sudah didekode, dan footer. Setiap rekaman audit menyimpan URL, waktu tangkap, ukuran layar, geometri, kondisi filter/target, dan observasi media. Enam bukti tambahan ada di bawah.

| Kasus kategori | 390 × 844 | 1440 × 900 |
| --- | --- | --- |
| Filter gabungan | [Smartphone](screenshots/390x844-category-filtered.png) | [Desktop](screenshots/1440x900-category-filtered.png) |
| Rentang invalid | [Smartphone](screenshots/390x844-category-invalid.png) | [Desktop](screenshots/1440x900-category-invalid.png) |
| Hasil kosong | [Smartphone](screenshots/390x844-category-empty.png) | [Desktop](screenshots/1440x900-category-empty.png) |

## Reproduksi

Dari root aplikasi dengan dependensi yang terkunci dan Google Chrome terpasang, jalankan di PowerShell berikut.

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
$env:KLIKGALAXY_BUILD_DIR = 'test-results/b2/repro-build'
npm.cmd run build -- --outDir $env:KLIKGALAXY_BUILD_DIR
npm.cmd run test:e2e -- --output test-results/b2/repro-e2e
$env:KLIKGALAXY_AUDIT_DIR = 'test-results/b2/repro-http'
node tests/b1-browser-audit.cjs
```

Bandingkan `build`, `screens`, `checks`, `extended`, `assets`, dan `localHttp` dalam `browser-audit.json`. Audit memakai port lokal 4210 dan menutup server serta browser yang dibuatnya.
