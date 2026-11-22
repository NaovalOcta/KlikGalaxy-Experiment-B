# AGENTS — KlikGalaxy Experiment B

**Versi** 0.3 · **Status** Draft — Pending Review · **Tanggal** 21 November 2026  
**Acuan** PRD.md v1.2, KlikGalaxy — Homepage Product Discovery UX Redesign  
**Tujuan** Memberikan instruksi implementasi dan verifikasi kepada AI Coding Agent untuk kondisi B.

## 1. Project Context & Mandatory Docs

Implementasikan prototipe web frontend interaktif Product Discovery saat pekerjaan implementasi dimulai. Sasaran utama ialah pengguna dapat memilih Search atau kategori dari Homepage, mengenali konteks hasil dan mempersempit alternatif. Tiga halaman yang sah: **Homepage**, **Search Results**, **Category Product Listing**. Tiga alur yang wajib: **F-01 Direct Product Search**, **F-02 Category Exploration**, **F-03 Product Filtering**. FR-001–004 diprioritaskan P0. FR-005/F-03 tetap bagian deliverable dengan urutan P1.

Baca berurutan:

1. `PRD.md` v1.2 yang dibekukan, baseline bersama.
2. [UX-SPEC.md](UX-SPEC.md) untuk IA, halaman, alur, pemulihan dan bukti observasi.
3. [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) untuk token, layout, komponen dan aksesibilitas.
4. [INTERACTION.md](INTERACTION.md) untuk rute, state, validasi, fokus dan history.
5. [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) untuk data uji, kasus QA dan sign-off.

PRD berwenang atas kebutuhan produk, fitur wajib dan batas scope. Jika dua dokumen mendeskripsikan detail yang berbeda, ikuti PRD terlebih dahulu dan pakai spesifikasi domain yang relevan. Catat konflik dan perbaiki turunan B dengan mengacu pada sumber, tanpa mengedit baseline. Eskalasikan keputusan yang mengubah scope atau baseline kepada pemilik proyek. Keputusan operasional lokal yang tidak memengaruhi scope dapat dibuat sesuai konteks repositori dan dilaporkan.

Scope mencakup tiga template dan snapshot produk lokal dari KlikGalaxy, dengan harga berlabel simulasi. Cakupan eksklusif produk tetap sebagaimana PRD §5. Fitur pembelian, checkout/pembayaran, akun, backend/API/database produksi, inventaris, Shopping Cart, checkout, wishlist, full Product Detail Page, sorting baru, rekomendasi, dan aplikasi mobile terpisah berada di luar implementasi.

## 2. Core Development Principles

- Mulai dari jalur pengguna dan acceptance criteria. Implementasikan P0, lanjutkan seluruh P1, lalu stabilkan desktop dan smartphone. Setiap perubahan bisa ditelusuri ke requirement dan kasus QA.
- Utamakan alur discovery yang dapat dilalui penuh. Gunakan komponen semantik native dan presentasi yang diturunkan dari state yang sama. Mulai desain desktop dan uji layout kecil selama pengerjaan.
- Gunakan komponen bersama untuk pola list yang setara. Reuse logika pure untuk search, scope kategori, filter dan format harga. Jangan menggandakan fungsi hasil di komponen halaman.
- Buat katalog konsisten dan deterministik. Semua produk memiliki ID, kategori, merek, nama dan harga tetap untuk sesi uji. Harga diberi label simulasi. Tetap baca laporan observasi live sebagai referensi visual/UX.
- Pisahkan perubahan state, akses data, dan presentasi agar kasus validasi dapat diuji pemicu per pemicu. Gunakan pengujian yang fokus pada user-visible behavior, aksesibilitas, dan regresi pada jalur utama.

## 3. Feature Implementation Rules

### Stack dan isolasi kondisi

Gunakan **React + Vite + TypeScript**, Tailwind CSS, React Router, Lucide React, Vitest dan Playwright. Katalog statis JSON dan pemrosesan TypeScript berjalan di client. Laravel, MySQL, Supabase, API tambahan dan backend berada di luar implementasi. Versi dependensi yang dikunci, build/test, browser, viewport dan rubrik utama dicatat bersama untuk kedua kondisi.

