# Matriks keterlacakan B0

Baseline fungsional `17a81d23cddfeddff663426c397f18abf1f6a408`. Dokumen ini mendampingi [laporan utama](00-Laporan-Audit.md). Hasil berlaku pada build dan kondisi yang direkam di [indeks bukti](evidence/evidence-index.md).

**Kode bukti.** S01–S12 menunjuk skenario browser audit di [browser-audit.json](evidence/test-results/browser-audit.json). S07–S11 direkam bersama per jenis daftar. D64, D90, D124, D152, D190, D272, D337, D352 merujuk `tests/discovery.spec.ts` pada baris awal skenario. VT merujuk `src/features/discovery/model/{catalog,filters}.test.ts`. DS23 merujuk `tests/design.spec.ts:23`. V28 merujuk `tests/catalog-variants.spec.ts:28`. Semua sumber kode berada di repositori B. [Log E2E](evidence/test-results/e2e.log) · [Log VT](evidence/test-results/test.log).

## PRD bersama v1.2

Status PASS menilai kriteria terhadap cakupan audit lokal yang dinyatakan. Kriteria gabungan memperoleh PASS ketika semua bagian yang diwajibkan terkonfirmasi pada skenario yang berlaku. Temuan peningkatan storefront diberi ID G dan dirinci di laporan utama. Matriks ini dapat ditinjau pemilik proyek untuk sign-off.

