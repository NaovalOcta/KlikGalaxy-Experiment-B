# UX-SPEC — KlikGalaxy Experiment B

**Versi** 0.4 · **Status** B1 Revised Draft — Pending Review · **Tanggal** 28 November 2026\
**Acuan** [PRD.md](PRD.md) v1.2, KlikGalaxy — Homepage Product Discovery UX Redesign\
**Tujuan** Menetapkan struktur informasi, isi halaman, alur, dan pemulihan untuk Product Discovery.

## 1. UX Overview & Objectives

**Visi UX.** Dari Homepage, Raka dapat langsung memilih antara mengetik kata kunci dan menelusuri kategori. Setelah masuk daftar, asal penelusuran tetap terbaca ketika ia mempersempit pilihan dan membatalkan filter. Raka adalah persona sintesis yang ingin menemukan dan membandingkan produk komputer sesuai kebutuhan dan anggaran. PRD tidak menetapkan usia maupun pekerjaan.

**PRD Requirement dan Research Evidence.** Hierarki awal yang lemah membuat pengguna memindai ulang halaman. Sintesis 10 jawaban pada PRD §1–2 menunjukkan maksud pencarian berbeda (U1/U6 dan U4/U8), keterlihatan Search (U5/U6/U10), kepadatan kategori serta halaman (U5/U6/U9/U10), kebutuhan mempersempit alternatif dan relevansi (U4/U5/U8), serta kendala smartphone (U3). Sumber ini melaporkan pengalaman pada situs eksisting. Efektivitas rancangan menunggu pengujian pengguna sesuai PRD §3.

| Dasar PRD | Keputusan desain Eksperimen B | Keterlacakan |
| --- | --- | --- |
| RI-01 · US-01 · G-01 | Dua area berlabel dan berfungsi sendiri. | FR-001, UXR-01, AC-01/11 |
| RI-02 · US-02 · G-01 | Search berlabel di awal. Tombol dan Enter menghasilkan daftar yang sama. | FR-002, FR-004, UXR-02/05, AC-02/03/05 |
| RI-03 · US-03 · G-02 | Induk dan subkategori berlabel, dengan tindakan buka daftar induk yang eksplisit. | FR-003, UXR-03/05, AC-04/11 |
| RI-04 · US-04 · G-03 | Search dan kategori mendahului promosi dan informasi toko. | FR-004, UXR-02/04, AC-05 |
| RI-05 · US-05 · G-04 | Harga dan merek bisa dipakai sendiri atau bersama pada kedua daftar. | FR-005, UXR-05/06/07, AC-06–10/13 |

**Tujuan B1 Storefront.** Bentuk prototipe akademik product discovery dengan identitas toko yang jelas, dua titik masuk utama yang segera dikenali, kategori yang mudah dijelajahi, informasi produk yang muncul lebih awal, serta filter dan pemulihan yang konsisten. Ukur keterlihatan awal nama/harga, keterjangkauan Search, dan perpindahan kategori melalui [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) §§2–5. Ukuran usability peserta tetap mengikuti PRD §3.

### Catatan observasi live

Sesi browser 21 November 2026 WIB. D = 1440 × 900 CSS px, M = 390 × 844 CSS px. URL pada tabel adalah halaman publik yang diamati atau tautan induknya. Kolom tangkapan layar merujuk pada inspeksi sesi browser.

