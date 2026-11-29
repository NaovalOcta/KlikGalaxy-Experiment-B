# INTERACTION — KlikGalaxy Experiment B

**Versi** 0.4 · **Status** B1 Revised Draft — Pending Review · **Tanggal** 28 November 2026\
**Acuan** [PRD.md](PRD.md) v1.2, KlikGalaxy — Homepage Product Discovery UX Redesign\
**Tujuan** Menetapkan transisi, validasi, state, fokus, feedback, dan pemulihan yang bisa diimplementasikan.

## 1. Global Interaction Behavior

- Gunakan form, button, anchor, select dan label semantik. Enter pada SearchForm dan klik/sentuh “Cari” menempuh satu submit handler. Enter pada field harga dan klik “Terapkan filter” juga berbagi handler. Enter atau Space membuka disclosure melalui tombol native. Hover memberi isyarat visual.
- Tab dan Shift+Tab mengikuti urutan DOM. Fokus setelah navigasi baru menuju H1 halaman. Fokus programatis menggunakan `tabIndex=-1`. Pada aksi yang tetap di halaman, pertahankan fokus pada pemicu yang masih tersedia. Field invalid, recovery, dan trigger yang hilang mempunyai pengalihan spesifik di §6.
- UI berasal dari snapshot katalog lokal `shared-data/products.json` dan registry `shared-data/categories.json`. Perbarui hasil, jumlah dan chip bersama sebagai satu keadaan. Satu live region sopan mengumumkan jumlah hasil untuk perubahan daftar dalam halaman. Pada navigasi, H1 mengumumkan konteks. Pesan inline menjelaskan validasi dan sebab hasil kosong.
- Kontrol utama setara antara mouse, keyboard, dan sentuhan. Efek warna/border 120 ms sesuai DESIGN-SYSTEM. Perubahan hasil langsung dan motion opsional dimatikan untuk reduced motion. Data lokal tidak memerlukan layar loading, spinner atau toast global.
- State dalam daftar dipisahkan menjadi **context** (kueri atau kategori), **base** (hasil sebelum filter), **applied** (kriteria berlaku), **draft** (isian panel yang dapat diedit), serta UI transien seperti error dan panel expanded. Hasil, chip dan jumlah diturunkan dari base + applied. Draft tidak menghitung ulang hasil sampai submit valid.

## 2. Navigation & Transition Flow

### Kontrak rute dan konteks

| Tujuan | Rute prototipe | Context | Filter |
| --- | --- | --- | --- |
| Homepage | `/` | Tidak ada | Tidak ada |
| Search Results | `/search?q=<kata-kunci>` | `q` yang sudah dipangkas · ditampilkan di H1 dan SearchForm | `min`, `max`, `brand` opsional |
| Category Product Listing | `/kategori/:parentId` atau `/kategori/:parentId/:childId` | ID dari registry, dipetakan ke label H1 bahkan bila kategori tidak punya produk | `min`, `max`, `brand` opsional |

URL menampung state berlaku, dengan encoding standar `URLSearchParams`. Simpan posisi, disclosure, teks draft Homepage, dan identitas pemicu dalam React memory keyed by router location key. Snapshot ini hidup selama aplikasi aktif. Filter valid yang tersimpan di URL dapat dipulihkan pada reload/direct link. Gunakan allowlist kategori/merek katalog dan parameter numerik. URL filter invalid dibersihkan secara atomik ke daftar dasar melalui replace, dengan pesan “Filter dari tautan tidak dapat diterapkan.” Tanpa kueri atau kategori yang valid, pakai EmptyState sesuai UX-SPEC §6. Pada kategori terdaftar tanpa produk, tampilkan heading, jumlah 0 dan recovery. Kosongkan parameter filter pada basis kosong tanpa mengubah konteks dan jangan tampilkan filter.

