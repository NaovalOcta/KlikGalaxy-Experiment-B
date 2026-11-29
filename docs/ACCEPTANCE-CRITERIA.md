# ACCEPTANCE-CRITERIA — KlikGalaxy Experiment B

**Versi** 0.4 · **Status** B1 Revised Draft — Pending Review · **Tanggal** 28 November 2026\
**Acuan** [PRD.md](PRD.md) v1.2, KlikGalaxy — Homepage Product Discovery UX Redesign\
**Tujuan** Mengoperasionalkan AC-01–AC-13 dan mendefinisikan bukti QA sebelum penerimaan prototipe B.

## 1. Purpose & Scope Convention

PRD §6 menetapkan kriteria produk untuk kedua eksperimen. Dokumen ini merinci prosedur QA B. Persyaratan yang berasal dari desain B, seperti label tombol, rute, posisi filter dan perilaku riwayat, dipakai untuk verifikasi implementasi lokal. Rubrik utama A dan B tetap mengikuti PRD, dengan dataset dan kondisi evaluasi yang sama.

`TC-<nomor AC>-<huruf>` menandai kasus yang mendukung AC yang sama. P0 mengikuti jalur inti PRD. P1 memprioritaskan urutan pengembangan filtering, tetap wajib. Kualitas lintas alur menggunakan “Gate”. Metode: **Manual** untuk keterbacaan/hierarki/kontras; **PW** untuk browser/keyboard dan rangkaian alur Playwright; **VT** untuk logika deterministik Vitest. Utamakan pemeriksaan browser untuk penerimaan end-to-end, dengan unit sebagai pelengkap.

**Pass** jika semua hasil yang diharapkan pada subkasus yang berlaku dibuktikan. **Fail** jika salah satu meleset. **Blocked** jika prasyarat tidak tersedia. **Not Run** untuk seluruh kasus saat penyerahan dokumen. AC berstatus Pass hanya jika subkasus baseline wajib yang mendukungnya Pass, termasuk masing-masing daftar dan viewport saat disebutkan. Catat uji kesesuaian B secara terpisah dari skor rubrik bersama.

### Klasifikasi bukti B1

AC-01–AC-13 dan F-01–F-03 berasal dari PRD bersama. TC merinci oracle dan prosedur B. **B1-AC-01–12** adalah gate tambahan B1 pasca-B0, seluruhnya **Not Run** pada revisi spesifikasi ini. Untuk setiap gate, **Pass** memerlukan seluruh hasil wajib yang berlaku beserta bukti, **Fail** berarti hasil observasi meleset, **Blocked** memerlukan pencatatan prasyarat yang menghalangi uji, dan **Not Run** berarti uji belum dijalankan. Gunakan **Not Applicable** hanya pada cabang kondisional yang memang tidak berlaku dan catat alasannya, misalnya kelas A yang tidak dipakai pada kandidat. Fallback kelas C tetap wajib diuji.

Laporkan terpisah kriteria bersama, skenario pembanding bersama, elaborasi B, gate storefront B1, dan cakupan lanjutan. Hasil audit historis B0 merujuk SHA `17a81d23cddfeddff663426c397f18abf1f6a408` dan bukti audit 28 November 2026. Kriteria baru dinilai pada kandidat B1.

## 2. Functional Acceptance Criteria