Gunakan katalog bersama yang sama berdasarkan `shared-data/dataset-manifest.json` dan SHA-256. A dan B menerima PRD identik, JSON/aset yang sama dan starter/lingkungan setara. Lima dokumen B hanya ada pada B. Pisahkan build dan konteks browser pengujian, serta simpan rubrik evaluator di saluran evaluator. Snapshot **1.0.0 Frozen** memuat 100 produk terverifikasi. Bekukan paket dengan checksum identik untuk A dan B sepanjang evaluasi. Konfirmasi starter, browser, viewport dan rubrik bersama sebelum memulai evaluasi. Ambil paket bersama dari pemilik proyek. Coding Agent memakai data yang diberikan, tanpa membuat, melengkapi secara fiktif, atau mengambil katalog sendiri saat runtime.

### Aturan per fitur

| Area | Aturan implementasi | Referensi |
| --- | --- | --- |
| Homepage | Tampilkan Header, H1, SearchForm, CategoryNav, Promosi dan Informasi toko. Pertahankan kedua jalur independen. Group disclosure serta tautan induk/child native. | UX-SPEC §§3–4, AC-01/04/05 |
| Search | Satu handler submit · trim dan validasi whitespace. Terapkan normalisasi/ranking INTERACTION §3, dengan relasi eksplisit dan label “Produk terkait”. Jika hasil kueri kosong, pertahankan konteks dan tombol “Ubah kata kunci”. | INT-02–05, AC-02/03 |
| Kategori | Resolusi parent dan child ID dari registry. Cek child benar-benar berada di bawah parent. Daftar induk lewat ID parent dan child lewat pasangan parent/child. Menu berasal dari registry dan tetap tersedia ketika hasil kosong. Jangan membuat route baru untuk tiap varian UI. | INT-06, AC-04 |
| Listing | Gunakan template bersama dan konteks eksplisit Search/kategori. ProductCard berisi nama sumber, model jika ada, atribut yang tersedia, foto lokal layak atau fallback, serta PriceDisplay berlabel. Render daftar dari scope dan filter, tanpa mutasi katalog. | DESIGN-SYSTEM §5, AC-10 |
| Filter | Draft dan applied berbeda. Validasi, lalu commit atomik dengan AND dan batas inklusif. Satu `brand_id` dari base. Chip selalu merefleksikan applied. Lepas/filter reset menyelaraskan draft dan hasil. Invalid tidak mengubah hasil valid terakhir. | INT-07–10, AC-06–09 |
| URL & kembali | Context dan applied berada pada URL. Pencarian/kategori baru memakai push, apply/reset memakai replace. “Kembali ke Beranda” eksplisit menuju Homepage awal · POP memulihkan entri aktual, dengan fallback H1. | INTERACTION §2, AC-11 |
| Empty dan feedback | Bedakan pencarian tanpa kecocokan, kategori terdaftar tanpa produk, daftar kosong karena filter, invalid form dan fallback URL. Gunakan FormError/EmptyState/status jumlah, tanpa toast global. | UX-SPEC §6, INT-03/04/08–10/13 |
| Storage | React memory untuk draft, disclosure dan snapshot UI riwayat. URL untuk kueri/filter terapan. Versi ini tidak mengakses localStorage/sessionStorage. | INTERACTION §2, TC-11-B |
| Responsive | Desktop filter sidebar, smartphone kontrol Filter inline plus chip tetap terlihat. Pada 390 × 844 semua langkah tersedia tanpa ganti ukuran. Gunakan layout dan fokus sesuai DESIGN-SYSTEM/INTERACTION. | AC-12/13 |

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
| `shared-data/product-images/` | Aset opsional. Gunakan resolver build lokal untuk relative `local_path` yang diketahui. Snapshot 1.0.0 menyertakan metadata foto sumber dan tidak menyertakan aset foto yang mendapat izin. Foto harus `verified: true` dan `usage_status: approved`. Status lain, path yang tidak disertakan, serta kegagalan muat memakai fallback DESIGN-SYSTEM. URL sumber tidak di-hotlink. |

Impor JSON pada build dan validasi bentuk sebelum render. Cek ID dan URL kanonis unik, pasangan induk–child sah, tipe terdaftar, harga integer positif, dan metadata sumber. Pertahankan nilai null dan lewati atribut opsional. Katalog hasil load bersifat read-only. Tambah record valid pada JSON dan build ulang agar produk otomatis masuk search index dan daftar, tanpa perubahan kode halaman. Untuk child baru tambah registry serta relasi produk jika ada. Parent tanpa child tetap dapat membuka listing induk. Kegagalan validasi tampil jelas di proses build atau QA, tanpa menyisipkan katalog alternatif.

## 5. Code Quality & Responsive Design