| Pemicu | Transisi dan state | Fokus |
| --- | --- | --- |
| Homepage → submit Search valid | Push Search Results tanpa filter. Simpan pemicu dan teks SearchForm untuk pemulihan riwayat. | H1 Search Results. |
| Homepage → pilih induk/child | Push Category Product Listing tanpa filter. “Lihat semua {induk}” menuju rute induk · child menuju rute induk/child. | H1 Category Product Listing. |
| Search ulang | Kueri baru setelah trim (perbandingan teks peka huruf · pencocokan katalog tidak peka huruf) mem-push entri baru dengan applied/draft bersih. Kueri identik memproses ulang base di entri yang sama, mempertahankan applied, dan menyelaraskan draft dengan applied. | Kueri baru: H1. Kueri identik: pemicu SearchForm yang masih tersedia. |
| Kategori → submit Search valid (B1) | Kontrol Search mulai dengan draft kosong pada entri baru kategori. Push Search Results hanya dengan `q`. Simpan snapshot pemicu kategori untuk POP. | H1 Search Results. |
| Dari listing induk → child, atau dari child → induk/saudara (B1) | Aktifkan tautan dari registry. Push rute tujuan tanpa filter/draft/error warisan. Aturan yang sama berlaku jika menyediakan tautan ke cabang lain. Lokasi aktif diberi penanda dan tidak menambah entri history. | H1 tujuan. Toggle yang hanya mengungkap tautan mempertahankan fokus. |
| Terapkan / lepas / reset filter | Replace parameter filter di entri listing saat ini. Pertahankan kueri atau rute kategori dan posisi gulir sepanjang pemicu terlihat. Filter tidak menambah langkah history. | Gunakan aturan §6. |
| BackHomeLink / Header | Tujuan berlabel beranda. Push entri Homepage bersih dengan Search kosong, grup tertutup, scroll atas. Aktivasi tautan Header ketika sudah di Homepage mempertahankan halaman saat ini. | H1 Homepage setelah perpindahan halaman. |
| Browser Back / Forward | POP memulihkan entri sebenarnya. Jika listing, pulihkan kata kunci/kategori, filter applied dari URL, posisi dan pemicu bila tercatat. Draft dan error diselaraskan ulang. Jika Homepage, pulihkan teks Search yang sempat tercatat, disclosure kategori dan posisi. Fallback saat snapshot tidak ada: keadaan dasar rute dan posisi atas. | Fokus pemicu tersimpan tanpa scroll ulang. Bila pemicu hilang, fokus H1. |
| Homepage atau listing dibuka langsung | Rute valid terbuka tanpa memerlukan history. BackHomeLink selalu menuju Homepage, termasuk ketika tab dibuka dari URL listing. | Urutan alami browser saat initial load. |

Pada smartphone, category disclosure dan filter panel tetap inline. Filter bermula tertutup saat masuk lewat navigasi baru. Setelah apply berhasil di smartphone, panel menutup dan toggle menerima fokus. Pada viewport lintas breakpoint, gunakan draft dan applied yang sama. Logika filter dan tampilan chip tetap beroperasi dalam konteks yang sama. Jika kontrol yang sedang fokus tersembunyi karena layout berubah, pindahkan fokus ke toggle Filter pada layout kecil, atau ke field harga minimum bila toggle tersembunyi pada desktop. Navigasi riwayat memulihkan keadaan panel bila diperlukan agar pemicu tercatat bisa menerima fokus. Ukuran evaluasi 1440 × 900 dan 390 × 844 CSS px.

Pada B1, sediakan satu form Search yang efektif pada setiap konteks dengan label dan handler yang sama. Form Search Results diinisialisasi dari kueri URL. Draft Search di Homepage dan kategori boleh dipulihkan lewat memori per entri saat POP, menyertakan posisi dan pemicu bila tersedia. Kueri Search Results saat POP kembali mengikuti URL. Submit kosong di mana pun tetap mengikuti INT-03. Gunakan breadcrumb induk yang dapat diaktifkan dan tautan child/saudara, atau pola navigasi berlabel yang memenuhi transisi di atas. Tautan kategori tetap tersedia pada kategori sah yang kosong. Untuk rute invalid, gunakan pemulihan di §6.

### Reload, state UI, dan penyimpanan browser