| AC | Requirement | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | FR-001/004, UXR-01 | Homepage awal. | Mulai setiap jalur pada sesi terpisah. | Search dan kategori terbedakan dan dapat dimulai secara independen. |
| AC-02 | FR-002, UXR-05 | Ada jenis/model yang sesuai dalam katalog dan aksesori yang dapat berelasi. | Klik Search dan tekan Enter dengan kueri dan kondisi awal yang sama. | Search Results menampilkan kata kunci dan himpunan yang sama. Jenis atau identitas produk yang dimaksud paling relevan · item terkait terbedakan jika ditampilkan. |
| AC-03 | FR-002, UXR-05 | Kueri sah tanpa kecocokan. | Submit, ubah kueri dan submit ulang. | Pesan mengaitkan ketiadaan hasil dengan kueri. Pengguna bisa menemukan hasil dengan kueri baru dari halaman yang sama. |
| AC-04 | FR-003, UXR-03/05 | Induk dan child punya produk. | Buka grup, pilih child dan tautan daftar induk. | Relasi label jelas dan listing menunjukkan kelompok yang tepat. Induk yang ditawarkan sebagai tujuan mencakup produk dalam kelompok induk termasuk keturunan relevan. |
| AC-05 | FR-004, UXR-02/04 | Desktop awal mempunyai promosi dan info pendukung. | Lihat layar sebelum interaksi. | Search dan akses kategori terlihat dan dapat dipakai tanpa melewati atau menutup promosi · promosi dan informasi pendukung dikelompokkan sekunder. |
| AC-06 | FR-005, UXR-05, NFR-003 | Katalog memiliki variasi harga/merek pada kedua daftar. | Terapkan harga saja, atribut saja, lalu keduanya. | Himpunan hasil tepat untuk semua kriteria aktif · nilai filter dan konteks asal terbaca. |
| AC-07 | FR-005, UXR-05, NFR-003 | Filter aktif. | Ubah, lepas satu, dan hapus semua. | Chip dan produk sesuai kriteria yang tersisa. Reset mengembalikan daftar dasar untuk kueri/kategori yang sama. |
| AC-08 | FR-005, UXR-05, NFR-003 | Daftar dasar memiliki produk. | Terapkan kombinasi sah yang kosong. | Pesan menyebut filter aktif sebagai sebab. Pengguna dapat mengubah atau menghapus filter tanpa pindah konteks. |
| AC-09 | FR-005, UXR-05, NFR-003 | Harga tersedia dengan hasil valid terakhir. | Masukkan nilai/rentang salah, kemudian perbaiki. | Invalid ditolak, pesan koreksi terbaca dan hasil/filter valid terakhir bertahan. Hanya nilai sah yang diterapkan. |
| AC-10 | FR-002/003/005, UXR-06, NFR-003 | Kedua listing tersedia dengan katalog yang sama. | Bandingkan konteks, kartu, chip dan pemulihan setara. | Jenis konteks terbedakan. Pola UI konsisten · nama dan harga sesuai katalog, harga simulasi terlabel dan stok aktual tidak diklaim. |
| AC-11 | FR-001/003, Navigasi §5 | Pengguna ada pada salah satu listing. | Baca dan aktifkan aksi kembali. | Tujuan dapat diketahui sebelum aktivasi. Homepage memungkinkan dua jalur. Bila konteks sebelumnya menjadi tujuan, kueri/kategori yang dipulihkan dapat dikenali dan alur dapat diteruskan. |

### Gate fungsional B1

| Gate | Sumber | Prasyarat dan skenario | Hasil yang diharapkan | Metode dan lingkungan | Bukti |
| --- | --- | --- | --- | --- | --- |
| B1-AC-01 | D-05, [INTERACTION.md](INTERACTION.md) §3, AC-02/04/06 | Frozen tanpa filter. Uji laptop/notebook, model tepat Acer, nama kabel tepat, listing Laptop/Gaming dan filter Acer Rp10.000.000–Rp10.499.000. | Tiap alias memuat 51 hasil langsung lalu 6 berlabel “Produk terkait”, total 57. Model AL14-44P-R1XH tepat [P], nama kabel tepat [D] langsung, Laptop 51 dan Gaming 24. Pada kedua alias dan induk Laptop, filter inklusif memberi [P]. Urutan ID sesuai oracle. | VT + PW, kedua viewport utama. | Data/versi, daftar ID berurutan, label, URL dan trace. |
| B1-AC-02 | D-02, [UX-SPEC.md](UX-SPEC.md) §3, INTERACTION §2, AC-01/04/11 | Kandidat Frozen. Mulai/cari ulang dari tiga konteks, termasuk Search dari kategori terfilter. Dari Gaming buka induk, dari induk buka child, lalu pindah antar-saudara secara langsung. Uji whitespace, kueri identik/baru, Back/Forward dan refresh. | Search berjalan tanpa detour Homepage. Aksi kategori sah menuju tujuan berlabel dan H1 yang benar. Konteks baru push dengan filter bersih. Search identik mempertahankan applied. Whitespace mempertahankan state. POP memulihkan konteks aktual dan fokus yang tersedia. Refresh memakai URL. | PW + Manual, kedua viewport utama. | Urutan tindakan, URL, fokus, petunjuk lokasi, chip dan trace. |
| B1-AC-03 | D-02/D-05, INTERACTION §§3/4/6, AC-03/06–09/11–13 | S dan K; jalankan F-01/F-02/F-03, kueri tanpa hasil, kategori valid kosong dan deep link invalid, harga/merek sendiri/AND, invalid, edit/lepas/reset dan hasil kosong. | Oracle dan state sesuai TC. Kriteria invalid mempertahankan applied, URL dan hasil. Apply/reset memakai replace. Panel kompak mempertahankan draft saat toggle, chip di luar panel, pemulihan dan fokus sesuai INT-07–10/12. | VT + PW + Manual, dua viewport utama; fixture kategori kosong terisolasi. | Trace, ID, status, chip dan fokus panel sebelum/sesudah. |

