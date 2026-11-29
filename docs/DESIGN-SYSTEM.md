# DESIGN-SYSTEM — KlikGalaxy Experiment B

**Versi** 0.4 · **Status** B1 Revised Draft — Pending Review · **Tanggal** 28 November 2026\
**Acuan** [PRD.md](PRD.md) v1.2, KlikGalaxy — Homepage Product Discovery UX Redesign\
**Tujuan** Menetapkan tampilan, token, grid, dan komponen untuk ketiga halaman Product Discovery.

## 1. Design Principles & Direction

- Dahulukan Search dan “Jelajahi kategori” melalui susunan awal, label yang terlihat, ruang yang cukup, dan CTA Search yang kontras. Kategori tetap langsung terlihat dan bisa digunakan dari tampilan awal desktop.
- Gunakan area terang agar teks, produk, dan status mudah dipindai. Gunakan header arang dan aksen kuning hangat sebagai rujukan visual dari OBS-01. Pertahankan nama KlikGalaxy/Galaxy Solusindo dan proporsi aset yang disetujui saat tersedia. Buat wordmark teks “KlikGalaxy” dengan sublabel “Galaxy Solusindo” sebagai fallback implementasi. Jangan memotong header promosi untuk berpura-pura mendapatkan logo mandiri.
- Tempatkan promosi dan informasi toko pada bagian sekunder. Perkuat identitas storefront B dengan hierarki yang jelas, ruang yang proporsional, kategori yang mudah dipindai dan visual produk sesuai §5. Gunakan komposisi, visual kategori, proporsi kartu dan ritme responsif yang dipilih untuk B.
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

Gunakan 16 px padding sisi pada smartphone, 24 px mulai 640 px, 32 px mulai 1024 px. Gutter kontainer ikut nilai ini. Rujukan gap antarbagian 24 px pada smartphone, 32 px pada layar menengah, dan 40 px pada desktop. B1 boleh memakai langkah spacing skala di atas yang lebih rapat untuk akses Search, status, filter dan kartu awal sepanjang label, ruang fokus dan target kontrol tetap layak. Gap panel/kartu 16 px pada smartphone dan 24 px mulai 640 px. Kontrol memberi jarak visual minimum 8 px ketika berdampingan. Panel 16 px padding pada smartphone, 24 px pada desktop. Label ke input 8 px dan harga ke penanda simulasi 4 px.

| Breakpoint | Perubahan layout |
| --- | --- |
| Base < 640 px | Homepage satu kolom. Search input dan “Cari” bertumpuk. Listing satu kolom, filter inline via toggle. |
| `sm` ≥ 640 px | Search input dan tombol sejajar. Listing 2 kolom kartu bila area minimal 2 × 240 px plus gap. Filter tetap inline. |
| `lg` ≥ 1024 px | Acuan B0 ialah Homepage 7/5 kolom dan sidebar filter 264 px dengan dua kolom kartu pada area hasil. Filter langsung tampil. |
| `xl` ≥ 1280 px | Listing tiga kolom kartu bila area minimal 3 × 240 px plus gap. |

Enam ukuran di [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) §5 adalah **viewport evaluasi**. Dua ukuran utama 1440 × 900 dan 390 × 844 juga digunakan untuk gate nama/harga. Breakpoint 640/1024/1280 adalah keputusan layout berdasarkan ruang field, sidebar dan kartu. Jika zoom atau lebar wadah memperkecil ruang, turunkan jumlah kolom dan biarkan label membungkus. Jangan mengunci tinggi halaman atau kartu pada viewport tertentu.

## 4. Layout, Grid & Design Tokens

