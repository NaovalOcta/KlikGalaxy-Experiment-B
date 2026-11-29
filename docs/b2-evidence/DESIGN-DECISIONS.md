# Keputusan desain B2

D-B2-01 sampai D-B2-10 disetujui sebagai bagian dari handoff. Rincian implementasi, breakpoint dan gaya yang dipilih selama pengerjaan tercatat di bawah.

| Keputusan | Detail implementasi | Alasan dan hubungan dengan spesifikasi | Verifikasi |
| --- | --- | --- | --- |
| D-B2-01, D-B2-10 | B2 Storefront UI/UX Refinement v0.3.0 sebagai kandidat lokal pada `development`. | Satu checkpoint refinement, mengikuti riwayat starter, B0 dan B1. | Metadata npm, lockfile dan hasil final. |
| D-B2-02 | Header arang bersama, wordmark Orbit B1, Search ringkas, menu induk dari registry. Escape menutup menu dan mengembalikan fokus. Snapshot menyimpan disclosure per entri. | VR-01 dan VR-06–10. Akses Search masih lebih dulu dalam urutan Tab setelah brand. Pada smartphone menu tampak di atas baris Search. | E2E B2-AC-01/04, aksesibilitas dan galeri. |
| D-B2-03 | Tiga ilustrasi lokal, bidang hangat, tombol induk dengan hitungan sebagai deskripsi aksesibel, child arang. | VR-02, registry dan kontrak satu disclosure terbuka. H1 menjadi “Jelajahi kategori”. | Oracle 51/26/23, E2E kategori, galeri terbuka dan tertutup. |
| D-B2-04 | Satu komponen kartu dengan media vertikal, nama → metadata → harga. Ukuran media 208 px pada smartphone dan desktop, 204 px pada tablet. Slot memakai `object-fit: contain`. | VR-03 dan VR-09/10. Ruang media cukup untuk ilustrasi persegi sintetis dan fallback, nama panjang tetap membungkus. Harga sejajar sebisa ruang baris. | Audit kartu, fallback, geometri B1-AC-05 dan galeri listing. |
| D-B2-05 | Footer arang pada semua template, dibagi menjadi identitas, induk katalog, subkategori, dan informasi toko. Keterangan akademik muncul pada baris tersendiri. | VR-04. Konten toko memakai informasi yang sudah tercatat di B1. Grup tetap terbuka agar tautan segera tersedia. | E2E ketiga template dan galeri halaman penuh. |
| D-B2-06 | Panel Workbench besar dengan dua editorial pendamping Gaming dan SSD. | VR-05–08. Reuse visual Workbench B1 menjaga identitas arang–kuning. Ilustrasi kedua panel pendamping memiliki ruang sendiri setelah koreksi tablet. | Label simulasi, tujuan katalog, tiga varian susunan. |
| D-B2-07 | Laptop Kerja dan Laptop Gaming memakai empat entri awal berdasarkan urutan ID leksikografis katalog per subkategori. | Memakai model yang sama dengan listing, tanpa skor popularitas. Empat, dua dan satu kolom mengikuti lebar yang tersedia. | Oracle independen Frozen dan E2E rak. |
| D-B2-08 | Pertahankan tiga template, model pencarian, filter dan kategori, serta data Frozen. | PRD v1.2 dan INTERACTION 0.4 berlaku pada mekanisme discovery. | Regresi Vitest, Playwright, HTTP dan checksum. |
| D-B2-09 | Enam viewport, pemeriksaan visibilitas, aksesibilitas, reflow dan audit HTTP. | Ukuran pengukuran berasal dari gate B1 dan dikaitkan ke B2. | [Indeks bukti](evidence-index.md). |

## Pengecualian label Search

D-B2-02 mengizinkan label “Cari produk” disembunyikan secara visual di navbar. Rujukan preskriptif pada UX-SPEC §2 (SC-01), DESIGN-SYSTEM §§1, 3, 5, dan ACCEPTANCE-CRITERIA §3 digantikan untuk presentasi B2. Field tetap bernama **Cari produk** melalui elemen label, menerima deskripsi programatis, memakai placeholder **Cari nama, merek, atau model**, dan menampilkan tombol **Cari**. Error terhubung dengan field. Klik, Enter, whitespace, input yang dapat disunting, dan pemulihan tetap diuji.

Belanja dan bantuan dalam papan referensi dikeluarkan sesuai PRD. Implementasi menggunakan kontainer maksimum 1320 px termasuk padding, sidebar 232 px, dan target kontrol minimal 44 CSS px. Ukuran padanan riwayat B1 tersedia di [laporan B1](../b1-evidence/REPORT.md).