- `q` dan filter terapan `min`, `max`, `brand` adalah state URL. Refresh merekonstruksi daftar, filter dan chip dari JSON serta URL. Draft filter kembali ke nilai terapan. Panel/disclosure kembali ke default layout. Riwayat Back/Forward di aplikasi memakai snapshot React bila tersedia. Jika snapshot hilang karena reload, fokus tujuan utama dan posisi atas mengikuti fallback §2.
- **localStorage tidak digunakan pada kontrak B0 dan B1.** Tidak ada key, skema, pembacaan, penulisan, migrasi atau reset localStorage untuk ketiga alur. `sessionStorage` juga tidak diperlukan. Draft, fokus, scroll, dan disclosure adalah state sementara. Penyimpanan kosong, rusak, lama atau diblokir tidak memengaruhi ketiga alur.
- Jika protokol berikutnya memang memerlukan persistensi UI, sepakati bersama A/B sebelum implementasi. Dokumentasikan key dan versi, skema serta default, trigger baca/tulis, prioritas URL, restore/reset, penanganan nilai rusak dan akses yang ditolak, serta kompatibilitas versi dataset. Isolasi origin/konteks pengujian untuk kedua kondisi. Katalog, harga, preferensi di luar scope dan data pribadi tidak disimpan.

## 3. Form Validation & CRUD Rules

### SearchForm dan relevansi

1. Trim whitespace di tepi. Kueri hanya whitespace diperlakukan sebagai input kosong. Form menolak submit ini dan mempertahankan rute, kata kunci asal, hasil dan chip. Kueri valid ditampilkan sebagaimana dikirim sesudah trim.
2. Normalisasi pencocokan ke lower case dan jadikan tanda baca/pemisah sebagai jeda token. Gabungkan spasi berulang. Perlakukan kata kunci nonkosong yang menghasilkan nol token sebagai kueri tanpa kecocokan. Jangan sisipkan input sebagai HTML.
3. Cocokkan hasil normalisasi kueri dengan label/alias jenis dari `categories.json.product_types`. Untuk kecocokan alias tepat, ambil produk jenis itu sebagai hasil langsung. Jika ada hasil langsung, tambahkan produk dengan relasi eksplisit `related_to_type_ids` sesudahnya dan labeli “Produk terkait”. Relasi hanya berasal dari bukti fungsi atau kompatibilitas dalam data, seperti kabel yang memang tercantum untuk laptop, dan tidak disimpulkan dari kemiripan nama. Saat tidak ada hasil langsung untuk alias, tampilkan no-query-match.
4. Untuk kueri lain, prioritaskan nama/model persis setelah normalisasi. Berikutnya cocokkan semua token utuh kueri terhadap gabungan nama, model jika ada, label serta alias jenis, dan merek. Filter token menggunakan huruf dan angka Unicode setelah pemisah menjadi spasi. SKU dan spesifikasi tidak wajib untuk matching. Aksesori yang diminta langsung melalui nama/model dapat menjadi hasil langsung. Urutkan ID produk secara leksikografis dalam setiap tingkat untuk hasil yang konsisten.
5. Pada snapshot 1.0.0, alias `laptop` dan `notebook` masing-masing menghasilkan 51 laptop langsung diikuti 6 produk terkait, total 57 tanpa filter. Angka tersebut berlaku pada dua alias ini. Listing induk Laptop berisi 51 produk dan Laptop Gaming 24. Kueri nama tepat `DATAFAST Kabel Power Laptop 1.8M` menampilkan kabel tersebut sebagai hasil langsung. Search ulang mengganti kueri tampilan sesuai §2. Produk yang cocok tetapi gugur karena filter hanya dapat dipulihkan melalui perubahan filter. Proses normalisasi dan ranking memakai aturan yang sama untuk klik dan Enter. Model tepat `AL14-44P-R1XH` menghasilkan hanya `kg-acer-al14-44p-r1xh`. Pada Search alias laptop/notebook dan listing induk Laptop, filter Acer dengan Rp10.000.000–Rp10.499.000 inklusif menghasilkan produk yang sama.

### Cakupan kategori dan perluasan

Resolusi rute membaca registry melalui pasangan induk–child. Kategori induk menggunakan `category_id` dan child menggunakan kedua ID. Kehadiran produk tidak menentukan apakah route dapat dibuka. Data baru yang valid otomatis ikut pengindeksan dari JSON pada build berikutnya. Kategori atau alias baru masuk melalui registry. Dropdown merek, jumlah dan hasil diturunkan dari base, tanpa tabel penghubung hardcoded pada halaman.

### Harga, merek, dan reset

