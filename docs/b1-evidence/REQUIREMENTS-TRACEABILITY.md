# Matriks keterlacakan B1

Kandidat lokal **0.2.0** dari `e9d8b22858beabab551fb8fe5ecf29884ecc0d5c` pada `development`. PASS berlaku untuk skenario, viewport, dan bukti yang dirujuk. Audit keahlian dan sign-off pemilik memiliki lingkup masing-masing. [Laporan B1](REPORT.md) · [PRD v1.2](../PRD.md) · [Acceptance Criteria 0.4](../ACCEPTANCE-CRITERIA.md)

**Kode bukti.** D merujuk [tes discovery](../../tests/discovery.spec.ts), B1 merujuk [tes storefront](../../tests/b1-storefront.spec.ts), V merujuk [fixture katalog](../../tests/catalog-variants.spec.ts), DS merujuk [tes kontras](../../tests/design.spec.ts), VT merujuk [tes model](../../src/features/discovery/model/), dan S merujuk [hasil audit HTTP](browser-audit.json). Tabel pengukuran dan tangkapan layar ada di [indeks bukti](evidence-index.md).

## Persyaratan PRD

| ID | Implementasi dan hasil | Verifikasi | Status |
| --- | --- | --- | --- |
| FR-001 / F-01, F-02 | `HomePage`, `SiteHeader`, `CategoryNav`. Kedua jalur dapat dimulai sendiri dan memberi konteks tujuan. | D AC-01, S01, S05–06 | PASS |
| FR-002 / F-01 | `SearchForm`, `model/catalog`, `ProductListing`. Klik/Enter setara, ranking disusun menurut alias dan kecocokan, pesan kosong punya tindakan. | D AC-02/03, S01–04, VT | PASS |
| FR-003 / F-02 | `CategoryNav`, `CategoryContextNav`, `DiscoveryPage`. Tiga induk dan lima subkategori sesuai distribusi, pemulihan invalid dan kategori sah kosong. | D AC-04/11 dan INT-13, S05/06, V | PASS |
| FR-004 | `HomePage`, `SiteHeader`, `index.css`. Search dan kategori tampak sebelum editorial, informasi toko setelahnya. | D AC-01/05, B1 AC-04, galeri awal | PASS |
| FR-005 / F-03 | `ProductListing`, `FilterPanel`, `model/filters`. Harga dan satu merek independen atau AND, fokus, URL, pemulihan dan hasil valid terakhir. | D AC-06–09, S07–12, VT | PASS |
| UXR-01 | Search berlabel dan disclosure kategori dibedakan serta independen. | D AC-01, S01/05 | PASS |
| UXR-02 | Header arang dan CTA kuning mendahului kartu kategori dan editorial. | `index.css`, D AC-05, screenshot Home | PASS |
| UXR-03 | Registry menjaga urutan, relasi dan konteks. Cross-links mengarah ke induk dan saudara. | D AC-04, B1 AC-02, S05–06 | PASS |
| UXR-04 | Beranda mengelompokkan pencarian, kategori, editorial, dan informasi toko. | `HomePage`, D AC-05, halaman penuh | PASS |
| UXR-05 | H1, status live, chip, pesan empty dan error inline menandai keadaan. | `ProductListing`, D AC-03/06–09, S03/04, S07–11 | PASS |
| UXR-06 | `ProductCard`, `FilterPanel`, chip dan pemulihan dipakai pada kedua daftar. | D AC-10, S `card-catalog-and-fallback`, galeri dua daftar | PASS |
| UXR-07 | Jalur penelusuran, chip dan pemulihan bisa digunakan di 390 × 844. Panel mobile inline dan fokus kembali ke toggle setelah apply. | D AC-12/13, S07–11, screenshot smartphone | PASS |
| NFR-001 | Skip link, kontrol native, label, fokus, teks validasi, ukuran target dan reduced motion. | DS, D AC-12, S A11Y, matriks geometri | PASS pada cakupan lokal |
| NFR-002 | Tiga alur di dua viewport utama, matriks enam ukuran, sampel reflow, dan breakpoint mempertahankan draf. | D AC-13, S, galeri enam viewport | PASS |
| NFR-003 | Produk dan harga sesuai oracle, aset lokal dan **Harga simulasi**. Promosi disimulasikan. | D AC-06–10, S kartu/aset, VT, checksum Frozen | PASS |

## AC bersama