## 3. UX & UI Design Criteria

| Pemeriksaan desain B | Kriteria yang dapat diamati | Jejak |
| --- | --- | --- |
| Discoverability dan hierarki | Pada 1440 × 900, gambar layar atas memperlihatkan label Search, tombol “Cari” dan grup kategori dalam area utama. Urutan DOM mengikuti Search, kategori, promosi dan informasi. Tidak ada penutup promosi yang harus dilewati. | UX-SPEC §§3–5, DESIGN-SYSTEM §§1/3, AC-01/05 |
| Kejelasan kategori | Satu disclosure terbuka, child terindentasi/tersusun di bawah induk, dan tujuan induk menggunakan label “Lihat semua {induk}”. H1 menyalin identitas tujuan dengan nama induk dan child bila berlaku. | INTERACTION §§2/4, AC-04/11 |
| Perbandingan visual | Bandingkan kartu produk yang sama di kedua daftar. Nama penuh, jenis, merek, atribut ringkas dan harga simulasi mengikuti urutan yang konsisten. Kecocokan Search langsung berada di atas relasi dan item terkait berlabel. | DESIGN-SYSTEM §5, AC-02/10 |
| Feedback dan pemulihan | Verifikasi bentuk chip, jumlah hasil, pesan kosong yang menyatakan sebab, serta jalan keluar. Error draft menunjuk field dengan pesan teks sambil mempertahankan state terapan. | INTERACTION §6, AC-03/06–09/12 |
| Responsive dan token | Di kedua ukuran evaluasi, konten dan fokus tidak terpotong. Samakan typography, focus ring, spacing, harga, kontrol dan indikator status dengan DESIGN-SYSTEM. Pada smartphone, chip tetap terlihat sambil panel filter tertutup. | DESIGN-SYSTEM §§2–6, AC-10/12/13 |

Inspeksi visual membuktikan layout dan state yang dapat dilihat. Ukuran waktu, keberhasilan tugas manusia dan persepsi kemudahan tetap mengikuti PRD §3 pada pengujian pengguna yang terpisah. Baseline kuantitatif dan target belum ditetapkan.

### Gate UX dan visual B1

| Gate | Sumber | Prasyarat dan skenario | Hasil yang diharapkan | Metode dan lingkungan | Bukti |
| --- | --- | --- | --- | --- | --- |
| B1-AC-04 | D-02/D-04, UX-SPEC §§3–5, [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) §§1–5, AC-01/05 | Kandidat dengan konten beranda. Inspeksi layar awal dan gunakan kedua jalur. Periksa konten pendukung pada ketiga halaman. | Identitas B arang/kuning dan hierarki dapat dikenali. Search dan kategori tersedia mandiri sejak tampilan awal desktop. Konten sekunder terkelompok, keterangan akademik mudah ditemukan dan simulasi dilabeli bila berlaku. Tautan sekunder yang ditampilkan menuju konteks discovery yang sah. Tidak ada klaim inventaris, promo, rating atau dukungan resmi tanpa bukti. | Manual + PW, kedua viewport utama. | Screenshot awal dan halaman penuh, urutan DOM, label, cek token dan tujuan. |
| B1-AC-05 | D-02/D-04, UX-SPEC §5, DESIGN-SYSTEM §§3–5 | Navigasi baru ke Search `laptop`, urutan default, tanpa filter, panel mobile tertutup, scroll awal, browser zoom 100%, font sistem normal, layout stabil. | Nama lengkap dan harga produk pertama keduanya terlihat utuh di viewport awal, tanpa clipping, occlusion, pemotongan teks atau overflow horizontal. Search, navigasi dan filter tetap dapat digunakan. | PW + inspeksi screenshot, wajib 390 × 844 dan 1440 × 900 CSS px. Ukuran lain mengikuti B1-AC-08. | URL, ID pertama, bounds CSS px kedua teks, ukuran viewport, screenshot awal dan pemeriksaan kontrol. |
| B1-AC-06 | D-02/D-04, DESIGN-SYSTEM §§2–6, AC-10 | Kandidat Frozen; bandingkan kartu yang sama pada Search/kategori serta rak jika ada. Uji nama panjang, metadata opsional dan berbagai media. | Kartu konsisten untuk perbandingan, dengan nama penuh, harga simulasi, data dari katalog, metadata relevan dan media proporsional. Varian membungkus teks serta memakai token B sesuai konteks. | Manual + PW, kedua viewport utama dan tablet 768 × 1024. | Screenshot berpasangan, oracle produk, token dan catatan varian. |

