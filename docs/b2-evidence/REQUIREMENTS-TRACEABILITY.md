# Keterlacakan persyaratan B2

Cakupan kandidat lokal 0.3.0 pada Chrome headless, termasuk emulasi smartphone. Status PASS di bawah berlaku pada skenario dan metode yang dicatat. [PRD v1.2](../PRD.md) · [Acceptance Criteria 0.4](../ACCEPTANCE-CRITERIA.md) · [Indeks bukti](evidence-index.md)

**Bukti.** D = [E2E discovery](../../tests/discovery.spec.ts), B1 = [E2E storefront B1](../../tests/b1-storefront.spec.ts), B2 = [E2E storefront B2](../../tests/b2-storefront.spec.ts), V = [fixture katalog](../../tests/catalog-variants.spec.ts), K = [tes kontras](../../tests/design.spec.ts), H = [audit HTTP](browser-audit.json), M = [inspeksi visual](VISUAL-REFERENCE-MAPPING.md), T = [model dan unit](../../src/features/discovery/model/), I = [integritas](integrity.json).

## Persyaratan bersama

| ID | Hasil yang diperiksa | Bukti | Status |
| --- | --- | --- | --- |
| FR-001 | Dua jalur awal independen. | D AC-01/04, H S01/S05 | PASS |
| FR-002 | Search dari tiga template, klik/Enter, konteks, relevansi dan pemulihan. | D AC-02/03, B1 AC-02, H S01–04, T | PASS |
| FR-003 | Tiga induk dan lima anak sesuai registry, navigasi kontekstual dan pemulihan. | D AC-04/11, V, H S05/06 | PASS |
| FR-004 | Search dan kartu kategori sebelum promosi di viewport awal desktop. | D AC-05, M | PASS |
| FR-005 | Rentang inklusif, satu merek, AND, ubah/lepas/reset, invalid dan kosong di kedua daftar. | D AC-06–09, H S07–11, T | PASS |
| UXR-01 | Search bernama dan tersedia tanpa pilihan kategori. | D AC-01, B2 AC-01 | PASS dengan pengecualian label B2 |
| UXR-02 | Search dan kelompok kategori tampak sebelum editorial. | D AC-05, M | PASS |
| UXR-03 | Nama, hitungan, urutan, hubungan kategori dan tujuan berasal dari oracle registry. | D AC-04, B2 AC-02, H kategori | PASS |
| UXR-04 | Discovery, editorial, rak dan informasi toko terkelompok. | D AC-05, M | PASS |
| UXR-05 | Judul konteks, status jumlah, hasil kosong, validasi dan chip terbaca. | D AC-03/06–09, H S03/04/S07–11 | PASS |
| UXR-06 | Search dan kategori berbagi kartu, filter dan pemulihan. | D AC-10, H audit kartu | PASS |
| UXR-07 | Search, kategori, filter inline, chip dan pemulihan dapat digunakan pada smartphone. | D AC-12/13, H matriks | PASS |
| NFR-001 | Semantik, keyboard, fokus, target, kontras sampel, reduced motion dan reflow. | D AC-12, B2, K, H a11y | PASS lokal |
| NFR-002 | Alur inti di dua viewport utama dan layout enam viewport. | D AC-13, H, M | PASS |
| NFR-003 | Isi kartu dan hasil berasal dari snapshot, dengan harga/promosi simulasi. | D AC-06–10, H kartu/aset, I | PASS |

## Acceptance Criteria bersama

| ID | Hasil kandidat | Bukti | Status |
| --- | --- | --- | --- |
| AC-01 | Search model dari Beranda tepat satu. Laptop Kerja tersedia tanpa kueri dan berisi 27 produk. | D AC-01/04, H S01/05 | PASS |
| AC-02 | Klik/Enter setara. Laptop dan notebook 51 langsung + 6 terkait. Model dan nama kabel tepat masing-masing satu. | D AC-02/10, T, H S01/02 | PASS |
| AC-03 | Kueri asing menunjukkan 0. Ubah kata kunci memilih teks. Whitespace mempertahankan filter dan URL. | D AC-03, H S03/04 | PASS |
| AC-04 | Cakupan tiga induk dan lima anak mengikuti oracle. Child kosong dan pasangan invalid dapat dipulihkan. | D AC-04, V, H kategori | PASS |
| AC-05 | Search dan kategori tersedia awal, diikuti editorial, rak, dan footer. | D AC-05, M | PASS |
| AC-06 | Harga dan merek sendiri atau AND. Acer Rp10.000.000–Rp10.499.000 menghasilkan `kg-acer-al14-44p-r1xh`. | D AC-06–10, H S07–11, T | PASS |
| AC-07 | Chip, reset dan konteks diselaraskan. Reset memulihkan 57 Search atau 51 Laptop. | D AC-07/11, H S07–12 | PASS |
| AC-08 | Kombinasi tanpa hasil dapat diedit atau dihapus dari konteks yang sama. | D AC-08, H S07–11 | PASS |
| AC-09 | Harga invalid mempertahankan URL, hasil dan applied. Fokus ke minimum untuk batas terbalik. | D AC-09, H S07–11, T | PASS |
| AC-10 | Nama, harga dan media sesuai oracle. Pola kartu, chip dan pemulihan konsisten. | D AC-10, H kartu, B2 rak | PASS |
| AC-11 | Beranda baru bersih, POP memulihkan fokus/scroll, refresh merekonstruksi URL. | D AC-11, B1 AC-02, H S12 | PASS |
| AC-12 | Tab, Shift+Tab, Enter, Space, Escape pada menu baru, skip link, error, focus ring dan kontras sampel. | D AC-12/13, B2, K, H a11y | PASS lokal |
| AC-13 | Search, eksplorasi dan filter/pemulihan berjalan di dua viewport acuan. | D AC-13, H, M | PASS |

