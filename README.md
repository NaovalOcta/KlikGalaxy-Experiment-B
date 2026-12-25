# KlikGalaxy Experiment B — Homepage Product Discovery UX Redesign

Prototipe akademik frontend untuk membantu pengguna menemukan dan membandingkan produk komputer serta perangkat IT dari katalog KlikGalaxy. **B2 Storefront UI/UX Refinement v0.3.0** menjadi baseline B3. **B3 Product Detail Page Extension v0.4.0** menambahkan halaman detail produk untuk Worksheet 13 sebagai ekstensi pasca-perbandingan; tinjauan visual pemilik atas kandidat B3 diterima pada 2026-12-10. **Iterasi Worksheet 14 v0.4.2** memperbaiki format isian harga dan menghapus menu kategori ganda di Beranda; belum di-deploy. Verifikasi hosted B3 belum dilakukan. Domain Production tercatat menunjuk ke B1 v0.2.0. [Laporan B3](docs/b3-evidence/REPORT.md) · [Laporan B2](docs/b2-evidence/REPORT.md) · [Laporan historis B1](docs/b1-evidence/REPORT.md)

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

Panduan desain umum tersedia atau digunakan pada kedua kondisi. Bukti B0 belum menetapkan penggunaan paket eksternal UX eksklusif B. B1 memakai audit B0, pelajaran proses A, dan reuse ilustrasi terkontrol sesuai D-03. B2 merupakan refinement yang diminta pemilik setelah review B1, dengan sepuluh keputusan desain, lima referensi utama, dan lima mockup terintegrasi yang diperiksa. [Evaluasi B2](docs/b2-evidence/EVALUATION-METRICS.md) · [Pemetaan referensi](docs/b2-evidence/VISUAL-REFERENCE-MAPPING.md)

## Fitur yang tersedia

| Area | Perilaku |
| --- | --- |
| Beranda | Gunakan Search di header atau buka salah satu dari tiga kelompok kategori bergambar. Subkategori dan tautan daftar induk muncul pada kelompok terbuka. Tiga editorial simulasi menuju Laptop Kerja, Laptop Gaming, dan SSD. Menu **Kategori** di header hanya muncul di luar Beranda. |
| Rak produk | Laptop Kerja dan Laptop Gaming masing-masing menampilkan empat entri awal dalam urutan ID katalog. **Lihat semua** membuka listing subkategori. |
| Search Results | Cari dari ketiga template dengan **Cari** atau Enter. Judul menunjukkan kueri dan formulir dapat disunting. Untuk alias `laptop` dan `notebook`, 51 kecocokan langsung diikuti 6 **Produk terkait**. Nama atau model tepat diprioritaskan untuk kueri lain. **Ubah kata kunci** memulihkan kueri tanpa hasil. |
| Category Product Listing | Induk mencakup produk turunannya dan judul menampilkan lokasi. Tautan kontekstual memungkinkan perpindahan langsung ke induk, anak, atau saudara, serta menyediakan alternatif untuk kelompok sah yang kosong. |
| Kartu produk | Kedua daftar dan rak memakai kartu yang sama. Media diikuti nama lengkap, jenis, merek, model bila ada, maksimal dua spesifikasi, dan harga aktif berlabel simulasi. Slot media vertikal stabil saat gambar beralih ke fallback. |
| Product Detail (B3) | Rute `/produk/:productId` menyajikan identitas, harga simulasi, media yang layak, ringkasan dan detail spesifikasi, breadcrumb katalog, konteks kembali, serta maksimal empat produk sejenis. B3 tidak menambah transaksi, ketersediaan stok, atau data katalog. [Spesifikasi B3](docs/B3-PRODUCT-DETAIL-SPEC.md) · [Laporan dan bukti](docs/b3-evidence/evidence-index.md) |
| Filter | Batas minimum dan maksimum inklusif. Isian harga berawalan Rp dengan titik ribuan otomatis. Harga dan satu merek dapat dikombinasikan dengan AND. Draf berlaku sesudah **Terapkan filter**. Lepas chip, hapus semua filter atau ubah filter untuk memulihkan daftar. Masukan invalid mempertahankan hasil valid terakhir. |
| URL dan riwayat | `q` menjaga kueri. `min`, `max` dan `brand` berisi filter terapan; harga di URL ditulis sebagai angka polos. Konteks baru memakai push dan perubahan filter memakai replace. Back/Forward memulihkan entri dan UI yang tercatat di memori. Refresh membangun ulang keadaan dari URL. |
| Responsivitas dan aksesibilitas | Search bersama menyediakan nama programatis “Cari produk”, petunjuk, placeholder dan tombol Cari. Sidebar filter berubah menjadi disclosure inline pada layar kecil. Chip tetap tersedia saat panel tertutup. Footer bersama memuat navigasi katalog, informasi toko, dan keterangan akademik. |