Ukur B1-AC-05 sebelum interaksi dengan batas rendered elemen nama/harga (kiri, atas, kanan, bawah dalam CSS px). Pastikan kiri/atas ≥ 0 dan kanan/bawah ≤ lebar/tinggi viewport. Inspeksi seluruh baris nama dan harga pada screenshot untuk memastikan keduanya benar-benar terlihat tanpa ditutup overlay atau terpotong ancestor. Ukur scroll horizontal dokumen dan verifikasi kontrol pada interaksi berikutnya. Untuk ukuran selain dua viewport wajib, rekam visibilitas dan usability tanpa ambang koordinat tambahan.

## 4. Non-Functional Criteria

| Requirement | Verifikasi |
| --- | --- |
| NFR-001 · AC-12 | Jalankan kontrol tiga alur dengan Tab, Shift+Tab, Enter/Space dan keyboard pada select. Nama kontrol sesuai label. Fokus terlihat untuk tombol, field, tautan dan chip. Fokus recovery yang menghilangkan pemicu memiliki tujuan. Error, expanded/collapsed, hasil kosong, status harga dan filter terbaca melalui teks serta semantik. Cek kontras dan ukuran target terhadap DESIGN-SYSTEM §6. Catat hasil sebagai aksesibilitas dasar. |
| NFR-002 · AC-13 | Jalankan F-01, F-02 dan F-03 pada 1440 × 900 dan 390 × 844 CSS px. Ulangi filter kosong dan pemulihan pada masing-masing jenis daftar. Periksa judul, daftar, chip, tombol pemulihan, label wrap dan tidak adanya gulir horizontal untuk alur inti. |
| NFR-003 · AC-06–10 | Gunakan ID, atribut dan harga dari snapshot JSON bersama sebagai oracle. Hanya produk yang lolos base + filter yang tampil. Validasi harga aktif snapshot, penanda “Harga simulasi” serta fallback foto per kartu. Stok aktual tidak diklaim. |

### Gate nonfungsional B1

| Gate | Sumber | Prasyarat dan skenario | Hasil yang diharapkan | Metode dan lingkungan | Bukti |
| --- | --- | --- | --- | --- | --- |
| B1-AC-07 | D-03, DESIGN-SYSTEM §§5–6, INTERACTION §4 | Inventaris/pemetaan kandidat. Uji kelas A/B bila dipakai, C, aset hilang dan kegagalan muat dengan fixture lokal terisolasi. | Kelayakan, provenance dan label sesuai kelas. Fallback sekali per kegagalan dengan slot stabil dan data kartu utuh. Tidak ada hotlink provenance. | PW + Manual + cek hash/manifest, kedua viewport utama. | Inventaris tiap aset nonfallback, sampel alt/label, network, bounds dan screenshot. |
| B1-AC-08 | D-02/D-04, DESIGN-SYSTEM §§3–6, NFR-002/AC-13 | Kandidat build. Buka ketiga template dan state §5 pada enam viewport. Uji perubahan breakpoint dengan draft. | Nav, status, filter dan recovery terjangkau. Teks reflow, tanpa overflow halaman atau clipping fokus. Draft/applied tetap benar saat breakpoint berubah. | PW + Manual, matriks enam viewport. | Matriks state × viewport, ukuran dokumen, fokus dan screenshot. |
| B1-AC-09 | D-02/D-04, DESIGN-SYSTEM §6, NFR-001/AC-12 | Jalankan navigasi, filter, invalid, empty/recovery dan media dengan keyboard serta reduced motion. Ukur kontras dan kontrol. | Nama/label, heading dan landmark semantik, fokus terlihat dan berpindah sesuai kontrak, status hasil/error dapat dipahami, alt sesuai fungsi, target 44 × 44 CSS px, kontras sesuai token, reflow dapat digunakan. | PW + Manual pada kedua viewport utama, zoom/reflow sampel di §5. | Urutan Tab, atribut/status, fokus, pasangan/rasio kontras, bounds target, screenshot. |
| B1-AC-10 | D-02/D-06/D-08, [AGENTS.md](AGENTS.md) §§4–6, NFR-003 | Kandidat lokal dan target browser yang dicatat. Jalankan build, typecheck, lint, Vitest, Playwright dan smoke startup build pada tiga rute. | Perintah wajib lulus dan model benar-benar dimuat. Tidak ada error aplikasi pemblokir. Penyimpangan lain dicatat beserta dampak. Kualitas jaringan produksi belum terukur dari build. | CLI + browser lokal; mode browser dan versi tercatat. | Log/exit code, console/network, kecocokan browser sasaran dan catatan ukuran output bila diamati. |
| B1-AC-11 | D-01/D-02/D-03/D-06, AGENTS §§1–4/6 | Snapshot awal/akhir kandidat, masukan frozen, bukti B0 dan output QA baru. | PRD dan dataset cocok dengan hash awal serta manifest. Bukti B0 utuh, output terisolasi, sumber/konfigurasi A independen dari B dan tidak disalin. | Audit lokal, diff, SHA-256. | SHA baseline/kandidat, daftar file, hash dan rujukan arsip. |
| B1-AC-12 | D-01/D-06/D-07/D-08, AGENTS §6 | Laporan kandidat sesudah QA. Periksa metadata, input/version, bukti, keputusan, revision count, durasi, aset dan limitasi. | Enam parameter dosen tercatat pada dasar pembanding yang sesuai, dengan status dan bukti terpisah. Intervensi pasca-B0, reuse, review pemilik dan izin deployment tercatat sesuai keadaan aktual. | Review dokumen dan tautan bukti lokal. | Log prompt/waktu, matriks hasil, laporan keterbatasan serta status sign-off. |

