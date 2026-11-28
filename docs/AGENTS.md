# AGENTS — KlikGalaxy Experiment B

**Versi** 0.4 · **Status** B1 Revised Draft — Pending Review · **Tanggal** 28 November 2026\
**Acuan** [PRD.md](PRD.md) v1.2, KlikGalaxy — Homepage Product Discovery UX Redesign\
**Tujuan** Memberikan instruksi implementasi dan verifikasi kepada AI Coding Agent untuk kondisi B.

## 1. Project Context & Mandatory Docs

Implementasikan prototipe web frontend interaktif Product Discovery saat pekerjaan implementasi dimulai. Sasaran utama ialah pengguna dapat memilih Search atau kategori dari Homepage, mengenali konteks hasil dan mempersempit alternatif. Tiga halaman yang sah: **Homepage**, **Search Results**, **Category Product Listing**. Tiga alur yang wajib: **F-01 Direct Product Search**, **F-02 Category Exploration**, **F-03 Product Filtering**. FR-001–004 diprioritaskan P0. FR-005/F-03 tetap bagian deliverable dengan urutan P1.

### Perlakuan eksperimen dan pemuatan dokumen

Nama kondisi dosen adalah **Experiment A — PRD Only** dan **Experiment B — PRD + UX Skill**. Secara operasional, A menggunakan PRD bersama tanpa lima dokumen khusus B. B menggunakan PRD yang sama dan lima dokumen terstruktur berikut sebagai panduan aktif. Panduan UX umum tersedia atau digunakan pada kedua kondisi. Audit B0 belum menetapkan identitas dan aktivasi paket skill eksternal eksklusif B. Jika paket eksklusif dipilih dan diotorisasi untuk B1, catat sebagai intervensi pasca-B0.

1. Dari root, verifikasi checkout `NaovalOcta/KlikGalaxy-Experiment-B`, branch, HEAD dan status worktree. Identifikasi B0 one-shot pada `17a81d23cddfeddff663426c397f18abf1f6a408` dan simpan rujukan bukti.
2. Baca lengkap [PRD.md](PRD.md) v1.2 yang dibekukan.
3. Baca lengkap `docs/AGENTS.md` ini secara eksplisit. Lokasinya di `docs/` tidak membuktikan bahwa agent dari root memuatnya otomatis.
4. Baca lengkap [UX-SPEC.md](UX-SPEC.md), [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md), [INTERACTION.md](INTERACTION.md) dan [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md), berurutan. Gunakan masing-masing untuk IA/alur, desain/komponen, perilaku/state, dan verifikasi.
5. Baca lengkap instruksi implementasi B1 yang disetujui. Catat path, versi/status, revisi sumber dan bukti pembacaan. Rekam skill yang tersedia dan benar-benar dipanggil, nama/versi bila diketahui, cara aktivasi, dan kontribusinya pada keputusan atau verifikasi.
6. Periksa konflik dan bagian yang belum dapat diverifikasi sebelum mengedit aplikasi. Laporkan konflik material pada pemilik. Versi 0.3 adalah input B0. Revisi 0.4 adalah input baru untuk B1, masih menunggu review dan otorisasi implementasi.

PRD berwenang atas kebutuhan produk, fitur wajib dan batas scope. Jika dua dokumen mendeskripsikan detail yang berbeda, ikuti PRD terlebih dahulu dan pakai spesifikasi domain yang relevan. Catat konflik dan perbaiki turunan B dengan mengacu pada sumber, tanpa mengedit baseline. Eskalasikan keputusan yang mengubah scope atau baseline kepada pemilik proyek. Keputusan operasional lokal yang tidak memengaruhi scope dapat dibuat sesuai konteks repositori dan dilaporkan.

Scope mencakup tiga template dan snapshot produk lokal dari KlikGalaxy, dengan harga berlabel simulasi. Cakupan eksklusif produk tetap sebagaimana PRD §5. Fitur pembelian, checkout/pembayaran, akun, backend/API/database produksi, inventaris, Shopping Cart, checkout, wishlist, full Product Detail Page, sorting baru, rekomendasi, dan aplikasi mobile terpisah berada di luar implementasi.

