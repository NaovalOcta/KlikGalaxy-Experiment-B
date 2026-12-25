# Changelog

Riwayat KlikGalaxy **Experiment B — PRD + UX Skill** dikelompokkan menurut checkpoint internal. Tanggal pada entri merujuk pada implementasi atau penetapan checkpoint. Format mengacu pada [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

- Tinjauan visual pemilik atas kandidat B3 v0.4.0 diterima pada 2026-12-10. Verifikasi hosted B3 belum dilakukan.

<a id="v0-4-2"></a>

## [v0.4.2] - 2026-12-25

**Iterasi UX Worksheet 14.** Perbaikan kecil berdasarkan tanggapan 8 sesi usability testing Useberry (Worksheet 13), dari baseline v0.4.1 pada `373c9e8`. Belum di-deploy.

### Diubah

- Isian harga minimum dan maksimum menampilkan awalan "Rp" dan menyisipkan titik ribuan saat mengetik (`8.000.000`). Angka bertitik yang valid diterima. Tanggapan U02 dan U03 menyebut nominal sulit dibaca tanpa pemisah ribuan.
- Pesan galat format harga menjadi "Masukkan harga berupa angka Rupiah, tanpa koma."
- Menu "Kategori" di header tidak ditampilkan di Beranda karena bagian "Jelajahi kategori" sudah memuat kategori yang sama (tanggapan U07). Menu tetap ada di halaman lain.
- Parameter URL `min` dan `max` tetap angka polos. Logika penyaringan tidak berubah.
- Memperbarui README. Dokumen dasar (`INTERACTION.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`) dibiarkan sebagai acuan iterasi awal; perilaku v0.4.2 di atas berlaku bila berbeda.
- Menyesuaikan unit test, spec Playwright (termasuk navigasi kategori pada tes Useberry), dan pemeriksaan fokus pada `tests/b1-browser-audit.cjs`.

### Bukti dan validasi

- Typecheck, lint, build, dan **47/47 Vitest** lulus pada salinan lokal (Linux, Chrome).
- Playwright: 74 lulus, 4 dilewati, dan 1 tes smartphone (AC-02/10) yang tidak stabil; tes itu juga gagal tanpa perubahan ini (4 dari 20 percobaan, dibanding 5 dari 20 dengan perubahan).
- `b1-browser-audit.cjs` dan `b3-browser-audit.cjs` tidak selesai di lingkungan ini (navigasi ke Vite Preview gagal; audit B1 gagal dengan cara yang sama pada baseline, audit B3 tidak dibandingkan).
- Dampak bagi pengguna belum diuji ulang. Verifikasi hosted belum dilakukan.

<a id="v0-4-1"></a>

## [v0.4.1] - 2026-12-10

**Useberry Integration & Testing Readiness.** Checkpoint Worksheet 13 setelah B3 v0.4.0 pada baseline `e324b74`. Pemilik menerima implementasi lokal dan hasil QA pada 2026-12-10; sinkronisasi development dan hosted Preview masih menunggu.

### Ditambahkan

- Menambahkan tepat satu snippet owner-supplied Useberry ke `index.html` setelah entry aplikasi React, tanpa loader, konfigurasi tambahan, atau dependency baru.
- Menambahkan pengujian HTML dan browser untuk load aktual, request yang diblokir, respons sintetis lambat, navigasi SPA, dan tiga fixture tugas historis sebagai smoke test engineering lokal.
- Mengisolasi request Useberry hanya pada URL script yang tepat selama audit regresi; request lain tetap diblokir dan dilaporkan.
- Menambahkan bukti baseline, respons browser, hasil smoke test, audit B1/B3, integritas, dan laporan kandidat di `docs/useberry-evidence/`.

### Diubah

- Menyelaraskan versi `package.json`, versi root `package-lock.json`, dan `packages[""].version` ke 0.4.1 setelah gate pra-versi lulus; versi dependency dan resolusi lockfile tetap sama.
- Memperbarui README mengenai lokasi integrasi, hasil lokal, batas pemeriksaan privasi, serta hosted/platform checks yang ditunda.

### Bukti dan validasi

- Typecheck, lint, build lokal, **46/46 Vitest**, dan **75/75 Playwright yang tidak dilewati** lulus. Empat skip disengaja untuk pemeriksaan satu-kali atau pengujian Useberry desktop saja.
- Chrome 158.0.8127.109 menerima script Useberry dengan status 200, tipe `text/javascript`, 77.399 byte, dan satu elemen script di seluruh lima state rute. Satu observasi Home tanpa sesi studi tidak menemukan request eksternal lain, storage key, atau cookie. Uji terpisah membuktikan aplikasi tetap bisa digunakan ketika request diblokir.
- Harness redirect-safe mencatat `load` 646 ms / fetch URL 446 ms pada retest fokus dan `load` 694 ms / fetch 482 ms pada suite final. Satu sampel sebelumnya 9.914 ms tetap tidak terjelaskan; sampel lama dengan direct-browser harness tidak dibandingkan langsung. Pada kontrol delay sintetis 1.500 ms, heading pertama terlihat pada 1.701 ms dan `load` pada 1.611 ms. Fetch diukur oleh handler Playwright; browser Resource Timing tidak mengukur transfer upstream.
- Audit browser B1 lulus 24/24 dengan 60 capture, enam viewport, 18 dekode aset, 12 pemeriksaan tambahan, dan nol diagnostic. Audit B3 lulus dengan 44 capture, pemeriksaan enam viewport, rewrite/config, rute HTTP lokal, dan diagnostic browser.
- Hasil hanya berlaku untuk build lokal dan sesi browser yang diuji. Deteksi dashboard, hosted Preview, task completion SPA, recording/analytics studi, consent peserta, dan distribusi publik masih menunggu langkah yang diotorisasi. [Laporan](docs/useberry-evidence/REPORT.md) · [Bukti browser](docs/useberry-evidence/UB-E-04-NORMAL.json) · [Bukti regresi](docs/useberry-evidence/UB-E-05-FX-desktop.json)

<a id="v0-4-0"></a>

## [v0.4.0] - 2026-12-09

**B3 · Product Detail Page Extension & Comprehensive QA.** Kandidat Worksheet 13 berangkat dari baseline B2 v0.3.0 pada `development` / `798a097`. PDP data-driven mencakup 100 produk Frozen dan merupakan ekstensi pasca-perbandingan, bukan bagian dari perlakuan A/B awal. Tinjauan visual pemilik diterima pada 2026-12-10; verifikasi hosted belum dilakukan.

### Ditambahkan

- Menambahkan rute `/produk/:productId` untuk 100 ID katalog, recovery ID yang tidak tersedia, breadcrumb dari registry, ringkasan spesifikasi per jenis, semua atribut teknis yang tersedia, serta pilihan produk sejenis yang deterministik.
- Memperluas kartu produk dengan satu tautan aksesibel per produk dan menambahkan pemulihan konteks kembali berbasis entri riwayat yang tervalidasi. Media mematuhi manifest yang ada, memberi label ilustrasi, dan memakai fallback tanpa mengambil sumber jarak jauh.
- Menambahkan rewrite Vercel khusus slug produk serta paket spesifikasi, traceability, QA, evaluasi, integritas, dan bukti visual B3.

### Diubah

- Menyelaraskan metadata `package.json` dan dua bidang versi root `package-lock.json` ke 0.4.0 setelah gate pra-versi B3 lulus; resolusi dependensi tidak berubah.
- Memperbarui README untuk mengidentifikasi B3 sebagai ekstensi Worksheet 13 dan menjaga catatan perlakuan A/B asli tetap terpisah.

### Bukti dan validasi

- Typecheck dan lint lulus tanpa diagnostic; build produksi lokal berhasil dengan 2.230 modul; **46/46 Vitest** dan **68/68 Playwright yang tidak dilewati** lulus (satu duplikasi smartphone untuk sweep sekali-jalan 100 produk sengaja dilewati). B3-QA mencakup seluruh 100 ID dan nilai spesifikasi katalog, alur, empat jenis produk, input jarang, media, dan pemulihan.
- Regresi browser B1/B2 lulus **24/24**, dengan 60 capture, 18 dekode aset, 12 pemeriksaan responsif tambahan, dan nol diagnostic. Audit B3 menghasilkan 44 capture dan lulus pada enam viewport, rewrite scoped, lima rute HTML lokal, serta pemeriksaan diagnostic browser.
- Hasil adalah verifikasi lokal terhadap build kandidat 0.4.0 di Chrome 158.0.8127.109. Header atau rewrite Vercel hosted, publikasi, eligibility distribusi publik aset, dan usability peserta tetap belum diverifikasi atau ditunda. [Laporan B3](docs/b3-evidence/REPORT.md) · [Traceability](docs/b3-evidence/REQUIREMENTS-TRACEABILITY.md) · [Hasil QA](docs/b3-evidence/QA-RESULTS.md) · [Indeks bukti](docs/b3-evidence/evidence-index.md)

<a id="v0-3-0"></a>

## [v0.3.0] - 2026-11-29

**B2 · Storefront UI/UX Refinement.** Refinement atas permintaan pemilik setelah review B1. D-B2-01–10, lima referensi utama, dan lima mockup tambahan terintegrasi menjadi masukan desain. Kandidat lokal menggunakan baseline `development` pada `4a79219`.

### Ditambahkan

- Menambahkan tiga ilustrasi kategori orisinal, variasi editorial Gaming, dan panel editorial SSD. Ketiga editorial simulasi memiliki tujuan katalog yang sah.
- Menambahkan rak Laptop Kerja dan Laptop Gaming dengan empat produk awal dari urutan ID masing-masing subkategori dan tautan **Lihat semua**.
- Menambahkan navigasi kategori global yang dapat dioperasikan dengan keyboard, menyimpan keadaan menu saat Back, dan mengembalikan fokus setelah Escape.

### Diubah

- Meringkas header arang dengan Search berikon, placeholder baru, tombol Cari, label programatis dan petunjuk aksesibel. Keterangan akademik berada di footer bersama.
- Memperbarui kategori dengan hitungan dari katalog dan tautan subkategori bergaya arang. Menata footer gelap dalam grup identitas, katalog, subkategori dan informasi toko.
- Memperbesar slot media kartu vertikal dan menata ulang nama, metadata dan harga simulasi di kedua listing serta rak. Pemetaan produk dan fallback B1 tetap dipakai.
- Menyelaraskan tiga bidang versi paket ke 0.3.0 setelah gate pra-versi, dengan resolusi dependensi yang sama.

### Diperbaiki

- Memberi ruang terpisah untuk ilustrasi panel pendamping agar teks tablet tidak bertumpuk. Menyesuaikan placeholder smartphone kompak serta radius panel utama.
- Melengkapi tangkapan halaman penuh dengan decode gambar lazy-load pada prod build. Menyesuaikan locator daftar induk untuk membedakannya dari tautan rak.

### Bukti dan validasi

- Typecheck, lint, build, **34/34 Vitest**, **31/31 Playwright**, dan **24/24 pemeriksaan HTTP** lulus. Cakupan lokal memenuhi **13/13 AC bersama, 12/12 gate B1, dan 10/10 gate B2**.
- Nama dan harga pertama Search `laptop` utuh di 390 × 844 dan 1440 × 900. Audit mencakup enam viewport, 60 tangkapan, dan 18 dekode aset. Referensi tambahan VR-11 dan VR-12 belum ditemukan. [Laporan B2](docs/b2-evidence/REPORT.md) · [Keterlacakan](docs/b2-evidence/REQUIREMENTS-TRACEABILITY.md)

<a id="v0-2-0"></a>

## [v0.2.0] - 2026-11-28

**B1 · Independent Storefront.** Milestone B1 berjalan dari baseline `e9d8b22` di `development` dengan PRD v1.2, lima spesifikasi 0.4, dan dataset Frozen 1.0.0. Implementasi tersedia pada commit `04be6f4` di GitHub.

### Ditambahkan

- Menyajikan editorial B dengan visual workbench orisinal, label **Simulasi promosi**, dan dua tautan discovery. Footer menjelaskan konteks akademik dan dapat dijangkau dari header di seluruh template.
- Menambahkan navigasi registry untuk perpindahan induk, anak dan saudara dari listing. Posisi aktif ditandai dan kategori sah yang kosong menyediakan tujuan alternatif.
- Memetakan 100 ID produk ke jalur media lokal. Tiga belas ilustrasi produk terkontrol dari A2 dipakai oleh 95 produk. Lima memakai ikon fallback. Setiap ilustrasi dilabeli **Ilustrasi produk**.
- Menambah tes determinisme pemetaan, Search lintas konteks, perpindahan kategori terfilter, editorial, serta fallback untuk respons 404 dan byte gambar rusak.

### Diubah

- Menggunakan header arang dan satu Search beraksen kuning di ketiga template. Beranda memprioritaskan kelompok kategori ber-disclosure sebelum materi editorial dan informasi toko.
- Memadatkan judul, status, filter inline dan kartu. Kartu bersama menampilkan nama penuh dan harga sebelum metadata tambahan, dengan thumbnail di samping konten pada smartphone.
- Menjaga kueri baru dan navigasi kategori memakai push serta filter memakai replace. Pencarian alias tetap 51 hasil langsung dan 6 terkait, dengan oracle urutan yang sama.
- Memisahkan keluaran Playwright B1 dari artefak B0. Menyelaraskan tiga bidang versi paket ke **0.2.0** setelah QA pra-versi lulus. Resolusi dependensi tetap sama.
- Membatasi pemindaian utility Tailwind ke sumber aplikasi agar dokumentasi dan bukti QA tidak memengaruhi bundel.

### Diperbaiki

- Merekam posisi gulir terakhir saat entri ditinggalkan, termasuk saat POP mendahului event scroll. Fokus, applied filter dan posisi riwayat dipulihkan sesuai konteks.
- Membatasi locator tes kategori pada landmark navigasi setelah editorial menambahkan tautan berlabel sama. Menyesuaikan pemeriksaan kartu dari fallback B0 ke oracle kelas media B1.

### Bukti dan validasi

- Typecheck, lint, build produksi lokal, **34/34 Vitest**, **27/27 E2E Playwright**, **24/24 pemeriksaan browser pembanding**, **13/13 AC bersama** dan **12/12 gate B1** lulus dalam cakupan lokal. Audit HTTP merekam 50 tangkapan layar pada enam viewport dan 14 dekode aset.
- Nama lengkap dan harga pertama Search `laptop` terlihat utuh pada **390 × 844** dan **1440 × 900**. PRD, dataset, lima spesifikasi dan bukti B0 cocok dengan checksum awal. [Laporan B1](docs/b1-evidence/REPORT.md) · [Matriks](docs/b1-evidence/REQUIREMENTS-TRACEABILITY.md)

### Pemeliharaan deployment

- **29 November 2026.** Menambahkan rewrite Vercel untuk Search, kategori induk, dan subkategori serta header `X-Robots-Tag`. Menambahkan pengecualian Git untuk metadata Vercel dan berkas environment lokal serta mempertahankan `.env.example` agar dapat dilacak.
- **QA lokal konfigurasi.** Typecheck, lint, build, **34/34 Vitest**, **27/27 E2E Playwright**, dan **24/24 pemeriksaan audit browser** lulus dengan keluaran terisolasi. Pemeriksaan properti skema Vercel dan simulasi 15 kasus routing lulus. Verifikasi respons hosted B1 menunggu Preview dari commit konfigurasi. Versi aplikasi tetap **0.2.0**. [Hosting dan deployment](README.md#hosting-dan-deployment)

<a name="v0-1-0"></a>

## [v0.1.0] - 2026-11-22

**B0 · Implementasi one-shot awal.** Label checkpoint retrospektif untuk implementasi pada cabang `development`, dengan PRD v1.2, lima spesifikasi B 0.3, dan dataset bersama v1.0.0. Metadata npm pada commit B0 tercatat sebagai `0.0.0`. [Commit implementasi `17a81d2`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B/commit/17a81d23cddfeddff663426c397f18abf1f6a408)

### Ditambahkan

- Beranda dengan Search dan navigasi kategori sebagai dua jalur independen. Promosi dan informasi toko tampil sebagai konten sekunder.
- Hasil Pencarian dengan normalisasi kueri, prioritas kecocokan langsung, penanda produk terkait, dan pencarian ulang. Alias `laptop` dan `notebook` mengembalikan 51 hasil langsung dan 6 relasi eksplisit. Nama/model persis diprioritaskan pada kueri lainnya.
- Daftar Produk Kategori memakai registry dan memvalidasi pasangan induk–subkategori. Daftar induk Laptop berisi 51 produk, termasuk Laptop Kerja 27 dan Laptop Gaming 24.
- Kartu bersama dengan identitas, spesifikasi ringkas, ilustrasi fallback, dan harga simulasi. Kedua daftar mencantumkan konteks, jumlah hasil, dan tindakan pemulihan sesuai penyebab hasil kosong.
- Filter harga minimum/maksimum dan satu merek pada kedua daftar. Filter terapan tersimpan di URL, dengan validasi input, penghapusan per chip, dan reset dalam konteks daftar yang sama.
- Layout responsif dengan sidebar filter desktop dan panel inline smartphone, beserta skip link, fokus terlihat, dan pemulihan fokus serta gulir melalui riwayat browser.
- Unit test katalog dan filter, serta tes Playwright untuk alur penelusuran, aksesibilitas dasar, layout, riwayat, dan variasi katalog. Skenario browser tertentu menyimpan tangkapan layar lokal.

### Diubah

- Entry point antarmuka starter diganti dengan app shell, rute, serta gaya prototipe KlikGalaxy.
- Konfigurasi TypeScript, ESLint, dan skrip npm disesuaikan untuk pemeriksaan tipe serta pengujian unit dan browser.

### Bukti dan pemeliharaan

Pada audit B0, perpindahan antar konteks kategori masih melalui Beranda dan slot media 4:3 mendorong nama dan harga keluar viewport awal smartphone pada Search `laptop`.

- **28 November 2026 · Audit baseline lokal.** Menyimpan laporan, matriks keterlacakan, 29 PNG termasuk satu fixture negatif, dan rekaman integritas. Audit mencatat **5/5 FR** dan **13/13 AC** bersama terpenuhi dalam cakupan lokal. Typecheck, lint, build, **33/33 Vitest**, **21/21 Playwright bawaan**, dan **24/24 pemeriksaan browser tambahan** lulus. Hasil berlaku pada B0 dan cakupan yang tercatat. [Laporan dan bukti B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md) · [Indeks bukti](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/evidence/evidence-index.md)
- **28 November 2026 · Revisi spesifikasi 0.4.** Memperbarui lima dokumen sebagai draf B1 pasca-B0. Revisi menerapkan D-01–D-08, termasuk definisi perlakuan, independensi desain, kelayakan aset, pelestarian Search, satu milestone B1, enam parameter evaluasi, dan penundaan hosting. Dua belas kriteria B1 melengkapi kriteria bersama. [Commit spesifikasi `35313db`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B/commit/35313db7739ec4ce5b1732f6962358e48c46820a)
- **28 November 2026 · Dokumentasi baseline.** Memperbarui README dengan kondisi eksperimen, status B0 dan B1, hasil historis, dan rujukan bukti. Menetapkan riwayat checkpoint dan kebijakan versi sambil mempertahankan metadata npm `0.0.0`. [README](README.md)

<a name="v0-0-1"></a>

## [v0.0.1] - 2026-11-22

**Inisialisasi proyek.** Label checkpoint retrospektif untuk commit awal di `main`, induk commit implementasi B0. Metadata npm starter tercatat sebagai `0.0.0`. [Commit inisialisasi `249557b`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B/commit/249557be87327b26d32528607d6a64ae283154ea)

### Ditambahkan

- Starter React, Vite, dan TypeScript, dependensi dengan lockfile, serta skrip awal untuk dev, build, lint, dan preview.
- PRD v1.2, lima spesifikasi Experiment B v0.3, dan snapshot katalog bersama v1.0.0 beserta registry, manifest, dan provenance.

## Riwayat Deployment

| Tanggal | Lingkungan | Cabang dan SHA | Konten aplikasi | Pemicu, status, dan rekaman |
| --- | --- | --- | --- | --- |
| 29 November 2026, 06.27 WIB | Production | `main` · `249557be87327b26d32528607d6a64ae283154ea` | React/Vite Starter. Label checkpoint retrospektif v0.0.1, metadata npm `0.0.0`. | Deployment sumber Git dipicu melalui ChatGPT untuk verifikasi infrastruktur. Status `READY`, domain stabil HTTP 200. ID `dpl_DTmey2v1nBb1nn8yLy9qLfxSLEoS`. [Rekaman deployment](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-b/DTmey2v1nBb1nn8yLy9qLfxSLEoS) |
| 29 November 2026, 06.58.56 WIB | Preview | `development` · `4a792197eda67c037f5f31c3d9f71b1518faec28` | B1 v0.2.0 dengan konfigurasi deployment. | Sumber Git, `READY`. ID `dpl_8DnrzVtAi4Zq5fyKEiYgBHMCZyzi`. [Rekaman Preview](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-b/8DnrzVtAi4Zq5fyKEiYgBHMCZyzi) |
| 29 November 2026, 07.00.50 WIB | Production | `main` · `3d4b23b37d1dc5427341a8a725b374d9a8c08eab` | B1 v0.2.0. | Sumber Git, `READY`, alias domain stabil terkonfirmasi. ID `dpl_9vaeQfNUcg8BBTsuCaadw2xUP1QA`. [Rekaman Production](https://vercel.com/naovaloctas-projects/klikgalaxy-exp-b/9vaeQfNUcg8BBTsuCaadw2xUP1QA) |

Status `READY`, sumber, dan alias tercatat pada Vercel. Metadata versi diperiksa dari commit sumber yang tersedia secara lokal. Bukti verifikasi menyeluruh rute, aset, header dan interaksi pada hosted B1 belum tersedia. B2 v0.3.0 berada pada checkpoint kandidat lokal. Rebuild atau deployment ulang pada checkpoint yang sama mempertahankan versinya.

## Kebijakan versi pengembangan

Experiment B memakai satu urutan versi aplikasi independen untuk Development dan Production dengan format `MAJOR.MINOR.PATCH`, mengacu pada [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html). Milestone seperti B0 dan B1 menandai tahap fungsional. Versi aplikasi menandai checkpoint, SHA mengidentifikasi revisi sumber, dan versi PRD, dokumen pendukung, serta dataset mengikuti metadata masing-masing.

| Komponen | Aturan |
| --- | --- |
| MAJOR | `0` menandai fase eksperimental. `1.0.0` memerlukan keputusan tentang baseline stabil. |
| MINOR | Naik untuk milestone fungsional atau perubahan pengalaman pengguna yang substansial. Setel ulang PATCH ke nol. |
| PATCH | Naik untuk perbaikan lebih kecil atau pemeliharaan yang ditetapkan sebagai checkpoint tersendiri. |
| Versi tetap | Audit, dokumentasi, revisi spesifikasi, serta deployment dan verifikasi yang masih terkait dengan checkpoint yang sama mempertahankan versinya. |

Gunakan **Unreleased** untuk pekerjaan yang belum masuk checkpoint. v0.0.1 dan v0.1.0 mengindeks starter dan B0 secara retrospektif ketika metadata npm masih 0.0.0. B1 adalah checkpoint fungsional **0.2.0**, B2 checkpoint refinement **0.3.0**, dan B3 **0.4.0** adalah ekstensi PDP Worksheet 13 pasca-perbandingan. Paket internal pengerjaan dan rerun QA berada pada checkpoint yang sama.

Versi aplikasi menandai checkpoint dan revisi spesifikasi menandai dokumen. SHA mengidentifikasi revisi sumber dan ID deployment mengidentifikasi satu deployment. Versi Production mengikuti sumber yang berhasil diterapkan dari `main`. Rollback mengembalikan deployment yang melayani domain stabil dan mempertahankan riwayat pengembangan. [Milestone dan status versi](README.md#milestone-dan-status-versi)