| Evidence ID | URL | Tanggal | Viewport | Halaman/State | Observasi live | Tangkapan layar | Requirement | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OBS-01 | [Beranda](https://klikgalaxy.com/) | 21-11-2026 | D | Homepage, awal | Wordmark Galaxy Solusindo beraksen kuning pada header gelap dan menyatu dengan gambar promosi. Deret promo mendahului badan tiga kolom. Categories di kiri, banner utama di tengah, Search kecil di kanan, bersama Login dan Information. Body computed font: Verdana, Arial, sans-serif. | Tampilan awal diperiksa | FR-004, AC-05 | Verified |
| OBS-02 | [laptop](https://klikgalaxy.com/search.php?keyword=laptop) | 21-11-2026 | D | Search, Enter lalu klik Search ulang | Kueri dan jumlah sampel sama, 209 hasil. Urutan awal yang tampak mencakup kabel, dudukan dan pelindung layar. Nama, gambar, harga dan tindakan produk tampak di daftar. Ada kontrol Urut berdasarkan. Kesetaraan seluruh katalog live belum diukur. | DOM dan struktur halaman | FR-002, AC-02/10 | Verified |
| OBS-03 | [Kueri model](https://klikgalaxy.com/search.php?keyword=G634JZR-I948M6G-O) · [Kueri aksesori](https://klikgalaxy.com/search.php?keyword=kabel%20power%20laptop) · [Kueri kosong hasil](https://klikgalaxy.com/search.php?keyword=zzklikgalaxyqvx742) | 21-11-2026 | D | Search ulang, tiga kueri | Model menghasilkan satu kecocokan. Kueri aksesori diawali kabel yang cocok dan memuat hasil lain. Kueri uji ketiga menampilkan konteks dan 0 hasil. Kotak Search tersedia lagi dengan input kosong pada halaman baru. Browser Back membuka hasil aksesori sebelumnya. | DOM dan URL | FR-002, AC-02/03/11 | Verified |
| OBS-04 | [Notebook](https://www.klikgalaxy.com/notebook/) · [Tautan child ASUS](https://www.klikgalaxy.com/notebook/asus-199/) | 21-11-2026 | D, M | Kategori induk dan child | Notebook dapat dipilih dan menuju listing berjudul Notebook. DOM memiliki daftar anak merek (misalnya ASUS, HP, LENOVO). Navigasi langsung melalui tautan anak ASUS yang teramati berakhir di listing Notebook induk dalam sesi ini. Hasil dan konteks khusus subkategori belum terverifikasi. | DOM, heading, URL akhir | FR-003, AC-04 | Partially Verified |
| OBS-05 | [Search Results](https://klikgalaxy.com/search.php?keyword=laptop) · [Notebook](https://www.klikgalaxy.com/notebook/) | 21-11-2026 | D, M | Listing Search dan kategori | Urut berdasarkan teridentifikasi. Filter rentang harga/atribut tidak ditemukan pada kontrol dan tampilan yang diperiksa. Apply, chip, reset, dan pemulihan filter live belum dapat diverifikasi. | DOM dan kontrol form | FR-005, AC-06–09 | Partially Verified |
| OBS-06 | [Beranda](https://klikgalaxy.com/) · [Search tanpa hasil](https://klikgalaxy.com/search.php?keyword=zzklikgalaxyqvx742) · [Notebook](https://www.klikgalaxy.com/notebook/) | 21-11-2026 | M | Homepage, hasil kosong dan listing induk | Ketiganya terukur selebar 950 CSS px di dokumen pada viewport efektif 390 × 844. Input Search mulai sekitar x=787 dan memerlukan gulir horizontal atau pemindahan fokus. Tautan Notebook di kolom kiri bisa diaktifkan. Pada hasil kosong, Tab dari input mencapai image-submit dan outline terhitung muncul. Label programatis input dan akses submenu sentuh/keyboard belum tervalidasi penuh. | DOM, geometri, dan sampel fokus | NFR-001/002, AC-12/13 | Partially Verified |

**Validation Needed.** Audit live mencakup sampel, tanpa pengukuran kontras menyeluruh, perangkat fisik, atau audit aksesibilitas formal. Tanda visual kuning dan gelap teramati. Nilai warna resmi, font brand, dan aset logo mandiri yang boleh dipakai masih perlu konfirmasi. Taksonomi rancangan adalah klasifikasi Product Discovery. Rekaman produk berasal dari halaman detail KlikGalaxy, dengan provenance yang terpisah dari temuan riset. Keberhasilan uji QA prototipe dan keberhasilan peserta adalah pengukuran yang berbeda.

## 2. User Scenarios & User Journey

| Scenario ID | User Goal | Entry Point | Trigger | Main Task | Expected Outcome | Obstacle | Recovery | Related Requirement |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SC-01 · F-01 | Menemukan jenis atau model yang sudah diketahui. | Homepage | Melihat Search berlabel “Cari produk”. | Ketik “laptop” atau model “AL14-44P-R1XH”, lalu tekan Enter atau “Cari”. | Search Results menyebut kueri dan memprioritaskan kecocokan langsung. | Kueri kosong, terlalu spesifik, atau hasil aksesori mirip. | Isi kolom yang diberi pesan, sunting kueri dan cari ulang, bedakan jenis dan urutan hasil. | FR-001/002/004, UXR-01/02/05, AC-01–03/05 |
| SC-02 · F-02 | Melihat alternatif laptop kerja atau seluruh laptop. | Homepage | Melihat “Jelajahi kategori”. | Buka grup Laptop, pilih Laptop Kerja atau “Lihat semua Laptop”. | Category Product Listing menunjukkan kelompok tepat dan cakupan produk sesuai. | Label induk dan subkategori tampak serupa atau pilihan awal keliru. | Baca label tujuan, pilih induk atau saudara dari listing B1 bila tersedia, atau kembali ke beranda untuk memulai lagi. | FR-001/003/004, UXR-01/03/04/05, AC-01/04/05/11 |
| SC-03 · F-03 | Menemukan pilihan sesuai harga atau merek. | Salah satu daftar | Melihat “Filter produk” atau “Filter”. | Isi rentang dan/atau pilih merek, terapkan, baca chip serta hasil. | Daftar memperlihatkan produk yang memenuhi kriteria dan tetap menamai konteks asal. | Harga terbalik atau kombinasi yang sah menghasilkan 0 produk. | Perbaiki batas tanpa kehilangan hasil valid, ubah filter, lepas chip, atau “Hapus semua filter”. | FR-005, UXR-05/06/07, NFR-003, AC-06–10/13 |

**Before.** Pengguna membawa kebutuhan, anggaran dan tingkat kepastian. **During, Moment of Truth.** Pada tampilan awal, pengguna membedakan Search langsung dari eksplorasi kategori dan dapat memilih salah satu tanpa menyelesaikan jalur lain. **After.** Pengguna membaca konteks, membandingkan informasi antarkartu, menyaring alternatif dan pulih jika hasil kosong. Tujuan tugas selesai pada daftar yang relevan atau berhasil dipersempit.

**Variasi B1 pada alur yang sama.** Dari kategori yang sudah difilter, pengguna bisa memulai pencarian model tanpa kembali ke Homepage. Dari Laptop Gaming, pengguna bisa menelusuri Laptop atau Laptop Kerja secara langsung. Pada Search Results, pengguna bisa memperbaiki kueri di tempat dan melanjutkan penelusuran. Riwayat mengembalikan konteks sebelumnya beserta filter terapan bila ada. Detail transisi ditetapkan di [INTERACTION.md](INTERACTION.md) §2.

## 3. Information Architecture & Sitemap

```mermaid
flowchart TD
  H["Homepage"]
  S["Search Results"]
  C["Category Product Listing"]
  H -->|"Cari produk"| S
  H -->|"Pilih kategori atau subkategori"| C
  S -->|"Kembali ke Beranda"| H
  C -->|"Kembali ke Beranda"| H
  S -->|"Cari ulang atau filter"| S
  C -->|"Cari produk (B1)"| S
  C -->|"Filter, induk, atau saudara (B1)"| C
```

| Elemen | Lokasi dan hubungan |
| --- | --- |
| Identitas | Header bersama. Wordmark mengarah ke Homepage. |
| Search | Akses Search di Homepage, Search Results dan Category Product Listing. Utamakan pola bersama yang ringkas atau pola setara yang langsung dapat ditemukan dan digunakan dari masing-masing konteks. Search Results menampilkan kueri di H1 dan menyediakan input yang dapat disunting. |
| Kategori | CategoryNav di Homepage. Dari daftar induk, tawarkan child yang sah. Dari daftar child, sediakan tautan ke induk dan saudara yang tersedia. Tunjukkan lokasi aktif dan beri label tujuan yang jelas. Gunakan `order` dan relasi dari `shared-data/categories.json`, termasuk kelompok terdaftar yang kosong. Jika perpindahan ke cabang lain disediakan, gunakan registry yang sama. |
| Konteks | ListingContext dengan H1 dan penghitung hasil. Category Product Listing memakai `Kategori: {induk}` atau `Kategori: {induk} / {subkategori}`. |
| Jalur kembali | BackHomeLink “Kembali ke Beranda” di kedua daftar. Riwayat browser memiliki aturan pemulihan per entri di INTERACTION §2. |
| Konten sekunder | Promosi dan informasi toko sesudah jalur discovery di Homepage. Keterangan prototipe dapat ditempatkan pada area informasi atau footer. Materi tambahan mengikuti §4. |

| Induk rancangan | Subkategori, urutan | Tujuan induk |
| --- | --- | --- |
| Laptop | Laptop Kerja, Laptop Gaming | “Lihat semua Laptop” berisi item bertag induk Laptop, termasuk kedua child. |
| Komponen PC | SSD | “Lihat semua Komponen PC” berisi item bertag Komponen PC, termasuk SSD. |
| Aksesori | Kabel Daya, Dudukan Laptop | “Lihat semua Aksesori” berisi item bertag Aksesori, termasuk kedua child. |

Klasifikasi rancangan berorientasi jenis atau penggunaan. Nama kategori sumber tersedia di `source_category` dan `source_subcategory`, sedangkan keanggotaan listing berasal dari `category_id` serta `subcategory_id`. Contoh terverifikasi: Notebook → Laptop / Laptop Kerja untuk Acer Aspire Lite 14 AL14-44P-R1XH. Registry juga mendokumentasikan label sumber yang dapat menjadi kandidat pemetaan. Cabang SSD dan aksesori memerlukan pemeriksaan jenis produk sebelum produk dimasukkan.

**Snapshot bersama 1.0.0 — Frozen.** Katalog memuat 100 produk terverifikasi dari 31 merek. Lima subkategori terisi: 27 Laptop Kerja, 24 Laptop Gaming, 26 SSD, 20 Kabel Daya, dan 3 Dudukan Laptop. Nama serta urutan kategori diambil dari registry. Disclosure induk menampilkan child dan tautan “Lihat semua {induk}”. Induk terdaftar tanpa child membuka daftar induk langsung. Dalam snapshot berikutnya, kategori sah dengan basis kosong tetap bisa dibuka.

## 4. Page Specifications & User Flows

### Homepage

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan dan masuk | Mulai Product Discovery melalui URL awal, Header, BackHomeLink, atau riwayat browser. |
| Hierarki serta isi | Pertahankan identitas KlikGalaxy/Galaxy Solusindo, H1 dan dua jalur discovery yang terlihat sejak awal desktop. Tampilkan kategori menurut jenis atau tugas dengan nama serta petunjuk tujuan yang jelas. Kelompokkan promosi dan informasi toko setelah akses utama. Salinan B0 “Sorotan produk komputer” dan “Galaxy Solusindo (Gasol) · Malang dan Surabaya” dapat dipakai bila masih relevan. |
| Tindakan utama | “Cari”/Enter atau perluas grup dan pilih induk/subkategori. Aktivasi grup hanya membuka panel. Awal semua grup tertutup, satu grup terbuka pada satu waktu. |
| Tindakan sekunder dan state | Header mengarah ke beranda. State Search idle, editing, invalid. CategoryNav collapsed atau expanded. Informasi toko dan promosi tampil sebagai konteks sekunder. Materi tambahan di bawah ini bersifat opsional. |
| Pemulihan | Kueri kosong tetap di halaman dan fokus ke input. Panel dapat ditutup dan pilihan ulang tersedia. |
| Desktop / smartphone | Dua kolom B0 menjadi salah satu komposisi desktop yang dapat dipakai. Pada smartphone, tempatkan akses discovery lebih dahulu, dengan Search sebelum kategori dalam urutan baca. Jaga alur baca, label dan keterjangkauan. Komposisi, visual kategori dan penempatan sekunder dipilih berdasarkan kebutuhan B. |
| Rujukan | FR-001–004, UXR-01–05/07, AC-01–05/11–13. |

Rak kurasi sesuai tugas, eksplorasi kategori tambahan, editorial singkat, kampanye simulasi dan footer yang lebih lengkap boleh dipakai bila memberi nilai bagi discovery. Gunakan produk/kategori yang ada dan tujuan dalam tiga template. Konten yang tidak beraksi tampil sebagai konten informatif. Jumlah dan susunan komponen mengikuti komposisi B, dengan dua jalur awal tetap dominan. Lihat [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) §5 dan B1-AC-04.

### Search Results

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan dan masuk | Memeriksa hasil relevan, mencari ulang, mempersempit pilihan. Masuk dari SearchForm, URL valid, atau riwayat. |
| Hierarki serta isi | Identitas dan BackHomeLink, ListingContext, Search yang dapat disunting dan status filter/hasil harus terjangkau. Atur ruang agar nama dan harga produk muncul lebih dini. Gunakan ProductCard atau EmptyState sesuai keadaan. |
| Tindakan utama | Sunting kueri dan “Cari”/Enter. Terapkan, ubah dan lepas filter. Kartu memuat nama penuh, jenis, merek, model jika tersedia, maksimal dua spesifikasi ringkas yang terverifikasi, serta harga aktif snapshot berlabel “Harga simulasi”. Jenis media mengikuti kebijakan [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) §5. Semua kartu B0 memakai fallback ikon jenis pada snapshot 1.0.0. Kartu aksesori yang termasuk hasil terkait diberi label “Produk terkait”. Kartu bersifat informatif. |
| Tindakan sekunder dan state | BackHomeLink. Base, matched, filtered, no-query-match, filter-empty dan draft-invalid. Bila kueri tanpa kecocokan, sembunyikan kontrol filter yang tidak dapat memulihkan daftar dan tampilkan tindakan “Ubah kata kunci”. |
| Pemulihan | “Ubah kata kunci” memfokuskan dan memilih isi input. Hasil kosong karena filter menawarkan “Ubah filter” dan “Hapus semua filter” dengan kueri tetap terlihat. |
| Desktop / smartphone | Filter dalam sidebar kiri pada desktop, rincian hasil di kanan. Smartphone menempatkan toggle Filter dan ActiveFilters sebelum kartu. Form cari ulang tetap tersedia pada halaman yang sama. |
| Rujukan | FR-002/005, UXR-05/06/07, NFR-001–003, AC-02/03/06–13. |

### Category Product Listing

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan dan masuk | Meninjau alternatif dalam cakupan induk/child, lalu menyaring. Masuk dari Homepage, tautan kategori kontekstual, URL valid, atau riwayat. |
| Hierarki serta isi | Identitas, BackHomeLink, Search, penanda lokasi dengan H1 induk atau induk/child, tautan kategori kontekstual, status filter/jumlah dan ProductCard atau EmptyState. |
| Tindakan utama | Terapkan, ubah dan lepas filter. Informasi kartu identik dengan Search Results. Lanjutkan ke induk, child atau saudara yang relevan sesuai §3, atau mulai kueri baru langsung dari daftar. |
| Tindakan sekunder dan state | BackHomeLink. Base, category-empty, filtered, filter-empty, draft-invalid. Kelompok terdaftar tanpa produk menampilkan heading, 0 hasil dan pilihan kategori lain. Rute tak dikenali menampilkan pesan pemulihan tersendiri. |
| Pemulihan | “Ubah filter” atau “Hapus semua filter” memulihkan filter-empty dalam kategori yang sama. Kategori kosong tetap menawarkan jalur kategori yang sah dan “Kembali ke Beranda” untuk memulai ulang. |
| Desktop / smartphone | Layout dan urutan status identik dengan Search Results. H1 membungkus agar hierarki kategori tetap terbaca. |
| Rujukan | FR-003/005, UXR-03/05/06/07, NFR-001–003, AC-04/06–13. |

| Flow | Langkah, percabangan, titik akhir |
| --- | --- |
| F-01 | Homepage → isi Search → klik atau Enter. Input kosong tetap di form. Kueri valid membuka Search Results. Kecocokan ditampilkan menurut maksud dan urutan · kueri tanpa hasil menyediakan cari ulang. Titik akhir: daftar relevan untuk kueri tugas. |
| F-02 | Homepage → buka CategoryGroup → pilih SubcategoryLink atau “Lihat semua {induk}” → Category Product Listing. Induk mencakup anggotanya termasuk keturunan, child hanya cakupan child. Jika kategori sah tetapi kosong, konteks tetap terlihat dan pengguna dapat kembali untuk memilih yang lain. Titik akhir: daftar kelompok yang dimaksud. |
| F-03 | Salah satu daftar → buka Filter pada smartphone atau langsung gunakan FilterPanel desktop → isi harga/merek → terapkan. Invalid mempertahankan hasil valid terakhir. Hasil valid menyempit atau kosong. Ubah filter, lepas chip, atau reset · daftar dasar konteks yang sama kembali ketika semua dilepas. Titik akhir: daftar sesuai kriteria, atau daftar dapat dipulihkan. |

## 5. UX Requirements & Guidelines

| ID | Penerapan |
| --- | --- |
| UXR-01 | SearchForm dan CategoryNav memiliki heading/tindakan berbeda. Pengguna tidak diwajibkan mengisi satu untuk memakai yang lain. |
| UXR-02 | Tampilkan akses Search dan setidaknya kontrol grup kategori di tampilan awal desktop. Gunakan ukuran, penempatan dan ruang untuk prioritas discovery. |
| UXR-03 | Tampilkan nama induk, child di bawah induk terbuka, dan tautan daftar induk eksplisit. Cantumkan nama kelompok yang sama di H1 daftar. |
| UXR-04 | Kelompokkan konten per fungsi dengan heading. Promo sekunder berada sesudah discovery dan tidak menutupi kontrol. |
| UXR-05 | Heading dan jumlah hasil mengonfirmasi tujuan. ActiveFilters menamai kriteria yang berlaku. Gunakan salinan yang berbeda untuk hasil kosong dari kueri dan hasil kosong dari filter. |
| UXR-06 | Gunakan ProductCard, PriceDisplay, FilterPanel, ActiveFilters dan EmptyState yang sama. Nama, jenis, merek, spesifikasi ringkas dan harga pada posisi berulang agar alternatif bisa dibandingkan secara visual. |
| UXR-07 | Di 390 × 844, Search dan kategori berada vertikal, filter dapat dibuka tanpa menutup hasil dengan modal, chip dan pemulihan tetap bisa dijangkau dengan gulir vertikal. |

Feedback harus terbaca sebagai teks dan perubahan konteks diumumkan dengan fokus atau status. Gunakan urutan Tab logis dan kontrol semantik. Pertahankan konteks listing saat apply, reset atau invalid. Tautan beranda eksplisit membuka keadaan awal. Browser Back memulihkan konteks entri yang dituju sesuai INTERACTION §2. Gunakan satu prototipe web responsif. Observasi keterlihatan dan pola visual diuji terpisah dari metrik usability PRD §3.

### Visibilitas informasi produk dan konteks akademik B1

Utamakan identitas produk dan harga, lalu metadata perbandingan yang relevan dan visual yang sesuai. Status hasil, navigasi dan chip filter tetap jelas dan dapat dijangkau. Pilih densitas kartu dan susunan awal yang membuat nama lengkap serta harga produk pertama terlihat utuh tanpa gulir pada skenario Search `laptop` di 390 × 844 dan 1440 × 900. Jangan potong nama atau mengurangi akses Search, navigasi dan filter untuk memenuhi ukuran. Protokol pengukuran ada di [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md) §3 (B1-AC-05). Gunakan panel filter kompak sebagaimana kontrak INTERACTION §4.

Tampilkan keterangan “Prototipe akademik” pada area informasi pendukung yang mudah ditemukan dari ketiga konteks. Gunakan “Harga simulasi” pada harga dan label “Simulasi promosi” jika menampilkan kampanye simulasi. Label media representatif mengikuti DESIGN-SYSTEM §5. Pertahankan nama sumber dari katalog, termasuk frasa yang memang tercatat pada nama produk. Konten tambahan bebas dari klaim diskon, stok, rating, endorsement, atau promosi aktif yang tidak dapat dibuktikan.

### Matriks keterlacakan PRD

| Requirement | Alur dan dokumentasi pelaksana | Kriteria produk |
| --- | --- | --- |
| FR-001 | F-01/F-02, hierarki Homepage dan kontrak navigasi INTERACTION §2. | AC-01, AC-11 |
| FR-002 | F-01, SearchForm dan relevansi INTERACTION §§2–3. | AC-02, AC-03, AC-10 |
| FR-003 | F-02, scope keturunan dan tautan tujuan INTERACTION §2. | AC-04, AC-10, AC-11 |
| FR-004 | F-01/F-02, area discovery dan susunan sekunder DESIGN-SYSTEM §§1/3–4. | AC-01, AC-05 |
| FR-005 | F-03, kriteria kombinasi dan pemulihan INTERACTION §§3/6. | AC-06, AC-07, AC-08, AC-09, AC-10 |
| NFR-001 | Keyboard, fokus dan status tekstual, DESIGN-SYSTEM §6. | AC-12 |
| NFR-002 | Responsivitas F-01–F-03, DESIGN-SYSTEM §§3–4. | AC-13 |
| NFR-003 | Harga dan katalog simulasi, ACCEPTANCE-CRITERIA §§4–5. | AC-06, AC-07, AC-08, AC-09, AC-10 |

## 6. Empty States & Error Prevention

| Keadaan | Pesan dan tindakan | Dampak |
| --- | --- | --- |
| Search tanpa kecocokan | “Tidak ada produk untuk ‘{kata kunci}’.” Tindakan “Ubah kata kunci”, lalu “Cari” atau Enter. | Tetap menampilkan kata kunci asal dan 0 hasil. |
| Kata kunci kosong/whitespace | “Masukkan kata kunci untuk mencari produk.” Fokus SearchForm, koreksi secara langsung. | URL, daftar dan filter aktif tetap. |
| Kategori terdaftar tanpa produk | “Belum ada produk di kategori ini.” dengan navigasi kategori yang berlaku dan “Kembali ke Beranda”. | Konteks kategori tetap, 0 hasil dan kontrol filter tidak ditampilkan. |
| Filter tanpa kecocokan | “Tidak ada produk yang cocok dengan filter aktif.” Tindakan “Ubah filter” dan “Hapus semua filter”. | Judul, chip, 0 hasil dan konteks asal tetap. |
| Harga invalid | “Masukkan harga dalam Rupiah tanpa titik atau koma.” atau “Harga minimum tidak boleh melebihi harga maksimum.” | Fokus ke field pertama yang bermasalah. Nilai draft dapat diedit. Hasil, konteks dan chip terakhir tetap. |
| Reset | “Hapus semua filter” membersihkan kriteria dan draft, memulihkan daftar dasar serta jumlah hasil. | Fokus stabil, tanpa pindah halaman. |
| URL tanpa konteks valid | “Pencarian belum memiliki kata kunci.” dengan SearchForm, atau “Kategori tidak ditemukan.” dengan BackHomeLink. | Pemulihan berada di tiga template yang sama. |

Gunakan label yang terlihat untuk batas minimum, maksimum dan merek. Harga boleh memiliki satu batas atau dua batas inklusif. Kriteria baru berlaku sesudah “Terapkan filter”. Pesan dan fokus divalidasi menurut INTERACTION §§3–6 serta AC-03/08/09/12.