### Alur yang dapat dicoba

| Alur | Langkah | Hasil |
| --- | --- | --- |
| **F-01 — Direct Product Search** | Dari `/`, ketik `laptop`, tekan Enter atau **Cari**. | `/search?q=laptop` menampilkan 57 hasil. Kueri model `AL14-44P-R1XH` menampilkan satu produk. |
| **F-02 — Category Exploration** | Buka **Laptop**, pilih **Laptop Gaming**, lalu pilih **Laptop** di navigasi kategori. | `/kategori/laptop/laptop-gaming` memuat 24 produk dan `/kategori/laptop` memuat 51 produk. |
| **F-03 — Product Filtering** | Dari `/search?q=laptop` atau `/kategori/laptop`, isi minimum `10000000`, maksimum `10499000`, pilih **Acer**, lalu terapkan. Pada smartphone, buka **Filter**. | Tersisa `kg-acer-al14-44p-r1xh` dengan harga Rp10.499.000. Reset memulihkan daftar dasar dari konteks yang sama. |

## Pratinjau B3 v0.4.0

B3 menambahkan template detail untuk semua 100 ID katalog pada `/produk/:productId`, melengkapi empat template aplikasi. Satu halaman menyajikan identitas katalog, kategori, harga simulasi, media sesuai klasifikasi A/B/C, maksimal empat spesifikasi utama, atribut teknis yang tersedia, dan maksimal empat produk sejenis deterministik. Breadcrumb mengikuti registry katalog; tindakan kembali memulihkan entri, filter, gulir, dan fokus hanya ketika riwayat internal terverifikasi. Akses langsung dan ID tidak dikenal memiliki jalur pemulihan. Search, navigasi kategori, header, footer, dan identitas arang-kuning B2 dipakai bersama.

Data tetap dibatasi oleh Frozen Dataset 1.0.0. Dari 100 produk, 95 memakai ilustrasi representatif yang diizinkan manifest (kelas B) dan lima memakai fallback (kelas C); tidak ada foto produk persis kelas A yang memenuhi syarat pada baseline. Nilai kosong tidak ditebak. Ketersediaan spesifikasi teknis tidak seragam. Harga ditampilkan sebagai simulasi. B3 tidak menambahkan transaksi, stok, rating, atau data rekomendasi.

| Rute/tampilan | Smartphone 390 × 844 | Desktop 1440 × 900 |
| --- | --- | --- |
| Detail Acer, nama lengkap dan harga | [Capture awal](docs/b3-evidence/screenshots/b3-v-acer-390x844-initial.png) · [Halaman penuh](docs/b3-evidence/screenshots/b3-v-acer-390x844-full.png) | [Capture awal](docs/b3-evidence/screenshots/b3-v-acer-1440x900-initial.png) · [Halaman penuh](docs/b3-evidence/screenshots/b3-v-acer-1440x900-full.png) |
| ID tidak dikenal | [Recovery](docs/b3-evidence/screenshots/b3-v-invalid-390x844-initial.png) | [Recovery](docs/b3-evidence/screenshots/b3-v-invalid-1440x900-initial.png) |
| Fallback media kelas C | [Capture](docs/b3-evidence/screenshots/b3-v-media-fallback-390x844-initial.png) | [Capture](docs/b3-evidence/screenshots/b3-v-media-fallback-1440x900-initial.png) |

