# Review M5d · Beranda dan Panduan Demo AQG-DDP

**4 Desember 2026 · Siap untuk review tim.** Dari bank kosong, Chrome dan Edge dapat membuka Panduan, membuat dua kandidat Percabangan, menyorot sumber, menerbitkan MCQ-01 dan FIB-01, lalu mengerjakan keduanya sampai rekap. Empat kiriman menghasilkan dua jawaban benar pada dua soal unik. Pada laptop uji, jalur presentasi materi yang berhasil di kedua browser adalah cuplikan dan potongan teks.

## Versi yang diuji

| Bagian | Bukti |
| --- | --- |
| Repo dan branch | `aqg-pbk` · `feat/beranda-panduan-aqg` · basis `main = origin/main = ffe56df` setelah fetch |
| Bundel akhir | `a279f0b` · FastAPI `0.6.0-m5` · React 19.3.1 · Vite 7.3.8 |
| Lingkungan | Windows 11 Home Single Language build 26300 · Python 3.13.0 · Node 26.10.0 |
| Browser | Google Chrome 158.0.8127.108 dan Microsoft Edge 158.0.4370.45 terpasang, mode berjendela, profil uji terpisah, dioperasikan melalui Playwright |
| Penyajian | FastAPI lokal, SQLite sementara melalui `AQG_DB_PATH` baru per alur mutasi. Permintaan demo dan penilaian memakai API asli. |
| Ukuran | 1440 × 900, 1024 × 900, 390 × 844, 360 × 844, 320 × 844 CSS px. Tema Dark dan Light pada setiap lebar. |

### Commit lokal

| Commit | Tahap |
| --- | --- |
| `fe37193` | Router, kanonisasi hash, judul, gulir dan fokus |
| `afc4d7f` | Header bersama, logo dan navigasi tiga tujuan |
| `ff95571` | Beranda, status jumlah soal, preview MCQ-01 dan alur empat langkah |
| `7cce989` | Panduan, daftar isi, spot lokal dan jalur keluar dari Kuis Kosong |
| `0725c29` | Kontrak rute, cara menjalankan dan versi API |
| `c7cd67d` | Studi Kasus di README |
| `6e3559e` | Koreksi fokus Kuis aktif dan penyesuaian visual hasil perbandingan |
| `71f8a89` | Indikator tema pada bundel produksi |
| `a279f0b` | Dimensi ilustrasi Panduan di ponsel |

Commit dokumentasi setelah `a279f0b` memuat laporan dan lampiran ini. Untuk daftar hash terkini, jalankan `git log --oneline --reverse ffe56df..HEAD`. Perubahan lokal tim `frontend/.vite/` tetap berada di luar commit. Worktree M2 tetap pada branch Dasbor Dosen.

## Menjalankan versi produksi

Dari root repo dalam PowerShell, gunakan lingkungan Python proyek. Perintah berikut menyiapkan database demo baru.

```powershell
cd backend
python -m pip install -r requirements-dev.txt
$env:AQG_DB_PATH = Join-Path $env:TEMP ('aqg-demo-' + [guid]::NewGuid() + '.db')
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Buka [Beranda produksi](http://127.0.0.1:8000/). Halaman awal memakai `#/`. Panduan berada pada `#/panduan` dengan bagian `persiapan`, `dosen`, `mahasiswa`, `pemulihan`, dan `batas`. Dua pintu masuk aplikasi adalah `#/dosen` dan `#/siswa`. Studi Kasus tersedia di [README tim](../../README.md#studi-kasus-aqg-ddp).

## Pemeriksaan langsung pada M5d

