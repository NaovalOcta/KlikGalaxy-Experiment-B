# KlikGalaxy Experiment B — Homepage Product Discovery UX Redesign

Prototipe akademik frontend untuk membantu pengguna menemukan dan membandingkan produk komputer serta perangkat IT dari katalog KlikGalaxy. **B1 Independent Storefront v0.2.0** berawal dari implementasi one-shot B0 dan tersedia di GitHub pada `development` mulai commit `04be6f4`. Konfigurasi Vercel B1 telah lulus QA lokal dan menunggu tinjauan pemilik serta sinkronisasi Git manual. [Laporan B1](docs/b1-evidence/REPORT.md)

## Masalah dan tujuan redesign

Audit situs KlikGalaxy dan kuesioner berbasis tugas terhadap 10 responden menunjukkan kendala pada keterlihatan Search, pemindaian kategori, dan prioritas konten promosi. Pengguna yang mengetahui nama atau jenis produk membutuhkan Search yang menampilkan kecocokan relevan. Pengguna yang sedang membandingkan pilihan membutuhkan kategori yang mudah dipahami dan filter sesuai anggaran atau merek.

Redesign mengutamakan Search dan kategori sejak Beranda. Kedua daftar menjaga konteks penelusuran, menampilkan nama dan harga dengan lebih awal, serta memberi tindakan untuk memulihkan hasil kosong. Target pengguna ditetapkan berdasarkan tujuan penelusuran dan perbandingan. [Latar belakang dan kebutuhan pengguna](docs/PRD.md#1-product-overview--problem)

## Product Requirements Document (PRD)

PRD v1.2 menetapkan riset, tujuan, scope, FR-001–FR-005, UXR-01–UXR-07, NFR-001–NFR-003, serta AC-01–AC-13. **[Lihat PRD v1.2](docs/PRD.md)**

## UX Supporting Documents

| Dokumen | Peran dalam B1 |
| --- | --- |
| [AGENTS 0.4](docs/AGENTS.md) | Otoritas, arsitektur, integritas katalog, isolasi bukti dan alur kerja. |
| [UX-SPEC 0.4](docs/UX-SPEC.md) | Arsitektur informasi, tiga template, hierarki storefront dan tindakan pemulihan. |
| [DESIGN-SYSTEM 0.4](docs/DESIGN-SYSTEM.md) | Palet, tipografi, layout, kartu, aset, fallback dan aksesibilitas. |
| [INTERACTION 0.4](docs/INTERACTION.md) | Rute, ranking, draf dan filter terapan, riwayat, validasi dan fokus. |
| [ACCEPTANCE-CRITERIA 0.4](docs/ACCEPTANCE-CRITERIA.md) | Skenario, oracle katalog, 12 kriteria tambahan B1, bukti dan sign-off. |

Kelima dokumen berstatus **B1 Revised Draft — Pending Review**. Handoff B1 mengotorisasi penerapan dokumen tersebut. Tinjauan dokumen dan penerimaan aplikasi merupakan keputusan pemilik yang terpisah.

## Perlakuan eksperimen

| Kondisi | Masukan pengembangan |
| --- | --- |
| **Experiment A — PRD Only** | PRD bersama dan katalog Frozen, dengan implementasi independen. |
| **Experiment B — PRD + UX Skill** | PRD dan katalog yang sama, ditambah lima spesifikasi UX yang digunakan dalam implementasi. Revisi 0.3 dipakai pada B0 dan revisi 0.4 merupakan intervensi pasca-B0. |

Panduan desain umum tersedia atau digunakan pada kedua kondisi. Bukti B0 belum menetapkan penggunaan paket eksternal UX eksklusif B. B1 juga mendapat manfaat dari audit B0, pelajaran proses A, dan reuse ilustrasi produk terkontrol sesuai D-03. [Register dan batas pengukuran](docs/b1-evidence/EVALUATION-METRICS.md)

## Fitur yang tersedia

| Area | Perilaku |
| --- | --- |
| Beranda | Gunakan Search di header atau buka salah satu dari tiga kelompok kategori. Subkategori dan **Lihat semua** muncul pada kelompok terbuka. Editorial menawarkan eksplorasi Laptop Kerja dan Laptop Gaming sebagai promosi simulasi. |
| Search Results | Cari dari ketiga template dengan **Cari** atau Enter. Judul menunjukkan kueri dan formulir dapat disunting. Untuk alias `laptop` dan `notebook`, 51 kecocokan langsung diikuti 6 **Produk terkait**. Nama atau model tepat diprioritaskan untuk kueri lain. **Ubah kata kunci** memulihkan kueri tanpa hasil. |
| Category Product Listing | Induk mencakup produk turunannya dan judul menampilkan lokasi. Tautan kontekstual memungkinkan perpindahan langsung ke induk, anak, atau saudara, serta menyediakan alternatif untuk kelompok sah yang kosong. |
| Kartu produk | Kedua daftar merender nama penuh, jenis, merek, harga aktif simulasi, model bila ada dan maksimal dua spesifikasi sumber. Ilustrasi lokal berlabel memakai slot stabil dengan ikon generik untuk fallback. |
| Filter | Batas minimum dan maksimum inklusif. Harga dan satu merek dapat dikombinasikan dengan AND. Draf berlaku sesudah **Terapkan filter**. Lepas chip, hapus semua filter atau ubah filter untuk memulihkan daftar. Masukan invalid mempertahankan hasil valid terakhir. |
| URL dan riwayat | `q` menjaga kueri. `min`, `max` dan `brand` berisi filter terapan. Konteks baru memakai push dan perubahan filter memakai replace. Back/Forward memulihkan entri dan UI yang tercatat di memori. Refresh membangun ulang keadaan dari URL. |
| Responsivitas dan aksesibilitas | Sidebar filter desktop berubah menjadi disclosure inline pada layar kecil. Chip tetap terlihat saat panel tertutup. Kontrol utama menyediakan label, fokus terlihat, navigasi keyboard dan status jumlah hasil. Keterangan akademik dapat dibuka dari header setiap template. |

### Alur yang dapat dicoba

| Alur | Langkah | Hasil |
| --- | --- | --- |
| **F-01 — Direct Product Search** | Dari `/`, ketik `laptop`, tekan Enter atau **Cari**. | `/search?q=laptop` menampilkan 57 hasil. Kueri model `AL14-44P-R1XH` menampilkan satu produk. |
| **F-02 — Category Exploration** | Buka **Laptop**, pilih **Laptop Gaming**, lalu pilih **Laptop** di navigasi kategori. | `/kategori/laptop/laptop-gaming` memuat 24 produk dan `/kategori/laptop` memuat 51 produk. |
| **F-03 — Product Filtering** | Dari `/search?q=laptop` atau `/kategori/laptop`, isi minimum `10000000`, maksimum `10499000`, pilih **Acer**, lalu terapkan. Pada smartphone, buka **Filter**. | Tersisa `kg-acer-al14-44p-r1xh` dengan harga Rp10.499.000. Reset memulihkan daftar dasar dari konteks yang sama. |

## Pratinjau aplikasi

| Tampilan B1 | Desktop 1440 × 900 | Smartphone 390 × 844 |
| --- | --- | --- |
| Beranda | [Viewport](docs/b1-evidence/screenshots/1440x900-home.png) · [Halaman penuh](docs/b1-evidence/screenshots/1440x900-home-full.png) | [Viewport](docs/b1-evidence/screenshots/390x844-home.png) · [Halaman penuh](docs/b1-evidence/screenshots/390x844-home-full.png) |
| Search laptop | [Desktop](docs/b1-evidence/screenshots/1440x900-laptop.png) | [Smartphone](docs/b1-evidence/screenshots/390x844-laptop.png) |
| Laptop Gaming | [Desktop](docs/b1-evidence/screenshots/1440x900-gaming.png) | [Smartphone](docs/b1-evidence/screenshots/390x844-gaming.png) |
| Filter Acer aktif | [Desktop](docs/b1-evidence/screenshots/1440x900-filtered.png) | [Smartphone](docs/b1-evidence/screenshots/390x844-filtered.png) |

[Galeri enam viewport B1](docs/b1-evidence/evidence-index.md) · [Galeri historis B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/evidence/evidence-index.md#tangkapan-layar)

## Teknologi

| Teknologi | Versi terkunci | Peran |
| --- | --- | --- |
| React dan React DOM | 19.3.1 | Komponen, state dan rendering. |
| Vite | 8.3.8 | Dev, build dan preview lokal. |
| TypeScript | 6.0.3 | Kontrak data dan pemeriksaan tipe. |
| Tailwind CSS dan plugin Vite | 4.3.5 | Token, layout responsif dan gaya komponen. |
| React Router | 8.5.2 | Rute, parameter URL dan navigasi browser. |
| Lucide React | 1.77.0 | Ikon kontrol, kategori dan fallback. |
| ESLint | 10.15.0 | Pemeriksaan kode. |
| Vitest | 5.1.1 | Pengujian katalog, filter dan media. |
| Playwright Test | 1.65.1 | Pengujian browser, geometri dan capture. |

[Metadata dan skrip npm](package.json) · [Lockfile](package-lock.json)

## Struktur dan aliran data

- [Router dan shell](src/App.tsx) menangani tiga template, footer, skip link dan fokus navigasi. [SiteHeader](src/app/SiteHeader.tsx) menyajikan formulir Search bersama. [PageHistory](src/app/history.ts) menyimpan snapshot sementara per entri.
- [HomePage](src/pages/HomePage.tsx) menyusun kategori dan editorial. [DiscoveryPage](src/pages/DiscoveryPage.tsx) membaca konteks, registry dan URL, lalu mengatur daftar dasar serta filter terapan.
- [Komponen discovery](src/features/discovery/components/) berbagi kartu, navigasi, status hasil, kontrol, pesan validasi dan pemulihan. [Model discovery](src/features/discovery/model/) membentuk indeks, ranking, cakupan kategori, filter dan resolusi aset.
- [Loader katalog](src/data/catalog.ts) mengimpor JSON beku. Model memvalidasi identitas, harga, alias dan relasi sebelum dipakai. [Manifest visual B1](src/data/b1-product-media.json) memetakan media lokal di luar paket Frozen.
- [Pengujian browser](tests/) memuat build produksi dan menggunakan fixture terisolasi untuk variasi katalog. [Dokumentasi dan bukti](docs/) menyimpan sumber persyaratan, audit historis dan QA B1.

Discovery berjalan di klien. URL menyimpan state terapan dan memori React menyimpan bagian UI sementara. Katalog, media, dan perilaku Search tetap tersedia saat browser storage diblokir.

## Menjalankan secara lokal

Gunakan **Node.js 24.x**, npm, dan browser modern. QA B1 memakai Node.js 24.20.0 dan npm 11.19.0. Untuk E2E gunakan Google Chrome yang terpasang.

```powershell
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1
```

Buka alamat **Local** yang ditampilkan Vite. Gunakan `npm` pada shell non-Windows. Untuk membuat dan menjalankan build produksi lokal, gunakan perintah berikut.

```powershell
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1
```

Build biasa ditulis ke `dist/`. Prosedur audit menggunakan direktori build dan keluaran tes terisolasi. [Reproduksi QA](docs/b1-evidence/evidence-index.md#reproduksi)

## Hosting dan Deployment

Proyek Vercel **`klikgalaxy-exp-b`** (`prj_Zxf9T9797V5hCemiK0XPeO8E7DPr`) berada di tim **`naovaloctas-projects`** dengan paket **Hobby** dan terhubung melalui integrasi GitHub bawaan ke `NaovalOcta/KlikGalaxy-Experiment-B` (ID `1467523107`). Preset **Vite**, **Node.js 24.x**, dan **Vercel Authentication** dengan cakupan `prod_deployment_urls_and_all_previews` terverifikasi pada 29 November 2026. Target biaya tambahan untuk hosting adalah **Rp0**. [Proyek Vercel](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-b)

Log starter menunjukkan build dari akar repositori, instalasi npm dengan `package-lock.json` tersedia, eksekusi `npm run build`, dan keluaran Vite di `dist/`. Konfigurasi lokal menggunakan default Vite dan integrasi GitHub. Data konektor belum memperlihatkan override build, perintah instalasi persis, atau pengaturan Branch Tracking dan pembatasan cabang Preview. [Default build Vercel](https://vercel.com/docs/builds/configure-a-build)

| Lingkungan | Cabang dan fungsi | Status pada 29 November 2026 |
| --- | --- | --- |
| Preview | `development`, verifikasi dengan Vercel Authentication | Kandidat B1 v0.2.0 lulus QA lokal. Preview otomatis untuk commit konfigurasi menunggu push manual. |
| Production | `main`, domain stabil | Deployment awal starter dari `249557b` berstatus `READY`. Domain stabil mengembalikan HTTP 200. Publikasi B1 menunggu verifikasi Preview dan persetujuan pemilik. [Domain stabil](https://klikgalaxy-exp-b.vercel.app) · [Rekaman deployment starter](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-b/DTmey2v1nBb1nn8yLy9qLfxSLEoS) |

Alias starter yang tercatat adalah `klikgalaxy-exp-b-naovaloctas-projects.vercel.app` dan `klikgalaxy-exp-b-git-main-naovaloctas-projects.vercel.app`. URL deployment spesifiknya adalah `klikgalaxy-exp-m4h1sak48-naovaloctas-projects.vercel.app`. [Riwayat deployment](CHANGELOG.md#riwayat-deployment)

[`vercel.json`](vercel.json) menulis ulang `/search` serta rute induk dan subkategori berslug ke `/index.html` untuk akses langsung dan refresh. Aplikasi menangani pemulihan untuk slug kategori yang tidak terdaftar. File statis yang hilang dan rute di luar cakupan mengikuti penanganan hosting. Konfigurasi menetapkan `X-Robots-Tag: noindex, nofollow` untuk pengendalian pengindeksan. Vercel Authentication mengatur akses.

### Alur pengembangan dan rilis

1. Kerjakan perubahan di `development` dan jalankan QA lokal. Tetapkan checkpoint versi bila lingkup perubahan memerlukannya.
2. Pemilik meninjau diff lalu melakukan commit dan push ke `development` secara manual. Integrasi GitHub Vercel memicu Preview otomatis.
3. Verifikasi Preview berdasarkan SHA dan status `READY`. Periksa akses anonim, rute langsung dan refresh, kueri serta riwayat, aset dan MIME, 404 untuk aset yang hilang, header, runtime, dan isolasi Production.
4. Setelah verifikasi hosted, penyelesaian temuan kritis, peninjauan izin distribusi, dan persetujuan pemilik, pemilik membuat serta menggabungkan PR secara manual ke `main`. Integrasi GitHub memicu deployment Production.
5. Verifikasi SHA, versi, domain stabil, dan fungsi Production sebelum mencatat publikasi B1.

QA konfigurasi pada 29 November 2026 mencakup pemeriksaan skema Vercel untuk properti yang digunakan, simulasi 15 kasus routing, typecheck, lint, build, 34 unit test, 27 E2E, dan 24 pemeriksaan browser tambahan. Build, hasil E2E, dan audit browser ditulis ke subdirektori terisolasi di `test-results-b1/`. Hasil fixture Playwright dan Vite Preview menguji aplikasi lokal. Pemeriksaan respons HTTP dan header B1 di Vercel menunggu Preview dari commit konfigurasi. [Alur deployment Git](https://vercel.com/docs/git)

## Pengujian

| Perintah | Cakupan |
| --- | --- |
| `npm.cmd run typecheck` | Pemeriksaan TypeScript aplikasi dan tooling. |
| `npm.cmd run lint` | Pemeriksaan kode dengan ESLint. |
| `npm.cmd test` | Unit test katalog, filter dan pemetaan aset. |
| `npm.cmd run build` | Build produksi Vite. |
| `npm.cmd run test:e2e` | Jalankan setelah build. Fixture Playwright menyajikan hasil build melalui intersepsi. |
| `node tests/b1-browser-audit.cjs` | Audit terpisah memakai Vite Preview melalui HTTP loopback. |

| Pemeriksaan | B0 historis | B1 lokal |
| --- | --- | --- |
| FR bersama | 5/5 | 5/5 |
| AC bersama | 13/13 | 13/13 |
| Gate B1 | — | 12/12 |
| Typecheck, lint, build | Lulus | Lulus |
| Vitest | 33/33 | 34/34 |
| E2E Playwright | 21/21 | 27/27 |
| Pemeriksaan browser pembanding dari audit B0 | 24/24 | 24/24 |
| Produk pertama terlihat utuh pada Search `laptop` | Nama dan harga sama-sama di luar layar smartphone. Harga di luar layar desktop. | Nama dan harga utuh pada 390 × 844 dan 1440 × 900. |

QA B1 memakai Chrome headless 158.0.8127.38 dan perangkat smartphone emulasi. Pemeriksaan HTTP mencakup enam viewport dan 50 capture, ditambah fixture katalog dalam E2E. [Traceability](docs/b1-evidence/REQUIREMENTS-TRACEABILITY.md) · [Indeks bukti](docs/b1-evidence/evidence-index.md) · [Laporan historis B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md)

## Dataset beku dan asal data

Dataset bersama **1.0.0 — Frozen** memuat 100 ID unik, 31 merek, tiga kategori induk, dan lima subkategori. Nama dan nilai harga aktif berasal dari snapshot KlikGalaxy. Harga ditampilkan sebagai simulasi.

| Induk | Subkategori | Total |
| --- | --- | --- |
| Laptop | Laptop Kerja 27, Laptop Gaming 24 | 51 |
| Komponen PC | SSD 26 | 26 |
| Aksesori | Kabel Daya 20, Dudukan Laptop 3 | 23 |

| Berkas | Isi |
| --- | --- |
| [Produk](shared-data/products.json) | ID, harga, spesifikasi, kategori dan metadata sumber. |
| [Kategori](shared-data/categories.json) | Registry, urutan, jenis dan alias Search. |
| [Manifest dataset](shared-data/dataset-manifest.json) | Versi, freeze, distribusi dan checksum. |
| [Provenance](shared-data/data-provenance.csv) | Sumber rekaman dan status verifikasi serta izin foto. |

B1 memakai 13 ilustrasi produk sintetis terkontrol untuk 95 produk, fallback generik untuk lima produk, dan satu visual kampanye orisinal. Seluruh 100 ID memiliki jalur fallback. Snapshot mencatat 100 referensi foto tanpa aset foto yang memenuhi syarat pakai. Kelayakan untuk publikasi perlu ditetapkan terpisah. [Provenance visual B1](docs/b1-evidence/ASSET-REVIEW.md)

## Cakupan dan batas evaluasi

Prototipe mencakup tiga template Product Discovery. Checkout, pembayaran, keranjang, akun, inventaris live, administrasi, PDP penuh, backend, sorting, rekomendasi, dan aplikasi mobile terpisah berada di luar cakupan PRD. Pengukuran lokal mencakup Chromium dan emulasi responsif. Perangkat fisik, lintas engine, pembaca layar aktual, penggunaan peserta, dan kandidat B1 di Vercel belum diuji. [Enam parameter evaluasi](docs/b1-evidence/EVALUATION-METRICS.md)

## Milestone dan status versi

| Checkpoint | Acuan | Status |
| --- | --- | --- |
| [v0.0.1](CHANGELOG.md#v0-0-1) | Starter `249557b` | Label retrospektif. Metadata saat itu 0.0.0. |
| [v0.1.0](CHANGELOG.md#v0-1-0) | B0 `17a81d2`, audit dan persiapan B1 | Label retrospektif. Metadata saat itu 0.0.0. |
| [v0.2.0](CHANGELOG.md#v0-2-0) | B1 dari `e9d8b22`, implementasi `04be6f4` | Checkpoint implementasi dan konfigurasi deployment lulus QA lokal. Metadata npm dan root lockfile 0.2.0. Preview konfigurasi menunggu sinkronisasi manual. |

PRD **1.2**, dokumentasi B **0.4**, dataset Frozen **1.0.0**, dan manifest visual B1 **1.0.0** memiliki urutan revisi masing-masing. Development dan Production mengikuti satu urutan versi aplikasi. [Kebijakan versi](CHANGELOG.md#kebijakan-versi-pengembangan)

## Dokumentasi dan pemeliharaan

- [Laporan dan kesiapan B1](docs/b1-evidence/REPORT.md)
- [Matriks persyaratan](docs/b1-evidence/REQUIREMENTS-TRACEABILITY.md)
- [Arah desain](docs/b1-evidence/DESIGN-DECISIONS.md) dan [inventaris aset](docs/b1-evidence/ASSET-REVIEW.md)
- [Audit B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md)
- [CHANGELOG](CHANGELOG.md)

Pemilik PRD adalah **Naoval Ramadian Octaviansyah**. Prototipe ini dibuat untuk evaluasi akademik. Lisensi proyek belum dinyatakan di repositori. [Repositori Experiment B](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B)