Typecheck, lint, build, **46/46 Vitest**, **68 Playwright passed dengan satu duplikasi terencana dilewati**, **24/24 pemeriksaan browser regresi**, dan **44 capture visual pada enam viewport** lulus untuk kandidat lokal. Capture menyimpan ukuran dan geometri tiap viewport; Chrome 158.0.8127.109 tidak melaporkan error halaman, error console, permintaan lintas origin, atau kegagalan layout. Bukti hosted, perilaku Vercel setelah deployment, dan pengujian peserta belum dilakukan. [Spesifikasi B3](docs/B3-PRODUCT-DETAIL-SPEC.md) · [Laporan](docs/b3-evidence/REPORT.md) · [Traceability](docs/b3-evidence/REQUIREMENTS-TRACEABILITY.md) · [Hasil QA](docs/b3-evidence/QA-RESULTS.md) · [Indeks bukti](docs/b3-evidence/evidence-index.md)

## Pratinjau aplikasi

| Tampilan B2 | Desktop 1440 × 900 | Smartphone 390 × 844 |
| --- | --- | --- |
| Beranda | [Viewport](docs/b2-evidence/screenshots/1440x900-home.png) · [Halaman penuh](docs/b2-evidence/screenshots/1440x900-home-full.png) | [Viewport](docs/b2-evidence/screenshots/390x844-home.png) · [Halaman penuh](docs/b2-evidence/screenshots/390x844-home-full.png) |
| Search laptop | [Desktop](docs/b2-evidence/screenshots/1440x900-laptop.png) | [Smartphone](docs/b2-evidence/screenshots/390x844-laptop.png) |
| Laptop Gaming | [Desktop](docs/b2-evidence/screenshots/1440x900-gaming.png) | [Smartphone](docs/b2-evidence/screenshots/390x844-gaming.png) |
| Filter Acer aktif | [Desktop](docs/b2-evidence/screenshots/1440x900-filtered.png) | [Smartphone](docs/b2-evidence/screenshots/390x844-filtered.png) |