## 2. Core Development Principles

- Mulai dari jalur pengguna dan acceptance criteria. Implementasikan P0, lanjutkan seluruh P1, lalu stabilkan desktop dan smartphone. Setiap perubahan bisa ditelusuri ke requirement dan kasus QA.
- Utamakan alur discovery yang dapat dilalui penuh. Gunakan komponen semantik native dan presentasi yang diturunkan dari state yang sama. Mulai desain desktop dan uji layout kecil selama pengerjaan.
- Gunakan komponen bersama untuk pola list yang setara. Reuse logika pure untuk search, scope kategori, filter dan format harga. Jangan menggandakan fungsi hasil di komponen halaman.
- Buat katalog konsisten dan deterministik. Semua produk memiliki ID, kategori, merek, nama dan harga tetap untuk sesi uji. Harga diberi label simulasi. Gunakan catatan observasi live bertanggal di UX-SPEC §1 sebagai referensi visual/UX.
- Pisahkan perubahan state, akses data, dan presentasi agar kasus validasi dapat diuji pemicu per pemicu. Gunakan pengujian yang fokus pada user-visible behavior, aksesibilitas, dan regresi pada jalur utama.

### Checkpoint B1

Lanjutkan B0 langsung ke satu milestone fungsional B1 Storefront (D-06). Urutkan pekerjaan dari verifikasi baseline dan input, arah UX/visual B, persiapan aset yang layak, implementasi storefront, regresi fungsional, penyempurnaan responsif dan aksesibilitas, QA teknis/visual, pencatatan bukti, lalu review pemilik. Paket kerja internal dapat digabung dan diulang sesuai kebutuhan. Jumlah paket tidak menambah versi aplikasi, putaran revisi pengguna, atau gate persetujuan. Agen menetapkan keputusan teknis/desain rutin dan mencatat keputusan signifikan beserta alasannya. Perubahan scope dan penggunaan aset eksternal yang belum berizin memerlukan keputusan pemilik. Implementasi B tetap independen dari kode dan komposisi A.

## 3. Feature Implementation Rules

### Stack dan isolasi kondisi

Gunakan **React + Vite + TypeScript**, Tailwind CSS, React Router, Lucide React, Vitest dan Playwright. Katalog statis JSON dan pemrosesan TypeScript berjalan di client. Laravel, MySQL, Supabase, API tambahan dan backend berada di luar implementasi. Versi dependensi yang dikunci, build/test, browser, viewport dan rubrik utama dicatat bersama untuk kedua kondisi.

Gunakan katalog bersama yang sama berdasarkan `shared-data/dataset-manifest.json` dan SHA-256. Pada one-shot, A dan B menerima PRD dan paket frozen yang identik serta starter/lingkungan setara, dengan lima dokumen tambahan khusus B. Pada tahap lanjutan, catat paket visual yang digunakan tiap kondisi, termasuk reuse yang diizinkan dan potensi pengaruhnya pada mutu serta waktu. Pisahkan build dan konteks browser pengujian, serta simpan rubrik evaluator di saluran evaluator. Snapshot **1.0.0 Frozen** memuat 100 produk terverifikasi. Bekukan paket dengan checksum identik untuk A dan B sepanjang evaluasi. Konfirmasi starter, browser, viewport dan rubrik bersama sebelum memulai evaluasi. Ambil paket bersama dari pemilik proyek. Coding Agent memakai data yang diberikan, tanpa membuat, melengkapi secara fiktif, atau mengambil katalog sendiri saat runtime.

### Aturan per fitur