| Input/aksi | Validitas dan aturan |
| --- | --- |
| Harga minimum/maksimum | Field teks, `inputmode=numeric`, Rupiah bulat. Pangkas whitespace tepi · terima digit ASCII dan bilangan dalam rentang 0 sampai bilangan bulat aman JavaScript. Field kosong berarti tanpa batas. Titik, koma, huruf, notasi eksponen, nilai negatif, dan nilai di luar batas aman invalid. Batas inklusif. Jika minimum = maksimum, hanya harga persis lolos. |
| Rentang terbalik | Jika dua batas ada dan minimum > maksimum, tandai minimum sebagai invalid untuk aturan lintas field. Tampilkan pesan “Harga minimum tidak boleh melebihi harga maksimum.” Fokus minimum. Untuk format invalid, tampilkan “Masukkan harga dalam Rupiah tanpa titik atau koma.” Fokus field invalid pertama sesuai urutan form. |
| Merek | Pilih satu `brand_id` dari merek yang hadir pada base listing, dengan label `brand` dan opsi “Semua merek”. Sumber opsi base, sehingga apply harga tidak menghilangkan opsi yang diperlukan untuk pemulihan. Validasi nilai URL/handler terhadap opsi base. Merek kosong berarti tanpa filter merek. |
| Terapkan filter | Validasi kedua field dan merek sebelum commit. Kriteria aktif digabung dengan AND · harga dan atribut masing-masing boleh dipakai sendiri atau bersamaan. Hasil Search mempertahankan ranking relatif. Daftar kategori memakai urutan ID produk. |
| Lepas satu filter | Chip Harga menghapus kedua batas · chip Merek menghapus merek. Commit perubahan dari applied saat ini. Sinkronkan ulang seluruh draft dan bersihkan error agar isian lama tidak ikut mengubah hasil. |
| Reset semua | “Hapus semua filter” menghapus applied dan draft, chip dan error lalu memulihkan base sesuai konteks. Pada panel mobile, aksi reset di luar panel tidak membuka/menutup panel yang sedang ada. |
| Edit/menutup panel | Draft dapat berbeda dari applied. Saat toggle menutup/membuka panel di entri yang sama, draft dan error dipertahankan. Saat pindah konteks, draft dibuang · saat POP/reload, draft diturunkan dari applied. |

Jika merek dari URL tidak sah, gunakan pemulihan URL di §2. Jika nilai merek draft tak dikenali saat submit, beri pesan “Pilih merek yang tersedia.” dan fokus Merek. **Applicability: Not Applicable — Outside Current PRD Scope.** CRUD persisten terhadap produk dan administrasi katalog berada di luar PRD §5. Katalog hanya dibaca oleh prototipe. Pengubahan form memengaruhi state tampilan.

## 4. Component States & Modals

| Komponen | State dan pemicu | Perilaku |
| --- | --- | --- |
| SearchForm | Default, editing, focus, invalid | Submit tersedia untuk memperlihatkan petunjuk. Setelah input valid, hapus pesan kueri kosong. |
| CategoryGroup / SubcategoryLink | Collapsed, expanded, hover, focus, pressed | Awal semua grup tertutup. Membuka grup menutup grup lain. Toggle mempertahankan fokus. Child dan tautan induk baru masuk urutan Tab ketika panel terbuka. Shift+Tab dapat meninggalkan panel. |
| FilterPanel | Desktop terbuka, mobile collapsed/expanded, draft, invalid | Toggle mobile mengubah visibilitas dan `aria-expanded`. Field tersembunyi keluar dari urutan fokus. Pesan invalid bertahan hingga nilai yang bermasalah diperbaiki atau draft direset. |
| ActiveFilters | Empty, 1 chip, 2 chip, focus | Ringkasan “Belum ada filter aktif” ketika tidak ada applied dan filter tersedia. Saat ada applied, status menampilkan nilai serta tombol lepas dan reset. Chip Harga menulis min–maks, “Mulai Rp…” atau “Hingga Rp…”. |
| ProductCard | Default, fallback gambar | Pakai media lokal kelas A/B sesuai DESIGN-SYSTEM §5 dan label ilustrasi untuk kelas B. Cadangkan slot stabil selama loading. Media yang hilang/tidak layak langsung ke fallback kelas C. Kegagalan decode atau muat beralih sekali ke fallback lokal pada slot yang sama per aset, tanpa retry loop atau hotlink provenance. Teks, fokus, urutan hasil dan fungsi filter tetap. Kartu bersifat informatif. |
| Button / BackHomeLink | Default, hover, focus, pressed | Tombol clear muncul ketika bermakna. Gunakan disabled hanya jika kondisi aplikasi sungguh memerlukannya. Validasi rutin berjalan melalui tombol aktif dan FormError. |
| EmptyState / FormError | No-query-match, category-empty, filter-empty, invalid-query, invalid-range, konteks URL invalid | Variasi dijelaskan oleh salinan spesifik dan tindakan sesuai §6. Status invalid form tidak mengganti daftar valid terakhir. |

