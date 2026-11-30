# Laporan M2 · Dasbor Kurasi Dosen

**Ernando Febrian · 30 November 2026 · `feat/dasbor-dosen` → `main`**

Dasbor React pada `#/dosen` menjalankan alur unggah, generate, penelusuran sumber, edit, kurasi dan publikasi melalui FastAPI. Dalam uji dari database baru, dosen menerbitkan `MCQ-01` dan `FIB-01`. Keduanya masuk ke `GET /api/quiz`. Membatalkan edit mempertahankan publikasi. Menyimpan perubahan valid mengembalikan butir ke Draft dan mengeluarkannya dari daftar kuis. [Bukti ID terbit](kuis-terbit.json)

## Perubahan dan riwayat pengerjaan

Pekerjaan dimulai dari fondasi M1 `a346ee2` ketika PR M1 masih terbuka. Setelah PR #1 digabung, branch M2 disinkronkan dengan `origin/main` di `8db8342`. Seluruh perubahan aplikasi berada di frontend. Backend dan fixture asli menjadi acuan pengujian. [Desain Dasbor Dosen](https://www.figma.com/design/b0GbCgES1zdpf7J5TUZ0MX/AQG-PBK?node-id=3-4)

| Tahap | Commit | Hasil yang dapat diperiksa |
| --- | --- | --- |
| D01 · Layout | `be2ae0c` | Dua panel desktop/tablet, pemilih panel pada ponsel, status kosong dan pemulihan per panel. |
| D02 · Modul | `8b32081` | Unggah PDF, refresh metadata dan berkas, pratinjau serta potongan yang dapat dibaca. |
| D03 · Generate | `cc4e7a3` | Parameter, proteksi kirim ganda, ringkasan Planner, hasil replay dan nama validator kandidat yang ditolak. |
| D04 · Bank | `d8033e3` | Filter dan hitungan empat status, kartu MCQ/FIB, kode bernomor baris, kunci, pengecoh, bukti sumber dan laporan. |
| D05 · Editor | `2025d5f` | Drawer desktop, dialog mobile, penyimpanan objek Item utuh, pesan 422 dan persistensi draf. |
| D06 · Kurasi | `9c376e5` | Setujui, Terbitkan, Tolak, Edit Terbit, Buat ulang, pemulihan konflik dan pembaruan bank. |
| Perbaikan QA | `b00a696`, `429529b` | Teks modul tersedia ketika PDF gagal, parameter buat ulang bertahan ketika permintaan gagal, dan Blob dapat diunduh saat browser tidak menyediakan viewer. |

## Hasil verifikasi

| Pemeriksaan | Hasil |
| --- | --- |
| Build dan backend | `pnpm build` lulus dengan Vite 7.3.8. `python -m pytest -o addopts= -q` menghasilkan **100 passed, 1 warning**. Peringatan deprekasi Starlette TestClient juga tercatat pada M1. |
| Generate pada modul demo | Limit 2 menghasilkan 2 butir dan 0 penolakan. Limit 10 menghasilkan 2 butir dan 6 penolakan. Query yang tidak cocok menampilkan pesan materi tidak ditemukan. Dua submit beruntun mengirim satu POST. Generate ulang mempertahankan status butir terbit. |
| Pembacaan sumber | Ketukan pada pil MCQ di ponsel membuka panel Modul, menggulir, menyorot dan memfokuskan `DEMO-P02-C01`. Setelah unggah, pesan menampilkan ID serta halaman asli saat sumber `DEMO-…` sudah berganti ke `UPLOADED-…`. Unggah invalid mempertahankan modul aktif. Dua unggahan valid berturut-turut dengan ID modul yang sama memperbarui nama berkas di panel pembaca. |
| Editor | Mengganti teks kunci MCQ menjadi `60` memunculkan galat skema karena pilihan B juga `60`. Mengubah nilai awal skor menjadi 11 menghasilkan laporan sandbox dengan keluaran 44 dan ekspektasi 40. API mempertahankan data lama dan editor mempertahankan isian. FIB menolak daftar jawaban yang kehilangan kunci, lalu menerima perbaikannya. |
| Publikasi dan konflik | Dua tab dengan draft yang sama menghasilkan 409 pada Setujui kedua. UI memuat ulang status. Dua ID terbit diverifikasi melalui kuis. Tolak memunculkan status Ditolak. Buat ulang yang mengembalikan ID lama mempertahankan status akhir. |
| Pemulihan terkontrol | Pengujian browser menyimulasikan GET bank gagal, 404 saat aksi, dan 503 saat Buat ulang. Tombol coba lagi memulihkan bank, 404 menyegarkan kartu, dan 503 mempertahankan dialog beserta query. |
| Tema dan perangkat | Chrome dan Edge terpasang diuji pada lebar 1440, 1024, 390 dan 360 px. Tema, filter serta parameter form bertahan saat berganti tema. Editor mobile memenuhi lebar layar. Escape menutup editor, galat 422 menerima fokus, dan navigasi ke rute siswa serta reload tema tetap berjalan. |