| ID | Kriteria | Hasil kandidat | Bukti | Status |
| --- | --- | --- | --- | --- |
| AC-01 | Dua jalur independen | Search model dari Beranda menuju satu produk. Kategori Laptop Kerja terbuka dari draf Search kosong dan memuat 27. | D AC-01/04, S01, S05–06 | PASS |
| AC-02 | Klik dan Enter, konteks dan relevansi | ID berurutan setara untuk alias, model dan nama. Lapisan 51 langsung lalu 6 terkait berlabel. Kabel dengan nama persis merupakan hasil langsung. | D AC-02/10, S01/02, VT | PASS |
| AC-03 | Pemulihan kueri kosong hasil | 0 hasil terkait kueri, pemilihan teks melalui **Ubah kata kunci**, lalu hasil model tepat. Whitespace mempertahankan filter dan URL. | D AC-03, S03/04 | PASS |
| AC-04 | Induk dan anak sesuai cakupan registry | Delapan daftar valid sesuai oracle ID. Pasangan tidak sah ditolak. Kelompok sah kosong tetap memiliki heading, jumlah dan pemulihan. | D AC-04, S kategori, V | PASS |
| AC-05 | Prioritas visual discovery | Pada desktop, Search dan tombol kategori terlihat di awal. Editorial dan informasi toko muncul sesudahnya. | D AC-05, galeri Home | PASS |
| AC-06 | AND, inklusif, konteks dan kriteria | Harga atau merek sendiri dan kombinasi diverifikasi pada dua daftar. Rp10.000.000–Rp10.499.000 + Acer menghasilkan satu ID referensi. | D AC-06, S07–11, VT | PASS |
| AC-07 | Ubah, lepas, reset | Hasil dan chip sinkron. Reset memulihkan 57 atau 51. Draf diselaraskan, URL memakai replace. | D AC-07/11, S07–12 | PASS |
| AC-08 | Filter tanpa hasil dan pemulihan | Kedua jenis daftar menunjukkan penyebab dan dua aksi recovery. **Ubah filter** fokus ke minimum. Reset kembali ke basis. | D AC-08, S07–11, screenshot empty | PASS |
| AC-09 | Tolak rentang/format invalid | Rentang terbalik, negatif, pemisah, eksponen dan integer tidak aman ditolak. Hasil dan URL bertahan. Nilai nol sah sebagai maksimum. | D AC-09, S07–11, VT | PASS |
| AC-10 | Pola dan data lintas listing | Kartu bersama mempertahankan nama penuh, harga aktif, label dan media sesuai manifest. Kondisi Search dan kategori memiliki judul masing-masing. | D AC-10, S kartu, screenshot Acer | PASS |
| AC-11 | Beranda dan riwayat | Beranda bersih, POP memulihkan konteks, applied, pemicu dan posisi. Refresh menggunakan URL. Storage diblokir dalam uji. | D AC-11, B1 AC-02, S12 | PASS |
| AC-12 | Kontrol, keyboard, fokus, status | Tab, Shift+Tab, Enter, Space, skip link, fokus recovery, status jumlah, error dan kontras sampel. | D AC-12/13, DS, S A11Y | PASS |
| AC-13 | Desktop dan smartphone | Tiga alur dan pemulihan filter pada kedua daftar di 1440 × 900 dan 390 × 844. | D AC-13, S, galeri | PASS |

## Gate B1

| ID | Kriteria dan implementasi | Hasil aktual dan verifikasi | Status |
| --- | --- | --- | --- |
| B1-AC-01 | Relevansi, ID, kategori dan filter | S01/02, D ranking dan filter, B1 notebook. Alias 57 dengan 51 + 6 terurut, kabel langsung, model tepat satu, Laptop 51, Gaming 24, Acer gabungan satu. | PASS |
| B1-AC-02 | Search tiga konteks, kategori kontekstual dan history | `SiteHeader` dan `CategoryContextNav`. E2E pada dua viewport memeriksa push tanpa filter warisan, identical mempertahankan applied, whitespace, fokus Back dan reload. | PASS |
| B1-AC-03 | Regresi discovery, filter, state dan pemulihan | D F-01–03, INT-13/14, V, S07–12. Harga/merek sendiri dan bersama, edit, chip, reset, invalid, draf lintas breakpoint dan pemulihan fokus. | PASS |
| B1-AC-04 | Storefront independen dan konteks simulasi | Arang/kuning, discovery dari layar awal, editorial B, label simulasi, footer akademik, serta tautan menuju subkategori. B1 AC-04 dan inspeksi galeri. | PASS |
| B1-AC-05 | Nama dan harga pertama terlihat utuh | Acer Aspire Lite 14 berada pada urutan yang sama. Batas geometris, hit test dan inspeksi visual lulus pada 390 × 844 dan 1440 × 900, posisi scroll 0. | PASS |
| B1-AC-06 | Kartu konsisten | Komponen yang sama pada kedua listing. Di viewport utama dan tablet, nama membungkus, foto dan fallback stabil, harga simulasi terbaca, maksimal dua spesifikasi. D, S, inspeksi galeri. | PASS |
| B1-AC-07 | Aset eligible dan fallback lokal | 13 WebP produk dan 1 editorial didekode dan cocok dengan hash. 95 jalur B dan 5 C, tanpa hotlink. Simulasi 404/decode lulus pada dua viewport. Cabang foto A tidak berlaku pada katalog ini. | PASS |
| B1-AC-08 | Enam ukuran dan transisi breakpoint | 50 capture, 42 sel inti dan 8 tambahan, dokumen tanpa overflow horizontal, target terukur, draft/fokus tetap. | PASS |
| B1-AC-09 | Aksesibilitas dan interaksi | Label, landmark, fokus, target, status, kontras sampel dan reduced motion. Reflow 320/720 CSS px. Cakupan Chrome dan keyboard. | PASS |
| B1-AC-10 | Build, suite dan runtime lokal | Typecheck, lint, 34 VT, 27 E2E, build, 24 audit HTTP, direct route, reload, dekode dan diagnostik. [Rekaman](evidence-index.md) | PASS |
| B1-AC-11 | Integritas dan independensi | 97 berkas terlindungi cocok dengan snapshot. PRD dan data sama dengan referensi A yang dibaca. Sumber/komposisi B independen dan QA terisolasi. [Integritas](integrity.json) | PASS |
| B1-AC-12 | Evaluasi, proses, versi dan sign-off | Enam parameter, log waktu, register skill, hasil dan batas dicatat. Tiga versi metadata 0.2.0. Review pemilik dan hosting masih tertunda. [Evaluasi](EVALUATION-METRICS.md) | PASS |

Semua kriteria lokal yang berlaku telah diuji. Penerimaan pemilik, perangkat fisik, pembaca layar aktual, pengujian peserta, browser lintas engine, dan verifikasi hosted berada pada lingkup terpisah.