## Gate B1 yang diperiksa ulang pada B2

| Gate | Hasil kandidat | Bukti | Status |
| --- | --- | --- | --- |
| B1-AC-01 | ID terurut dan jumlah alias, kabel, model Acer, Laptop/Gaming dan filter gabungan sesuai Frozen. | D, B1, H, T | PASS |
| B1-AC-02 | Search global dan navigasi anak/saudara/induk. Push bebas filter warisan, POP dan reload memulihkan konteks. | B1, D AC-11, H S12 | PASS |
| B1-AC-03 | Tiga alur, fixture kosong, URL invalid, AND, chip, reset, draft dan pemulihan fokus. | D, V, H S07–12 | PASS |
| B1-AC-04 | Identitas B, discovery awal, editorial berlabel dan footer akademik tersedia pada tiga template. | D, B1, B2, M | PASS dengan pengecualian label B2 |
| B1-AC-05 | Nama dan harga Acer pertama tampak utuh di 390 × 844 dan 1440 × 900. | H hit-test, bounds dan [galeri](evidence-index.md) | PASS |
| B1-AC-06 | Kartu bersama di dua listing dan rak. Nama, jenis, merek, model, hingga dua spesifikasi, harga, label dan fallback. | D, B2, H, M | PASS |
| B1-AC-07 | Media lokal, 95/5, slot stabil saat gagal, 18 dekode berkas termasuk empat SVG. | B1 404/byte rusak, H, I | PASS |
| B1-AC-08 | Enam viewport, 12 sampel reflow tambahan, draf dan fokus adaptif. | D breakpoint, H, M | PASS |
| B1-AC-09 | Landmark, label, fokus, status, target, kontras dan reduced motion. | D, B2, K, H | PASS lokal |
| B1-AC-10 | Typecheck, lint, build, Vitest, E2E dan aplikasi build melalui HTTP loopback. | H dan [indeks](evidence-index.md) | PASS lokal |
| B1-AC-11 | PRD, Frozen, dokumen, B0/B1, aset lama, konfigurasi, index dan HEAD diperiksa. | I | PASS |
| B1-AC-12 | Enam parameter, durasi, keputusan, versi, provenance dan batas sign-off ditelusuri. | [Evaluasi](EVALUATION-METRICS.md) · [Laporan](REPORT.md) | PASS lokal |

## Gate B2

| Gate | Ekspektasi | Observasi kandidat | Metode dan bukti | Status |
| --- | --- | --- | --- | --- |
| B2-AC-01 | Navbar dan Search VR-01, nama programatis, fungsi lintas template. | Search terang berikon dan tombol Cari, label visual terpisah pindah ke label aksesibel. Tiga template memiliki Search dan navigasi berfungsi. | B1, B2, K, M | PASS |
| B2-AC-02 | Kategori VR-02, seni relevan dan disclosure benar. | Tiga karya 320 × 200, label dan hitungan dari registry, satu grup terbuka. Semua tujuan sah. | D AC-04, B2, H, M | PASS |
| B2-AC-03 | Media proporsional, hierarki VR-03 dan data benar. | Grid 3/2/1, media lokal proporsional, nama lengkap dan harga simulasi, harga awal tampak utuh. | D AC-10, H, M | PASS |
| B2-AC-04 | Footer arang dan informasi akademik dapat dibaca. | Footer bersama pada tiga template, empat grup, navigasi berdasarkan registry dan disclosure akademik. | B2, K, M | PASS |
| B2-AC-05 | Editorial simulasi sesudah discovery, tujuan sah. | Workbench, Gaming dan SSD sesudah kategori dengan label simulasi. | D AC-05, B2, H geometri, M | PASS |
| B2-AC-06 | Tepat dua rak dan empat ID deterministik per rak. | Empat entri ID terawal per subkategori, harga sesuai Frozen, navigasi dan fokus Back diuji. | B2, M | PASS |
| B2-AC-07 | Enam ukuran konsisten dan dapat dipakai. | 60 tangkapan, target sampel ≥44 px, tanpa overflow, clipping atau tumpang tindih editorial pendamping. | H, M | PASS |
| B2-AC-08 | Regresi PRD, B1 dan skenario pembanding. | FR 5/5, AC 13/13, B1 12/12, audit 24/24. | Tabel di atas, H | PASS |
| B2-AC-09 | QA kode, build, runtime, aset dan aksesibilitas. | Semua suite lulus, nol diagnostik dari alur normal, fallback dan dekode telah diuji. | H, B1, K, [indeks](evidence-index.md) | PASS lokal |
| B2-AC-10 | Dokumentasi, metadata dan rekaman eksperimen konsisten. | Tiga nilai 0.3.0, bukti historis utuh, README/CHANGELOG dan bukti B2 dapat diakses. | I, [README](../../README.md), [CHANGELOG](../../CHANGELOG.md) | PASS |

**Pengecualian D-B2-02.** Klausa label Search yang harus terlihat pada SC-01 dan inspeksi B1 diganti oleh placeholder dan tombol Cari yang terlihat, label “Cari produk” dan petunjuk programatis. Kriteria fungsi dan aksesibilitas dinilai pada B2. Hasil literal atas presentasi B1 tetap merupakan bukti historis. [Keputusan desain](DESIGN-DECISIONS.md#pengecualian-label-search)
