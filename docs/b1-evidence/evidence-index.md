# Indeks bukti lokal B1

Kandidat **0.2.0** pada worktree `development` dari `e9d8b22858beabab551fb8fe5ecf29884ecc0d5c`. Capture final memakai Google Chrome 158.0.8127.38 headless, DPR 1 dan Vite Preview HTTP loopback. Smartphone menggunakan viewport/touch emulasi. Metadata tiap screenshot, waktu UTC, hash bundel dan checksum PNG tersedia pada data browser. [Laporan](REPORT.md) · [Data browser](browser-audit.json) · [Keterlacakan](REQUIREMENTS-TRACEABILITY.md)

## Matriks visual

Sel inti berisi 42 capture. Setiap layar diukur terhadap lebar dokumen, clipping teks dan dimensi target. Untuk dua viewport utama, tiga state filter kategori dan halaman penuh Homepage menambah delapan capture sehingga audit HTTP memiliki total 50. Fixture katalog menambah satu tangkapan layar dari E2E.

| Viewport | Homepage | Search laptop | Laptop Gaming | Filter aktif Search | Kueri tanpa hasil | Filter tanpa hasil Search | Harga invalid Search |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 360 × 800 | [Beranda](screenshots/360x800-home.png) | [Search](screenshots/360x800-laptop.png) | [Gaming](screenshots/360x800-gaming.png) | [Acer](screenshots/360x800-filtered.png) | [Kueri kosong hasil](screenshots/360x800-noresult.png) | [Filter kosong](screenshots/360x800-empty.png) | [Invalid](screenshots/360x800-invalid.png) |
| 390 × 844 | [Beranda](screenshots/390x844-home.png) | [Search](screenshots/390x844-laptop.png) | [Gaming](screenshots/390x844-gaming.png) | [Acer](screenshots/390x844-filtered.png) | [Kueri kosong hasil](screenshots/390x844-noresult.png) | [Filter kosong](screenshots/390x844-empty.png) | [Invalid](screenshots/390x844-invalid.png) |
| 768 × 1024 | [Beranda](screenshots/768x1024-home.png) | [Search](screenshots/768x1024-laptop.png) | [Gaming](screenshots/768x1024-gaming.png) | [Acer](screenshots/768x1024-filtered.png) | [Kueri kosong hasil](screenshots/768x1024-noresult.png) | [Filter kosong](screenshots/768x1024-empty.png) | [Invalid](screenshots/768x1024-invalid.png) |
| 1024 × 768 | [Beranda](screenshots/1024x768-home.png) | [Search](screenshots/1024x768-laptop.png) | [Gaming](screenshots/1024x768-gaming.png) | [Acer](screenshots/1024x768-filtered.png) | [Kueri kosong hasil](screenshots/1024x768-noresult.png) | [Filter kosong](screenshots/1024x768-empty.png) | [Invalid](screenshots/1024x768-invalid.png) |
| 1440 × 900 | [Beranda](screenshots/1440x900-home.png) | [Search](screenshots/1440x900-laptop.png) | [Gaming](screenshots/1440x900-gaming.png) | [Acer](screenshots/1440x900-filtered.png) | [Kueri kosong hasil](screenshots/1440x900-noresult.png) | [Filter kosong](screenshots/1440x900-empty.png) | [Invalid](screenshots/1440x900-invalid.png) |
| 1920 × 1080 | [Beranda](screenshots/1920x1080-home.png) | [Search](screenshots/1920x1080-laptop.png) | [Gaming](screenshots/1920x1080-gaming.png) | [Acer](screenshots/1920x1080-filtered.png) | [Kueri kosong hasil](screenshots/1920x1080-noresult.png) | [Filter kosong](screenshots/1920x1080-empty.png) | [Invalid](screenshots/1920x1080-invalid.png) |

| Capture tambahan | 390 × 844 | 1440 × 900 |
| --- | --- | --- |
| Homepage penuh | [Smartphone](screenshots/390x844-home-full.png) | [Desktop](screenshots/1440x900-home-full.png) |
| Acer pada kategori | [Smartphone](screenshots/390x844-category-filtered.png) | [Desktop](screenshots/1440x900-category-filtered.png) |
| Filter kategori kosong | [Smartphone](screenshots/390x844-category-empty.png) | [Desktop](screenshots/1440x900-category-empty.png) |
| Harga invalid di kategori | [Smartphone](screenshots/390x844-category-invalid.png) | [Desktop](screenshots/1440x900-category-invalid.png) |
| Fixture kategori sah kosong | — | [Dudukan Laptop](screenshots/1440x900-fixture-kategori-kosong.png) |

