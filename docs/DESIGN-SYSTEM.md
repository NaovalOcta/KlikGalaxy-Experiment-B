# DESIGN-SYSTEM — KlikGalaxy Experiment B

**Versi** 0.3 · **Status** Draft — Pending Review · **Tanggal** 21 November 2026  
**Acuan** PRD.md v1.2, KlikGalaxy — Homepage Product Discovery UX Redesign  
**Tujuan** Menetapkan tampilan, token, grid, dan komponen untuk ketiga halaman Product Discovery.

## 1. Design Principles & Direction

- Dahulukan Search dan “Jelajahi kategori” melalui susunan awal, label yang terlihat, ruang yang cukup, dan CTA Search yang kontras. Kategori tetap langsung terlihat dan bisa digunakan dari tampilan awal desktop.
- Gunakan area terang agar teks, produk, dan status mudah dipindai. Gunakan header arang dan aksen kuning hangat sebagai rujukan visual dari OBS-01. Pertahankan nama KlikGalaxy/Galaxy Solusindo dan proporsi aset yang disetujui saat tersedia. Buat wordmark teks “KlikGalaxy” dengan sublabel “Galaxy Solusindo” sebagai fallback implementasi. Jangan memotong header promosi untuk berpura-pura mendapatkan logo mandiri.
- Tempatkan Promosi dan Informasi toko pada bagian sekunder dengan permukaan netral dan konten statis. Perkuat hierarki dengan spasi serta heading yang berfungsi. Gunakan foto produk dari aset lokal dengan verifikasi visual dan izin yang terdokumentasi. Pakai ilustrasi ikon generik bila foto belum layak tampil. Hindari klaim harga promo atau stok aktual.
- Pakai pola kartu, harga, judul, chip, validasi, dan tindakan pemulihan yang sama di kedua listing. Pertahankan konteks asal pada seluruh state. Kartu tidak membutuhkan tindakan e-commerce.
- Nilai warna, tipografi dan tata letak berikut adalah **Design Decision** B. OBS-01 mengonfirmasi kesan kuning/gelap dan CSS body live Verdana, Arial, sans-serif. Palet resmi, font merek, dan aset logo mandiri masih **Validation Needed**. Identitas rancangan mengikuti PRD §5 tanpa menyalin tata letak situs.

Jejak utama FR-001–005, UXR-01–07, NFR-001–003, AC-01/05/10/12/13. Tata isi ada di UX-SPEC, keadaan dan fokus ada di INTERACTION.

## 2. Color Palette & Typography

### Palet warna

| Token Tailwind | Nilai | Penggunaan |
| --- | --- | --- |
| `brand-base` | #F5C518 | Primary CTA dengan `brand-ink`, aksen kecil pada Header. |
| `brand-hover` | #E5B500 | Latar hover primary. |
| `brand-pressed` | #C99800 | Latar pressed primary. |
| `brand-ink` | #111827 | Teks CTA, ikon aktif. |
| `brand-header` | #171717 | Permukaan Header dengan teks `inverse`. |
| `secondary` | #374151 | Teks kontrol sekunder dan ikon. |
| `canvas` | #F8FAFC | Latar workspace. |
| `surface` | #FFFFFF | Kartu, input dan panel. |
| `surface-subtle` | #F1F5F9 | Area sekunder, hover neutral dan fallback gambar. |
| `ink` | #111827 | Heading, teks utama dan harga. |
| `muted` | #475569 | Metadata, placeholder, bantuan. |
| `inverse` | #FFFFFF | Teks pada Header dan warna sela cincin fokus. |
| `border-soft` | #CBD5E1 | Pemisah dekoratif kartu/sekunder. |
| `border-control` | #64748B | Batas field dan kontrol neutral. |
| `link` / `link-hover` | #1D4ED8 / #1E3A8A | Tautan pada latar terang dengan garis bawah. |
| `accent-selected` | #FFF3C4 | Latar disclosure expanded dan chip aktif dengan teks `ink`. |
| `danger` / `danger-bg` | #B91C1C / #FEF2F2 | Teks, ikon dan latar pesan invalid. |
| `success` / `success-bg` | #166534 / #F0FDF4 | Jika status terapan tampil sebagai pesan. |
| `info` / `info-bg` | #1E40AF / #EFF6FF | Status informasional dan empty-state icon. |
| `focus` | #1D4ED8 | Cincin fokus luar. |

### Tipografi

Gunakan stack `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` sebagai keputusan B yang tidak membutuhkan koneksi font. Pakai angka tabular untuk harga jika tersedia pada font.