**Filter pada smartphone.** Disclosure inline kompak adalah default. Saat tertutup, chip tetap terlihat dan field keluar dari urutan Tab. Toggle mempertahankan draft dan error serta fokus. Apply valid, invalid, reset dan pemulihan mengikuti INT-07–10/12. Pilih alternatif hanya dengan alasan usability dan bukti bahwa state, fokus, dismissal, keyboard, chip dan gate visibilitas tetap terpenuhi.

**Modal bawaan · Not Applicable.** Jalur PRD §5 dapat diselesaikan melalui disclosure inline. Jika alternatif B1 memakai overlay modal, spesifikasikan nama dialog, fokus awal, pembatasan Tab selama aktif, Escape/tombol tutup dan pemulihan ke trigger. Dismiss membuang tampilan overlay, mempertahankan draft/error dan applied sesuai toggle. Apply valid mengembalikan fokus ke Filter, sementara submit invalid mempertahankan overlay dan fokus pada field invalid pertama. Verifikasi pada B1-AC-03/09 sebelum penerimaan.

## 5. Calendar & Notification Behavior

**Applicability: Not Applicable — Outside Current PRD Scope.** Calendar, penjadwalan, reminder, email, push dan manajemen notifikasi berada di luar Product Discovery pada [PRD.md](PRD.md) §5. Heading, status hasil live, chip dan pesan inline adalah mekanisme umpan balik tugas sesuai §§1/6.

## 6. Feedback & Edge Cases Handling

| Interaction ID | Trigger | Preconditions | Response | UI State | Recovery | Related AC |
| --- | --- | --- | --- | --- | --- | --- |
| INT-01 | Fokus dan pilih Search atau kategori | Homepage | Kedua jalur tersedia independen dan mendahului Promo/Informasi toko. | Home default | Jalur lain tetap tersedia. | AC-01/05/12/13 |
| INT-02 | Klik “Cari” atau tekan Enter | Kueri valid | Buka/segarkan Search Results, dengan kueri dan jumlah. | Match / no-query-match | Edit SearchForm lagi. | AC-02/03/12 |
| INT-03 | Submit kueri kosong | SearchForm | FormError “Masukkan kata kunci untuk mencari produk.” Fokus field. | Invalid, hasil sebelumnya tetap | Ketik kata kunci valid dan submit. | AC-02/03/12 |
| INT-04 | Basis Search 0 hasil | Kueri valid | Pesan “Tidak ada produk untuk ‘{kata kunci}’.” Kontrol filter disembunyikan. | No-query-match | “Ubah kata kunci” fokus dan pilih teks input · submit lagi. | AC-03/12/13 |
| INT-05 | Basis Search berisi tipe langsung dan relasi | Alias jenis | Semua kecocokan langsung lebih dahulu · “Produk terkait” membedakan relasi. | Match | Sunting kueri atau gunakan filter. | AC-02/10 |
| INT-06 | Buka induk lalu pilih child atau tautan daftar induk | Grup tersedia | Heading dan base tepat sesuai rute. Induk mencakup child. | Category/base | Tautan kategori kontekstual atau BackHomeLink. | AC-04/11/12 |
| INT-07 | Terapkan atau ubah filter valid | Base berisi produk | Terapkan AND, sinkronkan chip dan jumlah. Fokus tetap tombol apply desktop · smartphone tutup panel dan fokus Filter. | Filtered atau filter-empty | Ubah filter atau lepas kriteria. | AC-06/07/08/12/13 |
| INT-08 | Submit harga invalid | Base atau filter terakhir valid | FormError sesuai §3 · fokus field invalid. URL, applied dan hasil terakhir tetap. Panel mobile tetap terbuka. | Draft-invalid | Perbaiki lalu terapkan ulang. | AC-09/12/13 |
| INT-09 | Filter valid menghasilkan 0 dari base berisi | Applied tidak kosong | Teks “Tidak ada produk yang cocok dengan filter aktif.” Chip, konteks dan jumlah tetap. | Filter-empty | “Ubah filter” buka panel jika perlu dan fokus Harga minimum · tersedia juga “Hapus semua filter”. | AC-08/12/13 |
| INT-10 | Lepas chip / reset semua | Salah satu applied aktif | Commit penghapusan dan perbarui ringkasan. Jika pemicu hilang, fokus chip tersisa, atau heading “Filter produk” desktop/toggle “Filter” smartphone bila semua habis. | Filtered / base | Filter dapat diterapkan kembali. | AC-07/08/12/13 |
| INT-11 | BackHomeLink atau Browser Back/Forward | Listing atau history valid | Link berlabel membuka Homepage bersih. POP memulihkan entri aktual dan konteks sesuai §2. | Home / context restored | Mulai jalur baru atau lanjutkan konteks. | AC-11/12/13 |
| INT-12 | Toggle mobile atau keyboard | Layout kecil, panel/disclosure tersedia | Expanded diumumkan · Tab hanya ke kontrol yang tampil. Setelah toggle fokus tetap pada tombol. Ukuran listing menyesuaikan. | Expanded/collapsed | Toggle dapat dibuka kembali dan chip di luar panel tetap tersedia. | AC-12/13 |
| INT-13 | Direct URL invalid | Kueri, kategori atau parameter filter tidak valid | Recovery sesuai §2. Untuk kategori valid dan filter URL invalid, pulihkan base dengan status inline. | Recoverable fallback | SearchForm, BackHomeLink atau FilterPanel sesuai konteks. | AC-03/07/11 |
| INT-14 | Buka kategori terdaftar tanpa produk | ID sah, basis 0 | “Belum ada produk di kategori ini.” Heading dan jumlah tetap. Kontrol filter tidak tampil. | Category-empty | Gunakan tautan kontekstual untuk tujuan sah atau “Kembali ke Beranda”. | AC-04/11/13 |
| INT-15 | Refresh listing dengan filter | URL dan dataset valid | Bangun ulang basis dan applied. Set draft dari applied. Abaikan browser storage. | Context restored | Perbaiki parameter tautan melalui mekanisme §2 jika invalid. | AC-06/07/11 |
| INT-16 | Aset tidak disetujui, tidak tersedia, atau gagal dimuat | Kartu memiliki data produk sah | Tampilkan fallback generik per jenis pada slot yang sama. Tanpa permintaan ke URL sumber. | Fallback gambar | Identitas, spesifikasi, dan harga produk tetap terbaca. | AC-10/12/13 |