## 5. Test Scenarios & Verification

### Dataset bersama dan oracle independen

Gunakan snapshot **1.0.0 — Frozen**, `shared-data/products.json` dan `categories.json` sesuai SHA-256 di manifest. Oracle dihitung melalui pembacaan JSON tanpa kode aplikasi. Untuk bandingkan daftar, derivasi seluruh ID dari predikat dan urutan INTERACTION §3. Jumlah dan ID contoh di sini berfungsi sebagai pemeriksaan silang. Status awal untuk eksekusi QA kandidat adalah **Not Run**.

| Notasi | Nilai dalam snapshot |
| --- | --- |
| P / T | P = `kg-acer-al14-44p-r1xh` (Acer Aspire Lite 14). T = kueri model tepat `AL14-44P-R1XH`. Harga aktif 10499000, harga coret 11999000. |
| D | `kg-datafast-kabel-power-laptop-1-8m`, nama sumber **DATAFAST Kabel Power Laptop 1.8M**, harga aktif 27000. |
| E | `zzkg-unmatched-742` menghasilkan 0 hasil. |
| S / K | S = Search `laptop` atau `notebook`, 57 hasil (51 langsung diikuti 6 terkait). K = kategori induk Laptop, 51 produk. Child Laptop Kerja 27 dan Laptop Gaming 24. |
| Filter dasar | Harga tepat 10499000, dengan atau tanpa Acer, menghasilkan [P] pada S dan K. Acer saja 6. ASUS saja 14. Rentang 9000000–12000000 saja 11, dengan Acer 2, dan dengan ASUS 4. |
| Rentang tanpa hasil | 1–10000 menghasilkan 0 pada S dan K, dengan atau tanpa Acer. Harga batas 0 sebagai maksimum juga sah dan kosong. |
| Foto | Semua produk baseline B0 memakai fallback pada paket Frozen. Kandidat B1 dapat menggunakan pemetaan lokal di luar paket Frozen sesuai B1-AC-07. |