| Token | Ukuran / line-height | Weight | Pemakaian |
| --- | --- | --- | --- |
| `display` | 36/44 px desktop · 28/36 px smartphone | 700 | H1 Homepage. |
| `page-title` | 28/36 px desktop · 24/32 px smartphone | 700 | H1 listing · izinkan wrap. |
| `section` | 20/28 px | 700 | Heading Search, kategori, filter dan sekunder. |
| `item-title` | 16/24 px | 600 | Judul kartu, label komponen. |
| `body` | 16/24 px | 400 | Input, teks dan tombol utama. |
| `meta` | 14/20 px | 400/600 | Jenis, merek, konteks sekunder, status filter. |
| `price` | 18/26 px | 700 | Nilai harga. |

## 3. Spacing Scale & Breakpoints

| Nilai token `space` | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| px | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 |

Gunakan 16 px padding sisi pada smartphone, 24 px mulai 640 px, 32 px mulai 1024 px. Gutter kontainer ikut nilai ini. Gap antarbagian 24 px pada smartphone, 32 px pada layar menengah, dan 40 px pada desktop. Gap panel/kartu 16 px pada smartphone dan 24 px mulai 640 px. Kontrol memberi jarak visual minimum 8 px ketika berdampingan. Panel 16 px padding pada smartphone, 24 px pada desktop. Label ke input 8 px dan harga ke penanda simulasi 4 px.

| Breakpoint | Perubahan layout |
| --- | --- |
| Base < 640 px | Homepage satu kolom. Search input dan “Cari” bertumpuk. Listing satu kolom, filter inline via toggle. |
| `sm` ≥ 640 px | Search input dan tombol sejajar. Listing 2 kolom kartu bila area minimal 2 × 240 px plus gap. Filter tetap inline. |
| `lg` ≥ 1024 px | Homepage 7/5 kolom, listing sidebar filter 264 px dengan dua kolom kartu pada area hasil. Filter langsung tampil. |
| `xl` ≥ 1280 px | Listing tiga kolom kartu bila area minimal 3 × 240 px plus gap. |

Ukuran 1440 × 900 dan 390 × 844 CSS px adalah lingkungan **evaluasi**. Breakpoint 640/1024/1280 adalah keputusan layout berdasarkan ruang field, sidebar dan kartu. Jika zoom atau lebar wadah memperkecil ruang, turunkan jumlah kolom dan biarkan label membungkus. Jangan mengunci tinggi halaman atau kartu pada viewport tertentu.

## 4. Layout, Grid & Design Tokens

| Token/layout | Nilai | Pemetaan implementasi |
| --- | --- | --- |
| `container` | 1280 px max-width termasuk padding, center | `mx-auto w-full max-w-[80rem]` + padding breakpoint. |
| `discovery-grid` | 1 kolom base, 12 kolom ≥ 1024 | Search span 7, CategoryNav span 5. Urutan DOM Search lalu kategori. Align-start. |
| `listing-grid` | 1 kolom base · ≥ 1024: 264 px sidebar + area fleksibel | Track hasil `minmax(0,1fr)` · sidebar tanpa sticky. |
| `cards-grid` | 1–3 kolom sesuai §3 | Track memakai `minmax(0,1fr)`. Kartu membungkus nama dan memakai tinggi natural. |
| `radius-control`, `radius-panel`, `radius-pill` | 8 px, 12 px, 9999 px | Input/tombol, kartu/panel, chip. |
| `shadow-card` / `shadow-flat` | `0 1px 2px rgb(15 23 42 / .08)` / none | Kartu ringan · panel terutama menggunakan border. |
| `target-min` | 44 × 44 CSS px | Tombol, tautan utama, chip aksi, toggle dan kontrol form. |
| `focus-ring` | 2 px sela putih + 2 px biru luar | `ring-2 ring-focus ring-offset-2 ring-offset-inverse` pada `:focus-visible` · hindari clipping. |
| `motion-fast` | 120 ms ease-out | Warna/border, tanpa perpindahan elemen. Set 0 saat reduced motion. |
| `field-state` | neutral / hover / focus / invalid / disabled | Border-control, secondary, focus-ring, danger + pesan, neutral subdued. |
| `button-state` | base / hover / pressed / focus | Header, primary, secondary, link, semua tetap terlihat pada fokus keyboard. |

Daftarkan token per makna di theme Tailwind (CSS theme untuk versi yang mendukung atau konfigurasi sesuai stack bersama). Gunakan nilai palet, ukuran teks, spacing, dan radius di atas. Nilai label, error, dan fokus tetap sama di kedua daftar. Mobile hanya mengubah layout dan presentasi panel. DOM hasil, konteks, chip dan pemulihan tetap bisa dibaca pada kedua ukuran. Gunakan satu H1 per halaman, H2 di kelompok dan landmark header/main/nav. Layout tanpa carousel, modal, atau panel sticky yang menghalangi fokus.