[Bukti desktop Dark](bukti/d01-desktop-dark.png) · [Desktop Light](bukti/d01-desktop-light.png) · [Sumber pada ponsel](bukti/d02-mobile-light.png) · [Sumber lama setelah unggah](bukti/d02-sumber-lama-dark.png) · [Laporan validator desktop](bukti/d05-validasi-light.png) · [Galat skema mobile](bukti/d05-mobile-422-light.png) · [Konfirmasi publikasi](bukti/d06-publikasi-light.png)

### PDF pada mesin uji

Pengujian menggunakan modul demo 5.371 byte dan unggahan ulang berkas yang sama. Setiap browser mengakses FastAPI langsung, proxy Vite, dan tautan **Buka/Unduh PDF**.

| Browser | FastAPI dan Vite | Hasil tindakan pengguna |
| --- | --- | --- |
| Chrome dan Edge terpasang, dijalankan lewat Playwright | Keduanya mengembalikan HTTP 204 dan 0 byte pada demo maupun unggahan. | Tautan asli juga mendapat 204. Pengujian browser tidak mengamati unduhan. Panel menyediakan pesan, percobaan ulang, cuplikan teks dan daftar potongan lengkap. |
| Chromium headless Playwright | HTTP 200, `application/pdf`, 5.371 byte untuk kedua sumber. | Tautan asli mengunduh berkas. Tombol **Unduh salinan PDF** pada browser tanpa viewer juga menghasilkan berkas dengan SHA-256 identik dengan PDF demo. |

Penyebab perbedaan respons browser belum terkonfirmasi. Rendering halaman PDF di viewer bawaan masih perlu diperiksa pada laptop presentasi yang memiliki viewer aktif dan menerima biner HTTP 200. Pada mesin uji ini, pembacaan materi melalui potongan teks berhasil. [Pengukuran PDF demo](demo-pdf.json) · [Pengukuran PDF unggahan](unggahan-pdf.json)

## Menjalankan demo dan menyiapkan data M3

1. Dari `backend/`, gunakan lingkungan Python 3.13 dengan dependensi proyek. Untuk demo terpisah, atur database baru, lalu mulai server.

   ```powershell
   $env:AQG_DB_PATH = Join-Path $env:TEMP ('aqg-m2-demo-' + [guid]::NewGuid() + '.sqlite3')
   python -m uvicorn app.main:app --port 8000
   ```

2. Dari `frontend/`, jalankan `pnpm install --frozen-lockfile` lalu `pnpm dev`. Buka `http://localhost:5173/#/dosen`. Pada database baru, modul demo berisi 2 halaman, 5 potongan dan bank kosong.
3. Gunakan preset **Percabangan**, query `percabangan if elif`, konsep `if, elif, else` dan jumlah 2. Klik **Buat soal**, buka sumber MCQ-01, dan tinjau laporan validator.
4. Klik **Setujui**, lalu **Terbitkan** dan konfirmasi untuk masing-masing butir. Dari PowerShell jalankan `(Invoke-RestMethod http://127.0.0.1:8000/api/quiz).item_id`. Candra dapat menggunakan dua ID terbit dari instance backend yang sama untuk M3.
5. Untuk demo sumber lama, unggah PDF teks lain setelah melihat sumber demo. Restart FastAPI mengembalikan modul demo. Pilih path database baru jika membutuhkan bank yang kosong.

**Untuk review Faris**, periksa edit dan publikasi lewat API kuis, dua bentuk 422, serta fallback PDF pada browser presentasi. **Untuk Candra**, status `published` menentukan isi kuis. Editor yang dibatalkan mempertahankan butir terbit, sedangkan simpan valid mengembalikannya ke antrean kurasi.