| Test ID | Related Requirement | Preconditions | Steps | Test Data | Expected Result | Method | Priority | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01-A | AC-01 · FR-001/004 | Homepage baru pada dua percobaan. | Cari tanpa membuka kategori. Pada percobaan lain pilih kategori dengan input Search kosong. | T dan Laptop Kerja. | Search Results [P]. Category Product Listing 27 produk dengan P termasuk di dalamnya. | PW + Manual | P0 | Not Run | URL, heading, panel Homepage. |
| TC-02-A | AC-02 · FR-002 | Reset kondisi sebelum tiap submit. | Jalankan setiap kueri dengan “Cari” dan Enter. Bandingkan heading, posisi dan ID. | `laptop`, `notebook`, T, nama sumber penuh P. | Hasil dan konteks sama untuk kedua metode. Alias menghasilkan 57, model/nama tepat menghasilkan [P]. | PW + VT | P0 | Not Run | Trace dan ID. |
| TC-02-B | AC-02 · FR-002 | Snapshot 1.0.0. | Cari alias laptop, lalu nama sumber penuh D. | `laptop`, `DATAFAST Kabel Power Laptop 1.8M`. | Alias menempatkan 51 laptop sebelum 6 produk terkait dan memberi label “Produk terkait” pada keenam item terkait, termasuk D. Kueri nama penuh menampilkan hanya [D] sebagai hasil langsung. | PW + VT | P0 | Not Run | ID dan posisi, label terkait, hasil D. |
| TC-03-A | AC-03 · FR-002 | Homepage. | Kirim E, pilih “Ubah kata kunci”, ganti ke T dan submit. | E → T. | Nol hasil dengan sebab dan kueri, fokus field, kemudian [P]. | PW | P0 | Not Run | Tangkapan empty dan recovery. |
| TC-03-B | AC-03/12 · UX-SPEC §6 | S dengan merek Acer terapan, 6 hasil. | Kirim whitespace, lalu koreksi dengan T. | Spasi → T. | Whitespace mempertahankan 6 hasil, URL dan chip. T memberi [P] pada entri baru tanpa filter. | PW | P0 | Not Run | Fokus, pesan, state sebelum/sesudah. |
| TC-04-A | AC-04 · FR-003 | Registry lengkap. | Buka grup Laptop dan pilih masing-masing tujuan dalam percobaan terpisah. | Laptop Kerja, Laptop Gaming dan Lihat semua Laptop. | Konteks serta pasangan ID tepat. Kerja 27, Gaming 24, induk 51. | PW + Manual | P0 | Not Run | Panel, tiga heading dan daftar ID. |
| TC-04-B | AC-04 · FR-003 | Registry lengkap. | Buka kedua child Aksesori dan induknya. | Kabel Daya, Dudukan Laptop, Aksesori. | Child berisi 20 dan 3 produk secara eksklusif. Induk memiliki union 23 produk. | PW + VT | P0 | Not Run | Tiga himpunan ID dan irisan child kosong. |
| TC-05-A | AC-05 · FR-004 | Desktop 1440 × 900, posisi awal. | Inspeksi tampilan sebelum interaksi. | Homepage dengan promosi/informasi. | Dua jalur tampak tanpa melewati promosi. Konten sekunder dikelompokkan setelah discovery. | Manual + PW | P0 | Not Run | Tangkapan viewport dan urutan DOM. |
| TC-06-A | AC-06 · FR-005, NFR-003 | S dan K. | Terapkan harga saja, merek saja, gabungan, lalu rentang tanpa hasil. | Harga tepat 10499000, Acer, kemudian 1–10000 + Acer. | Harga [P], merek 6, gabungan [P], lalu 0. Context, jumlah dan chip sesuai. | PW + VT | P1 | Not Run | Himpunan ID, URL dan chip. |
| TC-06-B | AC-06 · FR-005, NFR-003 | S dan K. | Bandingkan harga saja, merek saja dan kesesuaian kedua filter pada kedua basis. | 9000000–12000000, Acer, ASUS. | Harga saja 11. Acer saja 6, ASUS saja 14. Gabungan menghasilkan 2 untuk Acer (P dan AL14-44P-R64E), 4 untuk ASUS. Produk yang hanya memenuhi satu filter dikeluarkan. | PW + VT | P1 | Not Run | Himpunan price, brand, AND per basis. |
| TC-07-A | AC-07 · FR-005 | S dan K. | Pakai rentang 9000000–12000000 + Acer. Ubah merek ke ASUS, lepas harga. Pakai 1–10000 + Acer, lepas merek, lalu reset. | Acer → ASUS, dua rentang. | Urutan jumlah 2 → 4 → 14 → 0 → 0. Reset memulihkan 57 pada S, 51 pada K. Chip selalu mencerminkan filter terapan. | PW + VT | P1 | Not Run | State layar, URL dan ID tiap langkah. |
| TC-08-A | AC-08 · FR-005, NFR-003 | S/K berisi hasil tanpa filter. | Terapkan rentang tanpa hasil. Pulihkan via “Ubah filter” ke harga tepat. Buat kosong lagi dan reset semua. | 1–10000 + Acer, lalu min=max=10499000. | Penyebab kosong merujuk filter, konteks dan chip bertahan. Perubahan memberi [P]. Reset memulihkan S57/K51. | PW | P1 | Not Run | Pesan, fokus, konteks, hasil. |
| TC-09-A | AC-09 · FR-005, NFR-003 | S/K dengan Acer dan harga 10499000–10499000 terapan. | Coba batas terbalik dan format invalid. Koreksi dan terapkan. | 10499001 > 10499000, `-1`, `10.499.000`, `1e6`, `9007199254740992`. | Invalid mempertahankan [P], URL dan chip lama. Perbaikan mengembalikan state valid dengan [P]. | PW + VT | P1 | Not Run | Pesan, fokus, URL, hasil. |
| TC-09-B | AC-09 · FR-005 | S/K awal. | Uji min saja, max saja, dan max 0. | min 10499000, max 10499000, max 0. | Min saja 34 pada keduanya. Max persis 24 pada S dan 18 pada K. P termasuk pada kedua batas. Max 0 sah dan kosong. | PW + VT | P1 | Not Run | Hasil dan status batas inklusif. |
| TC-10-A | AC-10 · UXR-06, NFR-003 | S/K dengan snapshot dan design tokens. | Bandingkan kartu P, chip dan pola pemulihan filter kosong. | P, Acer, Rp10.499.000. | Heading listing berbeda, pola kartu setara. Nama, model dan harga aktif cocok dengan JSON. Harga berlabel simulasi, media mengikuti kebijakan yang berlaku, dan tidak ada klaim stok aktual. | Manual + PW | Gate | Not Run | Tangkapan berpasangan dan oracle P. Untuk visual B1 dengan aset layak, gunakan B1-AC-07. |
| TC-10-B | AC-10/12/13 · gambar | Untuk oracle B0, gunakan katalog Frozen dengan fallback. Untuk kandidat B1, terapkan B1-AC-07 pada kelas aset yang digunakan. | Cek network, rasio dan nama aksesibel. Bila aset sah tersedia, uji render normal dan penanganan file lokal gagal dimuat. | `primary_image` P: permission_unconfirmed. | Konfigurasi baseline menghasilkan fallback untuk 100 produk. Pada B1, kelas sah atau fallback mengikuti B1-AC-07. Tidak ada request ke URL provenance. Metadata kartu tetap terbaca. | PW + Manual | Gate | Not Run | Network, rasio, alt dan screenshot. |
| TC-11-A | AC-11 · FR-001/003 | S/K, termasuk masuk via URL langsung. | Periksa label, klik “Kembali ke Beranda”, lalu coba jalur lain. | S ↔ K, termasuk child Laptop Gaming. | Link mencapai Homepage default. Pencarian dan kategori bisa dimulai tanpa filter warisan. | PW + Manual | P0 | Not Run | Label, URL, heading dan state baru. |
| TC-11-B | AC-11 · riwayat B | S/K dengan filter Acer + max 10499000 terapan (4 produk). | Dari S cari T, Back/Forward dan refresh. Dari K, kembali ke Homepage lalu tekan Back. Ulangi dengan storage diblokir. | S/K terfilter, T tanpa filter. | Back memulihkan state pada URL, Forward memulihkan [P]. Refresh memakai URL. Storage tidak mengubah hasil, aplikasi tidak menulis key. | PW | P0 | Not Run | URL, fokus, chip dan catatan storage. |
| TC-12-A | AC-12 · NFR-001 | Homepage dan kedua daftar. | Gunakan keyboard untuk Search, kategori, filter, koreksi invalid, recovery dan kembali. | T, Laptop Kerja, Acer, batas harga. | Label terbaca, fokus terlihat, expanded/invalid dan status penting dipahami melalui teks dan semantik. | PW + Manual | Gate | Not Run | Urutan fokus dan tangkapan. |
| TC-13-A | AC-13 · UXR-07, NFR-002 | Browser baru per viewport. | Jalankan F-01 dengan E→T, F-02 dengan Kerja/Gaming, F-03 pada S dan K dengan harga cocok, invalid, kosong dan reset. | 1440 × 900 dan 390 × 844 CSS px. | Tiga alur berjalan pada kedua ukuran. Konteks, kartu, status, filter dan pemulihan dapat dijangkau dan dibaca. | PW + Manual | Gate | Not Run | Matriks perangkat × alur × tipe daftar. |
| TC-13-B | FR-002/003/005 · katalog B | Salinan QA terisolasi. | Hapus P dari salinan dan tambahkan kembali record P yang identik. Dalam salinan lain kosongkan Dudukan Laptop dan pertahankan registry. Build ulang dengan kode halaman yang sama. | P dan kategori Dudukan Laptop. | P kembali dicari berdasarkan T, muncul di induk dan child serta lolos filter. Dudukan Laptop kosong 0, tetap dapat dibuka dan kembali. | PW + VT | Gate | Not Run | Diff data, hash kode halaman, hasil pencarian/listing. |