| Area | Aturan implementasi | Referensi |
| --- | --- | --- |
| Homepage | Pertahankan identitas, H1 dan kedua jalur utama yang independen. Tempatkan promosi dan informasi toko sebagai konten sekunder. Materi tambahan seperti rak kurasi bersifat opsional sesuai UX-SPEC §§4–5. | UX-SPEC §§3–4, AC-01/04/05 |
| Search | Satu handler submit · trim dan validasi whitespace. Terapkan normalisasi/ranking INTERACTION §3, termasuk 51 hasil langsung diikuti 6 hasil terkait berlabel untuk alias laptop/notebook pada snapshot Frozen. Search dapat dipakai dari ketiga halaman pada B1. Jika hasil kueri kosong, pertahankan konteks dan tombol “Ubah kata kunci”. | INT-02–05, AC-02/03 |
| Kategori | Resolusi parent dan child ID dari registry. Cek child benar-benar berada di bawah parent. Daftar induk lewat ID parent dan child lewat pasangan parent/child. Menu berasal dari registry, termasuk navigasi induk/saudara langsung dari konteks kategori dan pemulihan kategori kosong. Jangan membuat route baru untuk tiap varian UI. | INT-06, AC-04 |
| Listing | Gunakan template bersama dan konteks eksplisit Search/kategori. ProductCard berisi nama sumber, model jika ada, atribut yang tersedia, aset lokal yang memenuhi kebijakan berkelas atau fallback, serta PriceDisplay berlabel. Render daftar dari scope dan filter, tanpa mutasi katalog. | DESIGN-SYSTEM §5, AC-10 |
| Filter | Draft dan applied berbeda. Validasi, lalu commit atomik dengan AND dan batas inklusif. Satu `brand_id` dari base. Chip selalu merefleksikan applied. Lepas/filter reset menyelaraskan draft dan hasil. Invalid tidak mengubah hasil valid terakhir. | INT-07–10, AC-06–09 |
| URL & kembali | Context dan applied berada pada URL. Pencarian/kategori baru memakai push, apply/reset memakai replace. “Kembali ke Beranda” eksplisit menuju Homepage awal · POP memulihkan entri aktual, dengan fallback H1. | INTERACTION §2, AC-11 |
| Empty dan feedback | Bedakan pencarian tanpa kecocokan, kategori terdaftar tanpa produk, daftar kosong karena filter, invalid form dan fallback URL. Gunakan FormError/EmptyState/status jumlah, tanpa toast global. | UX-SPEC §6, INT-03/04/08–10/13 |
| Storage | React memory untuk draft, disclosure dan snapshot UI riwayat. URL untuk kueri/filter terapan. Versi ini tidak mengakses localStorage/sessionStorage. | INTERACTION §2, TC-11-B |
| Responsive | Default desktop sidebar dan smartphone disclosure inline dengan chip tetap terlihat. B1 menjaga kontrak state/fokus dan gate nama/harga awal pada dua ukuran sesuai ACCEPTANCE-CRITERIA §3. Gunakan layout dan fokus sesuai DESIGN-SYSTEM/INTERACTION. | AC-12/13 |

Untuk D-03 gunakan kebijakan kelayakan dan provenance [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) §5. Pertimbangkan reuse hanya untuk aset produk yang memenuhi syarat. Pakai fallback lokal kompak bila aset layak belum tersedia. Persetujuan materi produk tidak mencakup kode, komposisi atau karya promosi dari A. Pertahankan data produk dan provenance sumber dalam paket Frozen.

## 4. Component Architecture Standards

Pakai struktur ini sebagai rujukan tanggung jawab. Adaptasikan nama direktori bila codebase sudah menerapkan organisasi yang setara.