## 5. Component Specifications

| Komponen | Purpose | Anatomy | Variant | State | Responsive Rules | Accessibility | Usage |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Header | Identitas dan akses Homepage. | Wordmark teks, sublabel merek atau logo mandiri tervalidasi. | Shared, arang. | Default, hover/focus tautan. | Container sama · izinkan teks wrap. | Link bernama “KlikGalaxy — Beranda”. | Tiga halaman. |
| SearchForm | Menjalankan Search. | Label “Cari produk”, field, bantuan, Button “Cari”, FormError. | Homepage / cari ulang. Placeholder “Contoh: laptop”. | Idle, editing, focus, invalid. | Stack pada base, row ≥640 px. | Form search, label programatis, Enter setara klik. | Homepage dan Search Results. |
| CategoryNav | Menampilkan jalur kategori. | Heading “Jelajahi kategori”, kumpulan CategoryGroup. | Satu grup expanded maksimal. | Default, konten terungkap. | Area discovery pada desktop · inline di mobile. | Landmark nav bernama · urutan DOM logis. | Homepage. |
| CategoryGroup dan SubcategoryLink | Membuka pilihan dan menuju tujuan. | Button induk, ChevronDown, panel, tautan “Lihat semua {induk}”, daftar child. | Induk/child, link label eksplisit. | Expanded/collapsed, hover, focus. | Baris penuh mobile dan wrapping. | `aria-expanded` dan `aria-controls` · tautan anak hanya fokus ketika terbuka. | Homepage. |
| ProductCard | Membantu membandingkan produk. | Slot gambar, nama lengkap, merek, jenis, model bila ada, maksimal dua spesifikasi sumber, PriceDisplay. | Label “Produk terkait” untuk relasi Search. | Foto lokal layak atau fallback generik. | Grid 1–3 kolom. Slot gambar 4:3, `object-contain`. Metadata dan nama membungkus. | Daftar semantik. Alt kosong untuk gambar redundan. | Kedua daftar. |
| PriceDisplay | Menunjukkan harga simulasi. | `Rp{angka berformat id-ID}` + “Harga simulasi”. | Satu format, misalnya Rp10.499.000. | Default. | Izinkan label turun baris. | Teks simulasi terlihat, angka tabular. | ProductCard. |
| FilterPanel | Menyunting dan menerapkan kriteria. | Heading “Filter produk”, field Harga minimum/maksimum (Rp), select Merek, Button “Terapkan filter”, FormError. | Sidebar desktop / panel inline mobile via “Filter”. | Draft clean/dirty/invalid, expanded/collapsed. | Sidebar mulai 1024, mobile awal tertutup. | Label terlihat, `inputmode=numeric`, label select, tombol toggle berelasi. | Kedua daftar ketika basis cocok. |
| ActiveFilters | Menyatakan dan melepas filter aktif. | Ringkasan, chip Harga, chip Merek, ResetFiltersButton. | Nol, satu, dua chip. | Applied, focus, hover. | Wrap · tersedia saat panel mobile tertutup. | Tombol chip bernama “Hapus filter harga” atau “Hapus filter merek” · teks nilai terlihat. | Kedua daftar. |
| ResetFiltersButton | Melepas semua kriteria. | Teks “Hapus semua filter”. | Ringkasan dan recovery. | Tersedia bila ada filter aktif. | Wrap tanpa scroll horizontal. | Button native, fokus sesudah aksi sesuai INTERACTION. | ActiveFilters dan filter-empty. |
| Button / BackHomeLink | Memisahkan tindakan dan navigasi. | Teks, ikon opsional. BackHomeLink “Kembali ke Beranda” dengan ArrowLeft. | Primary Search/apply, secondary recovery, link navigasi. | Default, hover, pressed, focus · disabled bila benar-benar tidak dapat dipakai. | Target 44 px dan teks wrap. | Elemen button untuk aksi, anchor untuk navigasi, tanpa ikon sebagai satu-satunya label. | Tiga halaman sesuai fungsi. |
| ListingContext | Menunjukkan konteks dan perubahan jumlah. | H1 listing, ringkasan jumlah di area hasil. | Search, induk, child. | Base, filtered, 0 hasil. | Heading wrap · tidak dipotong. | Heading fokus programatis setelah navigasi · status live sopan untuk jumlah. | Kedua daftar. |
| EmptyState | Menjelaskan sebab daftar kosong dan memberi tindakan. | Pesan teks, ikon opsional, aksi recovery. | No-query-match, category-empty, filter-empty, konteks URL invalid. | Empty. | Tindakan bisa bertumpuk. | Region terkait heading · jumlah dan sebab dapat dibaca tanpa warna. | Kedua daftar. |
| FormError | Membantu koreksi. | Ikon CircleAlert opsional dan teks spesifik. | Kueri, angka, urutan batas. | Invalid, cleared ketika valid. | Teks wrap · dekat field. | `aria-invalid` dan `aria-describedby` ketika invalid · fokus field bermasalah. | SearchForm dan FilterPanel. |
| Navigasi smartphone | Menjaga akses discovery dan kembali. | Header, CategoryGroup inline, BackHomeLink dan toggle Filter pada daftar. | Susunan satu kolom dari komponen yang sama. | Expanded/collapsed, focus. | Kontrol berurutan, panel mendorong konten ke bawah. | Operasi Tab/Enter/Space native · tanpa ketergantungan hover. | Ketiga halaman. |