Kasus pelengkap B mencakup deep link kategori invalid, parameter URL invalid, perpindahan breakpoint dengan draft, serta preferensi reduced motion. Skor eksperimen utama berlaku sama pada A dan B.

### Eksekusi dan bukti B1

| Viewport referensi (CSS px) | Cakupan |
| --- | --- |
| 360 × 800 · smartphone kompak | Tiga template dan state representatif. |
| 390 × 844 · smartphone | Tiga template, seluruh F-01–F-03, filter/pemulihan kedua daftar dan B1-AC-05. |
| 768 × 1024 · tablet | Tiga template dan state representatif. |
| 1024 × 768 · intermediate | Tiga template, state representatif dan transisi filter di sekitar breakpoint aktual. |
| 1440 × 900 · desktop | Tiga template, seluruh F-01–F-03, filter/pemulihan kedua daftar dan B1-AC-05. |
| 1920 × 1080 · desktop lebar | Tiga template dan state representatif. |

Pada keenam ukuran, rekam Homepage awal, Search laptop, Laptop Gaming, filter aktif, hasil kosong dan input invalid pada daftar yang relevan. Periksa tiap mekanisme filter/pemulihan di kedua daftar pada dua ukuran utama. Untuk B1-AC-01–03 jalankan TC relevansi, navigasi, filter dan recovery, termasuk INT-02–15. Untuk B1-AC-04–06 lakukan inspeksi terfokus dan simpan bounds gate. Untuk B1-AC-07–10 pakai sampel media serta kondisi a11y dan startup yang terdokumentasi. Untuk B1-AC-11/12 lampirkan integritas dan log proses. Gunakan fixture, output dan screenshot baru yang terisolasi dari B0.