| ID | Perilaku yang dipersyaratkan | Implementasi dan kondisi teramati | Bukti | Status / gap |
|---|---|---|---|---|
| FR-001 | Dua jalur independen di Homepage menuju konteks yang benar | `src/pages/HomePage.tsx` menggabungkan form dan kategori independen. Kata kunci kosong tidak mencegah pemilihan kategori | D64, D90, D152, S01, S05–06 | PASS |
| FR-002 | Cari lewat tombol/Enter, relevansi dan konteks, pemulihan kueri tanpa hasil | `SearchForm.tsx`, `model/catalog.ts:94`, `ProductListing.tsx`. Alias laptop 51 hasil langsung lalu 6 terkait berlabel. Model tepat 1. Ubah kata kunci memulihkan | D90, D124, S01–04, VT | PASS · G-03 densitas |
| FR-003 | Kelompok induk/child membuka konteks dan produk sesuai | `CategoryNav.tsx`, `DiscoveryPage.tsx`, `model/catalog.ts:82`. Seluruh delapan daftar valid berjumlah sesuai registry, child tepat 24 untuk Laptop Gaming, pasangan invalid memakai pemulihan | D152, D337, S05–06 dan categories-all-direct-and-invalid | PASS · G-04 pindah cabang |
| FR-004 | Search dan kategori utama, promosi dan informasi sekunder | `HomePage.tsx`, `index.css:80`. Kedua kontrol di layar awal desktop, promosi dan info berada sesudah area discovery | D64, 1440x900-home, 390x844-home | PASS · G-05 kematangan |
| FR-005 | Harga dan atribut sendiri/AND, status, lepas/reset, empty recovery, validasi | `ProductListing.tsx`, `FilterPanel.tsx`, `filters.ts:20`. Kedua daftar dan viewport. Acer Rp10.000.000–Rp10.499.000 tepat 1, invalid menahan state, chip/reset pulih | D190, D272, S07–S12, VT | PASS · G-03/G-07 |
| UXR-01 | Akses Search dan kategori terbedakan | `HomePage.tsx`, heading panel dan label aksi jelas | D64, 1440x900-home | PASS |
| UXR-02 | Search/kategori mendahului promosi secara visual | Menu desktop dan CTA kuning terlihat sebelum dua blok sekunder | D64, 1440x900-home | PASS |
| UXR-03 | Label, urutan, dan relasi kategori terbaca | `CategoryNav.tsx`, anak di bawah induk terbuka, “Lihat semua …”, H1 memakai nama registry | D152, S05–S06 | PASS |
| UXR-04 | Elemen beranda dikelompokkan menurut fungsi | Panel Search/kategori, Promosi dan Informasi toko memiliki heading berbeda | D64, dua screenshot Homepage | PASS |
| UXR-05 | Konteks, hasil atau status memberi feedback | `ProductListing.tsx`, H1, jumlah live, chip, pesan empty sesuai sebab dan invalid inline | D124, D152, D190, S03–S11 | PASS · G-03/G-07 |
| UXR-06 | Kartu, label, status dan recovery konsisten | Kedua rute memakai `ProductListing`, `ProductCard` dan kontrol yang sama | D90, D190, card-catalog-and-fallback, laptop/gaming | PASS |
| UXR-07 | Smartphone menjaga kontrol, status dan pemulihan terjangkau | 390 × 844 emulasi, panel inline, chip tetap tersedia saat ditutup. Hasil memerlukan gulir | D64, D124, D190, D352, S07–S11 | PASS · G-03 |
| NFR-001 | Keyboard, nama, fokus tampak, status nonwarna | Skip link mencapai main. Search, disclosure, filter, invalid, reset, pemulihan dan fokus diukur pada dua viewport. Kontras sampel lulus | DS23, D64, D124, D152, D190, D352, A11Y-smoke-skip-focus-and-landmarks | PASS pada smoke · G-07 |
| NFR-002 | Tiga halaman dapat dipakai desktop dan smartphone | Ketiga alur di 1440 × 900 dan 390 × 844, enam viewport diperiksa untuk render. Lebar dokumen sama dengan viewport pada sampel | D64, D124, D152, D190, D352, browser-audit.json | PASS · G-03 |
| NFR-003 | Integritas kartu, filter dan harga simulasi, tanpa klaim stok aktual | `ProductCard.tsx`, `filters.ts`. Data lokal dan oracle JSON, penanda simulasi, fallback aman | D90, D190, VT, card-catalog-and-fallback, catalog-validation.json | PASS |
| AC-01 | Dua akses dapat dimulai secara terpisah | Label dan kedua jalur terkonfirmasi dari keadaan awal | D64, D90, D152, S01, S05–06 | PASS |
| AC-02 | Klik/Enter setara, langsung di atas terkait, kueri tampil | Normalisasi dan hasil ID diterapkan sama. T 1, alias laptop 57, keenam relasi diberi label | D90, VT, S01–02 | PASS |
| AC-03 | Tanpa hasil memberi sebab dan pencarian ulang | Kueri E mendapat 0 beserta konteks. Tombol memilih teks dan T mengembalikan produk | D124, S04 | PASS |
| AC-04 | Induk/child orientasi dan anggota benar | Tiga induk, lima child sesuai oracle. Validasi URL menolak parent/child salah | D152, D337, S05–06, categories-all-direct-and-invalid | PASS |
| AC-05 | Dua akses utama terlihat sebelum konten sekunder desktop | Tombol Search dan kelompok kategori terlihat tanpa melewati promosi | D64, 1440x900-home | PASS |
| AC-06 | Harga, atribut dan AND sesuai konteks | Presisi inklusif dan merek tunggal diperiksa di Search dan kategori. Skenario Acer menghasilkan tepat satu ID | D190, S07–S11, VT | PASS |
| AC-07 | Ubah, lepas dan reset memperbarui hasil dalam konteks | Tombol chip dan reset beroperasi terhadap applied. Reset ke 57 atau 51 | D190, S07–S11 | PASS |
| AC-08 | Hasil filter kosong menjelaskan sebab dan dapat dipulihkan | `Ubah filter` fokus minimum, `Hapus semua filter` memulihkan basis | D190, S07–S11, dua screenshot empty | PASS |
| AC-09 | Hanya rentang valid berlaku, state terakhir bertahan | Rentang terbalik, negatif, notasi eksponen, pemisah dan angka tidak aman tercakup pengujian. Field invalid difokuskan | D190, DS23, VT, S07–S11, dua screenshot invalid | PASS |
| AC-10 | Pola setara, nama/harga benar, simulasi | Card bersama, materi dari katalog beku. Sampel Acer dan 57 kartu Search diperiksa langsung terhadap data | D90, D190, card-catalog-and-fallback | PASS |
| AC-11 | Aksi kembali menyebut tujuan dan membuka konteks yang sesuai | Link eksplisit dan snapshot Back/Forward. Reload mempertahankan applied | D152, D272, S06, S12 | PASS |
| AC-12 | Keyboard, label, fokus terlihat, status terbaca | Sampel form/tautan/toggle/chip, skip link, error inline dengan deskripsi, reduced motion dan kontras | DS23, D64, D124, D152, D190, D352, A11Y | PASS pada cakupan PRD smoke |
| AC-13 | Tiga alur pada desktop/smartphone, filter dan pemulihan pada dua daftar | E2E di kedua proyek browser. Pemeriksaan enam viewport mendukung keterbacaan dan kontrol | D64, D124, D152, D190, D352, S01–S12 | PASS |