| Lokasi | Tanggung jawab |
| --- | --- |
| `src/app/` | Router, AppShell, Header, mekanisme fokus pada navigasi dan snapshot riwayat. |
| `src/pages/` | `HomePage`, `SearchResultsPage`, `CategoryProductListingPage`: komposisi halaman, parsing input rute via fungsi bersama dan pemilihan konteks. |
| `src/features/discovery/components/` | SearchForm, CategoryNav, CategoryGroup, SubcategoryLink, shared ProductListing, ListingContext, ProductCard, PriceDisplay, FilterPanel, ActiveFilters, ResetFiltersButton, EmptyState, BackHomeLink. |
| `src/features/discovery/model/` | Tipe Product, Category, FilterCriteria, FilterDraft, ListingContext dan SearchMatch · fungsi `searchProducts`, `listCategoryProducts`, `filterProducts`, `parsePriceRange` dan URL serialization/parsing. |
| `src/data/` | Loader serta validasi atas katalog/taksonomi bersama. Impor `shared-data/products.json` dan `categories.json`; simpan kontrak tipe dan pemeriksaan build di project. Hindari duplikasi katalog. |
| `src/components/ui/` | Button, FormError dan primitives UI ber-token. Enum/copy bersama ditaruh dekat pemakai dengan satu pemilik. |
| `src/styles/` | Tema Tailwind, semantic tokens, style dasar fokus, motion dan layout yang relevan. |
| `tests/` atau konvensi repo | Test model Vitest, alur Playwright, fixtures untuk reset/reuse, dan bukti QA build yang dapat ditelusuri. |

Gunakan tipe konteks terdiskriminasi untuk membedakan Search dan kategori. Filter model menerima himpunan produk yang sudah dibatasi context. Router memiliki applied state. Form mengelola draft dan error. Tampilkan hasil dan chip dari context dan applied secara derivatif agar keduanya diperbarui bersama. Pakai key ID stabil dan locale formatter Rupiah. Simpan snapshot UI sementara dalam React memory, keyed by router location key. Reload menggunakan URL untuk applied dan default untuk UI transien. Komponen presentasi menerima data dan callback. Mereka tidak membaca atau memodifikasi katalog secara langsung.

### Kontrak katalog dan aset bersama

| File | Pembacaan dan validasi |
| --- | --- |
| `shared-data/products.json` | Array record. Tipe Product memuat ID, sumber, nama, `brand` dan `brand_id`, model/SKU nullable, `product_type_id`, dua ID taksonomi, harga Rupiah bulat, `specifications`, gambar, timestamp, dan status. Spesifikasi berupa map dengan string atau daftar string untuk nilai sumber. Gunakan nilai yang tersedia secara eksplisit. |
| `shared-data/categories.json` | Registry induk/child dengan `id`, `label` dan `order`. Kamus `product_types` menentukan label dan alias. Parent, child, merek, hitungan dan hasil berasal dari data. Alias yang saling bertabrakan dan referensi tak sah gagal validasi input. |
| `shared-data/dataset-manifest.json` dan `data-provenance.csv` | Dipakai QA untuk versi, freeze, distribusi, sumber dan SHA-256. Harga aktif `price_idr` dibedakan dari harga coret sumber. |
| `shared-data/product-images/` | Aset opsional. Gunakan resolver build lokal untuk relative `local_path` yang diketahui. Snapshot 1.0.0 mencatat metadata sumber dan memakai fallback untuk semua produk B0. Jalur foto dari metadata katalog memerlukan `verified: true` dan `usage_status: approved`. B1 dapat memakai pemetaan visual lokal di luar paket Frozen dengan bukti kelayakan setara, mengacu pada DESIGN-SYSTEM §5. URL sumber tetap provenance. |

Impor JSON pada build dan validasi bentuk sebelum render. Cek ID dan URL kanonis unik, pasangan induk–child sah, tipe terdaftar, harga integer positif, dan metadata sumber. Pertahankan nilai null dan lewati atribut opsional. Katalog hasil load bersifat read-only. Dalam fixture QA terisolasi, tambah salinan record valid dan build ulang agar produk otomatis masuk search index dan daftar. Untuk fixture child baru, siapkan registry serta relasi produk bila ada. Jangan mengubah paket Frozen. Parent tanpa child tetap dapat membuka listing induk. Kegagalan validasi tampil jelas di proses build atau QA, tanpa menyisipkan katalog alternatif.

## 5. Code Quality & Responsive Design