[Galeri enam viewport B2](docs/b2-evidence/evidence-index.md) · [Galeri historis B1](docs/b1-evidence/evidence-index.md) · [Galeri historis B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/evidence/evidence-index.md#tangkapan-layar)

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

- Router dan shell menangani tiga template, skip link, fokus navigasi, dan snapshot UI per entri. Header dan footer berbagi registry katalog. [App](src/App.tsx) · [SiteHeader](src/app/SiteHeader.tsx) · [SiteFooter](src/app/SiteFooter.tsx) · [PageHistory](src/app/history.ts)
- Beranda menyusun kategori, editorial, dan rak. DiscoveryPage membaca konteks, registry dan URL, lalu mengatur daftar dasar serta filter terapan. [HomePage](src/pages/HomePage.tsx) · [DiscoveryPage](src/pages/DiscoveryPage.tsx)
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

Build biasa ditulis ke `dist/`. Prosedur audit menggunakan direktori build dan keluaran tes terisolasi. [Reproduksi QA](docs/b2-evidence/evidence-index.md#reproduksi)

## Hosting dan Deployment

Proyek Vercel **`klikgalaxy-exp-b`** (`prj_Zxf9T9797V5hCemiK0XPeO8E7DPr`) berada di tim **`naovaloctas-projects`** dengan paket **Hobby** dan terhubung melalui integrasi GitHub bawaan ke `NaovalOcta/KlikGalaxy-Experiment-B` (ID `1467523107`). Preset **Vite**, **Node.js 24.x**, dan **Vercel Authentication** dengan cakupan `prod_deployment_urls_and_all_previews` terverifikasi pada 29 November 2026. Target biaya tambahan untuk hosting adalah **Rp0**. [Proyek Vercel](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-b)

Log starter menunjukkan build dari akar repositori, instalasi npm dengan `package-lock.json` tersedia, eksekusi `npm run build`, dan keluaran Vite di `dist/`. Konfigurasi lokal menggunakan default Vite dan integrasi GitHub. Data konektor belum memperlihatkan override build, perintah instalasi persis, atau pengaturan Branch Tracking dan pembatasan cabang Preview. [Default build Vercel](https://vercel.com/docs/builds/configure-a-build)

| Lingkungan | Cabang dan fungsi | Status pada 29 November 2026 |
| --- | --- | --- |
| Preview | `development`, Vercel Authentication | B1 v0.2.0 dari `4a79219` berstatus `READY`. [Deployment Preview B1](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-b/8DnrzVtAi4Zq5fyKEiYgBHMCZyzi) |
| Production | `main`, domain stabil | B1 v0.2.0 dari `3d4b23b` berstatus `READY` dan memiliki alias domain stabil. [Domain stabil](https://klikgalaxy-exp-b.vercel.app) · [Deployment Production B1](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-b/9vaeQfNUcg8BBTsuCaadw2xUP1QA) |

Status, cabang, SHA dan alias dikonfirmasi melalui Vercel. Bukti pemeriksaan end-to-end hosted B1 belum tersedia dalam rekaman lokal. [Riwayat deployment](CHANGELOG.md#riwayat-deployment)

[`vercel.json`](vercel.json) menulis ulang `/search` serta rute induk dan subkategori berslug ke `/index.html` untuk akses langsung dan refresh. Aplikasi menangani pemulihan untuk slug kategori yang tidak terdaftar. File statis yang hilang dan rute di luar cakupan mengikuti penanganan hosting. Konfigurasi menetapkan `X-Robots-Tag: noindex, nofollow` untuk pengendalian pengindeksan. Vercel Authentication mengatur akses.

### Alur pengembangan dan rilis

1. Kerjakan perubahan di `development` dan jalankan QA lokal. Tetapkan checkpoint versi bila lingkup perubahan memerlukannya.
2. Pemilik meninjau diff lalu melakukan commit dan push ke `development` secara manual. Integrasi GitHub Vercel memicu Preview otomatis.
3. Verifikasi Preview berdasarkan SHA dan status `READY`. Periksa akses anonim, rute langsung dan refresh, kueri serta riwayat, aset dan MIME, 404 untuk aset yang hilang, header, runtime, dan isolasi Production.
4. Setelah verifikasi hosted, penyelesaian temuan kritis, peninjauan izin distribusi, dan persetujuan pemilik, pemilik membuat serta menggabungkan PR secara manual ke `main`. Integrasi GitHub memicu deployment Production.
5. Verifikasi SHA, versi, domain stabil, dan fungsi Production sebelum mencatat publikasi checkpoint.

QA konfigurasi B1 pada 29 November 2026 mencakup pemeriksaan skema untuk properti yang digunakan dan simulasi 15 kasus routing. Fixture Playwright dan Vite Preview menguji build lokal. Pemeriksaan routing, MIME, header, dan akses hosted berlaku pada tahap deployment. [Alur deployment Git](https://vercel.com/docs/git)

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

QA B2 v0.3.0 mencatat **5/5 FR, 13/13 AC bersama, 12/12 gate B1, dan 10/10 gate B2** untuk cakupan lokal. Typecheck, lint, build, **34/34 Vitest**, **31/31 E2E**, dan **24/24 pemeriksaan HTTP** lulus. Nama dan harga pertama Search `laptop` tampil utuh pada 390 × 844 dan 1440 × 900. Audit Chrome mencakup enam viewport, 60 tangkapan layar, 12 pemeriksaan reflow tambahan, dan 18 dekode aset. [Keterlacakan B2](docs/b2-evidence/REQUIREMENTS-TRACEABILITY.md) · [Indeks bukti B2](docs/b2-evidence/evidence-index.md)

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

B2 mempertahankan 13 ilustrasi sintetis untuk 95 produk, ikon fallback untuk lima produk, dan jalur fallback untuk seluruh ID. B2 menambah tiga karya kategori dan satu varian gaming, serta memakai ulang Workbench B1. Kelayakan distribusi publik tetap menjadi gate rilis. [Aset B2](docs/b2-evidence/ASSET-REVIEW.md) · [Provenance visual B1](docs/b1-evidence/ASSET-REVIEW.md)

## Cakupan dan batas evaluasi

PRD bersama tetap mendefinisikan tiga template Product Discovery. B3 menambahkan PDP lokal untuk Worksheet 13 tanpa mengubah atau menafsirkan ulang perlakuan A/B asli. Checkout, pembayaran, keranjang, akun, inventaris live, administrasi, backend, sorting, rekomendasi bertenaga data tambahan, dan aplikasi mobile terpisah tetap di luar cakupan. Pemeriksaan B3 memakai Chrome dan emulasi responsif; perangkat fisik, browser lintas engine, pembaca layar aktual, pengujian peserta, perilaku hosted B3, dan penerimaan akhir pemilik masih terbuka. [Laporan evaluasi B3](docs/b3-evidence/EVALUATION-METRICS.md) · [Evaluasi B2](docs/b2-evidence/EVALUATION-METRICS.md)

## Integrasi Useberry dan kesiapan Worksheet 13

Kandidat lokal **v0.4.1** menambahkan tepat satu snippet resmi Useberry di akhir `body` pada [index.html](index.html), sesudah entry React. Script eksternal ini diperlukan agar Useberry dapat memuat halaman saat studi dikonfigurasi; aplikasi tetap dapat digunakan ketika request script gagal atau diblokir. Perubahan ini tidak menambah dependency npm atau telemetry khusus.

Verifikasi lokal pada Chrome 158.0.8127.109 memperoleh respons script **200 `text/javascript`**, 77.399 byte, SHA-256 `397481ae5fa155a0c1afaf18f7a68ac3e61f44f1fe24489c4c258343dec0c7f8`. Harness browser mengizinkan hanya URL tersebut, mengambil respons HTTP dengan redirect otomatis dinonaktifkan, lalu memberikannya ke elemen script; request off-origin lain tetap diblokir. Navigasi Search, Category Listing, Product Detail, serta kembali ke Homepage mempertahankan satu elemen script tanpa memuat ulangnya. Dalam satu observasi Home lokal selama satu detik tanpa sesi studi Useberry, tidak terlihat request eksternal tambahan, local/session storage key, atau cookie. Bukti terbatas pada sesi dan lingkungan tersebut; hasil ini tidak membuktikan bahwa konfigurasi studi Useberry merekam atau menyelesaikan tugas.

Dengan harness redirect-safe, satu retest fokus mencatat `load` 646 ms dan fetch URL 446 ms; suite penuh final mencatat `load` 694 ms dan fetch 482 ms. Waktu fetch diukur di handler Playwright; browser Resource Timing tidak mengukur transfer upstream karena respons HTTP diberikan kembali ke browser oleh route handler. Satu sampel suite sebelumnya mencatat 9.914 ms hingga `load`; penyebabnya belum terverifikasi dan nilai lama dari metode direct-browser tidak dibandingkan langsung dengan harness baru. Pada kontrol sintetis 1.500 ms, MutationObserver mengukur heading pertama yang terlihat pada 1.701 ms dan `load` pada 1.611 ms; ini bukan latensi Useberry. Lihat [bukti timing](docs/useberry-evidence/UB-E-04-OUTLIER.json) dan [uji delay sintetis](docs/useberry-evidence/UB-E-04-SLOW.json); verifikasi Preview tetap diperlukan untuk menilai jaringan hosted.

Panduan Useberry menjelaskan bahwa studi website dapat mengumpulkan klik, alur, rekaman sesi, dan media sesuai fitur yang dipilih. Sebelum hosted preview atau peserta dilibatkan, pemilik perlu meninjau pemberitahuan privasi, masking, akses, retensi, dan persetujuan yang relevan, terutama untuk audio, video, atau gambar. Baca [panduan website usability testing](https://www.useberry.com/blog/website-usability-testing-all-you-need-to-know/) dan [kebijakan privasi peserta](https://www.useberry.com/participants-privacy-policy/).

Typecheck, lint, build produksi, **46/46 Vitest**, dan **75/75 Playwright yang tidak dilewati** lulus; empat pengulangan/skenario yang sengaja dilewati dicatat di laporan. Audit regresi B1 lulus **24/24** dengan 60 screenshot, enam viewport, 18 dekode aset, 12 pemeriksaan tambahan, dan nol diagnostic. Audit B3 menghasilkan 44 screenshot pada enam viewport dan lulus pemeriksaan rute lokal, viewport, konfigurasi, serta diagnostic. Lihat [laporan eksekusi v0.4.1](docs/useberry-evidence/REPORT.md) dan [bukti integrasi](docs/useberry-evidence/).

Verifikasi dashboard Useberry, hosted preview, deteksi snippet di studi aktif, pelacakan penyelesaian tugas SPA, analitik/rekaman studi, dan pengujian peserta ditunda ke tahap berikutnya. Pemilik menerima implementasi lokal dan hasil QA pada 2026-12-10; sinkronisasi development memerlukan konfirmasi staging akhir. Production tidak diubah.

## Iterasi UX Worksheet 14

Versi **v0.4.2** menindaklanjuti tanggapan usability testing Worksheet 13 (8 sesi Useberry).

| Temuan | Perubahan |
| --- | --- |
| U02 dan U03: nominal filter sulit dibaca tanpa pemisah ribuan | Awalan "Rp" dan titik ribuan otomatis pada harga minimum dan maksimum |
| U07: kategori terasa ganda di Beranda | Menu "Kategori" di header disembunyikan khusus di Beranda |

Pada salinan lokal, typecheck, lint, build, dan **47/47 Vitest** lulus. Playwright: 74 lulus, 4 dilewati, dan 1 tes smartphone (AC-02/10) yang tidak stabil; tes itu juga gagal tanpa perubahan ini (4 dari 20 percobaan, dibanding 5 dari 20 dengan perubahan). Dampak bagi pengguna belum diuji ulang dan verifikasi hosted belum dilakukan. [Rincian](CHANGELOG.md#v0-4-2)

## Milestone dan status versi

| Checkpoint | Acuan | Status |
| --- | --- | --- |
| [v0.0.1](CHANGELOG.md#v0-0-1) | Starter `249557b` | Label retrospektif. Metadata saat itu 0.0.0. |
| [v0.1.0](CHANGELOG.md#v0-1-0) | B0 `17a81d2`, audit dan persiapan B1 | Label retrospektif. Metadata saat itu 0.0.0. |
| [v0.2.0](CHANGELOG.md#v0-2-0) | B1 dari `e9d8b22`, implementasi `04be6f4` | Checkpoint B1 lulus QA lokal. Preview dan Production berstatus `READY` berdasarkan rekaman Vercel. |
| [v0.3.0](CHANGELOG.md#v0-3-0) | B2 dari `4a79219` | Kandidat lokal terverifikasi, menunggu review pemilik dan sinkronisasi manual. Metadata npm dan kedua bidang lockfile 0.3.0. |
| [v0.4.0](CHANGELOG.md#v0-4-0) | B3 dari baseline `798a097` | Kandidat PDP setelah QA komprehensif; tinjauan visual pemilik diterima pada 2026-12-10. B3 merupakan ekstensi Worksheet 13 pasca-perbandingan. |
| [v0.4.1](CHANGELOG.md#v0-4-1) | Integrasi Useberry setelah B3 v0.4.0 | Implementasi dan QA lokal diterima pemilik pada 2026-12-10; menunggu konfirmasi sinkronisasi. Hosted dan studi peserta belum diverifikasi. |
| [v0.4.2](CHANGELOG.md#v0-4-2) | Iterasi UX Worksheet 14 dari `373c9e8` | QA lokal; belum di-deploy. |

PRD **1.2**, dokumentasi B **0.4**, dataset Frozen **1.0.0**, dan manifest visual B1 **1.0.0** memiliki urutan revisi masing-masing. Development dan Production mengikuti satu urutan versi aplikasi. [Kebijakan versi](CHANGELOG.md#kebijakan-versi-pengembangan)

## Dokumentasi dan pemeliharaan

- [Laporan B3](docs/b3-evidence/REPORT.md) · [Keterlacakan](docs/b3-evidence/REQUIREMENTS-TRACEABILITY.md) · [Hasil QA](docs/b3-evidence/QA-RESULTS.md) · [Metrik evaluasi](docs/b3-evidence/EVALUATION-METRICS.md) · [Indeks bukti](docs/b3-evidence/evidence-index.md)

- [Laporan B2](docs/b2-evidence/REPORT.md) · [Keterlacakan B2](docs/b2-evidence/REQUIREMENTS-TRACEABILITY.md)

- [Laporan dan kesiapan B1](docs/b1-evidence/REPORT.md)
- [Matriks persyaratan](docs/b1-evidence/REQUIREMENTS-TRACEABILITY.md)
- [Arah desain](docs/b1-evidence/DESIGN-DECISIONS.md) dan [inventaris aset](docs/b1-evidence/ASSET-REVIEW.md)
- [Audit B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md)
- [CHANGELOG](CHANGELOG.md)

Pemilik PRD adalah **Naoval Ramadian Octaviansyah**. Prototipe ini dibuat untuk evaluasi akademik. Lisensi proyek belum dinyatakan di repositori. [Repositori Experiment B](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B)
