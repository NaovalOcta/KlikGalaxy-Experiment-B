# Indeks bukti baseline B0

Kembali ke [laporan utama](../00-Laporan-Audit.md) dan [matriks keterlacakan](../01-Matriks-Keterlacakan.md).

## Identitas capture

- Sumber fungsional adalah B0, commit 17a81d23cddfeddff663426c397f18abf1f6a408.
- Checkout sumber berada pada development dengan README.md termodifikasi dan CHANGELOG.md untracked. Sumber, konfigurasi, tes dan data tidak berbeda dari B0.
- Eksekusi terjadi pada salinan sementara di luar repositori. Google Chrome 158.0.8127.38 headless memuat build produksi melalui Vite preview HTTP loopback. Smartphone berupa emulasi viewport/touch. DPR 1.
- Seluruh capture dibuat pada 28 November 2026. Waktu pada tabel adalah UTC. Zona pengguna WIB, UTC+07:00. URL di bawah adalah path dari loopback port 4209 yang dipakai saat capture.
- 28 capture utama berasal dari build Frozen. Satu capture fixture TC-13-B di bawahnya berasal dari build katalog terisolasi.
- JSON browser menyimpan ukuran CSS, kondisi fokus, tipe media, status, geometri, metadata, diagnostics dan hasil lokal HTTP. PNG dan checksum disimpan untuk langkah pembandingan berikut.

## Tangkapan layar

| ID / berkas | Viewport | Rute dan keadaan | Waktu capture UTC |
|---|---|---|---|
| [360x800-home](screenshots/360x800-home.png) | 360x800 | / · Beranda awal, Search dan kategori utama | 2026-11-28T05:56:49.646Z |
| [360x800-laptop](screenshots/360x800-laptop.png) | 360x800 | /search?q=laptop · Search laptop, 57 hasil, 51 langsung + 6 terkait | 2026-11-28T05:56:49.793Z |
| [360x800-gaming](screenshots/360x800-gaming.png) | 360x800 | /kategori/laptop/laptop-gaming · Kategori Laptop Gaming, 24 hasil | 2026-11-28T05:56:49.921Z |
| [390x844-home](screenshots/390x844-home.png) | 390x844 | / · Beranda awal, Search dan kategori utama | 2026-11-28T05:56:50.249Z |
| [390x844-home-full](screenshots/390x844-home-full.png) | 390x844 | / · Beranda halaman penuh | 2026-11-28T05:56:50.357Z |
| [390x844-laptop](screenshots/390x844-laptop.png) | 390x844 | /search?q=laptop · Search laptop, 57 hasil, 51 langsung + 6 terkait | 2026-11-28T05:56:50.566Z |
| [390x844-gaming](screenshots/390x844-gaming.png) | 390x844 | /kategori/laptop/laptop-gaming · Kategori Laptop Gaming, 24 hasil | 2026-11-28T05:56:50.686Z |
| [390x844-filtered](screenshots/390x844-filtered.png) | 390x844 | /search?q=laptop&amp;min=10000000&amp;max=10499000&amp;brand=acer · Search laptop, Acer Rp10 juta–Rp10,499 juta, 1 hasil | 2026-11-28T05:56:50.808Z |
| [390x844-noresult](screenshots/390x844-noresult.png) | 390x844 | /search?q=zzkg-unmatched-742 · Search zzkg-unmatched-742, 0 hasil dan Ubah kata kunci | 2026-11-28T05:56:50.984Z |
| [390x844-empty](screenshots/390x844-empty.png) | 390x844 | /search?q=laptop&amp;min=1&amp;max=10000&amp;brand=acer · Search laptop, Acer Rp1–Rp10.000, 0 hasil dan recovery | 2026-11-28T05:56:51.153Z |
| [390x844-invalid](screenshots/390x844-invalid.png) | 390x844 | /search?q=laptop&amp;min=10000000&amp;max=10499000&amp;brand=acer · Search laptop, min 10499001 di atas maks 10499000, hasil 1 bertahan | 2026-11-28T05:56:52.779Z |
| [768x1024-home](screenshots/768x1024-home.png) | 768x1024 | / · Beranda awal, Search dan kategori utama | 2026-11-28T05:56:56.273Z |
| [768x1024-laptop](screenshots/768x1024-laptop.png) | 768x1024 | /search?q=laptop · Search laptop, 57 hasil, 51 langsung + 6 terkait | 2026-11-28T05:56:56.476Z |
| [768x1024-gaming](screenshots/768x1024-gaming.png) | 768x1024 | /kategori/laptop/laptop-gaming · Kategori Laptop Gaming, 24 hasil | 2026-11-28T05:56:56.629Z |
| [1024x768-home](screenshots/1024x768-home.png) | 1024x768 | / · Beranda awal, Search dan kategori utama | 2026-11-28T05:56:57.130Z |
| [1024x768-laptop](screenshots/1024x768-laptop.png) | 1024x768 | /search?q=laptop · Search laptop, 57 hasil, 51 langsung + 6 terkait | 2026-11-28T05:56:57.319Z |
| [1024x768-gaming](screenshots/1024x768-gaming.png) | 1024x768 | /kategori/laptop/laptop-gaming · Kategori Laptop Gaming, 24 hasil | 2026-11-28T05:56:57.638Z |
| [1440x900-home](screenshots/1440x900-home.png) | 1440x900 | / · Beranda awal, Search dan kategori utama | 2026-11-28T05:56:58.138Z |
| [1440x900-home-full](screenshots/1440x900-home-full.png) | 1440x900 | / · Beranda halaman penuh | 2026-11-28T05:56:58.242Z |
| [1440x900-laptop](screenshots/1440x900-laptop.png) | 1440x900 | /search?q=laptop · Search laptop, 57 hasil, 51 langsung + 6 terkait | 2026-11-28T05:56:58.444Z |
| [1440x900-gaming](screenshots/1440x900-gaming.png) | 1440x900 | /kategori/laptop/laptop-gaming · Kategori Laptop Gaming, 24 hasil | 2026-11-28T05:56:58.606Z |
| [1440x900-filtered](screenshots/1440x900-filtered.png) | 1440x900 | /search?q=laptop&amp;min=10000000&amp;max=10499000&amp;brand=acer · Search laptop, Acer Rp10 juta–Rp10,499 juta, 1 hasil | 2026-11-28T05:56:58.743Z |
| [1440x900-noresult](screenshots/1440x900-noresult.png) | 1440x900 | /search?q=zzkg-unmatched-742 · Search zzkg-unmatched-742, 0 hasil dan Ubah kata kunci | 2026-11-28T05:56:58.873Z |
| [1440x900-empty](screenshots/1440x900-empty.png) | 1440x900 | /search?q=laptop&amp;min=1&amp;max=10000&amp;brand=acer · Search laptop, Acer Rp1–Rp10.000, 0 hasil dan recovery | 2026-11-28T05:56:59.032Z |
| [1440x900-invalid](screenshots/1440x900-invalid.png) | 1440x900 | /search?q=laptop&amp;min=10000000&amp;max=10499000&amp;brand=acer · Search laptop, min 10499001 di atas maks 10499000, hasil 1 bertahan | 2026-11-28T05:57:00.559Z |
| [1920x1080-home](screenshots/1920x1080-home.png) | 1920x1080 | / · Beranda awal, Search dan kategori utama | 2026-11-28T05:57:03.551Z |
| [1920x1080-laptop](screenshots/1920x1080-laptop.png) | 1920x1080 | /search?q=laptop · Search laptop, 57 hasil, 51 langsung + 6 terkait | 2026-11-28T05:57:03.773Z |
| [1920x1080-gaming](screenshots/1920x1080-gaming.png) | 1920x1080 | /kategori/laptop/laptop-gaming · Kategori Laptop Gaming, 24 hasil | 2026-11-28T05:57:03.982Z |
   
