# Laporan Eksekusi — KlikGalaxy Experiment B Useberry Integration

**Jenis:** Execution Report  
**Status dokumen:** Final — owner acceptance recorded; development sync pending
**Mode:** Pelaksanaan instruksi aktif terbatas, Master revision v1.0  
**Baseline:** B3 v0.4.0, branch `development`, commit `e324b74f58f05953a897cb334090a2514e75e940`, workspace lokal  
**Tanggal / revisi:** 10 Desember 2026, WIB / laporan final v0.4.1  
**Rujukan utama:** [Master Execution Instruction Set — KlikGalaxy Experiment B: Useberry Integration & Testing Readiness v1.0](https://app.notion.com/p/43223830bffe81838e74ca1a4a97cb96); Standar Penulisan Dokumen Teknis v1.0; `docs/AGENTS.md`; B3 Product Detail specification and report.

## Ringkasan

Candidate lokal v0.4.1 selesai dibuat dan seluruh delapan acceptance criteria lokal berstatus PASS berdasarkan bukti di [`evidence-index.md`](evidence-index.md). Snippet owner dimuat satu kali; build dan suite lokal berhasil; perilaku normal, blocked, dan slow diuji; dan regression audit B1/B3 tetap lolos. Harness final membatasi fetch pada URL exact dan mematikan redirect otomatis. Satu sampel `load` 9.914 ms tidak terjelaskan; dua retest dengan harness redirect-safe mencatat 646 ms dan 694 ms, sehingga outlier tidak dikaitkan ke Useberry. Hosted Preview, dashboard detection, sesi studi, perekaman, task completion Useberry, persetujuan peserta, dan pengumpulan data tetap merupakan gate rilis/studi terpisah.

## Ruang Lingkup dan Sumber

- **Dicakup:** UB-T-01 sampai UB-T-05; integrasi snippet resmi yang dipasok owner; pemeriksaan versi, kode, build, browser, regresi, privasi terbatas, dokumentasi, dan integritas akhir.
- **Tidak dicakup:** perubahan UI/fitur, dataset, Experiment A, dependency, konfigurasi hosting, publikasi Git, Notion write, Preview, pilot atau peserta.
- **Sumber requirement:** Master Useberry v1.0, PRD/spec B yang berlaku, B3 v0.4.0, frozen catalog v1.0.0, dan instruksi repository. Master menetapkan scope serta kriteria; spesifikasi B3 menetapkan kontrak perilaku yang dipertahankan.
- **Sumber bukti:** source dan test repo, output build v0.4.1, log Playwright/Vitest dan browser audit, checksum serta snapshot integritas. `docs/useberry-evidence/integrity.json` adalah baseline awal yang dipertahankan.
- **Konteks eksternal:** [Useberry website usability guide](https://www.useberry.com/blog/website-usability-testing-all-you-need-to-know/) dan [participant privacy policy](https://www.useberry.com/participants-privacy-policy/) dibaca sebagai panduan platform, bukan bukti perilaku aplikasi. Panduan privasi menempatkan kewajiban pemberitahuan pada pihak penyelenggara dan menganjurkan consent terpisah untuk audio/video/gambar; keputusan consent, masking, akses, retensi dan kelayakan distribusi tetap harus dilakukan sebelum pilot.
- **Metode:** inspeksi read-only baseline; tes placement TDD red/green; perintah lokal yang telah dikunci; build production; fresh browser context untuk normal, blocked, synthetic delay dan task fixtures; audit B1/B3; perbandingan hashes dan JSON lockfile. Rincian per artefak ada di [`evidence-index.md`](evidence-index.md).
- **Prioritas sumber:** keputusan owner dan Master v1.0 mengatur integrasi sempit; persyaratan B3 dan dokumen B yang ada mengatur kontrak yang tidak berubah; sumber runtime dipakai untuk menguji fakta; panduan Useberry hanya konteks. Tidak ada konflik requirement yang belum terselesaikan.

## Baseline dan Lingkungan

UB-T-01 mengonfirmasi repository `NaovalOcta/KlikGalaxy-Experiment-B`, branch `development`, HEAD persis B3 v0.4.0, worktree bersih pada capture, dan index awal kosong. Pemeriksaan read-only live terhadap `origin/development` juga menghasilkan SHA yang sama `e324b74f58f05953a897cb334090a2514e75e940`; tidak ada fetch atau ref lokal yang diubah. Package versions pada baseline adalah 0.4.0. Hash dataset manifest baseline adalah `544e1e9f51ab161221b3f5c8a981958a78fd6af4663e5204795537a7f94b6b47`; hash index awal adalah `d19b909b5bb4f295ed4b5a9157cb6c86d4145c792dbfaae1c5db9aa0607ff319`. Inventaris awal memuat 319 tracked files. Detail file dan hash berada di [`UB-E-01-baseline.json`](UB-E-01-baseline.json) dan [`integrity.json`](integrity.json); hasil remote HEAD dicatat di UB-E-08.

Lingkungan kandidat: Windows lokal, Node v24.20.0, npm 11.19.0, Vite 8.3.8, Playwright 1.65.1, Chrome 158.0.8127.109. Smartphone 390 × 844 diuji melalui emulasi Playwright; perangkat fisik dan engine browser lain tidak termasuk klaim ini.

## Ringkasan Status

- **Selesai dan terverifikasi:** baseline; integrasi HTML; build dan cek statis; browser load/failure/slow; halaman dan kontrak navigasi; QA lokal; dokumentasi; version alignment; integritas final; inventory dan usulan commit.
- **Belum terverifikasi / belum dijalankan:** perilaku pada Useberry dashboard atau sesi studi aktif, Preview hosted, consent dan konfigurasi privacy aktual, perangkat fisik, browser lintas engine, dan retensi data pada akun platform.
- **Terblokir / gagal / ditunda:** tidak ada gate lokal yang terblokir atau gagal. Pekerjaan hosted dan studi ditunda sampai otorisasi checkpoint berikutnya.

## Catatan Hasil

| Tugas / AC | Direncanakan | Yang dijalankan | Hasil aktual | Bukti spesifik | Status |
| --- | --- | --- | --- | --- | --- |
| UB-T-01 | Verifikasi B3 baseline dan protected inputs | Baca metadata Git/index, versions, dataset manifest dan snapshot hashes sebelum edit | Branch `development`, HEAD `e324b74f...`, worktree bersih saat baseline capture, index hash tercatat, 319 tracked files; baseline Useberry belum ada | [UB-E-01-baseline.json](UB-E-01-baseline.json), [integrity.json](integrity.json) | PASS |
| UB-T-02 / UB-AC-01 | Tempatkan snippet owner tepat sekali setelah React entry di body | Tambah blok HTML persis sekali; static test dibuktikan red pada build baseline 0.4.0 lalu green pada production build kandidat | Source body memuat comment dan URL tepat sekali, urutan source benar; Vite menaruh module entry di head pada output tetapi script tetap tepat sekali di body | [UB-E-02-snippet.json](UB-E-02-snippet.json), [static-red](logs/UB-E-02-static-red.log), [static-green](logs/UB-E-02-static-green.log) | PASS |
| UB-T-03 / UB-AC-02 | Build final berisi satu script dengan URL/atribut yang diminta | Build production v0.4.1 dan inspeksi output HTML | 2.230 module ditransformasi; body output memiliki satu blok dan satu tag tepat; output HTML SHA-256 `a69713314727dde323c6a3385a6146c03e22dacd210cdc1305204dc01c22151c` | [UB-E-03-build.json](UB-E-03-build.json), [build log](logs/UB-E-03-build.log) | PASS |
| UB-T-03 / UB-AC-03 | Ukur load normal, kegagalan, dan dampak delay script | Fresh Chrome context mengambil URL exact satu kali dengan `maxRedirects: 0`, mengembalikan respons aktual ke elemen script; request gagal diblokir; delay 1.500 ms menyajikan probe no-op synthetic | Normal: HTTP 200 `text/javascript`, 77.399 bytes, load event; fetch 482 ms dan full-suite `load` 694 ms; failure: request berakhir error namun aplikasi bekerja di lima route; delay synthetic: MutationObserver mencatat heading pertama terlihat pada 1.701 ms, document load pada 1.611 ms. Redirect tidak diikuti; tidak ada request off-origin tambahan. | [UB-E-04-NORMAL.json](UB-E-04-NORMAL.json), [BLOCKED](UB-E-04-BLOCKED.json), [SLOW](UB-E-04-SLOW.json) | PASS |
| UB-T-03 / UB-AC-04 | Semua empat template halaman tetap berfungsi | Browser checks membuka Home, Search Results, Category Listing, dan Product Detail; melintasi lima route dengan script normal dan blocked | Heading template sesuai, halaman terpakai saat script blocked, script tidak diduplikasi pada navigasi client-side | [UB-E-04-NORMAL.json](UB-E-04-NORMAL.json), [UB-E-04-BLOCKED.json](UB-E-04-BLOCKED.json), [UB-E-05-regression.json](UB-E-05-regression.json) | PASS |
| UB-T-03 / UB-AC-05 | Produk, filter, history, direct entry/refresh dan responsive tetap utuh | Full Playwright suite dan fixture smoke checks desktop/smartphone; B1/B3 enam viewport audits | MacBook Air search 1 ID, Laptop Gaming 24 ID, Acer 8–10 juta 3 ID; full suite exercises navigation/history/direct-entry/refresh and product route matrix; 390 × 844 dan 1440 × 900 diperiksa | [UB-E-05-FX-desktop.json](UB-E-05-FX-desktop.json), [smartphone](UB-E-05-FX-smartphone.json), [UB-E-05-regression.json](UB-E-05-regression.json), [UB-E-06-responsive.json](UB-E-06-responsive.json) | PASS |
| UB-T-03, UB-T-04 / UB-AC-06 | Typecheck, lint, unit, build dan browser regression lolos | Semua perintah lokal wajib; full Playwright dan dua browser audit historis | Typecheck/lint/build exit 0; Vitest 46 lulus; Playwright 79 ditemukan, 75 lulus, 4 skip yang disengaja; B1 24/24 checks, B3 44 screenshots; audit diagnostics 0 | [UB-E-03-build.json](UB-E-03-build.json), [UB-E-05-regression.json](UB-E-05-regression.json), logs `UB-E-03-*`, `UB-E-05-*`, `UB-E-06-*` | PASS |
| UB-T-01, UB-T-03, UB-T-05 / UB-AC-07 | Scope terbatas; frozen inputs dan dependency resolution tidak berubah; amati network/storage dalam kondisi lokal | Hash semua baseline files dan dataset; compare lockfile setelah normalisasi versi; audit request/storage/cookie tanpa sesi studi | Delapan tracked baseline files yang diizinkan berubah; 311 file baseline tetap identik; satu file test integrasi baru ditambahkan; frozen dataset/B0–B3 inputs tetap; selain endpoint Useberry tidak terlihat request off-origin; sampel pasif 1 detik tidak menulis storage/cookie. Klaim ini terbatas pada kondisi yang diuji. | [UB-E-01-baseline.json](UB-E-01-baseline.json), [UB-E-04-NORMAL.json](UB-E-04-NORMAL.json), [UB-E-08-final-integrity.json](UB-E-08-final-integrity.json) | PASS |
| UB-T-04, UB-T-05 / UB-AC-08 | README/CHANGELOG dan metadata versi sejalan; final candidate diverifikasi | Perbarui docs dan tiga field versi, lalu jalankan kembali seluruh verifikasi lokal; bandingkan lockfile | README, CHANGELOG, package.json dan dua field version package-lock = 0.4.1; tidak ada perubahan resolusi dependency; final build dan suite lulus | [UB-E-07-version-docs.json](UB-E-07-version-docs.json), [UB-E-08-final-integrity.json](UB-E-08-final-integrity.json) | PASS |

### Definition of Done

| Item | Hasil | Bukti |
| --- | --- | --- |
| Baseline B3 v0.4.0 benar | PASS | UB-E-01; UB-E-08 baseline HEAD/index comparison |
| Snippet resmi tepat satu kali | PASS | UB-E-02; UB-E-03 production HTML |
| Production build diverifikasi | PASS | UB-E-03 build manifest dan log |
| Normal load dan failure behavior diuji | PASS | UB-E-04-NORMAL, BLOCKED, NETWORK-ISOLATION |
| Perilaku aplikasi yang sudah ada dipertahankan | PASS | UB-E-05 full suite dan task fixtures; UB-E-06 responsive |
| Local QA selesai | PASS | UB-E-03, UB-E-05, UB-E-06 logs dan audit report |
| Privacy/network concern dicatat | PASS dalam kondisi uji | UB-E-04; README; tidak mengklaim tidak adanya tracking saat studi aktif |
| README dan CHANGELOG diperbarui | PASS | UB-E-07; file proyek |
| Metadata versi disejajarkan setelah gate lokal | PASS | UB-E-07; 0.4.1 pada tiga field |
| Final candidate ber-versi 0.4.1 diverifikasi | PASS | UB-E-03, UB-E-05, UB-E-08 |
| Protected input integrity diverifikasi | PASS | UB-E-08 seluruh 319 baseline hashes; dataset manifest tetap |
| Execution report disiapkan | PASS | Dokumen ini |
| Proposed commit disiapkan | PASS | Subject di bagian Handoff |
| Operasi Git atau eksternal tanpa izin dihindari | PASS | UB-E-08: index tidak berubah, staging kosong, branch/HEAD tetap, tidak ada publikasi atau Notion write |

### Hasil teknis dan observasi privasi

- `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build -- --outDir test-results/useberry/v0.4.1/build`, dan `$env:KLIKGALAXY_BUILD_DIR='test-results/useberry/v0.4.1/build'; npm.cmd run test:e2e -- --output=test-results/useberry/v0.4.1/e2e-final-review-logged` selesai dengan exit code 0. Vitest menjalankan 46 test dalam lima file. Playwright menemukan 79 test: 75 passed dan empat intentionally skipped (duplikasi sweep mobile dijalankan di desktop; tiga pemeriksaan Useberry real/blocked/slow dideduplikasi ke desktop; directed task fixtures tetap desktop dan smartphone).
- Audit B1 lulus 24/24 checks, 60 screenshot, 18 asset decodes, 12 extended checks, 0 diagnostics, dengan 90 intercept exact URL untuk isolasi. Audit B3 membuat 44 screenshot pada matriks enam viewport dan melaporkan 0 page errors, console errors, failed requests, dan HTTP errors.
- Dengan route-fetch final yang mematikan redirect, focused retest mencatat `load` 646 ms dan fetch 446 ms; suite final mencatat `load` 694 ms dan fetch 482 ms. Fetch timing diukur di Playwright route handler; browser Resource Timing ditampilkan null karena response upstream di-fulfill ke browser. Satu sampel full-suite lama mencapai `load` pada 9.914 ms; sebab tidak diketahui, dan nilai direct-browser sebelumnya bukan pembanding setara untuk harness redirect-safe ini. Tidak ada dasar mengatribusikannya ke Useberry. Pada kontrol synthetic delay 1.500 ms, MutationObserver mencatat heading pertama terlihat setelah 1.701 ms dan `load` pada 1.611 ms; ini bukan pengukuran latensi jaringan Useberry.
- Dalam fresh context tanpa sesi Useberry aktif dan selama passive observation 1 detik setelah Home load, terlihat hanya GET script yang diizinkan; tidak ada request tambahan, local/session storage keys, atau cookie names. Ini tidak membuktikan bahwa script tidak mengumpulkan data pada waktu lain atau saat sesi studi aktif. Pada mode blocked browser console melaporkan kegagalan resource yang diharapkan; tidak ada page error dan lima route tetap berfungsi.
- Penambahan exception jaringan pada fixture test dibatasi ke URL Useberry yang persis. Request off-origin lain tetap diblokir/dicatat. Test source-placement terlebih dahulu gagal 2/2 pada production HTML baseline karena snippet tidak ada, lalu lulus 2/2 pada kandidat; detail di log red/green.

## Perubahan dan File Inventory

### File sumber dan dokumentasi yang berubah (9 total: 8 tracked baseline files dan 1 file test baru)

1. `index.html` — exact snippet di body setelah module entry sumber.
2. `tests/fixtures.ts` — allow/block/delay hanya untuk exact script URL; return contract lama dipertahankan.
3. `tests/b1-browser-audit.cjs` — exact URL diberi inert test response agar audit tidak salah menganggap integrasi sebagai diagnostic; off-origin lain tetap dipertahankan.
4. `tests/b3-browser-audit.cjs` — batas exception sama untuk audit B3.
5. `package.json` — version 0.4.1.
6. `package-lock.json` — dua field versi 0.4.1; selain dua field tersebut, perbandingan normalisasi menunjukkan isi sama dengan baseline.
7. `README.md` — integrasi, hasil lokal, batas privasi dan follow-up.
8. `CHANGELOG.md` — catatan v0.4.1 di atas histori yang dipertahankan.

File baru: `tests/useberry-integration.spec.ts` — static, runtime, blocked/slow, dan task fixture verification.

### File dokumentasi dan bukti baru

- `docs/useberry-evidence/REPORT.md`
- `docs/useberry-evidence/evidence-index.md`
- `docs/useberry-evidence/UB-E-01-baseline.json`
- `docs/useberry-evidence/UB-E-02-snippet.json`
- `docs/useberry-evidence/UB-E-03-build.json`
- `docs/useberry-evidence/UB-E-04-NORMAL.json`, `UB-E-04-BLOCKED.json`, `UB-E-04-SLOW.json`, `UB-E-04-OUTLIER.json`, `UB-E-04-NETWORK-ISOLATION.json`, `UB-E-04-FULL-SUITE-SAMPLE.json`
- `docs/useberry-evidence/UB-E-05-regression.json`, `UB-E-05-FX-desktop.json`, `UB-E-05-FX-smartphone.json`
- `docs/useberry-evidence/UB-E-06-responsive.json`
- `docs/useberry-evidence/UB-E-07-version-docs.json`
- `docs/useberry-evidence/integrity.json` — preserved original baseline manifest, not rewritten.
- `docs/useberry-evidence/logs/` — durable red/green placement, lint/typecheck/Vitest/build, timing, full Playwright and B1/B3 audit logs.
- `docs/useberry-evidence/b1-browser-audit/`, `b3-browser-audit/`, `screenshots/` — audit reports and visual evidence. Exact files and counts are referenced by their JSON records.

Local output under ignored `test-results/useberry/` contains the production build, Playwright results/traces, and raw red/green output. It is intentionally not a tracked source change; durable summaries and logs are in `docs/useberry-evidence/`.

## Skills dan Tooling

- **Superpowers `executing-plans`:** mengatur urutan UB-T-01 sampai UB-T-05, menjaga bukti per checkpoint, dan mensyaratkan review independen akhir.
- **Superpowers `test-driven-development`:** placement assertion dijalankan red pada baseline sebelum integrasi diverifikasi green.
- **`playwright-cli`:** interaksi browser dan verifikasi runtime, termasuk route traversal, normal/blocked/synthetic slow, dan viewport.
- **`verification-before-completion`:** review diff, hash, status, log segar dan hasil akhir sebelum menyatakan kandidat selesai.
- **Dokumen/alat requirement:** Master dan supporting docs dibaca dari Notion dan repository; `Standar Penulisan Dokumen Teknis v1.0` dipakai untuk format laporan dan acceptance traceability.
- **Privasi dan hosting:** official Useberry guide/privacy policy serta pengamatan browser lokal dipakai. Skill privasi spesifik tidak tersedia/dipanggil; hosted Vercel expertise tidak dipakai karena hosting dikecualikan dari checkpoint ini. Tidak ada dependency atau layanan berbayar ditambahkan.

## Penyimpangan dan Handoff

Tidak ada perubahan scope. Static assertion disesuaikan setelah fakta build Vite menunjukkan module entry berpindah dari body source ke head output; assertion tetap membuktikan exact body script dan sumber serta memeriksa perilaku transformasi yang nyata. Browser audit lama diberi respons inert hanya untuk URL exact agar route audit tetap memeriksa kontrak diagnostiknya tanpa membuka allowlist off-origin luas. Satu focused rerun awal memakai default `dist` alih-alih build v0.4.1 di `test-results/useberry/v0.4.1/build`; karena script tidak ada di directory itu, normal-load menunggu response yang tidak terjadi dan slow-heading terukur tanpa delay. Hasil tersebut ditolak sebagai salah target build; focused rerun dan full suite sesudahnya memakai path v0.4.1 yang eksplisit dan lulus. Review independen read-only menemukan keterbatasan redirect pada `route.continue()` dan pengukuran heading setelah `load`; keduanya dikoreksi, full suite dijalankan ulang, dan follow-up review mengonfirmasi tidak ada isu material baru. Reviewer tidak menjalankan ulang suite secara mandiri.

Pemilik meninjau dan menerima implementasi lokal serta hasil QA pada 2026-12-10. Hosted Preview dan semua verifikasi Useberry platform yang hanya mungkin dilakukan setelah publikasi memerlukan checkpoint berikutnya; consent dan pengumpulan data peserta harus ditentukan sebelum pilot. Sampai konfirmasi sinkronisasi, belum ada staging, commit, push, pull, branch switch, merge, deploy, Notion write, atau perubahan konfigurasi eksternal.

**Proposed Conventional Commit (belum dibuat):**

```text
feat(testing): integrate Useberry for Worksheet 13 usability testing
```

**Tindak lanjut:** konfirmasi eksplisit atas inventory dan pesan commit yang diajukan; setelah itu stage/commit/push ke `origin/development`, lalu verifikasi Preview, import Snippet (bukan Proxy), deteksi dan SPA tracking. Synthetic pilot platform serta keputusan consent/privacy tetap menjadi gate sebelum rekrutmen peserta.