| Token/layout | Nilai | Pemetaan implementasi |
| --- | --- | --- |
| `container` | 1280 px max-width termasuk padding, center | `mx-auto w-full max-w-[80rem]` + padding breakpoint. |
| `discovery-grid` | 1 kolom base, 12 kolom ≥ 1024 | Acuan B0: Search span 7, CategoryNav span 5, align-start. B1 dapat menyesuaikan komposisi sambil menjaga urutan DOM dan prioritas dua jalur. |
| `listing-grid` | 1 kolom base · ≥ 1024: 264 px sidebar + area fleksibel | Track hasil `minmax(0,1fr)` · sidebar tanpa sticky. |
| `cards-grid` | 1–3 kolom sesuai §3 | Track memakai `minmax(0,1fr)`. Kartu membungkus nama dan memakai tinggi natural. |
| `radius-control`, `radius-panel`, `radius-pill` | 8 px, 12 px, 9999 px | Input/tombol, kartu/panel, chip. |
| `shadow-card` / `shadow-flat` | `0 1px 2px rgb(15 23 42 / .08)` / none | Kartu ringan · panel terutama menggunakan border. |
| `target-min` | 44 × 44 CSS px | Tombol, tautan utama, chip aksi, toggle dan kontrol form. |
| `focus-ring` | 2 px sela putih + 2 px biru luar | `ring-2 ring-focus ring-offset-2 ring-offset-inverse` pada `:focus-visible` · hindari clipping. |
| `motion-fast` | 120 ms ease-out | Warna/border, tanpa perpindahan elemen. Set 0 saat reduced motion. |
| `field-state` | neutral / hover / focus / invalid / disabled | Border-control, secondary, focus-ring, danger + pesan, neutral subdued. |
| `button-state` | base / hover / pressed / focus | Header, primary, secondary, link, semua tetap terlihat pada fokus keyboard. |

Daftarkan token per makna di theme Tailwind (CSS theme untuk versi yang mendukung atau konfigurasi sesuai stack bersama). Gunakan nilai palet, ukuran teks, spacing, dan radius di atas. Nilai label, error, dan fokus tetap sama di kedua daftar. Mobile hanya mengubah layout dan presentasi panel. DOM hasil, konteks, chip dan pemulihan tetap bisa dibaca pada kedua ukuran. Gunakan satu H1 per halaman, H2 di kelompok dan landmark header/main/nav. Gunakan varian storefront sesuai ruang aktual dan urutan baca. Elemen sekunder, media, atau panel yang menetap tidak boleh menutupi kontrol/fokus maupun menggantikan akses discovery.

## 5. Component Specifications