**Fixture desktop.** TC-13-B membuka kategori Dudukan Laptop yang terdaftar pada build terisolasi tanpa produk di cabang tersebut. Registry dan kode halaman dipertahankan. Gambar memperlihatkan 0 hasil, pesan kategori kosong dan navigasi pemulihan. Ini bukti uji negatif lokal. [Kategori terdaftar kosong](screenshots/1440x900-variant-registered-empty.png) · [Log E2E](test-results/e2e.log).

## Pengujian

| Bukti | Isi |
|---|---|
| [Typecheck](test-results/typecheck.log), [lint](test-results/lint.log), [build](test-results/build.log) | Perintah proyek dan exit code baru |
| [Vitest](test-results/test.log) | 33 tes lulus, dua file |
| [Playwright bawaan](test-results/e2e.log) | 21 tes lulus, Chrome dalam proyek desktop dan smartphone dengan fixture aset produksi. TC-13-B desktop membuat tiga build katalog terpisah |
| [Browser audit](test-results/browser-audit.json) | 24 pemeriksaan lulus, dua viewport interaktif, enam ukuran render, rute langsung, probe HTTP/Javascript lokal dan observasi aksesibilitas |
| [Percobaan awal](test-results/browser-audit-initial.json) | Empat pembacaan awal terjadi sebelum status UI diperbarui. Referensi diagnostik yang digantikan rerun stabil |
| [Skrip browser](test-results/browser-audit.cjs) | Untuk reproduksi, buat salinan aplikasi dan dependensi terpasang di scratch/app di bawah direktori bukti, sediakan evidence/integrity/before.json, jalankan build. Jalankan node browser-audit.cjs dari scratch/app. Pilih port kosong bila 4209 terpakai. Simpan keluaran reproduksi di direktori bukti baru |
| [SHA-256 PNG](screenshot-sha256.txt) | Checksum semua PNG paket, termasuk fixture terdaftar kosong |

## Integritas dan histori

| Bukti | Isi |
|---|---|
| [Sebelum](integrity/before.json) dan [sesudah](integrity/after.json) | HEAD, branch, refs, staged/unstaged, index, hash SHA-256 dan ukuran file |
| [Ringkasan integritas](integrity/result.json) | Kesetaraan 93 berkas, port audit sesudah cleanup, index mtime dan rentang waktu snapshot |
| [Skrip snapshot](integrity/snapshot.ps1) | Pencatatan repo secara baca-saja |
| [Verifikasi katalog](integrity/catalog-validation.json) | Independensi oracle, taksonomi, ID, provenance, harga, aset dan checksums |
| [Perbandingan sumber A/B](integrity/comparison.txt) | Raw SHA-256, blob A0/B0, perbedaan starter dan hash lampiran |
| [GitHub refs](integrity/github-refs.json) | B main/development dan A main dari API read-only, daftar rilis B |
| [Histori A0/B0/A1/A2](integrity/history-extract.json) | Ekstrak metadata sesi yang relevan. Berkas mentah percakapan dan isi lampiran tidak disalin |

Sumber instruksi berada di Obsidian Vault pada Kuliah - Kampus/Rekayasa Interaksi/Prompt & Instruction Set/Experiment A/KlikGalaxy Experiment B — Comprehensive Baseline & Storefront Readiness Audit.md. Judul dan isi menetapkan Experiment B. Audit memakai repositori B yang diverifikasi.