| ID | Cara mengulang | Hasil aktual |
| --- | --- | --- |
| L01 | Buka tanpa hash, `#`, `#/`, `#/xyz`, `#/tentang`, `#/Dosen/` dan bagian Panduan tak dikenal di tab baru. | Empat bentuk awal dan Studi Kasus menuju `#/`, Dosen menuju `#/dosen`, bagian tak dikenal menuju `#/panduan`. Panjang riwayat sesudah kanonisasi setara satu navigasi dari tab kosong. |
| L02 | Buka tautan langsung, refresh, gunakan daftar isi, lalu Back dan Forward. | Judul tab tepat, satu H1 per halaman, fokus awal tetap pada dokumen. Tautan langsung ke bagian menggulir ke tujuan. Perpindahan berikutnya memfokuskan H1 atau H2 bagian. Indikator aktif header dan daftar isi mengikuti rute. |
| L03 | Tekan kedua CTA pada Beranda dan kembali lewat wordmark. | Kedua CTA berada sebelum preview. Dosen membuka Dasbor, Mulai Latihan membuka Kuis sesuai data terbit. |
| L04 | Gagalkan seluruh permintaan API saat memuat Beranda, lalu buka Panduan. Ulangi perpindahan rute dengan jaringan browser diputus setelah shell termuat. | Hero, preview dan lima bagian Panduan terbaca. Baris jumlah dan pesan galat publik tidak muncul. |
| L05 | Rekam metode HTTP sejak muat Beranda, masuk Panduan dan ikuti kelima tautan. Lanjut ke Kuis. | Nol POST pada rute publik. Satu POST sesi ketika masuk ke Kuis untuk pertama kali. |
| L06 | Dari Panduan bagian Dosen, gunakan preset Percabangan, limit 2. Buka pil sumber, Setujui, lalu konfirmasi Terbitkan pada kedua kartu. | Kedua potongan yang dirujuk terbuka dan menerima fokus. `GET /api/quiz` memuat MCQ-01 dan FIB-01. Beranda menampilkan **2 soal terbit siap dikerjakan**. |
| L07 | Masuk ke Kuis sebelum publikasi, klik Lihat Panduan Demo. Biarkan tab Kuis kedua terbuka saat Dosen menerbitkan, lalu klik Muat ulang. | Status Beranda kosong benar. Kuis menampilkan ilustrasi dan tautan ke `#/panduan/dosen`. Muat ulang memperlihatkan empat opsi MCQ dari server. |
| L08 | Kirim satu jawaban salah dan satu benar untuk setiap soal. Periksa panel, Coba lagi, lalu Lihat rekap. | Tiga bagian umpan balik tampil setelah kiriman. Rekap berisi **2 benar dari 4 percobaan**. Galat jaringan rekap terkontrol pulih lewat Coba muat rekap. Mulai sesi baru mengganti UUID. |
| L09 | Ubah tema dari Beranda, Panduan, parameter generator, draf editor, umpan balik terbuka dan isian kuis. Refresh pada kedua tema. | `aqg-tema` bertahan, fokus tetap pada switch, input, filter dan hasil tetap tersedia. `aqg-sesi` sama sampai aksi sesi baru. Dengan akses storage diblokir, tema tetap berfungsi selama halaman terbuka. |
| L10 | Periksa empat halaman × lima lebar × dua tema pada kedua browser. Uji Tab, Enter, Space, panah opsi, zoom browser 200% dan preferensi gerak berkurang. | **80/80** kombinasi tanpa overflow horizontal dokumen. Header kode selebar pembaca. Hanya `pre` yang dapat bergulir horizontal. Reduced motion menonaktifkan animasi berjalan. Zoom menggandakan DPR 1,25 menjadi 2,5. Pemeriksaan warna teks aktual terhadap latar solid terdekat pada halaman publik menghasilkan minimum **5,91:1**. |
| L11 | Ulangi jalur regresi M2–M4 pada kedua tema. | Unggah valid/invalid, sumber lama, limit 2/10, query tanpa kecocokan, konflik dua tab, reject, regenerate, edit 422 dan edit valid, kirim ganda, pemulihan rekap dan sesi baru teruji. Rincian di bawah. |
| L12 | Buka Dasbor dengan modul bawaan, periksa respons, klik Buka/Unduh PDF, baca cuplikan dan pilih potongan. | Chrome dan Edge menerima HTTP 204. Chromium headless menerima PDF 200 dan berhasil mengunduhnya. Rincian di bawah. |
| L13 | Instal dengan lockfile terkunci dan build dari frontend, jalankan pytest dari backend, lalu minta halaman dan aset dari FastAPI. | Build lulus, **100 passed**, satu peringatan deprekasi `TestClient` dari Starlette. Dokumen serta JS/CSS produksi HTTP 200. Isi `dist` dan `static` pada workspace identik. Pada alur sukses tidak ada exception JavaScript yang tidak tertangani. |