| Komponen | Purpose | Anatomy | Variant | State | Responsive Rules | Accessibility | Usage |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Header | Identitas, orientasi dan akses Homepage. | Wordmark teks, sublabel merek atau logo mandiri tervalidasi. | Shared, arang. | Default, hover/focus tautan. | Container sama · izinkan teks wrap. | Link bernama “KlikGalaxy — Beranda”. | Tiga halaman. |
| SearchForm | Menjalankan Search. | Label “Cari produk”, field, bantuan, Button “Cari”, FormError. | Homepage / cari ulang / akses ringkas dari kategori. Placeholder “Contoh: laptop”. | Idle, editing, focus, invalid. | Stack pada base, row ≥640 px. | Form search, label programatis, Enter setara klik. | Ketiga halaman. |
| CategoryNav | Menampilkan jalur kategori. | Heading “Jelajahi kategori”, kumpulan CategoryGroup. | Satu grup expanded maksimal. | Default, konten terungkap. | Area discovery pada desktop · inline di mobile. | Landmark nav bernama · urutan DOM logis. | Homepage. |
| CategoryGroup dan SubcategoryLink | Membuka pilihan dan menuju tujuan. | Button induk, ChevronDown, panel, tautan “Lihat semua {induk}”, daftar child. | Induk/child, link label eksplisit. | Expanded/collapsed, hover, focus. | Baris penuh mobile dan wrapping. | `aria-expanded` dan `aria-controls` · tautan anak hanya fokus ketika terbuka. | Homepage. |
| ProductCard | Membantu membandingkan produk. | Media, nama lengkap, PriceDisplay, merek, jenis, model bila ada dan maksimal dua spesifikasi sumber. | Grid desktop, grid adaptif tablet, daftar ringkas smartphone, rak opsional. | Foto terverifikasi, ilustrasi representatif atau fallback. Label “Produk terkait” untuk relasi Search. | Nama/metadata membungkus, media stabil dan tidak mendominasi. | Daftar semantik, alt sesuai fungsi gambar. | Kedua daftar dan rak bila dipakai. |
| PriceDisplay | Menunjukkan harga simulasi. | `Rp{angka berformat id-ID}` + “Harga simulasi”. | Satu format, misalnya Rp10.499.000. | Default. | Izinkan label turun baris. | Teks simulasi terlihat, angka tabular. | ProductCard. |
| FilterPanel | Menyunting dan menerapkan kriteria. | Heading “Filter produk”, field Harga minimum/maksimum (Rp), select Merek, Button “Terapkan filter”, FormError. | Sidebar desktop / panel inline mobile via “Filter”. | Draft clean/dirty/invalid, expanded/collapsed. | Sidebar mulai 1024, mobile awal tertutup. | Label terlihat, `inputmode=numeric`, label select, tombol toggle berelasi. | Kedua daftar ketika basis cocok. |
| ActiveFilters | Menyatakan dan melepas filter aktif. | Ringkasan, chip Harga, chip Merek, ResetFiltersButton. | Nol, satu, dua chip. | Applied, focus, hover. | Wrap · tersedia saat panel mobile tertutup. | Tombol chip bernama “Hapus filter harga” atau “Hapus filter merek” · teks nilai terlihat. | Kedua daftar. |
| ResetFiltersButton | Melepas semua kriteria. | Teks “Hapus semua filter”. | Ringkasan dan recovery. | Tersedia bila ada filter aktif. | Wrap tanpa scroll horizontal. | Button native, fokus sesudah aksi sesuai INTERACTION. | ActiveFilters dan filter-empty. |
| Button / BackHomeLink | Memisahkan tindakan dan navigasi. | Teks, ikon opsional. BackHomeLink “Kembali ke Beranda” dengan ArrowLeft. | Primary Search/apply, secondary recovery, link navigasi. | Default, hover, pressed, focus · disabled bila benar-benar tidak dapat dipakai. | Target 44 px dan teks wrap. | Elemen button untuk aksi, anchor untuk navigasi, tanpa ikon sebagai satu-satunya label. | Tiga halaman sesuai fungsi. |
| ListingContext | Menunjukkan konteks dan perubahan jumlah. | H1 listing, ringkasan jumlah di area hasil. | Search, induk, child. | Base, filtered, 0 hasil. | Heading wrap · tidak dipotong. | Heading fokus programatis setelah navigasi · status live sopan untuk jumlah. | Kedua daftar. |
| EmptyState | Menjelaskan sebab daftar kosong dan memberi tindakan. | Pesan teks, ikon opsional, aksi recovery. | No-query-match, category-empty, filter-empty, konteks URL invalid. | Empty. | Tindakan bisa bertumpuk. | Region terkait heading · jumlah dan sebab dapat dibaca tanpa warna. | Kedua daftar. |
| FormError | Membantu koreksi. | Ikon CircleAlert opsional dan teks spesifik. | Kueri, angka, urutan batas. | Invalid, cleared ketika valid. | Teks wrap · dekat field. | `aria-invalid` dan `aria-describedby` ketika invalid · fokus field bermasalah. | SearchForm dan FilterPanel. |
| Navigasi smartphone | Menjaga akses discovery dan kembali. | Identitas, Search, kategori kontekstual, BackHomeLink dan toggle Filter pada daftar. | Komponen bersama yang menyesuaikan ruang. | Expanded/collapsed, focus. | Susun tanpa overflow halaman, panel inline kompak sebagai default. | Tab/Enter/Space native, tanpa ketergantungan hover. | Ketiga halaman. |
| Navigasi kategori kontekstual | Menjelaskan lokasi dan perpindahan. | Nama induk/child, tautan tujuan dari registry, penanda lokasi aktif. | Breadcrumb induk dan tautan child/saudara atau pola setara. | Default, lokasi kini, hover, focus. | Tautan wrap dan masuk urutan baca. | Landmark bernama, tujuan tekstual, lokasi kini dapat dikenali tanpa warna. | Category Product Listing. |
| ProductListing dan status | Menyajikan urutan hasil dan konteks. | ListingContext, status jumlah, chip, daftar semantik dan EmptyState. | Search, induk, child dan hasil kosong. | Base, filtered, empty. | Pakai grid atau daftar ringkas, pertahankan label dan akses filter. | Urutan baca mengikuti relevance dan status live sesuai INTERACTION. | Kedua daftar. |
| Promosi atau rak kurasi | Mendukung discovery bila dipakai. | Heading, label simulasi bila kampanye, produk/kategori dari katalog atau teks referensi. | Statis atau tautan discovery valid. | Default, hover/focus pada tautan. | Grid/reflow sesuai ruang, pakai token surface dan hierarki sekunder. | Heading semantik, nama tujuan dan label visual. | Homepage, sesudah dua jalur utama. |
| Footer / informasi pendukung | Memperjelas konteks toko dan prototipe. | Identitas, keterangan akademik, informasi toko yang relevan. | Blok informasi ringkas atau footer bersama. | Default dan state tautan bila ada. | Wrapping dan jarak dari konten utama. | Landmark yang sesuai, teks/kontras sesuai §6. | Keterangan akademik mudah dijangkau dari ketiga halaman. |