### Matriks aksi dan transisi B1

| Aksi pengguna | Tujuan atau hasil | URL dan state | Fokus | Error atau pemulihan |
| --- | --- | --- | --- | --- |
| Cari dari Homepage atau kategori, atau kirim kueri baru dari Search | Search Results | Push dengan q terpangkas, tanpa filter warisan | H1 hasil | Whitespace tetap di form dan fokus field. Kueri tanpa hasil memakai INT-04. |
| Kirim ulang kueri yang persis sama setelah trim | Hasil dievaluasi ulang | Entri dan applied sama, draft kembali ke applied | Pemicu Search yang tersedia | Perbaiki kueri dengan input yang ada. |
| Pindah induk/child/saudara | Kategori sah dengan penanda lokasi | Push rute registry tanpa filter, draft maupun error lama | H1 kategori tujuan | Pasangan invalid memakai INT-13. Kategori sah kosong memakai INT-14. |
| Apply, lepas chip atau reset | Daftar pada konteks yang sama | Aksi filter valid memperbarui parameter via replace, invalid mempertahankan URL dan hasil terakhir | Sesuai INT-07–10 | Buka/edit panel atau reset dari empty-state. |
| Back/Forward atau refresh | Entri aktual atau konteks URL | POP memulihkan snapshot bila ada. Refresh merekonstruksi applied dan mereset UI transien | Pemicu snapshot bila tampak, fallback H1 saat POP. Initial load mengikuti urutan alami. | Invalid gunakan INT-13. Tautan Beranda selalu tersedia di listing. |
| File media gagal atau tidak eligible | Kartu yang sama dengan fallback lokal | Kelas C, URL dan hasil tidak berubah | Fokus tetap, slot stabil | Satu transisi ke fallback, tanpa request ulang ke sumber. |

Cakupan verifikasi ada di [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) §§2–5.