Rekaman per kombinasi memuat lebar viewport, lebar dokumen, tinggi halaman, dan jumlah H1 dari DOM produksi. [Matriks browser 80 pengukuran](matriks-browser.json)

### Cakupan regresi

- **QA01–QA04.** Kedua peran dapat dibuka langsung. PDF teks yang valid mengganti modul aktif. Berkas invalid mempertahankan modul sebelumnya. Setelah unggah, pil lama memberikan pesan sumber tidak tersedia. Pada ponsel, pil sumber membuka panel Modul. Limit 2 menghasilkan 2 kandidat dan 0 penolakan, limit 10 menghasilkan 2 kandidat dan 6 penolakan. Query tak relevan mempertahankan isian.
- **QA05–QA07.** Tab kedua yang mencoba menyetujui draft kedaluwarsa menerima HTTP 409 dan memuat status aktual. Edit dengan kode Python invalid menerima HTTP 422 dan mempertahankan draf. Menyimpan edit valid pada butir terbit mengembalikannya ke Draft dan mengeluarkannya dari kuis. Buat ulang mempertahankan status butir yang sudah tersimpan. Tolak menghasilkan status Ditolak.
- **QA08–QA09.** Dua aktivasi cepat pada opsi menghasilkan satu kiriman yang dinilai. MCQ dan isian mendukung percobaan ulang. Rekap memuat empat baris sesuai urutan. Untuk kasus kompatibilitas `code: null`, gunakan butir uji tersimpan di database terisolasi. API kuis menyajikannya tanpa blok kode dan opsi tetap bisa dibaca. Validator AST saat ini menolak edit baru tanpa kode.
- **QA10–QA14.** Keyboard, pohon aksesibilitas browser, ukuran kecil, zoom, preferensi gerak, unggah, sumber, draf, filter dan sesi diperiksa. Pengujian aksesibilitas ini memeriksa nama, peran dan fokus secara terprogram. Pembacaan audio oleh pengguna pembaca layar belum dinilai. Gangguan jaringan yang disengaja dipakai hanya untuk menguji pemulihan.

### Temuan PDF dan perbaikan selama QA

| Reproduksi | Dampak yang diamati | Hasil atau keputusan |
| --- | --- | --- |
| Buka Dasbor pada Chrome atau Edge terpasang dan klik Buka/Unduh PDF. | Browser menerima **204**, tanpa MIME PDF, **0 byte**, termasuk pada tautan langsung. Viewer dan tautan salinan Blob tidak tersedia. Log server untuk permintaan PDF mencatat 200. | Cuplikan dan lima potongan sumber terbaca, termasuk sorotan dari pil. Penyebab perbedaan pada laptop ini masih terbuka. Pakai potongan teks untuk demo dan ulangi pemeriksaan sehari sebelum presentasi. [Bukti cuplikan](bukti/pdf-chrome.png) |
| Ulangi dengan Chromium headless 153.0.8010.12. | Browser menerima **200**, `application/pdf`, **5.371 byte**. | Klik tautan menghasilkan unduhan `modul_demo.pdf` dengan panjang dan tanda berkas PDF yang benar. |
| Terbitkan soal lalu klik Mulai Latihan atau muat langsung `#/siswa`. | Pada build awal, efek kartu memindahkan fokus ke stem setelah data tiba. | `6e3559e` menjaga fokus H1 setelah navigasi dan fokus dokumen pada muat langsung. Pergantian soal dan umpan balik masih mengelola fokus di dalam Kuis. |
| Bandingkan indikator tema dan spot mobile pada screenshot produksi. | Track tema dapat tampil tanpa thumb akibat URL SVG inline dalam CSS. Lebar spot mobile awal juga berbeda dari frame. | `71f8a89` memakai gambar SVG lokal untuk thumb. `a279f0b` mencocokkan ukuran spot di 390 dan 360 px. |
| Jalankan Corepack bawaan Laragon untuk mengambil pnpm pada checkout bersih. | Corepack lama gagal mencocokkan kunci tanda tangan. | Instalasi dan build bersih berhasil dengan pnpm **10.32.1** melalui `npm exec --yes --package=pnpm@10.32.1 -- pnpm`. Workspace juga lulus dengan pnpm host 11.25.0. Hash bundel checkout Windows terpisah dapat berbeda karena normalisasi akhir baris aset teks. |

## Bukti visual dan acuan Figma

