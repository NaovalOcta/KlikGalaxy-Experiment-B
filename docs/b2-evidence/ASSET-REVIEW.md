# Aset visual B2

[Manifest B2](../../src/data/b2-storefront-media.json) mendaftarkan empat SVG dan satu WebP editorial yang digunakan kembali. Semua varian kategori dan editorial bersifat representatif. Gambar dekoratif memakai alt kosong karena teks kategori dan editorial sudah menyatakan tujuan.

| Aset | Kelas dan penggunaan | Asal dan kelayakan |
| --- | --- | --- |
| `laptop.svg` | Ilustrasi kategori Laptop | Komposisi vektor orisinal B2. Detail layar, keyboard dan trackpad bersifat generik. |
| `ssd.svg` | Ilustrasi Komponen PC dan panel SSD | Vektor orisinal B2 yang menggambarkan SSD M.2 generik. Satu aset dipakai pada dua konteks. |
| `accessories.svg` | Ilustrasi Aksesori | Vektor orisinal B2 yang menggambarkan kabel daya dan dudukan laptop. |
| `gaming.svg` | Ilustrasi panel Laptop Gaming | Adaptasi internal geometri `laptop.svg`, dengan grafis layar gaming tersendiri. |
| `workbench.webp` | Visual editorial Laptop Kerja | Reuse karya B1 dalam komposisi B2. |

Strategi produk mempertahankan 13 WebP sintetis B1 dan pemetaan **95 ilustrasi / 5 fallback** pada 100 ID. Pada kartu, label “Ilustrasi produk” berlaku untuk kelas B. Kelas C mempertahankan slot, ikon jenis, penjelasan, nama serta harga. Jalur kelas A bersyarat tetap tersedia untuk metadata foto berizin. Frozen saat ini memiliki nol aset yang memenuhi jalur tersebut. [Manifest B1](../../src/data/b1-product-media.json) · [Provenance B1](../b1-evidence/ASSET-REVIEW.md)

Audit HTTP mendekode berkas lokal dan memeriksa dimensi serta SHA-256. Fixture Playwright menguji aset produk 404 dan byte rusak, masing-masing beralih ke fallback pada slot yang sama. Gambar kategori dan editorial bersifat sekunder terhadap teks dan kontrol, yang tetap ada jika media gagal. [Audit browser](browser-audit.json)

Aset memenuhi cakupan akademik lokal B2. Status lisensi proyek dan distribusi publik reuse tetap menjadi prasyarat rilis berikutnya.
