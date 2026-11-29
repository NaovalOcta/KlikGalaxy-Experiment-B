# Arah desain B1 Independent Storefront

Storefront mengutamakan keputusan awal pengunjung antara kata kunci dan kelompok produk. Rancangan memakai arang `#171717`, aksen kuning `#F5C518`, kanvas `#F8FAFC`, teks `#111827`, dan fokus `#1D4ED8`. Tipografi sistem mengikuti spesifikasi B. Beranda menggunakan satu kolom dengan jalur discovery yang sejajar secara horizontal pada layar lapang. Kedua daftar memakai pola panel dan kartu yang sama.

| Area | Keputusan B1 | Dasar | Cara verifikasi |
| --- | --- | --- | --- |
| Beranda | Header Search → judul dan tujuan → kartu kelompok → editorial → informasi toko. Ilustrasi workbench menjadi satu fokus visual sekunder. | PRD FR-001/004, UX-SPEC §§3–5 | Urutan DOM, tindakan independen, screenshot awal dan penuh |
| Header dan Search | Satu `SiteHeader` dan `SearchForm` per konteks. Label terlihat, tombol sejajar mulai 640 px, tombol bertumpuk pada smartphone. Akses info akademik tersedia dari header. | INTERACTION §§1–3, DESIGN-SYSTEM §5 | Enter, klik, whitespace, fokus, pemuatan ulang dan persamaan kueri |
| Kategori | Kartu ikon tematik dengan pola grafis B. Disclosure awal tertutup dan paling banyak satu terbuka. Daftar menampilkan kontrol induk, anak dan saudara dari registry. Lokasi aktif berupa teks dengan `aria-current`. | UX-SPEC §§3–4, INT-06/14 | Jalur dan ID seluruh kelompok, fixture kosong, status aktif dan POP |
| Kartu dan kepadatan | Nama lengkap dan harga sebelum metadata tambahan. Media berdampingan dengan info pada smartphone. Tablet memakai dua grid ketika ruang memadai dan desktop lebar memakai tiga. | DESIGN-SYSTEM §§3–5, B1-AC-05/06 | Ukur batas lengkap nama/harga dan bandingkan kartu pada kedua rute |
| Filter smartphone | Disclosure inline dengan dua kolom harga untuk merapatkan panel. Merek dan Apply memakai lebar panel. Pada desktop filter menjadi sidebar 264 px. | INTERACTION §§2/4/6 | Inklusivitas, draf, chip, fokus invalid/apply/reset dan breakpoint |
| Media produk | WebP lokal dengan `object-fit: contain`, slot varian berdimensi tetap, label ilustrasi, dan fallback ikon lokal. | D-03, DESIGN-SYSTEM §5, INT-16 | Dekode, checksum, audit katalog, simulasi 404 dan data rusak |
| Editorial dan toko | Satu kampanye simulasi orisinal dengan dua tujuan subkategori yang tersedia. Informasi toko dan penjelasan proyek akademik dipisahkan dari promosi. | FR-004, UX-SPEC §§4–5 | Tautan valid, hierarki layar, label simulasi, akses footer |
| Responsif dan akses | Layout berdasarkan ruang isi, satu DOM untuk semua lebar, token fokus dua lapis, target minimum 44 px dan reduced motion. | DESIGN-SYSTEM §§2–6, NFR-001/002 | Enam viewport utama, dua lebar reflow, kontras dan alur keyboard |

Panel pencarian terpisah dapat menjaga konteks visual tiap halaman tetapi mengulang bidang dan memperlambat akses dari kategori. Header bersama mengurangi blok berulang dan memberi posisi tetap secara konseptual pada ketiga template. Media berukuran seragam di atas setiap kartu memberi galeri yang lapang di desktop. Media samping pada smartphone menjaga ruang untuk nama yang panjang, harga dan detail tanpa membatasi jumlah baris. Rak produk belum diperlukan karena editorial sudah menawarkan dua jalur langsung ke katalog. Letak dan susunan komponen ditentukan dari spesifikasi B dan bukti masalah B0.

Pola category disclosure, filter dengan Apply, hasil terkait dan snapshot riwayat B0 dipertahankan. Perbaikan riwayat merekam posisi terakhir saat berpindah entri agar pengguliran cepat sebelum POP tetap dapat dipulihkan. [Laporan dan bukti](REPORT.md)