- Gunakan TypeScript strict, props eksplisit dan validasi data dari URL pada batas sistem. Hindari `any` dan assertion yang menyembunyikan state invalid. Gunakan PascalCase untuk komponen, camelCase untuk fungsi, dan slug ID stabil untuk kategori serta merek.
- Ikuti semantic tokens, spacing dan breakpoint DESIGN-SYSTEM. Pastikan teks dan input dapat wrap, fokus bebas clipping, dan target sentuh minimal 44 CSS px. Verifikasi alur inti pada 1440 × 900 dan 390 × 844 CSS px, serta matriks enam viewport B1 menurut ACCEPTANCE-CRITERIA §5. Hindari desktop/mobile page terpisah.
- Gunakan heading, label, live status, fokus terlihat dan native keyboard. Periksa keadaan fokus setelah push, filter apply, invalid, reset dan history POP. Hormati reduced motion.
- Pastikan semua kontrol aksi memiliki hasil yang dapat diamati. Kartu dan konten sekunder berperan sesuai spesifikasi. Jika aset tidak tersedia, gunakan wordmark teks dan fallback gambar yang sudah ditentukan. Tampilkan hanya harga aktif snapshot berlabel “Harga simulasi”. Pertahankan nama, model dan spesifikasi sumber. Jangan mengklaim stok aktual. Tangani URL/form invalid tetap dalam template yang ada.
- Utamakan dependensi stack yang disetujui serta pakai perintah proyek yang tersedia. Hindari dependensi tambahan untuk fungsi filter dan pencarian yang deterministik. Perubahan requirement memerlukan review pemilik dan tidak boleh dicampur ke perubahan kode.
- Hindari logging atas data pengguna. Reproduksi QA menggunakan snapshot nyata dan kueri yang tercatat pada ACCEPTANCE-CRITERIA. Sesuaikan nama/style implementasi dengan konvensi repo tanpa mengubah kontrak yang terlihat pengguna.

## 6. Testing & Scope Control Report

1. Verifikasi konfigurasi dan jalankan perintah build, typecheck/lint yang tersedia, lalu pengujian relevan pada lingkungan yang disepakati. Catat perintah, versi/browser, viewport, katalog dan commit/versi prototipe.
2. Gunakan Vitest untuk normalisasi, ranking, pencarian ulang, cakupan kategori, validasi harga inklusif, filter AND dan pemulihan state. Gunakan Playwright untuk kasus F-01/F-02/F-03, navigasi kembali, layout, empty state dan keyboard. Lakukan review visual, label/kontras/target sentuh dan hasil render dalam browser.
3. Petakan FR-001–005, UXR-01–07, NFR-001–003 dan AC-01–13 ke hasil uji. Ulangi filter dan pemulihan pada kedua daftar di kedua ukuran. Laporkan masalah secara terpisah dari penilaian usability pengguna.
4. Verifikasi provenance, harga aktif, integritas kategori, status foto, fallback, ekstensibilitas JSON dan kontrak storage. Laporkan versi/checksum, deviasi data, gambar dan scope, serta prasyarat foto asli yang masih pending. Lakukan audit scope dan isolasi A/B. Cocokkan PRD identik, daftar tiga halaman dan tiga alur, dataset/lingkungan/rubrik bersama, serta ketiadaan dependensi silang antarkondisi. Simpan bukti baru pada direktori output terisolasi per eksekusi. Lindungi screenshot, log, build dan paket audit historis B0 dari overwrite. Lampirkan SHA sumber, perintah, data, viewport, browser, timestamp, hasil aktual dan tautan artefak. Cocokkan hash PRD, paket Frozen dan bukti B0 serta laporkan diff akhir. Mintakan sign-off menurut ACCEPTANCE-CRITERIA §6.

| ID / area | Pemeriksaan / kasus | Status yang digunakan | Bukti / temuan |
| --- | --- | --- | --- |
| FR, flow, halaman | Checklist fungsi terimplementasi | `Implemented`, `Blocked`, `Not Tested` sesuai kondisi | Perubahan yang relevan dan relasi PRD. |
| AC, unit, browser, visual | Kasus TC dan pemeriksaan manual | `Passed`, `Failed`, `Blocked`, `Not Tested` | Perintah, hasil, screenshot/trace bila tersedia, langkah reproduksi. |
| Review scope dan sign-off | Matriks coverage dan outstanding issues | `Passed`, `Failed`, `Blocked`, `Not Tested` | Catatan keputusan dan persetujuan pemilik. |

