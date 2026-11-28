# KlikGalaxy Experiment B — Audit Baseline dan Kesiapan Storefront

**28 November 2026 · B0 · Audit B-AUD-01–09**

**Klasifikasi C — AUDIT COMPLETE — EXPERIMENTAL OR PRODUCT DECISIONS REQUIRED**

## A. Ringkasan eksekutif

B0 menyelesaikan ketiga alur discovery yang dipersyaratkan PRD. Pada audit lokal, **5/5 FR dan 13/13 AC bersama memenuhi lingkup pemeriksaan**, dengan AC-12 diperiksa melalui smoke test aksesibilitas dasar. Typecheck, lint, build, **33/33 unit**, **21/21 Playwright bawaan** dan **24/24 pemeriksaan browser audit** lulus. Bukti visual meliputi **28 screenshot** dan enam viewport. Sign-off pemilik, pengujian pengguna, perangkat fisik, dan hosted B tetap terbuka. [Keterlacakan](01-Matriks-Keterlacakan.md) · [Indeks bukti](evidence/evidence-index.md).

B0 adalah **prototipe katalog fungsional**. Search dan kategori berfungsi sebagai akses utama yang independen. Tampilan awal Search pada 390 × 844 hanya memperlihatkan bagian visual kartu pertama. Nama mencapai y=871 dan harga y=1025. Pada Beranda, konten promosi berupa satu baris statis dan kategori sekunder baru terlihat setelah disclosure. Untuk B1, prioritaskan visibilitas informasi produk, akses kategori lintas konteks dan visual katalog yang provenance-nya jelas. Arah tersebut dapat ditangani dalam satu milestone.

Kesamaan input bersama terverifikasi. Lampiran one-shot A0 dan B0, starter teknis, PRD v1.2, dataset Frozen v1.0.0 dan konfigurasi model one-shot memberi dasar perbandingan. Bukti perlakuan B yang dapat ditelusuri adalah **lima spesifikasi tambahan yang dibaca eksplisit**. Lampiran A0 dan B0 menetapkan kebijakan skill yang sama dan catatan keduanya melaporkan pemakaian panduan UX umum. Penetapan satu skill UX eksklusif B0 belum ditemukan. Pemilik perlu mengesahkan definisi kondisi eksperimen, ruang lingkup revisi spesifikasi, dan kebijakan aset B1 sebelum instruksi implementasi dibakukan.

## B. Repositori, B0 dan integritas masukan · B-AUD-01

| Pemeriksaan | Hasil |
|---|---|
| Identitas | `D:\Apps\Projects\klikgalaxy-experiment-b` · `NaovalOcta/KlikGalaxy-Experiment-B` · ID GitHub 1467523107 · private · default `main`. |
| Development | Lokal, ref tracking dan API GitHub menyepakati `17a81d23cddfeddff663426c397f18abf1f6a408`. Commit 22 November 2026 pukul 20.22.40 WIB adalah implementasi one-shot B0. |
| Main | Lokal, ref tracking dan API menyepakati `249557be87327b26d32528607d6a64ae283154ea`, commit starter 22 November pukul 19.12.07 WIB. |
| Checkout | `development`. `README.md` termodifikasi tanpa staging dan `CHANGELOG.md` untracked sebelum audit. Sumber, input bersama, test dan konfigurasi setara dengan B0 di Git. |
| Versi | `klikgalaxy-starter@0.0.0`, private. Manifest dan root lockfile konsisten. GitHub releases kosong saat dibaca. Tag lokal kosong. Daftar tag remote tidak dikonfirmasi. `0.1.0` dalam CHANGELOG adalah usulan lokal. |
| Bukti dan direktori | `dist/`, `node_modules/`, `test-results/` diabaikan Git. 37 berkas bukti lama tercatat pada snapshot awal. |
| Isolasi eksekusi | Build salinan 50 berkas tracked dan dependensi yang sudah terpasang, tanpa instalasi atau Git di salinan. README lokal ikut tersalin sebagai dokumentasi, tidak memengaruhi bundle. |

[GitHub Experiment B](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B) · [B0](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B/commit/17a81d23cddfeddff663426c397f18abf1f6a408) · [B starter](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B/commit/249557be87327b26d32528607d6a64ae283154ea) · [Snapshot sebelum audit](evidence/integrity/before.json) · [Referensi GitHub](evidence/integrity/github-refs.json).

### B-AUD-02 · Matriks masukan eksperimen

| Masukan | Referensi A | Kondisi B | Metode | Status | Implikasi |
|---|---|---|---|---|---|
| PRD | A0 `8cd468c` dan checkout A saat audit | v1.2 Revised Draft, FR-001–005, UXR-01–07, NFR-001–003, AC-01–13 | Blob historis sama dan SHA-256 file checkout sama | IDENTICAL | Denominator produk bersama |
| Produk dan kategori | Paket A0 dan checkout A | JSON Frozen v1.0.0 | Blob historis dan SHA-256 sama, SHA-256 cocok dengan manifest B | IDENTICAL | Oracle ID, harga, kategori dan relasi bersama |
| Provenance dan manifest | Paket A0 dan checkout A | 100 baris provenance dan manifest dengan tiga checksum | Blob historis dan SHA-256 sama, join ID/URL/harga/taksonomi/status | IDENTICAL | Jejak sumber dapat dilacak, status izin foto terpisah |
| Starter | A `685320a` | B `249557b` | Bandingkan entri rekursif tree, mode dan blob | EQUIVALENT | Semua berkas bersama identik, termasuk paket, lockfile, React/Vite/TS/Tailwind dan aset starter. Selisih tepat lima dokumen B |
| Lampiran one-shot dan kebijakan skill | Lampiran A0 | Lampiran B0 | SHA-256 mentah dan §4 | IDENTICAL | Kebijakan tool dan skill umum dikendalikan bersama |
| Model dan platform one-shot | Codex Desktop/VS Code `0.171.0-alpha.13`, GPT-6.2 Sol `high` | Sama pada metadata sesi B0 | `session_meta` dan `turn_context` | IDENTICAL untuk field teramati | Kondisi platform didukung. Browser, timing dan rute fixture pelaksanaan berbeda |
| Lima spesifikasi turunan | A starter dan A0 hanya memuat PRD di `docs/` | B starter dan B0 memuat lima dokumen `docs/`, v0.3 Draft — Pending Review | Tree dan prompt/log eksplisit | DIFFERENT sesuai desain | Pembeda perlakuan yang terlacak |
| Skill UX eksklusif | Panduan UX dan tool umum dilaporkan di A0. Impeccable dan Frontend Design dilaporkan di A1/A2 | B0 membaca `web-design-guidelines`, skill umum lain, dan spesifikasi. Identitas paket khusus B belum ditemukan | Lampiran §4, log, dokumen dan daftar skill | UNVERIFIED untuk skill eksklusif | Label perlakuan dan inferensi kausal memerlukan klarifikasi |
| Implementasi discovery | A0 memakai `/cari` dan struktur sumber berbeda | B0 memakai `/search` dan struktur feature/model | Inventaris path dan blob, laporan aktual A0/B0 | DIFFERENT | Tidak ditemukan bukti penyalinan implementasi discovery. Blob starter bersama wajar. Asal-usul seluruh keputusan desain belum dapat ditentukan dari Git |
| Aset pasca-one-shot | A2 memakai paket ilustrasi tambahan dan kampanye simulasi | B0 masih memakai ikon tipe | Laporan dan inventaris aset A2, render dan sumber B | DIFFERENT | Kualitas visual A2/B1 dipengaruhi kebijakan aset dan urutan pengerjaan |

**Katalog.** Ada **100 ID unik, 100 URL sumber unik, 31 merek, tiga induk dan lima subkategori**. Laptop 51 terdiri dari Laptop Kerja 27 dan Laptop Gaming 24. Komponen PC 26 seluruhnya SSD. Aksesori 23 terdiri dari Kabel Daya 20 dan Dudukan Laptop 3. Harga aktif adalah bilangan bulat positif pada Rp13.000–Rp56.999.000. Kolom wajib dan relasi registry lolos. Seluruh 100 baris provenance cocok pada join yang diperiksa. Status data `verified` berlaku pada informasi katalog. Ada 100 referensi gambar, 89 berukuran 800 × 800 dan 11 berukuran 300 × 300, serta **0 gambar lokal yang terverifikasi dan disetujui**. URL provenance tetap bagian dari data beku. [Validasi katalog](evidence/integrity/catalog-validation.json) · [Perbandingan A/B](evidence/integrity/comparison.txt).

