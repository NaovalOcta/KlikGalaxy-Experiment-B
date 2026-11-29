# Evaluasi eksperimen B1

Pembanding B0 menggunakan commit fungsional `17a81d2`. Kandidat B1 lokal **0.2.0** dibangun dari checkpoint `e9d8b22` dan worktree B1 pada 28 November 2026 WIB. PRD v1.2 dan dataset Frozen v1.0.0 menjadi denominator bersama. Data hasil B1 berasal dari pemeriksaan lokal. [Audit B0](../KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md#enam-parameter-utama) · [Bukti B1](evidence-index.md)

| Parameter | B0 historis | B1 lokal | Metode dan batas |
| --- | --- | --- | --- |
| 1. Feature Completeness | 5/5 FR bersama | **5/5** penuh. 0 sebagian, 0 tidak terpenuhi, 0 belum diverifikasi, 0 tidak berlaku | Denominator FR-001–005. Editorial, media dan nav B1 diperiksa pada gate B1. [Matriks](REQUIREMENTS-TRACEABILITY.md) |
| 2. UX Conformity | 25/28 | **27/28** | Rating ahli oleh agen dengan tujuh UXR dan anchor B0. Fokus dan geometri dari browser. Skor bersifat sementara sebelum tinjauan evaluator. |
| 3. Design Consistency | 25/28 | **26/28** | Rating ahli atas tujuh dimensi bersama. Catatan kepatuhan spesifikasi B di bawah tabel. |
| 4. Testing Success | AC 13/13, skenario bersama 24/24, Vitest 33/33, E2E 21/21 | AC **13/13**, skenario bersama **24/24**, B1 **12/12**, Vitest **34/34**, E2E **27/27**, pemeriksaan harness B0 setara **24/24** | Setiap angka punya denominator sendiri. Pengujian lokal lulus. Cakupan lanjutan tidak dihitung ke denominator. [Matriks dan bukti](REQUIREMENTS-TRACEABILITY.md) |
| 5. Revision Count | 0 koreksi pengguna teramati di sesi one-shot | **1 permintaan refinement pasca-B0 yang terukur di handoff ini**, yaitu implementasi B1. 0 siklus koreksi dari pengguna di dalam eksekusi lokal B1 | Audit dan revisi lima spesifikasi 0.4 adalah tahap persiapan. Perbaikan scroll, perbaikan locator, dan rerun adalah tindakan agent. Total lintas seluruh proses belum tersedia. |
| 6. Development Time | 18 menit 10,552 detik untuk event start→complete B0 | Rentang checkpoint WIB dicatat pada [laporan](REPORT.md#waktu-pelaksanaan) | Waktu dari checkpoint pertama yang terukur ke QA akhir. Waktu manusia, interval aktif bersih, waktu tunggu gambar dan durasi total sesi awal tidak terukur secara terpisah. Owner review dan deployment tertunda. |

### Anchor rubrik

0 = absen atau tidak dapat dipakai. 1 = masalah besar. 2 = berfungsi dengan batas material. 3 = memadai. 4 = kuat dan konsisten. Audit memakai skenario dan viewport yang sama seperti baseline apabila tersedia. Rating menilai hasil aktual melalui UI, screenshot, dan alur. Skor tidak menunjukkan waktu tugas, keberhasilan peserta, persepsi kemudahan atau penilaian dosen.

| Dimensi UX | B0 | B1 | Dasar penilaian B1 |
| --- | ---: | ---: | --- |
| UXR-01 Dua jalur | 4 | 4 | Search berlabel dan kategori independen sejak layar awal. |
| UXR-02 Prioritas discovery | 4 | 4 | Search/kelompok kategori mendahului editorial. |
| UXR-03 Struktur kategori | 3 | 4 | Registry dan konteks jelas, induk dan saudara dapat dipilih langsung. |
| UXR-04 Fungsi kelompok | 4 | 4 | Empat area punya pemisahan visual dan fungsi yang jelas. |
| UXR-05 Umpan balik | 3 | 4 | Status, invalid, recovery, dan hasil pertama terbaca lebih awal. |
| UXR-06 Konsistensi daftar | 4 | 4 | Kartu dan filter berbagi komponen di kedua konteks. |
| UXR-07 Smartphone | 3 | 3 | Jalur dan first fold lulus. Panel invalid di 360 CSS px masih memerlukan gulir ke bawah untuk melihat area hasil. |

| Dimensi desain | B0 | B1 | Dasar penilaian B1 |
| --- | ---: | ---: | --- |
| Warna | 4 | 4 | Token arang, kuning, canvas dan status terpakai konsisten. |
| Tipografi | 4 | 4 | Font sistem, H1 36/28 pada Beranda dan 28/24 pada daftar. Harga 18/26 dan tabular. |
| Spacing | 3 | 3 | Kartu lebih rapat. Header dan error bertumpuk mengambil ruang tambahan pada smartphone kompak. |
| Komponen | 4 | 4 | Header/form, kartu, harga, chip dan filter berperilaku seragam. |
| Hierarki visual | 3 | 4 | Informasi produk pertama utuh dan promo sesudah discovery. |
| Keadaan interaksi | 4 | 4 | Hover, focus, expanded, invalid, empty dan reset dapat dibedakan. |
| Layout responsif | 3 | 3 | Enam viewport dan dua sampel reflow lulus. Label batas harga dapat turun baris pada lebar kompak, sehingga posisi awal dua kolom harga kadang berbeda. |

### Kepatuhan Design System B

Palet semantik, skala tipografi, radius, grid 1–3 kolom, kontainer 1280 px, sidebar 264 px, target 44 px, fokus dua lapis, dan reduced motion diperiksa pada kandidat. Komposisi B menggunakan ikon Orbit pada wordmark dan area kategori bergambar ikon. Slot media 126/168 px dan panel filter inline dua kolom adalah varian B1. Warna dan logo resmi tetap belum dikonfirmasi. [Arah desain](DESIGN-DECISIONS.md) · [Inspeksi browser](browser-audit.json)

### Pengaruh urutan pengembangan

Kondisi B memanfaatkan lima dokumen yang sudah diperjelas setelah B0, insight audit dan langkah QA yang sudah terbukti. Persiapan juga memakai retrospektif A untuk kualitas listing, keyboard, isolasi bukti dan kebijakan versi. Reuse 13 aset produk mengurangi pekerjaan akuisisi pada B1. Besar penghematan dan pengaruh kausal tidak terukur. Pemetaan produk terkontrol, editorial B baru dan pengembangan berurutan merupakan faktor tambahan dalam pembandingan A2/B1. [Aset dan provenance](ASSET-REVIEW.md)