### Nama, spesifikasi, gambar, dan harga katalog

Snapshot 1.0.0 mencatat 100 referensi galeri KlikGalaxy (89 berukuran 800 × 800 dan 11 berukuran 300 × 300). Foto belum tersedia sebagai aset yang lolos pemeriksaan visual model dan izin penggunaan. Kedua eksperimen memakai fallback bawaan yang sama.

- Tampilkan nama lengkap dari `name` tanpa pemotongan baris tetap. Gunakan wrapping normal dan `overflow-wrap:anywhere` untuk kode model panjang. Model ditampilkan pada metadata bila ada, dan SKU opsional hanya jika membantu membedakan produk serta benar-benar tersedia. Pada layar kecil lebar teks mengikuti kartu.
- Ambil maksimal dua atribut ringkas dari nilai sumber yang tersedia. Urutan laptop: prosesor, memori, penyimpanan. SSD: kapasitas, antarmuka, form factor. Kabel daya: konektor, panjang, daya. Dudukan: kompatibilitas, dimensi, beban. Bila katalog tidak menyediakan nilai yang sesuai, lewati atribut itu. Pada contoh laptop Acer, ringkas menjadi “AMD Ryzen 7 7730U” dan “8GB DDR4” tanpa mengubah nilai katalog. Harga aktif snapshot dirender dalam format Rupiah id-ID. Kartu tidak memakai harga coret sebagai harga aktif.
- Gunakan slot tetap rasio 4:3, permukaan netral dan padding 12 px. Foto dipusatkan dengan `object-fit:contain` agar proporsi asli tidak berubah. Kartu grid boleh setinggi item tertinggi pada baris, dengan konten fleksibel dan harga sejajar di bawah. Tinggi nama mengikuti isi. Placeholder memakai slot yang sama untuk menahan pergeseran layout.
- Render aset hanya bila `primary_image.verified === true`, status penggunaan `approved`, dan `local_path` menunjuk berkas yang disertakan. URL sumber merupakan provenance. Jika syarat gagal atau file gagal dimuat, tampilkan ikon jenis produk (atau ikon generik) dan teks “Gambar tidak tersedia”. Foto yang redundan dengan nama kartu memakai alt kosong. Jika foto mengandung informasi unik yang telah diverifikasi, pakai alt singkat yang sesuai. Fallback bersifat non-interaktif.

## 6. Iconography & Accessibility Rules

- Gunakan Lucide React sesuai stack yang disepakati. Search, ChevronDown, ArrowLeft, X, SlidersHorizontal, CircleAlert, dan ikon jenis produk mengikuti garis 2 px. Umumnya 20 px, ikon inline 16 px, dan fallback/empty maksimal 32 px. Ikon dekoratif `aria-hidden="true"`. Ikon, arah panah, dan warna melengkapi label atau nama aksesibilitas.
- Fokus keyboard memakai token §4. Pertahankan outline bawaan sebagai fallback. Tab dan Shift+Tab mengikuti urutan DOM, Enter mengaktifkan tautan dan submit. Space mengaktifkan tombol native. Pakai label, status tekstual dan indikator expanded/invalid yang bisa dikenali programatis.
- Target implementasi kontras: 4,5:1 teks normal, 3:1 teks besar dan batas kontrol/indikator fokus terhadap warna di sekitarnya. Cek pasangan aktual, termasuk status hover, error, chip dan Header, saat QA. Border dekoratif tidak dipakai untuk membedakan kontrol aktif. Status penting mempunyai teks.
- Area sentuh interaktif minimal 44 × 44 CSS px. Zoom dan wrapping harus menjaga akses pada kedua viewport evaluasi. Jangan memotong focus ring oleh overflow container.
- Motion hanya pada warna/border dan perubahan Chevron yang opsional. Hormati `prefers-reduced-motion`, matikan transform/transisi saat diminta. Perubahan hasil dan feedback tampil langsung. QA dasar AC-12/13 mendokumentasikan lingkup dan bukti, tanpa menyatakan kepatuhan penuh pada standar aksesibilitas.