Gunakan **Implemented** untuk keberadaan fitur, sedangkan **Passed** untuk verifikasi dengan bukti. Status awal semua tes adalah **Not Run** di dokumen QA, setara **Not Tested** pada laporan implementasi. Revisi spesifikasi ini berstatus **B1 Revised Draft — Pending Review**.

### Pencatatan proses dan evaluasi dosen

Gunakan rubrik dan kondisi uji yang setara untuk pembandingan. Simpan hasil bersama, kepatuhan B, dan gate B1 menurut ACCEPTANCE-CRITERIA §§1/5–6.

| Parameter | Pencatatan |
| --- | --- |
| Feature Completeness | FR bersama yang terpenuhi penuh dibagi seluruh FR berlaku. Catat terpenuhi penuh/sebagian, tidak terpenuhi, belum diverifikasi, atau tidak berlaku, serta cakupan. |
| UX Conformity | Gunakan rubrik ahli UXR-01–07 skala 0–4 dengan skenario dan cara penilaian bersama, meliputi keterlihatan, navigasi, alur, konteks, feedback, pemulihan, dan penggunaan responsif. Hasil peserta mengikuti PRD §3 dan dicatat tersendiri. |
| Design Consistency | Nilai warna, tipografi, spacing, komponen, hierarki, state dan layout responsif dengan rubrik bersama 0–4. Periksa kepatuhan terhadap DESIGN-SYSTEM B dalam catatan terpisah. |
| Testing Success | Jalankan skenario/viewport pembanding setara. Laporkan Passed, Failed, Blocked dan Not Run beserta denominator, coverage dan bukti. Total tes unit/E2E masing-masing dilaporkan menurut suite aktual. |
| Revision Count | Hitung siklus koreksi atau refinement yang diminta pengguna setelah implementasi awal. Simpan ID prompt, tanggal, alasan, scope dan hasil. Pisahkan prompt awal, persiapan, audit, klarifikasi, revisi dokumen, koreksi otonom, rerun dan commit. Revisi spesifikasi 0.4 adalah intervensi pasca-B0. |
| Development Time | Catat awal/akhir bertimestamp dengan zona waktu untuk persiapan manusia, spesifikasi, eksekusi agen, aset, implementasi, testing, dokumentasi, deployment, serta tunggu/interupsi sesuai ketersediaan. Gunakan checkpoint yang sebanding dari penerimaan prompt hingga build dan QA, lalu penerimaan dan publikasi secara terpisah. Gabungkan rentang tumpang tindih saat menghitung elapsed dan laporkan cakupan data waktu. |

Catat platform AI, model, reasoning bila tersedia, skill yang digunakan, versi dokumen, ID prompt, keputusan teknis/visual dan alasannya, aset/izin, waktu dan biaya yang terukur, sumber serta batas bukti. Tandai efek urutan A → B, pelajaran A, perubahan guidance/skill, dan waktu yang dihemat melalui reuse jika terukur. Bedakan A0 vs B0, A2 vs B1, dan proses lengkap. Data sesi AI historis hanya mencakup interval yang tercatat. Atribusi kualitas tidak dapat diisolasi pada satu skill dari pembandingan tahap lanjutan ini.

### Handoff dan otorisasi

Laporan implementasi B1 harus memuat scope/diff, identitas commit, status per kriteria, bukti lokal, keterbatasan, integritas input dan B0, jejak proses, serta keputusan pemilik yang tertunda. Git write, perubahan metadata versi, pembaruan README/CHANGELOG serta publikasi hanya sesuai otorisasi pemilik. Vercel provisioning, konfigurasi hosted, Preview, Production dan PR/merge terkait menunggu tahap deployment tersendiri setelah implementasi serta QA lokal B1 (D-08).