Screenshot berikut berasal dari bundel FastAPI. Beranda pada screenshot memakai dua soal yang sungguh diterbitkan di database uji. Panduan desktop ditampilkan di posisi awal. Pada ponsel bagian Dosen aktif agar keadaan daftar isi dan penanda bagiannya dapat dibandingkan dengan frame.

| Halaman | Desktop 1440 | Ponsel 390 |
| --- | --- | --- |
| Beranda | [Dark](bukti/beranda-1440-dark.png) · [Light](bukti/beranda-1440-light.png) | [Dark](bukti/beranda-390-dark.png) · [Light](bukti/beranda-390-light.png) |
| Panduan Demo | [Dark](bukti/panduan-1440-dark.png) · [Light](bukti/panduan-1440-light.png) | [Dark](bukti/panduan-390-dark.png) · [Light](bukti/panduan-390-light.png) |
| Kuis Kosong | [Dark](bukti/kuis-kosong-1440-dark.png) · [Light](bukti/kuis-kosong-1440-light.png) | [Dark](bukti/kuis-kosong-390-dark.png) · [Light](bukti/kuis-kosong-390-light.png) |

**Perbandingan visual yang dikerjakan pada M5d.** Layout, urutan CTA, preview, daftar isi, tema dan slot aset dibandingkan dengan frame berukuran sama. Spot Panduan terukur 192 × 108, 319 × 183 dan 289 × 167 px pada lebar 1440, 390 dan 360. Spot Kuis Kosong terukur 200 × 150 di desktop dan 180 × 135 di ponsel. Pada 320 px blok kode dapat digulir di dalam area selebar 253 px untuk isi selebar 264 px. [Beranda desktop](bukti/banding-beranda-1440.jpg) · [Beranda mobile](bukti/banding-beranda-390.jpg) · [Panduan desktop](bukti/banding-panduan-1440.jpg) · [Panduan mobile](bukti/banding-panduan-390.jpg)

Tinggi penuh Beranda React/Figma pada 1440 adalah 1429/1414 px, dan pada 390 adalah 2867/2850 px. Tinggi Panduan masing-masing 2000/2005 dan 3278/3267 px. Browser membungkus teks sesuai ruang aktual, tautan footer memiliki area klik minimal setinggi 44 px, dan Panduan menautkan README yang tersedia saat ini. Kolom pembanding menampilkan hasil pada skala kecil. Gunakan PNG asli di atas untuk memeriksa teks. [Frame high-fidelity](https://www.figma.com/design/b0GbCgES1zdpf7J5TUZ0MX/AQG-PBK?node-id=58-531)

**Bukti desain yang diwarisi.** Review M5a–M5c mencatat 65 koneksi navigasi dan 15 aksi gulir bertujuan valid, dua ilustrasi berhasil diekspor pada 1×/2×, dan 6/6 skenario Present lulus menurut agen desain. Pekerjaan M5d membaca Spec dan frame melalui Figma MCP, mengambil aset, lalu menguji React pada browser. [Handoff M5c](https://www.figma.com/design/b0GbCgES1zdpf7J5TUZ0MX/AQG-PBK?node-id=66-1922) · [Prototipe](https://www.figma.com/design/b0GbCgES1zdpf7J5TUZ0MX/AQG-PBK?node-id=61-1470)

## Review tim dan kelanjutan M6

- **Candra** meninjau 11 field umpan balik replay yang masih berupa placeholder pada dua fixture. Panel tiga bagian dan rekap sudah bekerja pada build ini. [Rekap Chrome](bukti/rekap-chrome-dark.png) · [Rekap Edge](bukti/rekap-msedge-light.png)
- **Faris** menyelesaikan `backend/docs/DEMO_SCRIPT.md` dan menyinkronkan petunjuk README setelah copy replay disetujui. Naskah perlu memuat pemulihan PDF melalui cuplikan dan potongan teks.
- **Tim** menjalankan gladi enam menit dari database baru menggunakan build M5d dan konten M6 bersama, lalu memeriksa PDF di laptop presentasi. Penambahan job CI build frontend (K08) dijadwalkan setelah M5 digabung. Studi Kasus sudah masuk README sesuai K02.

Branch dan commit tersedia secara lokal untuk review. Push, PR, dan merge mengikuti otorisasi tim.