## Elaborasi perlakuan B

| ID sumber | Detail B yang diuji atau diinspeksi | Bukti dan hasil | Status |
|---|---|---|---|
| AGENTS §§1–3 | Lima dokumen dipakai, PRD memiliki prioritas. Pola source/data/state/komponen terpisah | Git starter B, prompt dan log one-shot memuat pembacaan eksplisit. `docs/AGENTS.md` perlu dicantumkan lagi untuk B1 | PASS historis untuk pembacaan · G-01 |
| UX-SPEC §§3–5, INT-01/06 | Satu disclosure terbuka, tautan induk eksplisit, ketiga template dan statis sekunder | D64, D152, `CategoryNav.tsx`, screenshot Home | PASS |
| INT-02–05, TC-02-A/B, TC-03-A/B | Persis nama/model lebih dahulu, 51 + 6, trim, whitespace, edit kueri dan pemulihan | D90, D124, S01–04, VT. Validasi array ID dan label | PASS |
| INT-07–10, TC-06–09 | Draft vs applied, batas inklusif dan aman, AND, fokus desktop/mobile, reset dan recovery atomik | D190, S07–S11, VT. Status kosong tanpa hilang konteks | PASS |
| INT-11/15, TC-11-A/B | URL, replace, Back/Forward, reload, focus dan storage | D272, S12, `src/app/history.ts` dan `DiscoveryPage.tsx`. Blokir storage lulus E2E | PASS |
| INT-12, TC-12-A | Inline mobile, chip di luar panel, transisi breakpoint menjaga fokus | D190, D352, DS23 dan screenshot invalid. W3C screen reader belum diuji | PASS pada cakupan smoke · G-07 |
| INT-13/14, TC-13-B | Rute dan filter invalid pulih, kategori terdaftar kosong, input sah setelah build ulang | D337 dan V28. Tiga build fixture, katalog beku utuh | PASS |
| DESIGN-SYSTEM §§2–6 | Token, target 44 px, ukuran, fokus, komponen dan slot | Mayoritas keputusan aktif. `success/success-bg` disyaratkan bersyarat dan belum digunakan. Wordmark memiliki ikon Orbit di luar contoh fallback teks. Tinggi/nilai viewport dan sampel kontras ada di bukti | PARTIAL kepatuhan preskriptif/definisi · G-02/G-07 |
| INT-16, TC-10-B | Fallback berdasarkan tipe, provenance tanpa hotlink, jika foto eligible gagal ganti fallback | Semua foto saat ini fallback. Cabang foto disetujui/gagal tersedia dalam kode. Fixture dengan foto eligible belum dijalankan | PASS baseline, jalur foto NOT APPLICABLE pada snapshot Frozen |
| TC-13-A | Semua alur pada ukuran evaluasi, layout/fokus dan status | Proyek Playwright desktop dan smartphone, browser manual berbantuan script, enam ukuran untuk layout | PASS |
| ACCEPTANCE-CRITERIA §6 | Sign-off pemilik dan paket bukti | Bukti tersedia, keputusan penerimaan pemilik masih terbuka | NOT EXECUTED |

Fitur yang berfungsi pada baseline mencakup beranda, Search, kategori, filter, riwayat, validasi, status jumlah dan fallback gambar. Search di kategori, navigasi langsung antarcabang, footer dan kurasi beranda adalah opsi B1 yang memerlukan justifikasi. Pembelian, sorting baru, akun, stok live, PDP penuh dan backend berada di luar PRD §5.