- Gunakan TypeScript strict, props eksplisit dan validasi data dari URL pada batas sistem. Hindari `any` dan assertion yang menyembunyikan state invalid. Gunakan PascalCase untuk komponen, camelCase untuk fungsi, dan slug ID stabil untuk kategori serta merek.
- Ikuti semantic tokens, spacing dan breakpoint DESIGN-SYSTEM. Pastikan teks dan input dapat wrap, fokus bebas clipping, dan target sentuh minimal 44 CSS px. Verifikasi 1440 × 900 dan 390 × 844 CSS px. Hindari desktop/mobile page terpisah.
- Gunakan heading, label, live status, fokus terlihat dan native keyboard. Periksa keadaan fokus setelah push, filter apply, invalid, reset dan history POP. Hormati reduced motion.
- Pastikan semua kontrol aksi memiliki hasil yang dapat diamati. Kartu dan konten sekunder berperan sesuai spesifikasi. Jika aset tidak tersedia, gunakan wordmark teks dan fallback gambar yang sudah ditentukan. Tampilkan hanya harga aktif snapshot berlabel “Harga simulasi”. Pertahankan nama, model dan spesifikasi sumber. Jangan mengklaim stok aktual. Tangani URL/form invalid tetap dalam template yang ada.
- Utamakan dependensi stack yang disetujui serta pakai perintah proyek yang tersedia. Hindari dependensi tambahan untuk fungsi filter dan pencarian yang deterministik. Perubahan requirement memerlukan review pemilik dan tidak boleh dicampur ke perubahan kode.
- Hindari logging atas data pengguna. Reproduksi QA menggunakan snapshot nyata dan kueri yang tercatat pada ACCEPTANCE-CRITERIA. Sesuaikan nama/style implementasi dengan konvensi repo tanpa mengubah kontrak yang terlihat pengguna.

## 6. Testing & Scope Control Report

1. Verifikasi konfigurasi dan jalankan perintah build, typecheck/lint yang tersedia, lalu pengujian relevan pada lingkungan yang disepakati. Catat perintah, versi/browser, viewport, katalog dan commit/versi prototipe.
2. Gunakan Vitest untuk normalisasi, ranking, pencarian ulang, cakupan kategori, validasi harga inklusif, filter AND dan pemulihan state. Gunakan Playwright untuk kasus F-01/F-02/F-03, navigasi kembali, layout, empty state dan keyboard. Lakukan review visual, label/kontras/target sentuh dan hasil render dalam browser.
3. Petakan FR-001–005, UXR-01–07, NFR-001–003 dan AC-01–13 ke hasil uji. Ulangi filter dan pemulihan pada kedua daftar di kedua ukuran. Laporkan masalah secara terpisah dari penilaian usability pengguna.
4. Verifikasi provenance, harga aktif, integritas kategori, status foto, fallback, ekstensibilitas JSON dan kontrak storage. Laporkan versi/checksum, deviasi data, gambar dan scope, serta prasyarat foto asli yang masih pending. Lakukan audit scope dan isolasi A/B. Cocokkan PRD identik, daftar tiga halaman dan tiga alur, dataset/lingkungan/rubrik bersama, serta ketiadaan dependensi silang antarkondisi. Simpan bukti yang tersedia sesuai konvensi repositori atau pelaporan eksperimen. Mintakan sign-off menurut ACCEPTANCE-CRITERIA §6.

| ID / area | Pemeriksaan / kasus | Status yang digunakan | Bukti / temuan |
| --- | --- | --- | --- |
| FR, flow, halaman | Checklist fungsi terimplementasi | `Implemented`, `Blocked`, `Not Tested` sesuai kondisi | Perubahan yang relevan dan relasi PRD. |
| AC, unit, browser, visual | Kasus TC dan pemeriksaan manual | `Passed`, `Failed`, `Blocked`, `Not Tested` | Perintah, hasil, screenshot/trace bila tersedia, langkah reproduksi. |
| Review scope dan sign-off | Matriks coverage dan outstanding issues | `Passed`, `Failed`, `Blocked`, `Not Tested` | Catatan keputusan dan persetujuan pemilik. |

Gunakan **Implemented** untuk keberadaan fitur, sedangkan **Passed** untuk verifikasi dengan bukti. Status awal semua tes adalah **Not Run** di dokumen QA, setara **Not Tested** pada laporan implementasi. Tugas dokumentasi ini berakhir pada status Draft — Pending Review.
