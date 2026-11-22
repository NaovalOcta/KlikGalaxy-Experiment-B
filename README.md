# KlikGalaxy · Eksperimen B

Prototipe penelusuran produk komputer dengan Beranda, Hasil Pencarian, dan Daftar Produk Kategori. Katalog dibaca dari snapshot lokal di `shared-data/`. Harga yang tampil adalah harga simulasi.

## Menjalankan aplikasi

Dari folder proyek dengan Node.js 24 dan dependensi sesuai `package-lock.json`:

```powershell
npm.cmd run dev -- --host 127.0.0.1
```

Buka alamat yang ditampilkan Vite. Pada shell non-Windows, gunakan `npm` sebagai pengganti `npm.cmd`.

## Build dan pengujian

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```

Playwright menggunakan Google Chrome terpasang. Uji browser memuat berkas hasil build dari `dist/` tanpa perlu menjalankan server HTTP. Tangkapan layar tersimpan di `test-results/`. Tes variasi katalog membuat build terisolasi tanpa mengubah snapshot sumber.

Untuk membuka build produksi, jalankan `npm.cmd run preview -- --host 127.0.0.1`. Jika menyajikan `dist/` lewat server statis lain, arahkan permintaan rute aplikasi ke `index.html`.