**Oracle Search.** PRD memperbolehkan item relevan yang terkait selama kecocokan langsung dibedakan. Spesifikasi B mendefinisikan hasil alias `laptop` dan `notebook` sebagai 51 laptop diikuti enam relasi eksplisit yang tercatat di JSON. Angka 51 berlaku untuk laptop langsung dan daftar induk Laptop. Untuk Acer pada Rp10.000.000–Rp10.499.000 inklusif, kedua konteks menghasilkan `kg-acer-al14-44p-r1xh` pada Rp10.499.000. Perbandingan bersama harus menguji relevansi dan separasi kelompok. Ekspektasi 57 masuk rubrik lokal B. [PRD §6](<D:/Apps/Projects/klikgalaxy-experiment-b/docs/PRD.md:149>) · [INTERACTION §3](<D:/Apps/Projects/klikgalaxy-experiment-b/docs/INTERACTION.md:48>).

## C. Lima dokumen dan UX Skill · B-AUD-03

Keenam dokumen dibaca lengkap. Semua dokumen perlakuan berada di `docs/`, versi **0.3 Draft — Pending Review**. Tidak ditemukan AGENTS root atau paket SKILL dalam repo di penelusuran terarah. Codex mencari instruksi pada rantai direktori kerja. `docs/AGENTS.md` aktif sebagai input untuk B0 melalui pembacaan eksplisit, sebagaimana diwajibkan lampiran asli dan terlihat pada log. B1 perlu mengulang pemuatan eksplisit dari root dengan versi dokumen dan jejak pembacaan tersimpan. [Panduan AGENTS.md Codex](https://developers.openai.com/codex/guides/agents-md) · [Ekstrak sesi](evidence/integrity/history-extract.json).

| ID | Dokumen dan kualitas | Pertahankan | Usulan tindakan dan dampak |
|---|---|---|---|
| DOC-01 | `docs/AGENTS.md` · REVISION REQUIRED untuk operasional B1 · Tinggi | §1 otoritas PRD dan eskalasi scope. §3 stack, isolasi, masukan beku. §§4–6 reuse, state, QA dan sign-off | **TARGETED REVISION + USER DECISION REQUIRED.** §1/§3/§6 sebut cara memuat dari root, paket skill jika ada dan telah disetujui, versi, daftar file dibaca, jejak kemampuan yang diterapkan, serta isolasi keluaran pengujian. Tanpa jejak ini, klaim perlakuan B1 lemah. |
| DOC-02 | `docs/UX-SPEC.md` · TARGETED REFINEMENT RECOMMENDED · Sedang | §1 persona berbasis tujuan, observasi live bertanggal. §§2–4 tiga halaman dan alur, hierarki discovery, konten sekunder. §6 recovery | **TARGETED REVISION.** §§3–5 tetapkan akses Search dan kategori lintas halaman yang dipilih, kepadatan listing dan prinsip konten simulasi. Tandai elemen seperti rak sebagai opsi. Uji apakah pindah cabang atau mencari dari kategori lebih efisien. Perluasan ini pasca-B0. |
| DOC-03 | `docs/DESIGN-SYSTEM.md` · TARGETED REFINEMENT RECOMMENDED · Sedang | §§1–3 arang/kuning, system font, prinsip hierarki, jarak dan breakpoint. §§4–6 target 44 px, fokus, kontras, fallback, wrapping | **TARGETED REVISION.** §§3–5 bedakan keputusan visual baseline dari varian kompak storefront. Tetapkan struktur slot/fallback, label ilustrasi, rasio dan density, aturan crop/alt. Pertahankan token semantik. Identitas resmi tetap Validation Needed. Berlaku setelah persetujuan aset. |
| DOC-04 | `docs/INTERACTION.md` · TARGETED REFINEMENT RECOMMENDED · Sedang | §§2–4 URL, push/replace/POP, fokus, draft dan applied, no storage, relevance ranking dan inline filter. INT-01–16 untuk QA | **KEEP AS IS** untuk kontrak discovery B0. **TARGETED REVISION** di §§2/6 bila B1 mendapat navigasi baru atau filter lebih kompak. Tambahkan tabel efek pada history, fokus, reset dan lokasi hasil. Kebijakan AC bersama tetap. |
| DOC-05 | `docs/ACCEPTANCE-CRITERIA.md` · TARGETED REFINEMENT RECOMMENDED · Sedang | §§1–5 AC-01–13, oracle independen, uji negatif, kedua viewport. §6 otoritas sign-off | **TARGETED REVISION.** §§3–6 buat gate B1 yang terukur, browser dan desain, modalitas input, bukti serta sign-off. Validasi istilah dan persyaratan target yang opsional. Simpan hasil aktual di bukti terpisah dari status awal Not Run v0.3. |

### Matriks konsistensi dan celah antardokumen

| ID | Bagian | Penilaian | Resolusi usulan |
|---|---|---|---|
| X-01 | PRD AC-02, INTERACTION §3, AC B §5, handoff §11.3 | 51 langsung dan 57 total adalah dua definisi. PRD mengizinkan relasi yang terbedakan | Laporkan direct, related dan total. Ukur pematuhan PRD secara bersama dan oracle 57 pada B. |
| X-02 | UX-SPEC §§3–4, INTERACTION §2 | Search di Beranda dan Search Results serta pindah kategori lewat Home merupakan kontrak B0. Global Search/pindah cabang di B1 akan mengubah IA | Pilih satu pola setelah membandingkan langkah dan densitas. Perbarui kedua dokumen dan TC secara serempak bila diadopsi. |
| X-03 | DESIGN-SYSTEM §§1/5 dan INTERACTION INT-16 | Foto lokal yang disetujui serta fallback ikon terdefinisi. Ilustrasi sintetis berlabel dan model atribusi untuk paket B1 belum terdefinisi | Beri kontrak terpisah bagi foto aktual, ilustrasi tipe dan fallback pada addendum pasca-B0. |
| X-04 | UX-SPEC §4, DESIGN-SYSTEM §§1/4, AC B §§2–3 | Promosi/info statis cukup untuk B0. Kurasi, footer prototipe atau kampanye simulasi memerlukan batas visual dan perilaku yang jelas | Tentukan konten sekunder dan batas klaim. Pertahankan dua jalur utama dan tiga template. |
| X-05 | DESIGN-SYSTEM §4, AC B §§3–5 | Target 44 px dan kontras terdefinisi. Bukti fokus, tab order dan kontras ada. Tingkat pengukuran semua state, pembaca layar dan ambang pertama nama/harga belum ditentukan | Tetapkan protokol sampel dan gate B1. Jangan memasukkan gate baru ke denominator retrospektif B0. |
| X-06 | AGENTS §§1–3/6, README lokal, handoff | README memakai “PRD + Detailed Specifications”, handoff memakai “PRD + UX Skill”. AGENTS mendefinisikan input dokumen, tanpa menunjuk satu paket skill B | Sahkan nomenklatur yang sesuai bukti. Jika paket baru ditunjuk untuk B1, rekam sebagai intervensi baru. |
| X-07 | AC B §6 dan README lokal | Not Run adalah keadaan dokumen spesifikasi. Riwayat hasil historis dan fresh QA tercatat, persetujuan rilis belum didapat | Simpan outcome, tanggal, SHA dan lingkungan pada laporan QA yang ditautkan. Tidak perlu menulis ulang status awal. |

Tidak ditemukan pertentangan yang membatalkan tiga flow atau versi PRD. Pengulangan spesifikasi pada UX, INTERACTION dan QA memberi keterlacakan. Pemilik kontrak sebaiknya jelas pada B1 agar perubahan istilah, fokus atau pola UI tidak tertinggal di salah satu dokumen.

### Jejak pengaktifan skill

- **B0 historis.** Catatan tool dan laporan akhir saling mendukung untuk `using-superpowers`, `brainstorming`, `codebase-design`, `tdd`, `web-design-guidelines`, `diagnosing-bugs`, `playwright-cli` dan `verification-before-completion`. Contoh penerapan yang konsisten dengan klaim adalah label/fokus/form, pemisahan model dari presentasi, dan uji Playwright. Kontribusi masing-masing skill terhadap kualitas tidak dapat diisolasi.
- **A0 historis.** Laporan akhir menyebut daftar praktik umum yang bertumpang tindih, termasuk Web Design Guidelines yang dibaca, serta Playwright dan praktik Superpowers. Lampiran master A0/B0 identik sampai byte terakhir. A1/A2 kemudian menyebut Impeccable 4.10.0 dengan engine 0.1.27 dan Frontend Design. Gunakan stage dan sumber eksplisit saat menuliskan paparan.
- **Audit saat ini.** Obsidian connector dan panduan Obsidian CLI untuk menemukan/membaca catatan, Playwright lokal untuk browser, Web Design Guidelines untuk tinjauan heuristik sumber dan UI, serta verification-before-completion untuk bukti akhir. Katalog skill saat ini memuat panduan tersebut, Frontend Design dan Impeccable. Nama paket “UX Skill” khusus B, versinya dan metode aktivasi historisnya belum terverifikasi. Audit ini memakai lima dokumen B sebagai landasan evaluasi. [Panduan Web Interface](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) · [Ekstrak histori](evidence/integrity/history-extract.json).

## D. Kepatuhan fungsional · B-AUD-04

| Alur | Hasil teramati | Batas pengujian |
|---|---|---|
| F-01 Direct Product Search | Tombol dan Enter setara, trim dan pencocokan model benar, hasil langsung/terkait dibedakan, konteks dan jumlah tampak. Kueri kosong mempertahankan state valid. “Ubah kata kunci” memilih teks, lalu model Acer tampil setelah submit | Oracle tipe dan model pada snapshot 1.0.0. Kemudahan pencarian belum diuji pada peserta |
| F-02 Category Exploration | Tiga induk dan lima anak sesuai. Pilihan anak dan “Lihat semua” masuk daftar yang tepat, heading menunjukkan pasangan, invalid dapat kembali. Validasi kategori registry kosong lulus pada build fixture | Pindah kategori antarlisting sekarang melalui Homepage |
| F-03 Product Filtering | Rentang harga dan merek bekerja sendiri atau AND, batas inklusif, chip dapat dilepas atau direset. Invalid menahan URL/kartu terakhir. Hasil 0 dapat diedit atau direset. Back/Forward dan reload mempertahankan konteks | Browser desktop dan smartphone emulasi. Kinerja peserta saat panel terbuka belum diuji |
| Perilaku lintas alur | URL `q/min/max/brand` dan kategori registry, filter replace, navigasi baru push, memori transien per entri, no storage, label harga simulasi dan fallback. Tidak ada permintaan eksternal pada audit | Perangkat fisik, browser lain, no-hotlink foto sah dan kegagalan foto eligible tidak dieksekusi pada snapshot tanpa foto eligible |

**Inventaris arsitektur.** `src/main.tsx` memasang React dan CSS. `src/App.tsx` membentuk shell/skip link dan React Router untuk `/`, `/search` dan `/kategori/:parentId?/:childId?` beserta wildcard. `HomePage` memisahkan SearchForm dan CategoryNav. `DiscoveryPage` membentuk konteks/base/applied dari URL dan data. `ProductListing` berbagi FilterPanel, ProductCard, empty states, chip dan count. `src/app/history.ts` menyimpan snapshot UI di memori. `src/data/catalog.ts` mengimpor JSON statis dan model membangun indeks. F-01–03 berfungsi. Konteks category-invalid, no-query, no-match, filter-empty dan draft-invalid dipisahkan. Foto berizin adalah jalur kondisional. Detail produk penuh, cart, checkout, pembayaran, akun, stok live, sorting dan backend berada di luar scope. [Matriks lengkap](01-Matriks-Keterlacakan.md).


## E. UI/UX, responsivitas, dan aset · B-AUD-05

### Temuan observasi UX

| ID | Halaman / komponen | Observasi, dampak, dan prinsip | Severity | Rekomendasi |
|---|---|---|---|---|
| UX-01 / G-05 | Homepage | CTA kuning dan panel kategori terlihat sebelum Promosi/Informasi toko. Porsi kosong di bawah dua blok sekunder dan tiadanya visual katalog membuat beranda berfungsi sebagai pintu masuk prototipe. Ini memenuhi hierarki PRD. Prinsip estetika dan relevansi | Sedang | Jaga prioritas dua jalur. Perkaya identitas dan informasi katalog secukupnya berdasarkan IA B. |
| UX-02 / G-03 | Search Results | H1, form lengkap, filter/status dan slot 4:3 mendahului informasi inti kartu. Pada 390 × 844 nama dan harga pertama di luar layar, juga setelah filter berhasil. Pada 1440 × 900 nama tampak tetapi harga pertama butuh gulir. Efisiensi pemindaian turun sebelum pengguna dapat membandingkan | Tinggi | Ringkaskan perulangan konteks/form dan uji varian kartu yang memajukan nama/harga. Pertahankan input berlabel dan recovery. |
| UX-03 / G-04 | Category Product Listing | H1 “Kategori: Laptop / Laptop Gaming” memberi orientasi dan konsistensi. Pindah anak/induk membutuhkan kembali ke Beranda, buka grup, lalu pilih tujuan. Search lintas kategori juga dimulai dari Home. Recognition dan kontrol pengguna | Sedang | Uji breadcrumb induk yang dapat diaktifkan dan tautan saudara kontekstual. Evaluasi Search bersama dibanding akses yang ringkas dari kategori. |
| UX-04 / G-06 | Kartu produk | Nama penuh dari sumber, jenis/merek, model, dua spesifikasi ringkas dan harga simulasi konsisten. Placeholder berlabel “Gambar tidak tersedia” mengambil porsi visual besar dan pengulangan teks meningkat di daftar panjang. Cover semantik dan rasio stabil | Sedang | Pertahankan konten perbandingan, sesuaikan ukuran slot dan pakai aset tipe yang diizinkan bila disetujui. |
| UX-05 / G-03 | Filter mobile | Disclosure inline menjaga akses tanpa dialog. Setelah apply, panel menutup, fokus kembali ke Filter dan chip bertahan. Saat invalid, panel tetap terbuka dan fokus ke field. Pada 390 × 844 panel terbuka mendorong hasil jauh di bawah layar. User control dan error prevention | Sedang | Pertahankan mekanisme rollback dan fokus. Uji panel lebih kompak serta kejelasan posisi hasil saat apply dan recovery. |
| UX-06 / G-07 | Aksesibilitas | Label, tombol, anchor, skip link, fokus, status hasil, pesan teks dan reduced motion teramati. Tidak ada temuan blocking dari smoke. Pembaca layar, zoom/reflow khusus dan sentuhan fisik belum disampel | Informasional | Tambah QA B1 pada tugas yang sama dan laporkan cakupan dengan jelas. |
| UX-07 / G-06 | Identitas dan konteks simulasi | Label “Harga simulasi” ada di kartu. Wordmark dengan ikon Orbit dan info lokasi tampil di beranda. Tidak ada keterangan umum prototipe pada area pendukung. Nama sumber tertentu menyimpan frasa promosi | Sedang | Tambah konteks akademik dan ilustrasi tanpa mengubah nama katalog. Pisahkan informasi referensi dari klaim aktual. |

Observasi memakai heuristik Nielsen terutama status sistem, kecocokan istilah, kendali pengguna, konsistensi, pencegahan/koreksi kesalahan, recognition dan efisiensi. Bantuan lokal berupa petunjuk Search dan format harga sesuai tugas. Evaluasi ahli berlaku pada keadaan yang direkam. [Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Screenshot](evidence/evidence-index.md#tangkapan-layar).

### Ukuran render dan kepatuhan desain B

Data diambil dari posisi viewport awal. y nama/harga adalah tepi atas elemen teks pertama, dalam CSS px. Kolom “terlihat” menghitung teks yang seluruh kotaknya berada dalam viewport. Ukuran ini perlu memakai definisi yang sama bila dibandingkan dengan A dan B1.

| Ukuran | Beranda · y input / kontrol kategori pertama | Search `laptop` · y nama / harga | Search · nama / harga terlihat | Laptop Gaming · y nama / harga | Lebar dokumen Home/Search/Kategori |
|---|---:|---:|---:|---:|---|
| 360 × 800 | 344 / 543 | 849 / 1027 | 0 / 0 | 659 / 789 | 360 / 360 / 360 |
| 390 × 844 | 308 / 507 | 871 / 1025 | 0 / 0 | 681 / 811 | 390 / 390 / 390 |
| 768 × 1024 | 340 / 491 | 836 / 1014 | 2 / 0 | 670 / 800 | 768 / 768 / 768 |
| 1024 × 768 | 356 / 293 | 774 / 952 | 0 / 0 | 584 / 738 | 1024 / 1024 / 1024 |
| 1440 × 900 | 356 / 293 | 750 / 949 | 3 / 0 | 560 / 715 | 1440 / 1440 / 1440 |
| 1920 × 1080 | 356 / 293 | 750 / 949 | 3 / 3 | 560 / 715 | 1920 / 1920 / 1920 |

- **Token dan tipografi.** `src/index.css:3` menerapkan palet semantik. Render menunjukkan header #171717, CTA #F5C518, teks utama #111827, canvas #F8FAFC dan fokus #1D4ED8. Stack system-ui, H1 Home 36/28 px, H1 listing 28/24 px, harga 18 px dengan angka tabular. Token success bersifat kondisional dan tidak terpakai dalam state sekarang. Warna resmi dan logo mandiri belum terverifikasi. Ikon Orbit pada wordmark merupakan elemen UI tambahan di B0.
- **Layout.** Kontainer maksimum 1280 px, Home menjadi 7/5 pada desktop, filter desktop 264 px, kartu 1/2/3 kolom sesuai ukuran yang diperiksa, panel inline di bawah 1024 px. Jarak, radius 8/12 px, border, shadow ringan, slot 4:3 dan fallback konsisten. Tidak ditemukan overflow halaman atau clipping pada sampel heading dan kontrol yang diukur. Nama dan kode panjang dibungkus.
- **Fokus dan touch.** Tab pertama mencapai skip link, Enter mengalihkan ke main, Tab berikutnya ke Search. Fokus field memakai outline biru 2 px dengan sela putih 2 px pada sampel. Input dan tombol Search terukur 48 px, BackHomeLink 44 px, target filter utama mengikuti 44 px minimum B. Kontras CTA, header, status expanded, chip, batas input dan pesan error lulus pemeriksaan sampel. Ini smoke WCAG 2.2 untuk keyboard, reflow yang disampel, kontras, label/status dan fokus. Target 44 px adalah spesifikasi B. Audit formal WCAG dan teknologi bantu masih di luar bukti.
- **Dokumen B.** Garis besar hierarki, token, konsistensi antarlisting dan pola fokus diterapkan. Variasi storefront, ukuran slot kompak dan cara mengevaluasi titik awal informasi produk belum dispesifikasikan. Perbaikan tersebut merupakan usulan B1. [Pengukuran browser](evidence/test-results/browser-audit.json) · [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/).

### Inventaris visual dan strategi aset

| Sumber | Jenis dan pemakaian nyata | Provenance dan batas |
|---|---|---|
| `src/App.tsx`, `src/index.css` | Wordmark teks dan ikon vektor Orbit di header | Identitas verbal KlikGalaxy/Galaxy Solusindo. Batas penggunaan logo resmi dan font belum dipastikan |
| `categoryIcons.ts`, `HomePage.tsx`, `ProductCard.tsx` | Lucide pada navigasi, kategori, status, promosi dan fallback jenis | Bundled dari dependensi lokal. Placeholder merupakan ilustrasi generik, tanpa representasi model |
| `shared-data/products.json` / CSV | Metadata 100 foto sumber | Izin penggunaan dan kecocokan model belum diverifikasi, tidak dimuat di browser |
| `public/favicon.svg`, `public/icons.svg`, `src/assets/{hero.png,react.svg,vite.svg}`, `src/App.css` | Artefak bawaan repo. Tidak ada import/referensi aktif ke aset tersebut pada scene yang diaudit. Public SVG tetap disalin build | Jangan jadikan aset starter sebagai materi produk. Bersihkan aset terbukti mati hanya pada perubahan yang disetujui |
| `HomePage.tsx` | Promosi “Sorotan produk komputer” serta Informasi toko statis | Tidak ada foto kategori, kampanye visual, rak kurasi, logo mandiri resmi, manifest aset storefront B atau footer. PRD memerlukan prioritas informasi, sehingga tambahan tersebut perlu alasan |
| A2 CHANGELOG dan laporan | 13 raster produk, 3 ilustrasi kategori, 5 materi promosi, 5 fallback SVG, 100 pemetaan, 5 kampanye simulasi, 2 rak kurasi | Bukti historis A2. Reuse harus lolos persetujuan pemilik aset dan kontrol perlakuan |

| Alternatif | Comparability dan mutu | Effort, izin dan dampak pengukuran |
|---|---|---|
| A · paket visual bersama | Kontrol kualitas gambar paling ketat jika paket dipakai identik dalam kedua storefront. Keputusan visual layout tetap dapat independen | Effort aset lebih kecil. Periksa kelayakan setiap file dan kunci manifest. Memodifikasi checkpoint A untuk menyamakan gambar akan menjadi kondisi baru |
| B · produksi aset independen setara | Lebih banyak ekspresi independen. Mutu gambar dapat menjadi bagian dari perbedaan skor | Effort, waktu agen dan revisi visual berpotensi berbeda. Butuh kuota, rubrik, bahasa label dan aturan provenance setara |
| C · produk terkontrol, presentasi B independen | Menjaga pembanding yang paling sering terlihat pada kedua daftar. B bebas menata kategori, ritme halaman dan materi sekunder | Effort sedang. Pemilik perlu menentukan apakah eligible untuk memakai ilustrasi produk tipe A2 atau paket evaluasi yang dikendalikan. Bekukan daftar ID, checksum, label, rasio dan fallback. Catat waktu aset terpisah |

**Usulan C, menunggu keputusan.** Gunakan ilustrasi produk bertipe yang telah diizinkan dan dilabeli sebagai ilustrasi. Pertahankan fallback lokal dan katalog v1.0.0. Untuk A0/B0 gunakan bukti asli dengan fallback terkontrol. Jika aset berbeda pada A2/B1 atau hanya diterapkan ke satu kondisi, rekam itu sebagai kovariat. Jika aset eligible belum tersedia, B1 dapat dirancang dan diuji dengan fallback kompak. Foto aktual membutuhkan izin dan verifikasi varian. Kurasi kecil, pengelompokan kategori yang lebih informatif, keterangan akademik dan footer ringkas patut diuji. Cakupan wajib tetap discovery dan pemulihan. [A2 asset report](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/blob/development/docs/a2-evidence/asset-report.md).

## F. Kualitas teknis, QA, dan kesiapan hosting · B-AUD-06

**Stack dari lockfile.** React/DOM 19.3.1, React Router 8.5.2, TypeScript 6.0.3 mode strict, Vite 8.3.8, Tailwind 4.3.5, Lucide 1.77.0, ESLint 10.15.0, Vitest 5.1.1, Playwright 1.65.1. Host Windows menggunakan Node 24.20.0/npm 11.19.0, browser Google Chrome 158.0.8127.38. Lockfile v3, package `engines` belum ditetapkan. `vite.config.ts` memakai plugin React dan Tailwind. Build menghasilkan satu JS utama 426,01 kB mentah / 105,02 kB gzip dan CSS 28,14 kB / 5,33 kB gzip. Angka ini ukuran hasil build. Performa jaringan pengguna belum diukur.

**Organisasi dan ketahanan.** Pemisahan katalog, filter, halaman dan komponen dibuktikan di sumber. Shared ProductListing menjaga kontrak sama pada dua konteks. `createCatalog` menjaga keunikan, keanggotaan taksonomi, harga integer, alias dan metadata yang diperiksa. Validasi terjadi saat modul aplikasi dievaluasi. Vite dapat membundel JSON dengan struktur tidak sah sebelum model dijalankan di browser. Smoke build dan uji integritas perlu dipertahankan untuk kandidat. Browser dengan dukungan API lama belum diuji, termasuk `URL.parse` dan `toSorted` yang dipakai model. `PageHistory` memegang entri selama sesi dan belum menunjukkan regresi di skenario yang diuji. Arsitektur saat ini cukup untuk 100 produk.

| Pemeriksaan | Perintah atau metode | Hasil baru |
|---|---|---|
| Typecheck | `npm.cmd run typecheck` | Exit 0 |
| Lint | `npm.cmd run lint` | Exit 0 |
| Build | `npm.cmd run build` | Exit 0 |
| Unit | `npm.cmd test` | 33/33, 2 files, katalog dan filter |
| E2E bawaan | `npm.cmd run test:e2e` | 21/21, 2 workers, desktop/smartphone, fixture `dist`; varian data desktop membuat tiga build terisolasi |
| Browser audit tambahan | Chrome melalui Vite preview HTTP loopback di port 4209, skrip audit | 24/24 pemeriksaan, 28 screenshot, enam viewport. Tidak tercatat console error/warning, exception, permintaan gagal atau origin eksternal pada alur aplikasi |
| Pengujian lain | Audit teknologi bantu, browser lintas engine, device fisik, pengguna dan hosted B | NOT EXECUTED |

Pemeriksaan browser awal membaca DOM sebelum commit navigasi/applied pada empat pemeriksaan. Ulangannya menunggu status yang dapat diamati dan meluluskan 24/24. Rekaman awal dipertahankan sebagai diagnostik harness. Perintah build pertama mengeluarkan kesalahan PowerShell pada pembungkus pencatatan setelah build selesai. Build ulang dengan piping yang benar menyimpan log exit 0. Pemeriksaan dataset awal dikoreksi pada enumerasi array dan nama kolom provenance. Bukti akhir merekam metode yang berlaku. [Log dan reproduksi](evidence/evidence-index.md#pengujian).

### Skenario uji pembanding

Set yang sama dapat dijalankan pada A0 dan B0 dengan oracle bersama. Status historis A dirujuk dari laporan one-shot dan galeri A1. Matriks menghindari kesimpulan berdasarkan perbedaan jumlah tes.

| ID | Skenario | B0 desktop dan smartphone | Jejak A0 historis |
|---|---|---|---|
| S01 | Search Enter dan tombol, relevansi | PASS, 51 langsung + 6 terkait | HISTORICAL PASS, Enter/tombol dan relevansi jenis, aturan total A berbeda |
| S02 | Nama/model tepat | PASS, Acer tepat satu | NOT VERIFIED untuk oracle model tepat pada catatan A0 yang ditinjau. A1 kemudian mengonfirmasi model yang sama |
| S03 | Kueri kosong/whitespace | PASS, error dan applied lama utuh | HISTORICAL PASS untuk pemulihan input kosong |
| S04 | No-result dan recovery | PASS | HISTORICAL PASS |
| S05 | Pintu kategori induk | PASS | HISTORICAL PASS |
| S06 | Subkategori dan konteks navigasi | PASS | HISTORICAL PASS |
| S07 | Harga, merek dan AND | PASS, inklusif sendiri dan gabungan | HISTORICAL PASS |
| S08 | Harga invalid | PASS, state lama bertahan | HISTORICAL PASS |
| S09 | Ubah/lepas chip | PASS | HISTORICAL PASS untuk siklus filter |
| S10 | Reset | PASS | HISTORICAL PASS |
| S11 | Filter kosong dan dua recovery | PASS | HISTORICAL PASS |
| S12 | Konteks URL, Back/Forward/refresh | PASS | HISTORICAL PASS untuk Back dan reload, Forward sepadan belum dikonfirmasi |

Kasus B spesifik meliputi status related, snapshot fokus/disclosure, storage diblokir, fixture ekstensibilitas, invalid deep link dan target 44 px. Suite mencakup kode pure dan E2E. Komponen terisolasi, laporan formal a11y, browser lain dan foto lokal eligible gagal muat belum dieksekusi. Foto eligible bukan bagian katalog saat ini.

### Hosting berikutnya

| Item | Bukti sekarang | Gate bila hosting B diotorisasi |
|---|---|---|
| Deep link | Vite preview membuka `/search`, induk dan child di HTTP loopback, reload mempertahankan query | Uji URL langsung dan refresh pada host untuk ketiga rute valid berdasarkan router B |
| Aset dan kode status | File JS valid 200 `text/javascript`. `/assets/audit-missing.js` pada probe HTTP mendapat 200 `text/html`. Unknown document juga 200 HTML dan wildcard UI memakai recovery kategori | Pastikan aset hilang 404, tipe MIME tepat, fallback SPA terbatas, unknown route terdokumentasi. Uji juga variasi header Accept. |
| Robots dan metadata | `index.html` berjudul KlikGalaxy, lang=id, viewport semantik. Metadata noindex/konfigurasi hosting B tidak ada di baseline | Sahkan kebijakan pengindeksan akademik lalu uji header deployment. Tentukan identitas dan favicon yang sah |
| Artefak dan lingkungan | `test-results/` dan `dist/` ignored. Konfigurasi E2E standar menggunakan direktori output default. Salinan audit mencegah overwrite bukti | Pisahkan jalur hasil baru dari bukti yang dipertahankan. Verifikasi pengecualian konfigurasi lokal bila provisioning disetujui |
| GitHub dan Vercel | B main masih starter. Integrasi atau hosting B tidak dinilai saat audit | Kelak cocokkan SHA, environment, akses dan smoke desktop/mobile hosted. Pemilik mengendalikan Git/PR dan tindakan hosting |

Klaim kesiapan hosted harus didukung pemeriksaan rute, aset, header dan alur pada deployment yang benar. Pada referensi A, GitHub `main` berisi commit integrasi `354e259`. README dan CHANGELOG A pada snapshot yang ditinjau masih memuat checkpoint yang lebih lama. Commit integrasi membuktikan status cabang Git. Status domain final A tidak diuji ulang dalam audit B. [Main A](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/commit/354e2594c18f52db6711cfd12033d278e1408cc5) · [A CHANGELOG](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/blob/development/CHANGELOG.md).


## G. Pelajaran Experiment A · B-AUD-07

Pelajaran berikut menilai praktik yang dapat dipakai pada B. Laporan A1 memperlihatkan cara menyimpan baseline dan menguji perilaku keyboard, fokus serta reflow. Laporan A2 memberi bukti pentingnya densitas hasil, identitas, aset dan kontrol scope. Artefak implementasi A tidak dipindahkan. [A1 report](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/blob/development/docs/a1-evidence/REPORT.md) · [A2 report](https://github.com/NaovalOcta/KlikGalaxy-Experiment-A/blob/development/docs/a2-evidence/REPORT.md).

| ID | Temuan aktual B | Applicability | Tindakan B | Risiko perlakuan dan bukti |
|---|---|---|---|---|
| LES-01 | B0 teridentifikasi, bukti lama utuh, jejak visual baru tersedia | ALREADY SATISFIED | Gunakan SHA dan bukti saat mengukur B1 | Rendah, standar evaluasi · B §B dan K |
| LES-02 | Semua FR audit lulus, keterlihatan harga Search masih terbatas | ADOPT | Nilai kematangan dan kepatuhan PRD dengan rubrik tersendiri | Rendah · UX-02 dan laporan A2 |
| LES-03 | Token semantik B diterapkan konsisten | ALREADY SATISFIED | Pertahankan dasar dan definisikan varian storefront | Rendah selama token B menjadi rujukan · E |
| LES-04 | Search kuat di Home, berulang di Search Results dan absen di kategori | ADAPT | Uji Search lintas konteks dan kepadatan berdasarkan tugas B | Sedang, IA pasca-B0 · G-03/G-04 |
| LES-05 | Registry jelas, perpindahan cabang memerlukan Home | ADAPT | Tautan induk/saudara yang efisien berdasarkan registry | Rendah–sedang · UX-03 |
| LES-06 | Mobile disclosure, chip dan auto-close berjalan, panel terbuka mendesak hasil | ADAPT | Pelihara kontrak fokus, ringkas ruang panel dan hasil | Rendah · UX-05, D190 |
| LES-07 | Satu ProductCard dan ProductListing pada kedua daftar | ALREADY SATISFIED | Gunakan kembali bila ada rak terkurasi | Rendah · D, UX-04 |
| LES-08 | Katalog punya 0 foto yang disetujui, semua fallback | USER DECISION REQUIRED | Sahkan pendekatan aset yang terkontrol | Tinggi bagi visual dan waktu · E, G-06 |
| LES-09 | Promosi statis sudah sekunder | ALREADY SATISFIED | Pertahankan prioritas saat menambah materi simulasi | Sedang bila promosi berlebihan · UX-01 |
| LES-10 | Konteks, count, invalid, no-result dan reset berfungsi | ALREADY SATISFIED | Ulangi skenario saat hirarki listing berganti | Rendah · S03/S04/S07–S12 |
| LES-11 | Enam viewport diverifikasi pada render B0 | ADOPT | Terapkan kembali matriks ukuran dan titik nama/harga | Rendah · E |
| LES-12 | Uji keyboard, fokus, status dan kontras lulus dalam smoke | ADOPT | Tambah screen reader, reflow, sentuhan dan uji terarah | Rendah · DS23, D352 |
| LES-13 | Output standar E2E bisa menimpa artefak lokal lama | ADOPT | Isolasi output dan verifikasi hash bukti | Rendah · F dan K |
| LES-14 | `0.0.0` starter dan catatan B0 tersedia | ADAPT | Sahkan kebijakan versi ketika checkpoint B1 dinilai | Rendah · README/CHANGELOG lokal |
| LES-15 | B belum punya hosted QA; main masih starter | DEFER | Ketika diminta, gunakan smoke deployment berdasarkan SHA | Rendah · F |
| LES-16 | Preview Vite lokal menyajikan fallback HTML untuk aset hilang | DEFER | Tentukan rewrite terbatas berdasar rute B dan uji MIME/404 | Rendah · F, localHttp |
| LES-17 | README dan changelog lokal sudah menjelaskan B0, bukti audit belum terhubung | ADAPT | Lampirkan tautan bukti, perubahan scope, status verifikasi, dan versi yang disetujui pada tahap B1 | Rendah · K |
| LES-18 | Harga simulasi benar, provenance frozen, konteks prototipe kurang terlihat | ADAPT | Tambah penjelasan akademik sederhana dan label ilustrasi | Rendah · UX-07, katalog |
| LES-19 | Tidak ada keharusan grid, warna, rak, banner atau route A pada PRD B | NOT APPLICABLE | Abaikan target berupa salinan exact komposisi A | Tinggi bila kemiripan ditetapkan sebagai gate · PRD, A2 |

## H. Kesiapan evaluasi dosen · B-AUD-08

### Tiga kondisi pelaksanaan

| Kondisi | Bukti dan status | Tindak lanjut |
|---|---|---|
| Platform AI konsisten | **PASS untuk one-shot teramati.** A0/B0 sama-sama Codex Desktop, VS Code, CLI 0.171.0-alpha.13, GPT-6.2 Sol high. Kebijakan tool lampiran identik. A1 juga high, A2 xhigh dan revisi CLI 0.171.0-alpha.13.2 | Bekukan konfigurasi B1 yang feasible dan laporkan perbedaan model, reasoning effort, plugin, browser dan versi skill ketika membandingkan tahap lanjutan |
| Pencatatan perubahan detail | **PARTIAL.** Lampiran, model, durasi sesi dan laporan ada untuk A0/B0. Commit dan laporan A1/A2, versi dan QA memberi jejak checkpoint. Arsip penuh seluruh siklus, waktu persiapan manusia dan sign-off belum lengkap | Gunakan log per prompt dan interval kerja. Jejak setiap perubahan persyaratan B1 mengacu ke G-ID, versi instruksi dan hasil uji |
| Kontrol versi GitHub | **PASS untuk identitas dan baseline.** B0 terpisah dari starter di branch development. Kedua head remote cocok lokal. README/CHANGELOG lokal mencatat B0, dengan perubahan dokumentasi di worktree dan belum diterbitkan pada B0 remote | Pemilik menyetujui versi, commit dan publikasi. Tautkan bukti ke SHA. Evaluasi milestone dapat memakai SHA sebelum rilis |

### Enam parameter utama

| Metrik | Definisi operasional | Bukti dan nilai B0 | Bukti yang belum tersedia / cara ukur B1 |
|---|---|---|---|
| Feature Completeness | FR bersama fully met ÷ semua FR berlaku. Laporkan coverage dan distribusi | **5/5 = 100%**, 5 penuh, 0 sebagian, 0 tidak terpenuhi, 0 belum diverifikasi, coverage 5/5. FR-005/P1 tetap wajib | Ulangi seluruh FR memakai dataset, scenario ID dan oracle sama. Lapor kepatuhan B secara terpisah |
| UX Conformity | Rating ahli 0–4 per UXR. 0 absen/tidak dapat dipakai, 1 masalah besar, 2 berfungsi dengan batas material, 3 memadai, 4 kuat dan konsisten | **UXR-01 4** dua akses jelas. **02 4** discovery utama. **03 3** relasi jelas, pindah cabang via Home. **04 4** fungsi kelompok jelas. **05 3** feedback andal, hasil awal lambat terlihat. **06 4** shared UI. **07 3** semua langkah dapat dijangkau, nama/harga Search di bawah lipatan. **25/28** pada rubrik audit | Penilaian ahli awal. Gunakan penilai, skenario dan ambang yang sama pada A/B. Pengujian pengguna memakai indikator PRD §3, bantuan dan waktu tugas dicatat |
| Design Consistency | 0–4 per dimensi bersama dan tinjauan DESIGN-SYSTEM B tersendiri | **Warna 4**, arang/kuning dan status konsisten. **Tipografi 4**, skala dan numerik seragam. **Spacing 3**, konsisten, padatkan blok awal Search. **Komponen 4**, bersama. **Hierarki 3**, Home jelas, informasi awal Search lemah. **State 4**, fokus/invalid/empty konsisten. **Responsive 3**, reflow sampel baik, pembandingan mobile perlu gulir. **25/28**, bukti E. Kepatuhan desain B sebagian pada detail preskriptif/definisi §C | Ulangi observasi dengan rubric dan definisi geometri sama. Pertahankan skor kepatuhan token lokal B di luar rubric A |
| Testing Success | S01–S12 × dua viewport, lulus ÷ seluruh skenario berlaku. AC, unit dan E2E dilaporkan sendiri | **24/24 instance skenario bersama** lulus berdasarkan D64–D352 dan browser audit. 0 gagal/blocked/tidak dieksekusi, coverage 24/24. AC 13/13, Vitest 33/33 dan E2E 21/21 adalah denominator lain. 24 pemeriksaan harness tambahan mencakup beberapa skenario yang digabung dan beberapa smoke tambahan | Pakai skenario dan viewport identik pada A0/A2/B1. Catat tipe bukti, semantik hasil, kondisi perangkat, dan browser. Pengujian hosted punya gate sendiri |
| Revision Count | Jumlah siklus korektif/refinement yang diminta pengguna setelah implementasi awal | **0 koreksi pengguna teramati dalam sesi B0.** A0 juga 0 pada sesi teramati. A1 dan A2 adalah dua permintaan refinement pasca-A0 yang terlacak pada sesi tersendiri. Total lintas seluruh proses A/B **NOT AVAILABLE** | Catat ID/tanggal prompt, pemicu, scope dan hasil. Klarifikasi, audit, administrasi Git, test rerun, perbaikan autonom dan commit jangan dihitung sebagai prompt korektif. Simpan lognya jika relevan |
| Development Time | Pisahkan persiapan manusia, durasi sesi/agen, tunggu, coding, QA, aset, dokumentasi dan deploy | Durasi event start→complete **B0 18 menit 10,552 detik**, **A0 32 menit 55,773 detik**. A1 **29 menit 39,370 detik**, A2 **27 menit 10,908 detik** pada sesi yang tersedia. Tidak ada dasar untuk total waktu manusia/aktif, deploy publik atau perbandingan kausal | Rekam waktu dalam ISO UTC+offset, interval non-overlap, prompt accepted, build+QA selesai, acceptance dan publikasi terpisah. Untuk kerja paralel, gabungkan rentang waktu saat menghitung elapsed. Lampirkan biaya/waktu aset |

[Keterlacakan FR/UXR/NFR/AC](01-Matriks-Keterlacakan.md) · [Metadata event](evidence/integrity/history-extract.json).

### Batas penelitian dan checkpoint

| Risiko atau batas | Implikasi dan kontrol |
|---|---|
| Label perlakuan lebih luas dari bukti | Studi one-shot dapat membandingkan PRD saja terhadap PRD + spesifikasi terperinci pada kebijakan skill umum sama. Pemakaian paket UX eksklusif perlu bukti identity/activation sebelum dipakai sebagai variabel. Penetapan skill baru dicatat sebagai B1 |
| Overlap tool dan perubahan platform | Usaha reasoning berubah pada A2. A0 dan B0 juga melaporkan perbedaan jalur browser, fixture vs HTTP. Bandingkan hasil dengan protokol evaluator yang seragam |
| Urutan pengerjaan dan transfer pembelajaran | A0 berlangsung sebelum B0. A1/A2 dan release A sudah terjadi sebelum audit lanjutan B. Pengalaman tentang prompt, QA, visual dan deployment dapat memengaruhi efisiensi B1. Jangan atribusikan pengaruh tersebut hanya pada skill |
| Cakupan sejarah | A0/B0 masing-masing melaporkan `git status` sekali pada sesi historis sebelum larangan lampiran dibaca. Bacaan tersebut tidak mengubah repo. Handover ini mengizinkan Git baca-saja. Log yang dapat diakses belum menjamin arsip proses lengkap |
| Perubahan aset dan guidance | Samakan paket yang disetujui atau catat beda mutu/sumber sebagai kovariat. Jangan mengubah baseline historis dan dokumentasikan setiap revisi B1 |
| Rubrik dan manusia | Rating ahli serta geometri bisa direplikasi. Laporan kuesioner PRD mengamati situs eksisting. Task completion, waktu dan kepuasan pengguna prototipe tetap NOT EXECUTED |

| Pembandingan | Bukti siap | Status |
|---|---|---|
| A0 vs B0 | Commit, input, log one-shot, screenshot asli/historis dan bukti audit B0 | Dapat dibandingkan secara deskriptif. Rerun rubric dan skenario terseragam diperlukan untuk skor simetris |
| A2 vs B1 | A2 report/artefak, protokol yang diusulkan | B1 NOT YET AVAILABLE |
| Proses penuh A vs B | Checkpoint dan beberapa prompt/timestamp terukur | NOT AVAILABLE untuk total. Catat B1 per kategori kerja |
| A0 vs A2 | Galeri, laporan dan commit historis | Dapat dikaji deskriptif. Kontrol definisi ukuran, browser dan aset |
| B0 vs B1 | Matriks, screenshot, DOM dan snapshot B0 | B1 NOT YET AVAILABLE |

## I. Matriks gap storefront dan prioritas

Tingkat severity mencerminkan dampak pada tugas atau kualitas bukti. P0 berarti keputusan atau prasyarat B1. P1 masuk B1, P2 proporsional, P3 opsional/ditunda. Audit ini tidak menemukan blocker kritis yang menghentikan tiga flow atau merusak integritas PRD/dataset.

| ID | Sumber | Keadaan B0 dan dampak | Target / tindakan | Jenis | Severity | Prioritas | Bukti dan implikasi |
|---|---|---|---|---|---|---|---|
| G-01 | Handoff §10.7 dan label treatment | Lima dokumen terbukti dibaca. Skill UX eksklusif tidak teridentifikasi | Sahkan variabel, istilah dan metode pemuatan, lampirkan skill/version bila ada | Evidence/experimental | Tinggi | P0 | Lampiran identik, log A0/B0. Berpengaruh langsung pada atribusi |
| G-02 | Lima dokumen v0.3 | Cukup operasional untuk B0, tidak menentukan pola storefront/density/aset baru | Setujui addendum terarah dan aturan review. Tetapkan acuan rute, state, fokus, aset dan gate desain | Specification | Tinggi | P0 | DOC-01–05/X-02–07, perubahan pasca-B0 |
| G-03 | UX-02/05, UXR-05/07 | Nama/harga di luar area awal di Search mobile. Panel invalid menaikkan jarak ke hasil | Padatkan Search dan varian kartu, pertahankan status, chip, edit/reset dan fokus. Tetapkan target render sebelum B1 | Storefront maturity | Tinggi | P1 | Data render E, bukan kegagalan F-03. Ukur dengan skenario seragam |
| G-04 | UXR-03, UX-SPEC §§3–4 | H1 jelas. Pindah cabang via Home dan Search tidak tersedia langsung di kategori | Pilih akses ringkas Search dan induk/saudara, ukur pengurangan langkah dan dampak header | Storefront maturity | Sedang | P1 | CategoryNav/HomePage, UX-03. Jika diadopsi, revisi spesifikasi history/IA |
| G-05 | FR-004, UX-SPEC §4 | Search/kategori utama. Beranda minim identitas dan informasi eksplorasi | Perkuat hierarki kategori, konteks dan konten pendukung, pertahankan promosi sekunder | Storefront maturity | Sedang | P1 | Home screenshot, UX-01. Arah desain diturunkan dari B |
| G-06 | DESIGN-SYSTEM §5, provenance | 100 fallback; ruang media generik dominan, keterangan akademik minim | Kebijakan C atau fallback kompak. Catat izin/aset, label ilustrasi dan informasi simulasi, pertahankan 100 ID | Asset/storefront | Tinggi | P0 keputusan aset, P1 desain | Inventaris E. Aset memengaruhi kualitas, revisi dan waktu |
| G-07 | AC-12/13 dan aturan fokus | Smoke Chrome lulus. Screen reader, perangkat fisik dan browser lain belum tersedia dalam bukti | Tambah QA terarah terhadap kontrak yang sama dan catat coverage. Jaga kontras, target dan status | Evidence/technical | Sedang | P1 | DS23, D352, F. Keterbatasan berlaku simetris pada A |
| G-08 | AGENTS §4/§6, katalog | Validasi katalog saat evaluasi modul. Build bisa selesai sebelum kode validasi dijalankan | Gunakan assertion integritas dan smoke startup kandidat. Uji kasus konfigurasi/data invalid serta dukungan browser sasaran | Technical | Sedang | P2 | createCatalog, build, V28. Tidak perlu migrasi arsitektur |
| G-09 | Praktik rilis/QA | Output baru berpotensi menimpa `test-results`; versi masih metadata starter, changelog lokal | Isolasi artefak dan tetapkan catatan rilis, versi dan jejak revisi sesuai keputusan pemilik | Technical/evidence | Sedang | P1 | playwright.config.ts, README/CHANGELOG, snapshot K |
| G-10 | Prakondisi hosting | Preview lokal fallback 200 HTML untuk aset hilang; hosted belum dinilai | Tahap hosting terpisah. Uji rewrite terbatas, asset 404, MIME, noindex, SHA dan akses | Technical | Sedang | P3 | F, localHttp. Memisahkan variabel deployment |
| G-11 | UX-SPEC §4 dan PRD §5 | Tidak ada rak kurasi, promo dinamis atau footer lengkap | Uji rak kecil berbasis tugas bila memberi nilai. Informasi pendukung sederhana cukup jika tidak dibutuhkan | Optional enhancement | Rendah | P2 | UX-01; publikasi, konten dan gambar bergantung keputusan |
| G-12 | PRD §§4–6 | Filter, katalog, konteks dan recovery bekerja | Satisfied. Pertahankan katalog, URL dengan kompatibilitas dan perilaku pada dua konteks | Shared requirement | Informasional | Satisfied | FR-001–005, D dan trace |
| G-13 | PRD §5 | Cart, akun, pembayaran, sorting baru, stok dan backend di luar scope | Pertahankan batas | Scope expansion | Informasional | P3 di luar B1 | PRD. Mengubah denominator dan tujuan penelitian |

## J. Strategi satu milestone B1 · B-AUD-09

**Arah desain usulan.** Storefront discovery berbahasa Indonesia dengan karakter arang/kuning B, jalur Search dan kategori yang dapat langsung dipahami, serta listing yang menampilkan nama, harga simulasi dan status filter lebih cepat. Jadikan kategori berbasis registry, harga dan informasi produk sebagai materi utama. Letakkan materi simulasi dan informasi toko setelah discovery. Reuse ProductListing dan ProductCard, dengan varian yang merespons ruang. Pertahankan query, ranking, URL/history, validasi dan fallback yang sudah bekerja.

| Keputusan desain | Opsi dan trade-off |
|---|---|
| Search lintas konteks | Form ringkas yang konsisten pada ketiga halaman memperpendek pindah jalur dan bisa mengurangi panel ulang. Form lokal dengan shortcut dari kategori menjaga header lebih sederhana tetapi menambah langkah. Uji opsi bersama yang ringkas terlebih dahulu pada 360/390 dengan label dan Enter tetap jelas |
| Orientasi kategori | Breadcrumb induk dan tautan saudara kontekstual memperpendek perpindahan. Nav taksonomi penuh membuka lebih banyak pilihan namun menambah densitas. Pilih breadcrumb dengan saudara terbatas sesuai registry |
| Kartu/filter mobile | Kartu kompak dengan thumbnail kecil dan metadata terbaca mengurangi jarak gulir. Slot 4:3 besar kuat untuk visual, tetapi ukuran saat ini menyembunyikan nama/harga di layar awal. Pertahankan inline filter sebagai baseline, ukur kompak sebelum mempertimbangkan overlay dan focus trap |
| Konten dan aset | Pilih visual produk terkontrol bila izin tersedia, dengan presentasi B independen. Kurasi dan promo sekunder opsional. Pertahankan identitas toko dan label prototipe serta simulasi, tanpa klaim stok atau promo live |

| Paket | Sasaran, sumber dan gap | Keluaran, QA dan dependensi | Implikasi |
|---|---|---|---|
| B1-0 | Konfirmasi scope, perlakuan, baseline dan input dari PRD/AGENTS · G-01/G-02/G-06 | Validasi SHA, oracle, skor, definisi revision count/time dan keputusan aset. Dependensi persetujuan pemilik. Simpan instruksi B1 dan kontrol rubrik sebelum desain | Menetapkan kondisi pasca-B0 yang dapat direplikasi |
| B1-1 | Arah UX/visual berbasis UX-SPEC, DESIGN-SYSTEM, INTERACTION dan audit · G-02/G-03/G-04 | Addendum yang disetujui, opsi layout dengan path dan kontrak fokus, ukuran dua viewport, AC-01/04/05/10/12/13. QA skenario tanpa menambah flow | Jejak revisi guidance dan waktu persiapan |
| B1-2 | Aset visual/data dan konten sesuai PRD §5, DESIGN-SYSTEM §5 · G-05/G-06 | Manifest asset, pemetaan ID, ukuran, hash, label dan fallback, sumber/izin. Bergantung keputusan aset. Uji tidak hotlink, decode, kegagalan file, dan layout stabil. AC-10/13 | Waktu aset dan perbedaan antarperlakuan dicatat |
| B1-3 | Home/shell/navigasi · G-04/G-05 | Komponen beranda, akses Search/kategori, heading, disclosure dan blok sekunder. Isi yang telah disetujui. Uji AC-01/04/05/11/13, terutama dua entry path | IA B independen, baseline tiga template |
| B1-4 | Listing dan kartu, Search ulang, kategori dan filter · G-03/G-04/G-06 | Listing kompak, kartu bersama, status/price dan navigasi konteks. Uji AC-02/03/06–11 dan oracle/URL B. Bergantung desain dan aset | Perubahan presentasi dicatat, kontrak data dan ranking dijaga |
| B1-5 | Responsif, a11y dan recovery · G-03/G-07 | Enam viewport, fokus pada dialog/disclosure yang disetujui, target 44 px B, kontras, keyboard, screen reader representatif dan motion. Uji AC-08/09/12/13 serta history | Gunakan protokol yang bisa diterapkan pada A |
| B1-6 | Gate teknis, fungsional dan visual · G-07/G-08/G-09 | Build, lint, typecheck, unit, E2E, browser nyata bila tersedia, matriks bersama, visual dan integritas. Isolasi output. Bergantung implementasi paket 3–5 | Pisahkan hasil fresh, historical, blocked dan unverified |
| B1-7 | Handoff penelitian dan dokumentasi · G-09 | Tautan bukti, catatan perubahan dan waktu/revisi, perbarui README/CHANGELOG setelah izin, ajukan checkpoint versi dan sign-off. Penetapan Git/host oleh pemilik | Milestone internal terpisah dari release dan publikasi |

### Gate usulan untuk menyatakan B1 selesai

1. PRD tetap identik, checksum paket Frozen tetap cocok, dan SHA/bukti B0 dapat diakses.
2. FR-001–005 dan AC-01–13 lulus di dua ukuran evaluasi. Kontrak B yang berlaku tercantum dan lulus dengan oracle 51 langsung + 6 terkait selama spesifikasinya tetap. Jejak kategori, filter, riwayat dan recovery terpelihara.
3. Nama dan harga pertama dapat dilihat utuh pada Search `laptop` di layar awal 390 × 844 dan 1440 × 900 sebagai **target B1 usulan**, dengan kontrol inti tetap terjangkau. Tinjau enam ukuran, scroll, wrap dan layout filter kompak. Kriteria dinilai sebelum interaksi tanpa menyamakan komposisi A.
4. QA keyboard, fokus, kontras, respon invalid dan screen reader representatif direkam. Setiap kondisi yang belum dapat diuji diberi status dan dampak pada sign-off.
5. Build/lint/typecheck/unit/E2E dan pemeriksaan browser lulus. Paket visual yang disetujui memiliki inventaris/provenance/checksum, foto nyata hanya bila layak dan izin tersedia. Pernyataan simulasi konsisten.
6. Revisi prompt, keputusan, durasi dengan kategori, keterbatasan, changelog internal dan bukti semuanya tertaut. Pemilik meninjau hasil dan menyetujui penerimaan. Hosting atau publikasi memiliki otorisasi dan bukti terpisah.

**Keputusan yang perlu disahkan.** Gunakan nama perlakuan sesuai bukti B0 atau lampirkan skill yang benar-benar ditetapkan sebagai tambahan. Sahkan addendum dokumen beserta arahan Search/kategori dan target visual. Pilih model kontrol aset dan materi yang eligible. Pengerjaan B1, perubahan dokumen, rilis dan deployment mengikuti persetujuan terpisah. B1 bisa langsung menargetkan storefront melalui paket internal ini setelah keputusan ditetapkan.


## K. Integritas akhir dan kepatuhan scope

| Pemeriksaan | Hasil |
|---|---|
| Keadaan Git | Awal/akhir sama pada B0 `17a81d23…`, cabang `development`, ref lokal/tracking, worktree dan index. Tidak ada staged changes. Index mtime tetap 22 November 2026 pukul 20.22.40 WIB. |
| Hash | **93/93 berkas sama**. Termasuk 50 file tracked, `CHANGELOG.md` untracked, 37 artefak historis `test-results/` dan lima berkas `dist/`. README lokal tetap pada hash awal. |
| Batas proyek | **0 berkas proyek ditulis.** PRD, dataset, spesifikasi, paket, kode, tes, bukti lama dan metadata versi terpelihara. Audit tidak mengubah catatan Obsidian. |
| Operasi eksternal | Git dan API GitHub digunakan baca-saja. Tidak ada perubahan cabang/ref/index, PR, deployment, paket baru, instalasi tooling atau biaya layanan. A diakses melalui artefak, Git baca-saja dan metadata remote. |
| Cleanup | Browser ditutup, server Vite preview dihentikan, loopback port audit 4209 menolak koneksi, 0 proses Node/Chrome milik audit terdeteksi. Salinan `scratch/` dihapus. |
| Rentang audit | Snapshot awal 28 November 2026 12.50.56 WIB dan akhir 13.33.49 WIB, rentang tercatat **42 menit 53,829 detik** termasuk inspeksi, QA, penulisan dan tunggu di antara snapshot. Waktu membuka catatan sebelum snapshot dan pengemasan setelahnya berada di luar rentang ini. Persiapan B1 belum dimulai. |
| Deviasi dan batas | Probe penutupan pertama terkendala quoting CLI, lalu dikonfirmasi lewat TCP loopback PowerShell. Output diagnostik browser dan perbaikan metode dicatat di §F. Riwayat hosted, peserta, perangkat fisik, skill B eksklusif dan total ukuran proses historis masih terbatas sebagaimana §C, §F dan §H. |

[Snapshot awal](evidence/integrity/before.json) · [Snapshot akhir](evidence/integrity/after.json) · [Hasil final](evidence/integrity/result.json).

## L. Ringkasan keputusan

| Pertanyaan | Jawaban |
|---|---|
| Seberapa lengkap aplikasi B0? | 5/5 FR dan 13/13 AC bersama terverifikasi dalam audit lokal. Status produk adalah prototipe katalog fungsional. |
| Apa aspek terkuat? | Dua jalur beranda jelas, katalog beku konsisten, relevansi dibedakan, filter dan pemulihan berjalan, dan kedua listing memakai komponen bersama. |
| Apa kelemahan terpenting? | Nama/harga awal Search tidak terlihat pada smartphone 390 × 844. Pindah cabang membutuhkan Home. Semua kartu mengandalkan fallback generik besar. |
| Apakah lima dokumen cukup? | Dokumen memberi dasar operasional B0. B1 membutuhkan addendum terarah untuk aktivasi, IA, densitas, aset, fokus dan gate. |
| Apakah UX Skill operasional dan terlacak? | Lima dokumen dan panduan UX umum terlacak pada B0. Identitas, versi dan aktivasi satu skill eksternal eksklusif B0 belum terverifikasi. |
| Pelajaran A apa yang relevan? | Bekukan baseline, ukur informasi produk di layar awal, jaga perilaku filter mobile, pisahkan bukti pengujian dan verifikasi hosted per SHA ketika dibutuhkan. |
| Strategi aset apa yang disarankan? | Produk dengan ilustrasi bertipe dan terkontrol, presentasi B independen. Jika izin/kelayakan belum disepakati, gunakan fallback kompak. |
| Bisakah B langsung ke storefront? | Ya, satu milestone B1 dengan paket internal setelah keputusan eksperimen, spesifikasi dan aset disahkan. |
| Keputusan apa yang diperlukan? | Nama/definisi perlakuan, persetujuan addendum, strategi aset, dan izin implementasi B1. |
| Apakah berkas aplikasi/dokumen berubah? | Tidak. Seluruh 93 hash cocok dan tidak ada perubahan Git atau infrastruktur akibat audit. |
