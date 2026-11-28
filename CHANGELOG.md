# Changelog

Dokumen ini mencatat checkpoint pengembangan KlikGalaxy **Experiment B — PRD + UX Skill**. Entri bertanggal mencatat penyelesaian checkpoint internal atau peristiwa yang disebut pada entri. Versi metadata npm dan status rilis Production dicatat tersendiri. Format mengacu pada [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

- **B1 Storefront · kandidat v0.2.0.** Satu milestone fungsional untuk beranda storefront, Search dan navigasi kategori lintas konteks, serta kartu dan filter lebih kompak. Kriteria B1 mencakup keterlihatan nama dan harga produk pertama, regresi penelusuran, responsivitas, aksesibilitas, serta QA lokal. Implementasi dan QA menunggu instruksi B1. [Spesifikasi B1 0.4](docs/UX-SPEC.md) · [Kriteria penerimaan](docs/ACCEPTANCE-CRITERIA.md)
- Selaraskan `version` dalam `package.json` serta `version` dan `packages[""].version` dalam `package-lock.json` saat versi checkpoint B1 ditetapkan dalam pekerjaan yang diotorisasi.
- **Rilis Production pertama · kandidat v0.2.0.** Menunggu penyelesaian B1, QA lokal, otorisasi tahap hosting, dan verifikasi Production.

<a name="v0-1-0"></a>

## [v0.1.0] - 2026-11-22

**B0 · Implementasi one-shot awal.** Label checkpoint retrospektif untuk implementasi pada cabang `development`, dengan PRD v1.2, lima spesifikasi B 0.3, dan dataset bersama v1.0.0. Metadata npm pada commit B0 tercatat sebagai `0.0.0`. [Commit implementasi `17a81d2`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B/commit/17a81d23cddfeddff663426c397f18abf1f6a408)

### Added

- Beranda dengan Search dan navigasi kategori sebagai dua jalur independen. Promosi dan informasi toko tampil sebagai konten sekunder.
- Hasil Pencarian dengan normalisasi kueri, prioritas kecocokan langsung, penanda produk terkait, dan pencarian ulang. Daftar Produk Kategori memakai registry untuk resolusi kategori dan subkategori.
- Kartu bersama dengan identitas, spesifikasi ringkas, ilustrasi fallback, dan harga simulasi. Kedua daftar mencantumkan konteks, jumlah hasil, dan tindakan pemulihan sesuai penyebab hasil kosong.
- Filter harga minimum/maksimum dan satu merek pada kedua daftar. Filter terapan tersimpan di URL, dengan validasi input, penghapusan per chip, dan reset dalam konteks daftar yang sama.
- Layout responsif dengan sidebar filter desktop dan panel inline smartphone, beserta skip link, fokus terlihat, dan pemulihan fokus serta gulir melalui riwayat browser.
- Unit test katalog dan filter, serta tes Playwright untuk alur penelusuran, aksesibilitas dasar, layout, riwayat, dan variasi katalog. Skenario browser tertentu menyimpan tangkapan layar lokal.

### Changed

- Entry point antarmuka starter diganti dengan app shell, rute, serta gaya prototipe KlikGalaxy.
- Konfigurasi TypeScript, ESLint, dan skrip npm disesuaikan untuk pemeriksaan tipe serta pengujian unit dan browser.

### Documentation

- **28 November 2026 · Audit baseline lokal.** Menyimpan laporan, matriks keterlacakan, 29 PNG termasuk satu fixture negatif, dan rekaman integritas. Audit mencatat **5/5 FR** dan **13/13 AC** bersama terpenuhi dalam cakupan lokal. Typecheck, lint, build, **33/33 Vitest**, **21/21 Playwright bawaan**, dan **24/24 pemeriksaan browser tambahan** lulus. Hasil berlaku pada B0 dan cakupan yang tercatat. [Laporan dan bukti B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md) · [Indeks bukti](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/evidence/evidence-index.md)
- **28 November 2026 · Revisi spesifikasi 0.4.** Memperbarui lima dokumen sebagai draf B1 pasca-B0. Revisi menerapkan D-01–D-08, termasuk definisi perlakuan, independensi desain, kelayakan aset, pelestarian Search, satu milestone B1, enam parameter evaluasi, dan penundaan hosting. Dua belas kriteria B1 melengkapi kriteria bersama. [Commit spesifikasi `35313db`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B/commit/35313db7739ec4ce5b1732f6962358e48c46820a)
- **28 November 2026 · Dokumentasi baseline.** Memperbarui README dengan kondisi eksperimen, status B0 dan B1, hasil historis, dan rujukan bukti. Menetapkan riwayat checkpoint dan kebijakan versi sambil mempertahankan metadata npm `0.0.0`. [README](README.md)

<a name="v0-0-1"></a>

## [v0.0.1] - 2026-11-22

**Inisialisasi proyek.** Label checkpoint retrospektif untuk commit awal di `main`, induk commit implementasi B0. Metadata npm starter tercatat sebagai `0.0.0`. [Commit inisialisasi `249557b`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B/commit/249557be87327b26d32528607d6a64ae283154ea)

### Added

- Starter React, Vite, dan TypeScript, dependensi dengan lockfile, serta skrip awal untuk dev, build, lint, dan preview.
- PRD v1.2, lima spesifikasi Experiment B v0.3, dan snapshot katalog bersama v1.0.0 beserta registry, manifest, dan provenance.

## Kebijakan versi pengembangan

Experiment B memakai satu urutan versi aplikasi independen untuk Development dan Production dengan format `MAJOR.MINOR.PATCH`, mengacu pada [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html). Milestone seperti B0 dan B1 menandai tahap fungsional. Versi aplikasi menandai checkpoint, SHA mengidentifikasi revisi sumber, dan versi PRD, dokumen pendukung, serta dataset mengikuti metadata masing-masing.

| Komponen | Aturan |
| --- | --- |
| MAJOR | `0` menandai fase eksperimental. `1.0.0` memerlukan keputusan tentang baseline stabil. |
| MINOR | Naik untuk milestone fungsional atau perubahan pengalaman pengguna yang substansial. Setel ulang PATCH ke nol. |
| PATCH | Naik untuk perbaikan lebih kecil atau pemeliharaan yang ditetapkan sebagai checkpoint tersendiri. |
| Versi tetap | Audit, dokumentasi, revisi spesifikasi, serta deployment dan verifikasi yang masih terkait dengan checkpoint yang sama mempertahankan versinya. |

Gunakan **Unreleased** untuk pekerjaan yang belum masuk checkpoint. Label retrospektif **v0.0.1** dan **v0.1.0** mengindeks riwayat starter dan B0. Manifest npm serta lockfile mencatat **0.0.0** pada keduanya dan pada baseline dokumentasi ini. Rilis Production pertama dapat memakai versi checkpoint yang diterapkan dan diverifikasi, dengan **v0.2.0** sebagai kandidat. Catat publikasi setelah SHA, versi, deployment, dan fungsi Production yang relevan terverifikasi. [Status proyek dan versi](README.md#status-dan-versi)