Pada uji aksesibilitas, periksa skip link menuju konten utama, heading, nama aksesibel, label, status jumlah, deskripsi error, fokus navigasi/invalid/dismissal/recovery, kontras aktual termasuk hover/error, motion, target sentuh dan reflow dengan zoom representatif (misalnya 200%). Teknologi bantu representatif bila memungkinkan: coba Search dan hasil, filter invalid serta pemulihan menggunakan pembaca layar, lalu catat browser/tool/versi. Perangkat fisik, browser lintas engine dan teknologi bantu dilaporkan sebagai cakupan lanjutan bila belum tersedia. Emulasi dicatat sebagai emulasi. Pemeriksaan sampel tidak menetapkan konformitas WCAG menyeluruh.

## 6. Release Acceptance Sign-off

- **Feature completion.** F-01/F-02/F-03 dapat dilalui pada tiga halaman. FR-001–005 wajib, termasuk P1. Gunakan output QA untuk memetakan status AC-01–AC-13.
- **QA gate.** Seluruh kriteria PRD berstatus Pass dengan bukti. Catat blocker dari data, lingkungan dan keterbatasan alat. Gagal pada kriteria PRD, jalur utama putus, kebocoran konteks, harga salah, atau pemulihan tak dapat dijangkau menahan penerimaan. Setelah perbaikan, jalankan ulang kasus terdampak dan regresi terkait.
- **Review UX/UI.** Periksa desain B, kedua viewport dan aksesibilitas dasar. Pisahkan catatan kesesuaian desain lokal dari skor evaluasi bersama.
- **Outstanding issues.** Katalog produk 1.0.0 sudah Frozen dengan fallback bersama. Verifikasi model secara visual dan persetujuan penggunaan foto diperlukan jika aset asli akan dipakai dalam revisi berikutnya. Sepakati paket, lingkungan, viewport, dan rubrik bersama sebelum evaluasi. Uji kandidat B1 menunggu implementasi dan otorisasi. Hasil B0 tersimpan sebagai bukti historis.
- **Approval.** QA/implementer mencatat hasil dan tautan bukti. Pemilik proyek meninjau masalah tersisa dan menyetujui rilis prototipe B. Penerimaan rilis prototipe dan persetujuan dokumen adalah keputusan terpisah. Status dokumen **B1 Revised Draft — Pending Review**. Testing kandidat **Not Run**. Sign-off B1 belum dilakukan.

### Definition of Done B1 lokal

Seluruh AC bersama, regresi B dan gate B1 wajib yang berlaku lulus dengan bukti dari kandidat yang sama. Bukti mencakup FR/alur, rute/history, gate nama/harga, enam viewport, aksesibilitas wajib, build dan runtime, aset/fallback, integritas file dan log proses. Temuan kritis atau ketidaktersediaan bukti gate wajib menahan rekomendasi penerimaan. Keterbatasan cakupan lanjutan dan aset opsional dicatat beserta dampaknya. Laporkan kesiapan lokal dan keputusan pemilik setelah review. Hosting, Vercel, Preview, Production dan PR/merge terkait mengikuti otorisasi terpisah setelah QA lokal sesuai D-08.