Fixture memakai kode halaman kandidat dan katalog varian terisolasi. SHA-256 screenshot fixture `02963c33b2515fea266f4f8c5e87b49a5a3e8a1afe82c64e63d07432c6cec8ec`. [Tes fixture](../../tests/catalog-variants.spec.ts)

## Skenario pembanding

Status desktop 1440 × 900 dan smartphone emulasi 390 × 844 diturunkan dari suite E2E final serta pengulangan audit HTTP. Harness B0 menggabungkan S07–S11 per jenis daftar dan menambah tiga pemeriksaan per viewport. Karena itu **24 instance skenario bersama** dan **24 pemeriksaan harness** dicatat sebagai denominator tersendiri dengan bukti yang beririsan. [Bukti angka dan keadaan](browser-audit.json) · [Skenario pembanding historis B0](../KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md#skenario-uji-pembanding)

| ID | Tindakan dan hasil di kedua viewport | Desktop | Smartphone |
| --- | --- | --- | --- |
| S01 | Dari Homepage, Enter dan Cari menghasilkan ID yang sama. 51 laptop + 6 terkait. | PASS | PASS |
| S02 | Model Acer tepat menghasilkan satu ID. | PASS | PASS |
| S03 | Whitespace memunculkan error, fokus Search dan menjaga URL/applied serta hasil. | PASS | PASS |
| S04 | Kueri tanpa hasil dapat dipilih ulang dan diganti dengan model sah. | PASS | PASS |
| S05 | Buka grup dengan Space dan tautan induk dengan Enter. Laptop memuat 51 ID. | PASS | PASS |
| S06 | Pilih Laptop Gaming, lihat heading dan 24 ID, lalu gunakan Kembali ke Beranda. | PASS | PASS |
| S07 | Harga, merek dan AND mematuhi oracle ID di Search dan kategori. | PASS | PASS |
| S08 | Minimum di atas maksimum ditolak. Nilai dan hasil valid sebelumnya tetap. | PASS | PASS |
| S09 | Penghapusan chip harga memulihkan 6 Acer pada kedua daftar. Draf diselaraskan. | PASS | PASS |
| S10 | Reset memulihkan 57 Search atau 51 Laptop. | PASS | PASS |
| S11 | Hasil filter kosong beralasan, **Ubah filter** berfokus ke minimum, reset memulihkan daftar. | PASS | PASS |
| S12 | Back dan refresh memulihkan 6 hasil Acer. Forward ke model tepat memulihkan 1. | PASS | PASS |

Tiga pemeriksaan tambahan per viewport memverifikasi skip link dan landmark, semua kategori termasuk pasangan invalid, serta kesesuaian nama/harga dan kelas media kartu. Skip link kini melompati header menuju main, sehingga fokus Tab sesudahnya mencapai kategori dari Beranda. Rute Listing memulai main pada **Kembali ke Beranda**. Search tetap dapat diakses melalui urutan Tab sejak header.

## Reproduksi

Jalankan dari root dengan dependensi lockfile dan Google Chrome terpasang. Gunakan direktori baru pada eksekusi berikutnya untuk menjaga output yang ingin disimpan.

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build -- --outDir test-results/b1-reproduction-build
$env:KLIKGALAXY_BUILD_DIR = 'test-results/b1-reproduction-build'
npm.cmd run test:e2e -- --output test-results/b1-reproduction-e2e
$env:KLIKGALAXY_AUDIT_DIR = 'test-results/b1-reproduction-http'
node tests/b1-browser-audit.cjs
```

Playwright E2E menggunakan fixture hasil build, dengan dua worker dan output default `test-results-b1/`. Skrip browser terpisah menggunakan Vite Preview nyata pada port 4210 dan menutup browser serta server selesai audit. Output mentah disimpan di lokasi terisolasi. Galeri dan JSON dalam paket ini merujuk hasil final yang sama. [Konfigurasi E2E](../../playwright.config.ts) · [Audit HTTP](../../tests/b1-browser-audit.cjs)