### Nama, spesifikasi, gambar, dan harga katalog

Snapshot 1.0.0 mencatat 100 referensi galeri KlikGalaxy (89 berukuran 800 × 800 dan 11 berukuran 300 × 300). Paket beku berisi nol aset foto yang lolos verifikasi visual dan izin. Pada one-shot, paket bersama menyediakan fallback. B1 menggunakan kebijakan aset di bawah.

- Tampilkan nama lengkap dari `name` tanpa pemotongan baris tetap. Gunakan wrapping normal dan `overflow-wrap:anywhere` untuk kode model panjang. Model ditampilkan pada metadata bila ada, dan SKU opsional hanya jika membantu membedakan produk serta benar-benar tersedia. Pada layar kecil lebar teks mengikuti kartu.
- Ambil maksimal dua atribut ringkas dari nilai sumber yang tersedia. Urutan laptop: prosesor, memori, penyimpanan. SSD: kapasitas, antarmuka, form factor. Kabel daya: konektor, panjang, daya. Dudukan: kompatibilitas, dimensi, beban. Bila katalog tidak menyediakan nilai yang sesuai, lewati atribut itu. Pada contoh laptop Acer, ringkas menjadi “AMD Ryzen 7 7730U” dan “8GB DDR4” tanpa mengubah nilai katalog. Harga aktif snapshot dirender dalam format Rupiah id-ID. Kartu tidak memakai harga coret sebagai harga aktif.
- Slot 4:3 B0 dapat dipakai ketika ruang cukup. Untuk tablet/smartphone pertimbangkan grid adaptif, thumbnail kompak atau kartu daftar dengan media di samping. Definisikan ukuran atau rasio slot per varian dan cadangkan ruang saat memuat. Gunakan permukaan netral dan object-fit contain untuk produk agar tidak terdistorsi atau kehilangan bagian penting. Harga dapat disejajarkan antarkartu pada grid jika tetap terlihat menurut B1-AC-05. Tinggi nama mengikuti isi. Pada varian yang sama, fallback mengganti media tanpa menggeser teks.
- ### Kebijakan aset visual produk B1 (D-03)

