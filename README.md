# KlikGalaxy Experiment B — Homepage Product Discovery UX Redesign

Prototipe frontend akademik untuk membantu pengguna menelusuri produk komputer dan perangkat IT di KlikGalaxy, situs e-commerce Galaxy Solusindo (Gasol). Prototipe ini mencakup Beranda (*Homepage*), Hasil Pencarian (*Search Results*), dan Daftar Produk Kategori (*Category Product Listing*). Ketiganya memakai katalog lokal dengan harga simulasi.

Proyek ini membandingkan dua kondisi pengembangan berdasarkan PRD, dataset beku, starter teknis, dan lingkungan awal yang setara. Implementasi masing-masing kondisi dikerjakan secara independen. Implementasi one-shot awal kondisi B disebut **B0**.

## Perlakuan eksperimen

- **Experiment A — PRD Only.** Menggunakan PRD bersama tanpa lima dokumen khusus Experiment B.
- **Experiment B — PRD + UX Skill.** Menggunakan PRD yang sama dan lima dokumen UX terstruktur sebagai panduan aktif bagi agen. Pembacaan eksplisit kelima dokumen versi **0.3** menjadi pembeda perlakuan yang terverifikasi pada B0.

Panduan UX umum tersedia atau tercatat digunakan pada kedua kondisi. Audit B0 belum dapat memastikan identitas dan aktivasi paket skill eksternal eksklusif B. Revisi dokumen **0.4** disusun setelah audit B0 untuk memandu B1 dan dicatat sebagai intervensi pasca-B0. [Indeks dokumen](#indeks-dokumentasi) · [Audit perlakuan B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md)

## Latar belakang dan tujuan

Audit awal pada situs KlikGalaxy mencatat Search yang kurang menonjol, daftar kategori yang panjang dan sulit dipindai, serta promosi yang bersaing dengan jalur penelusuran. Dalam *Task-Based Questionnaire* yang dirangkum di PRD, 10 responden melaporkan pengalaman mencoba situs eksisting. Sebagian mencari produk tertentu melalui Search, sementara yang lain menelusuri kategori untuk melihat alternatif. Laporan mereka juga mendasari kebutuhan akan hasil yang relevan, penyempitan alternatif menurut harga atau atribut, dan akses yang lebih baik pada smartphone. [PRD v1.2](docs/PRD.md)

Redesign menempatkan Search dan kategori sebagai dua jalur utama yang dapat dimulai secara independen. Setelah pengguna masuk ke daftar, prototipe menjaga konteks kata kunci atau kategori, menampilkan produk yang relevan, serta menyediakan filter dan tindakan pemulihan. Sasaran tersebut mencakup kontrol yang bisa dioperasikan dengan keyboard dan penataan yang dapat digunakan di desktop maupun smartphone. Efektivitas pada peserta masih memerlukan pengujian pengguna.

Target pengguna adalah orang yang mencari dan membandingkan produk komputer atau perangkat IT secara online menurut kebutuhan dan anggaran. [Target persona dan kebutuhan pengguna](docs/PRD.md#2-target-persona--user-needs)

## Fitur B0

- **Beranda.** Area *Pencarian langsung* dan *Jelajahi kategori* mendahului blok statis *Promosi* dan *Informasi toko*. Tombol kategori membuka subkategori dan tautan *Lihat semua* untuk daftar induk.
- **Hasil Pencarian.** Tombol **Cari** dan Enter memakai validasi yang sama. Judul dan kolom pencarian mempertahankan kata kunci sehingga pengguna dapat mencari ulang. Kueri jenis yang cocok dengan label atau alias menampilkan produk jenis tersebut di urutan awal dan menandai relasi eksplisit sebagai **Produk terkait**. Untuk kueri lain, nama atau model yang cocok persis setelah normalisasi didahulukan dari kecocokan semua token. Jika hasil kosong, **Ubah kata kunci** mengembalikan fokus ke kolom pencarian.
- **Daftar Produk Kategori.** Daftar induk mencakup produk pada cabangnya. Daftar subkategori memvalidasi pasangan induk–subkategori dan menampilkan keduanya di judul. Kategori terdaftar tanpa produk dan kategori yang tidak dikenal memiliki pesan tersendiri. Kedua jenis daftar menggunakan kartu yang sama untuk nama, jenis, merek, model bila tersedia, spesifikasi ringkas yang tersedia, dan **Harga simulasi**.
- **Filter pada kedua daftar.** Isi harga minimum dan/atau maksimum dalam Rupiah bulat tanpa pemisah, pilih satu merek dari daftar awal jika diperlukan, lalu tekan **Terapkan filter**. Batas harga inklusif. Produk harus memenuhi semua kriteria aktif. Masukan tidak valid menampilkan pesan pada kolom terkait dan mempertahankan hasil valid terakhir. Chip menghapus filter harga atau merek satu per satu. **Hapus semua filter** memulihkan daftar awal. Bila filter menghasilkan 0 produk, **Ubah filter** juga tersedia.
- **Navigasi dan aksesibilitas dasar.** Tautan **Kembali ke Beranda** membuka Beranda dengan keadaan awal. Back/Forward memulihkan konteks riwayat, dengan fokus dan gulir sementara disimpan dalam memori aplikasi. Kontrol native, tautan **Lewati ke konten**, fokus terlihat, pengumuman jumlah hasil, dan dukungan *reduced motion* melengkapi alur. Filter tampil sebagai sidebar pada desktop dan panel inline yang dapat dibuka pada layar sempit. Chip tetap terlihat saat panel ditutup.

## Tiga alur penelusuran

| Alur | Mulai | Contoh langkah | Tujuan atau hasil |
| --- | --- | --- | --- |
| F-01 · Direct Product Search | Beranda `/` | Ketik `laptop`, lalu tekan Enter atau **Cari**. | `/search?q=laptop` menampilkan 57 produk pada snapshot, yaitu 51 laptop diikuti 6 produk terkait. |
| F-02 · Category Exploration | Beranda `/` | Buka **Laptop**, lalu pilih **Laptop Gaming** atau **Lihat semua Laptop**. | `/kategori/laptop/laptop-gaming` memuat 24 produk. `/kategori/laptop` mencakup 51 produk dari kedua subkategori. |
| F-03 · Product Filtering | Hasil Pencarian atau Daftar Produk Kategori | Pada `/kategori/laptop/laptop-kerja`, isi harga maksimum `10499000`, pilih **Acer**, lalu terapkan. Pada smartphone, buka **Filter** lebih dahulu. | `/kategori/laptop/laptop-kerja?max=10499000&brand=acer` menampilkan 4 produk. Hapus satu chip atau semua filter untuk memperluas hasil. |

Kata kunci tersimpan di `q`, sedangkan filter terapan tersimpan di `min`, `max`, dan `brand`. Tautan langsung dan pemuatan ulang membaca kembali konteks dari URL. Input filter yang masih berupa draf dikelola oleh formulir. [Keterlacakan perilaku B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/01-Matriks-Keterlacakan.md)

## Menjalankan secara lokal

Gunakan **Node.js 24.x** dengan npm. Ini adalah lingkungan yang didokumentasikan untuk B0. `package.json` tidak mematok versi Node melalui `engines`. Google Chrome diperlukan untuk pengujian browser Playwright. Untuk membuka prototipe, gunakan browser modern.

Peroleh salinan cabang `development`, yang memuat implementasi B0. Cabang default GitHub `main` berada pada commit starter. Unduh ZIP setelah memilih `development` di GitHub, atau gunakan perintah berikut. [Repositori KlikGalaxy Experiment B](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B)

```powershell
git clone --branch development https://github.com/NaovalOcta/KlikGalaxy-Experiment-B.git
cd KlikGalaxy-Experiment-B
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1
```

Buka alamat **Local** yang ditampilkan Vite. Jika sudah memiliki checkout B0, jalankan perintah npm dari folder proyek. Gunakan `npm` sebagai pengganti `npm.cmd` pada shell non-Windows. `npm ci` memasang dependensi berdasarkan lockfile.

Jalankan dua perintah berikut untuk membuat dan membuka build produksi secara lokal.

```powershell
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1
```

Buka alamat **Local** yang ditampilkan oleh perintah preview. Jika `dist/` disajikan lewat server statis lain, konfigurasikan fallback rute aplikasi ke `index.html` agar URL langsung seperti `/search?q=laptop` dapat dibuka.

## Pengembangan dan pengujian

| Perintah | Kegunaan |
| --- | --- |
| `npm.cmd run dev` | Menjalankan server pengembangan Vite. |
| `npm.cmd run typecheck` | Memeriksa tipe TypeScript pada aplikasi, konfigurasi, dan tes browser. |
| `npm.cmd run lint` | Menjalankan ESLint. |
| `npm.cmd test` | Menjalankan unit test Vitest di `src/`. |
| `npm.cmd run build` | Memeriksa tipe dan menulis build Vite ke `dist/`. |
| `npm.cmd run test:e2e` | Menjalankan Playwright terhadap build lokal. Jalankan `npm.cmd run build` terlebih dahulu. |
| `npm.cmd run preview` | Membuka preview build lokal. |

Unit test memeriksa normalisasi dan urutan pencarian, validasi katalog, cakupan kategori, kombinasi filter, batas harga, dan serialisasi URL. Tes browser mencakup tiga alur, pemulihan hasil kosong, Back/Forward dan refresh, fokus keyboard, kontras dasar, serta layout. Skenario variasi katalog berjalan pada proyek desktop dan menghasilkan build uji terpisah tanpa mengubah snapshot sumber. [Unit tests](src/features/discovery/model/) · [Tes browser](tests/)

Playwright memakai kanal `chrome` (Google Chrome yang terpasang) dengan proyek **desktop 1440 × 900** dan **smartphone 390 × 844** piksel CSS. Fixture melayani build dari `dist/` melalui intersepsi permintaan ke `http://127.0.0.1:4173`, sehingga pengujian tidak membutuhkan server HTTP atau port yang sedang mendengarkan. [Konfigurasi Playwright](playwright.config.ts) · [Fixture build](tests/fixtures.ts)

### Hasil historis audit B0

Audit lokal pada **28 November 2026** menggunakan implementasi B0 dari commit `17a81d2` dan dataset Frozen v1.0.0. Pemeriksaan tambahan memakai Chrome headless melalui Vite Preview lokal dan mencakup enam viewport. [Laporan audit](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md) · [Indeks bukti](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/evidence/evidence-index.md)

| Pemeriksaan | Hasil audit lokal B0 |
| --- | --- |
| Persyaratan fungsional bersama | **5/5** terpenuhi. |
| Kriteria penerimaan bersama | **13/13** terpenuhi dalam cakupan audit, termasuk pemeriksaan dasar untuk AC-12. |
| Typecheck, lint, dan build | Ketiganya lulus. |
| Vitest | **33/33** lulus. |
| Playwright bawaan | **21/21** lulus. |
| Pemeriksaan browser tambahan | **24/24** lulus pada eksekusi akhir. |

Hasil ini berlaku untuk B0. Kandidat B1 memerlukan QA tersendiri sesuai revisi 0.4. Tinjauan pemilik, pengujian peserta, perangkat fisik, dan verifikasi hosted masih terbuka. [Matriks keterlacakan B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/01-Matriks-Keterlacakan.md) · [Prosedur QA B1](docs/ACCEPTANCE-CRITERIA.md)

## Pratinjau antarmuka B0

Galeri audit menyimpan **28 tangkapan layar** dari katalog beku dan **satu tangkapan layar fixture** kategori terdaftar tanpa produk. Pada Search `laptop` 390 × 844, nama dan harga produk pertama memerlukan gulir. Pada 1440 × 900, harga produk pertama berada di bawah viewport awal. [Galeri audit B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/evidence/evidence-index.md#tangkapan-layar)

Untuk membuat tangkapan layar baru dari skenario Playwright pada kedua viewport, jalankan build dan perintah berikut dalam checkout kerja dengan keluaran pengujian terpisah dari bukti historis.

```powershell
npm.cmd run build
npm.cmd run test:e2e -- tests/discovery.spec.ts
```

| Tangkapan layar | Tampilan yang direkam |
| --- | --- |
| `beranda.png` | Search dan navigasi kategori, dengan promosi dan informasi toko di bawahnya. |
| `hasil-pencarian.png` | Konteks kueri `laptop`, jumlah hasil, akses filter, dan awal daftar produk. |
| `kategori-laptop-kerja.png` | Konteks Laptop / Laptop Kerja dan daftar yang sesuai. |

Playwright menyimpan hasil per tes dan viewport di `test-results/`, direktori keluaran lokal yang diabaikan repositori. Gunakan nama berkas di atas untuk menemukan tangkapan layar. Skenario yang sama juga mengambil bukti dari kondisi hasil kosong, filter aktif, dan harga tidak valid. [Skenario pengambilan tangkapan layar](tests/discovery.spec.ts) · [Aturan pengabaian keluaran](.gitignore)

## Stack teknologi

Versi berikut berasal dari resolusi di `package-lock.json`. `package.json` mendeklarasikan rentang versi dependensi.

| Teknologi | Versi terkunci | Peran |
| --- | --- | --- |
| React / React DOM | 19.3.1 | Komponen antarmuka, state, dan rendering. |
| Vite | 8.3.8 | Server pengembangan, build, dan preview. |
| TypeScript | 6.0.3 | Tipe data dan pemeriksaan kode dengan konfigurasi strict. |
| Tailwind CSS | 4.3.5 | Token, styling komponen, dan layout responsif melalui plugin Vite. |
| React Router | 8.5.2 | Rute browser, query parameter, dan navigasi riwayat. |
| Lucide React | 1.77.0 | Ikon antarmuka dan ilustrasi fallback per jenis produk. |
| Vitest | 5.1.1 | Pengujian model katalog dan filter. |
| Playwright | 1.65.1 | Pengujian alur pada Google Chrome dan pengambilan bukti visual. |
| ESLint | 10.15.0 | Pemeriksaan aturan kode aplikasi dan tes. |

[Metadata paket](package.json) · [Lockfile](package-lock.json) · [Konfigurasi Vite](vite.config.ts)

## Struktur dan arsitektur

```text
.
├── docs/                             # PRD, lima spesifikasi Experiment B, dan paket audit B0
├── public/                           # Aset statis Vite, termasuk favicon
├── shared-data/                      # Katalog, taksonomi, manifest, dan provenance
├── src/
│   ├── main.tsx                      # Entry point React
│   ├── App.tsx                       # App shell, router, dan koordinasi navigasi
│   ├── index.css                      # Token Tailwind dan gaya antarmuka
│   ├── app/history.ts                # Snapshot UI sementara per entri riwayat
│   ├── data/                         # Tipe, impor JSON, dan instans katalog
│   ├── pages/                        # HomePage serta DiscoveryPage untuk kedua daftar
│   └── features/discovery/
│       ├── components/               # Search, navigasi kategori, daftar, kartu, dan filter
│       └── model/                    # Logika katalog, filter, dan unit test
├── tests/                            # Tes browser Playwright dan fixture
├── package.json                      # Dependensi dan skrip
├── package-lock.json                 # Resolusi dependensi
├── tsconfig*.json                     # Konfigurasi TypeScript aplikasi dan tooling
├── vite.config.ts                    # Plugin React dan Tailwind
├── eslint.config.js                  # Aturan lint
└── playwright.config.ts              # Browser, viewport, dan konfigurasi E2E
```

Vite membundel JSON produk dan taksonomi dari `shared-data/`. Saat modul katalog diinisialisasi di klien, model memeriksa ID dan URL sumber yang unik, validitas pasangan kategori, harga, dan alias jenis sebelum membentuk indeks. Router menentukan konteks pencarian atau kategori. `DiscoveryPage` membentuk daftar awal dan opsi merek, lalu `ProductListing` memakai filter terapan untuk merender kartu, jumlah hasil, chip, dan pesan. State sementara dikelola dalam memori React tanpa `localStorage` atau `sessionStorage`. [Router](src/App.tsx) · [Data](src/data/) · [Model Product Discovery](src/features/discovery/model/)

## Dataset dan provenance

Dataset bersama **1.0.0 — Frozen** berisi **100 ID produk unik**, **31 merek**, **3 kategori induk**, dan **5 subkategori**. Taksonomi prototipe mengelompokkan produk menurut jenis atau penggunaan. Harga aktif saat pengambilan data ditampilkan sebagai **Harga simulasi**. Harga dan ketersediaan saat ini tidak dijamin.

| Kategori induk | Subkategori dan jumlah | Total |
| --- | --- | ---: |
| Laptop | Laptop Kerja (27), Laptop Gaming (24) | 51 |
| Komponen PC | SSD (26) | 26 |
| Aksesori | Kabel Daya (20), Dudukan Laptop (3) | 23 |

| Berkas | Isi dan kegunaan |
| --- | --- |
| [`products.json`](shared-data/products.json) | Rekaman produk, ID taksonomi dan merek, harga, spesifikasi, serta metadata sumber dan gambar. |
| [`categories.json`](shared-data/categories.json) | Registry induk dan subkategori, urutan, serta kamus jenis produk dan alias pencarian. |
| [`dataset-manifest.json`](shared-data/dataset-manifest.json) | Versi snapshot dan skema, status freeze, distribusi, cakupan aset, serta checksum SHA-256. |
| [`data-provenance.csv`](shared-data/data-provenance.csv) | Jejak sumber, waktu pengambilan, bukti harga dan atribut, serta status verifikasi dan izin gambar. |

Snapshot menyimpan 100 referensi gambar sumber untuk provenance dan memuat 0 aset foto produk yang disetujui untuk dipakai ulang. Semua kartu memakai ilustrasi ikon generik sesuai jenis produk. Aplikasi tidak memuat foto dari URL sumber. Gunakan snapshot yang sama sepanjang evaluasi dan cocokkan checksum di manifest saat memeriksa integritasnya.

## Cakupan dan batas evaluasi

Prototipe berhenti pada penemuan produk dan penyempitan daftar. Checkout, pembayaran, autentikasi dan akun, backend serta API produksi, inventaris dan administrasi katalog, redesign Shopping Cart dan halaman detail produk, wishlist, pengurutan dan rekomendasi baru, serta aplikasi mobile terpisah berada di luar cakupan. [Cakupan PRD](docs/PRD.md#5-scope-inout--user-stories)

Pada B0, pencarian dari daftar kategori dan pindah cabang kategori dimulai kembali dari Beranda. Audit juga mencatat ruang vertikal yang dipakai placeholder produk dan panel filter smartphone. Pemeriksaan aksesibilitas mencakup smoke test lokal, termasuk keyboard dan fokus. Pembaca layar dan efektivitas pada peserta memerlukan evaluasi tersendiri. [Temuan dan batas audit B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md)

## Status dan versi

| Identitas | Status yang dapat ditelusuri |
| --- | --- |
| Milestone fungsional saat ini | **B0** selesai pada 22 November 2026. Audit baseline lokal selesai pada 28 November 2026. |
| Versi checkpoint internal | [**v0.1.0**](CHANGELOG.md#v0-1-0) merupakan label retrospektif untuk implementasi B0, audit, revisi spesifikasi 0.4, dan dokumentasi baseline. |
| Metadata npm aktual | `klikgalaxy-starter@0.0.0` pada [package.json](package.json) dan [package-lock.json](package-lock.json). |
| Baseline kebutuhan | PRD **v1.2**, dengan status dokumen *Revised Draft*. |
| Spesifikasi B | **0.3** dipakai pada B0. Kelima dokumen saat ini **0.4**, berstatus *B1 Revised Draft — Pending Review*, tercatat di commit [`35313db`](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B/commit/35313db7739ec4ce5b1732f6962358e48c46820a). |
| Dataset | **v1.0.0**, berstatus *Frozen*. |
| Milestone berikutnya | **B1 Storefront**, kandidat [**v0.2.0**](CHANGELOG.md#unreleased). Implementasi masih menunggu instruksi B1. |
| Hosting dan rilis | Vercel, Preview, dan Production ditunda sampai implementasi serta QA lokal B1 selesai dan tahap hosting diotorisasi. Rilis Production belum ditetapkan. |

### Alur pengembangan

1. Gunakan `development` untuk checkpoint pengembangan. Saat B1 diotorisasi, muat PRD dan lima spesifikasi 0.4, lalu rujuk SHA B0 dan bukti audit sebagai pembanding.
2. B1 dikembangkan sebagai satu milestone fungsional dengan identitas arang-kuning dan komposisi yang independen. Pertahankan relevansi Search B0 dan masukan beku. Untuk aset produk, gunakan aset yang memenuhi bukti kelayakan dan izin atau gunakan fallback lokal. [Spesifikasi aset](docs/DESIGN-SYSTEM.md)
3. Jalankan QA lokal sesuai kriteria B1 dalam direktori keluaran baru. Catat SHA kandidat, hasil, batas cakupan, dan review pemilik. Tetapkan versi checkpoint dan selaraskan metadata npm pada perubahan B1 yang diotorisasi. [Kriteria penerimaan](docs/ACCEPTANCE-CRITERIA.md) · [Kebijakan versi](CHANGELOG.md#kebijakan-versi-pengembangan)
4. Tahap integrasi ke `main`, hosting, dan rilis mengikuti otorisasi tersendiri setelah QA lokal. Publikasi pertama dapat menggunakan versi kandidat yang lolos verifikasi Production.

[CHANGELOG](CHANGELOG.md) mencatat riwayat starter, implementasi B0, audit, dan revisi spesifikasi.

## Indeks dokumentasi

| Dokumen | Peran |
| --- | --- |
| [PRD v1.2](docs/PRD.md) | Riset pengguna, tujuan, cakupan, FR-001–005, UXR-01–07, NFR-001–003, dan AC-01–13. |
| [AGENTS 0.4](docs/AGENTS.md) | Panduan agen, sumber yang wajib dimuat, kontrak katalog, dan pencatatan pelaksanaan. |
| [UX-SPEC 0.4](docs/UX-SPEC.md) | Tujuan pengguna, arsitektur informasi, tiga halaman, alur lintas konteks, dan pemulihan. |
| [DESIGN-SYSTEM 0.4](docs/DESIGN-SYSTEM.md) | Palet, tipografi, layout responsif, komponen, kelayakan aset, fallback, dan aksesibilitas. |
| [INTERACTION 0.4](docs/INTERACTION.md) | Rute, ranking pencarian, state draf dan terapan, validasi, riwayat, fokus, dan pemulihan. |
| [ACCEPTANCE-CRITERIA 0.4](docs/ACCEPTANCE-CRITERIA.md) | AC-01–13 bersama, 12 kriteria tambahan B1, metode verifikasi, bukti, dan sign-off. |
| [Laporan audit B0](docs/KlikGalaxy-Experiment-B-Baseline-Audit-2026-11-28/00-Laporan-Audit.md) | Temuan, hasil historis, dan batas evaluasi lokal pada B0, beserta tautan ke matriks dan galeri. |

## Pemeliharaan dan lisensi

Pemilik repositori di GitHub adalah akun **NaovalOcta**. Pemilik dokumen PRD adalah **Naoval Ramadian Octaviansyah**. [Repositori](https://github.com/NaovalOcta/KlikGalaxy-Experiment-B) · [PRD](docs/PRD.md)

Proyek ini adalah prototipe pendidikan untuk evaluasi UX. Lisensi proyek belum dinyatakan di repositori. Nama KlikGalaxy dan Galaxy Solusindo digunakan untuk mengidentifikasi situs yang menjadi objek studi.
