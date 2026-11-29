# Kelayakan dan pemetaan visual B1

Dataset Frozen tetap menyimpan provenance untuk 100 referensi foto sumber. Jalur foto Kelas A membutuhkan kecocokan produk dan izin terverifikasi. Snapshot mencatat nol foto yang memenuhi syarat. Kelas B menggunakan ulang ilustrasi produk sintetis lokal yang provenance, checksum dan pemetaannya dapat diperiksa dari laporan aset A2. D-03 memberikan dasar reuse pada kandidat akademik lokal. Status distribusi publik masih menunggu keputusan pemilik.

| Cakupan | Hasil |
| --- | --- |
| Kelas A | 0 aset dan 0 produk pada kandidat Frozen |
| Kelas B | 13 WebP terkontrol, 95 dari 100 produk |
| Kelas C | 5 produk menggunakan ikon lokal sebagai media utama. Jalur fallback tersedia untuk seluruh 100 ID |
| Komposisi B | 1 WebP editorial orisinal. Kartu kategori memakai simbol Lucide dengan komposisi grafis B di CSS |
| Aset yang dikecualikan | Referensi foto sumber yang izin atau verifikasinya belum lengkap. Artwork kategori/promosi dan SVG fallback Experiment A |

### Kelas B dan C

Manifest B merekam 13 ID aset, lokasi, asal, metode generasi, ukuran, format, SHA-256, dasar kelayakan, label dan fallback. Setiap ID katalog dicocokkan dengan nama beku, jenis produk dan subkategori pada audit visual A2. Asset ID ditetapkan berdasarkan kecocokan tersebut. Dua laptop ASUS Flow Z13, dua SSD dengan bentuk/pendingin yang tidak cocok dengan visual tersedia, dan satu dudukan berpendingin memakai ikon lokal. Kelas C memakai simbol 32 × 32 CSS px dari [komponen ikon](../../src/features/discovery/components/categoryIcons.ts) dengan klasifikasi jenis katalog atau simbol generik. Vektor tersedia di bundel Lucide React 1.77.0 dan label tampil sebagai **Gambar tidak tersedia**. [Manifest visual B](../../src/data/b1-product-media.json) · [Lockfile](../../package-lock.json)

Resolver lokal memprioritaskan foto yang memenuhi kontrak metadata, lalu ilustrasi per ID. Ilustrasi diberi teks **Ilustrasi produk** dan `alt=""` saat citra memperjelas jenis yang sudah dinyatakan oleh kartu. Uji 404 dan byte rusak membuktikan penggantian media dengan satu fallback per pemuatan gagal. Slot, nama, harga dan konteks tetap stabil. Verifikasi Chrome mendekode 13 WebP produk dan satu WebP editorial sesuai dimensi dan hash. [Resolver media](../../src/features/discovery/model/productMedia.ts) · [E2E media](../../tests/b1-storefront.spec.ts) · [Bukti browser](browser-audit.json)

### Editorial orisinal

`public/assets/b1/workbench.webp` dibuat memakai ImageGen bawaan. Ilustrasi menunjukkan laptop, SSD dan kabel generik tanpa teks, merek atau klaim spesifikasi. Materi dipakai di bagian **Simulasi promosi**. Alt kosong karena informasi tindakan diberikan oleh judul dan tautan. PNG hasil generasi dikonversi lewat Canvas Chrome menjadi WebP 900 × 600, 49.714 byte. SHA-256 `5d35f22c08616270f441a97caa3c1162bb207e7815a0a134929dc20df67ddece`. [Aset editorial](../../public/assets/b1/workbench.webp)

<details>
<summary>Prompt final ImageGen</summary>

> Create a wide landscape editorial photograph for an academic computer catalog website, no text, no branding, no watermarks. A single open unbranded slim graphite laptop, its screen dark with a restrained warm yellow abstract diagonal, next to a small unbranded black SSD and a neatly coiled cable on a matte charcoal workbench. Three-quarter overhead view, premium precise technical editorial still life, warm yellow edge light and neutral gray highlights, gently textured dark charcoal background, objects centered within the composition with margins, landscape crop 3:2. This is an illustration of product types, not an exact model or an advertisement.

</details>

Reuse produk membantu mengendalikan variasi visual dan menghindari akuisisi eksternal baru. Pemetaan terkontrol, tata letak B, ilustrasi editorial B, dan durasi persiapan visual dicatat sebagai bagian dari kondisi B1. Publikasi tetap memerlukan konfirmasi kelayakan distribusi.