| Kelas | Kelayakan | Tampilan dan aksesibilitas |
| --- | --- | --- |
| A · Foto produk aktual terverifikasi | File lokal, identitas dan varian produk cocok, hak penggunaan dan provenance terdokumentasi. Untuk jalur metadata katalog, `primary_image.verified === true`, `usage_status: approved` dan `local_path` valid. Pemetaan lokal terpisah memerlukan bukti setara. | Nama dan harga bersumber dari katalog. Alt kosong bila gambar redundan. Uraikan informasi tambahan yang bermakna dan terverifikasi secara singkat bila ada. |
| B · Ilustrasi produk representatif atau sintetis | File lokal dengan sumber/cara pembuatan, kelayakan izin dan pemetaan jenis/ID yang terbukti sesuai. Aset produk A dapat dipertimbangkan per file dengan syarat yang sama. | Label terlihat “Ilustrasi produk”; jangan menyiratkan foto SKU. Alt menggambarkan informasi berguna sesuai visual yang terlihat atau kosong bila redundan. |
| C · Fallback generik | Gunakan ikon jenis atau ikon generik lokal yang layak bila pemetaan, izin, file atau loading tidak memenuhi syarat. | Gunakan ikon noninteraktif dengan teks yang sesuai seperti “Gambar tidak tersedia”. Hindari detail model yang menyesatkan. Pertahankan ukuran slot varian, dengan porsi media yang ringkas. |

Simpan inventaris aset B1 di luar paket Frozen dengan ID aset, path, kelas, sumber atau metode generasi, pemetaan produk/tipe, bukti izin atau status kelayakan, dimensi, format, SHA-256, fallback dan label. Gunakan fallback sampai bukti cukup. URL provenance tetap sebagai referensi data dan dilarang menjadi hotlink gambar. Kelayakan per file diperiksa dalam persiapan implementasi. Komposisi B, proporsi, karya kategori/promosi, komponen dan kode tetap dikembangkan secara independen. Ikuti [INTERACTION.md](INTERACTION.md) §4 untuk loading dan recovery serta B1-AC-07 untuk bukti.

## 6. Iconography & Accessibility Rules

- Gunakan Lucide React sesuai stack yang disepakati. Search, ChevronDown, ArrowLeft, X, SlidersHorizontal, CircleAlert, dan ikon jenis produk mengikuti garis 2 px. Umumnya 20 px, ikon inline 16 px, dan fallback/empty maksimal 32 px. Ikon dekoratif `aria-hidden="true"`. Ikon, arah panah, dan warna melengkapi label atau nama aksesibilitas.
- Fokus keyboard memakai token §4. Pertahankan outline bawaan sebagai fallback. Tab dan Shift+Tab mengikuti urutan DOM, Enter mengaktifkan tautan dan submit. Space mengaktifkan tombol native. Pakai label, status tekstual dan indikator expanded/invalid yang bisa dikenali programatis.
- Target implementasi kontras: 4,5:1 teks normal, 3:1 teks besar dan batas kontrol/indikator fokus terhadap warna di sekitarnya. Cek pasangan aktual, termasuk status hover, error, chip dan Header, saat QA. Border dekoratif tidak dipakai untuk membedakan kontrol aktif. Status penting mempunyai teks.
- Area sentuh interaktif minimal 44 × 44 CSS px. Zoom dan wrapping harus menjaga akses pada viewport evaluasi dan sampel reflow di ACCEPTANCE-CRITERIA §5. Jangan memotong focus ring oleh overflow container.
- Motion hanya pada warna/border dan perubahan Chevron yang opsional. Hormati `prefers-reduced-motion`, matikan transform/transisi saat diminta. Perubahan hasil dan feedback tampil langsung. QA dasar AC-12/13 mendokumentasikan lingkup dan bukti, tanpa menyatakan kepatuhan penuh pada standar aksesibilitas.
