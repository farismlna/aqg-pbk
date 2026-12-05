<div align="center">

# AQG Distraktor Cerdas DDP

Purwarupa pembangkit soal Python dengan distraktor berbasis miskonsepsi untuk mata kuliah Dasar-Dasar Programming (DDP).

![Python](https://img.shields.io/badge/Python-3.13-blue?logo=python&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-100%20passed-brightgreen)
![Status](https://img.shields.io/badge/Status-Prototype-orange)
![LLM](https://img.shields.io/badge/LLM-Replay%20only-lightgrey)

</div>

Monorepo dengan dua bagian: `backend/` (Python/FastAPI, pipeline replay, kurasi, dan kuis) dan `frontend/` (Vite + React, Beranda, Panduan Demo, Dasbor Dosen, dan Kuis Mahasiswa).

## Struktur

```
aqg-pbk/
├── backend/    # Python/FastAPI: API, pipeline, validator, kuis, dan bundel React produksi
├── frontend/   # sumber aplikasi React + Vite
├── README.md   # Berkas ini
└── .gitignore
```

## Backend

```powershell
cd backend
py -3.13 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements-dev.txt
python -m pytest -q        # harus 100 passed
uvicorn app.main:app --reload
```

Detail lengkap ada di [`backend/README.md`](backend/README.md).

## Frontend

```powershell
cd frontend
pnpm install --frozen-lockfile
pnpm dev                   # http://localhost:5173/static/
```

Jalankan FastAPI di port 8000 pada terminal terpisah. Vite meneruskan permintaan `/api` ke FastAPI. Proyek mengunci pnpm 10.32.1 dan memakai Node 20.19+ pada lini 20 atau Node 22.12+.

Versi produksi dibuka dari FastAPI di [Beranda](http://127.0.0.1:8000/). Untuk setup, rute, dan sinkronisasi bundel, lihat [panduan frontend](frontend/README.md).

### Dasbor Kurasi Dosen (M2)

Di `#/dosen`, dosen dapat mengganti modul, membuat kandidat dalam mode replay, memeriksa sumber dan miskonsepsi, mengedit butir, lalu menerbitkan soal ke kuis mahasiswa. Langkah demo dari bank kosong, hasil uji Chrome/Edge, tangkapan layar dan temuan PDF tersedia di [laporan M2](docs/m2/README.md).

### Serah terima M1

Buka `http://localhost:5173/#/dosen` atau `http://localhost:5173/#/siswa`. Pada modul demo, kedua halaman menampilkan `modul_demo.pdf`, 2 halaman dan 5 potongan. Status serta versi API mengikuti server. Tombol **Mode terang** menyimpan tema di `localStorage` dengan kunci `aqg-tema`. Lakukan build produksi dengan `pnpm build` dari `frontend/`.

- **Ernando / M2** melanjutkan [DasborDosen.jsx](frontend/src/pages/DasborDosen.jsx). **Candra / M3** melanjutkan [StudentView.jsx](frontend/src/pages/StudentView.jsx). Shell menyimpan tema dan navigasi di [App.jsx](frontend/src/App.jsx). Hook bersama menyediakan `{ data, pending, error, retry }` untuk status server dan modul. [useWorkspace.js](frontend/src/hooks/useWorkspace.js)
- **Candra** dapat memanggil `createQuizSession()`, `getQuiz(signal?)`, `answerQuiz({ session_id, item_id, chosen })` dan `getQuizSummary(sessionId, signal?)` dari hook kuis. Simpan UUID di `sessionStorage['aqg-sesi']` saat mengimplementasikan M3.
- **Faris** dapat meninjau [16 operasi di api.js](frontend/src/api.js). Operasi modul memakai `getHealth`, `getModule`, `getModuleFile` (Blob PDF) dan `uploadModule(file)`. Operasi kurasi memakai `generateItems`, `getItems`, `getItem`, `updateItem`, `approveItem`, `rejectItem`, `publishItem` dan `regenerateItem`. `ApiError.status` memuat kode HTTP atau 0 untuk kegagalan koneksi. `ApiError.detail` mempertahankan string, daftar galat skema, atau objek laporan validator.

**Verifikasi M1.** Instalasi bersih dengan lockfile dan build produksi lulus. Pengujian Chrome dan Edge mencakup kedua peran, navigasi kembali/maju, tema setelah reload, kegagalan per panel dan tombol coba lagi pada ukuran 1440, 1024, 390 dan 360 px. Seluruh 16 operasi client diuji melalui proxy dengan FastAPI dan SQLite sementara. Tes backend menghasilkan 100 lulus.

**Catatan PDF untuk M2.** Dalam uji lokal, fungsi pengambil PDF membaca 5.371 byte dari modul demo lewat Chromium headless dan Node. Chrome dan Edge terpasang pada mesin uji menerima HTTP 204 untuk PDF yang sama. Saat membuat pratinjau, tangani respons kosong dan uji aksi buka/unduh pada peramban presentasi.

## Studi Kasus AQG-DDP

### Masalah pembelajaran

Pada latihan percabangan Python, hasil akhir saja belum menjelaskan cara mahasiswa menelusuri program. Pengecoh yang mewakili miskonsepsi nyata dan umpan balik penjelasnya juga mahal dibuat dosen untuk setiap soal.

### Rancangan alur

Alurnya **Modul → Kandidat → Kurasi → Kuis**. Purwarupa ini menghubungkan kandidat soal dengan potongan modul yang bisa diperiksa dosen. Dosen meninjau sumber dan hasil validasi sebelum menerbitkan soal. Setelah mahasiswa menjawab, kuis menampilkan diagnosis, penjelasan, dan langkah berikutnya serta menyimpan percobaan dalam sesi anonim. Beranda dan Panduan Demo mengantar pengunjung ke kedua peran.

### Implementasi

Backend FastAPI mengambil potongan modul dengan TF-IDF, membaca kandidat soal dari berkas replay, lalu menjalankan lima validator: skema, AST, lint, sandbox, dan isian rumpang. Frontend React dan Vite dilayani dari `backend/app/static` dengan rute hash `#/`, `#/panduan`, `#/dosen`, dan `#/siswa`. Penyimpangan dari proposal dan brief dicatat di [DEVIATIONS.md](backend/docs/DEVIATIONS.md).

### Bukti

Pada modul demo, preset Percabangan menyediakan satu soal pilihan ganda dan satu isian rumpang. Panel sumber menunjuk halaman dan potongan asal masing-masing soal. [Bukti kurasi dan publikasi M2](docs/m2/README.md)

Hasil build, matriks uji browser, rekap percobaan dan perbandingan React dengan Figma tersedia di [laporan M5d](docs/m5d/README.md). Tangkapan layar: [Beranda Dark 1440](docs/m5d/bukti/beranda-1440-dark.png) · [Kuis kosong Light 390](docs/m5d/bukti/kuis-kosong-390-light.png) · [Rekap Chrome](docs/m5d/bukti/rekap-chrome-dark.png)

### Kontribusi

Proposal disusun bersama oleh Kelompok 13.

| Anggota | Kontribusi purwarupa |
| --- | --- |
| Faris Maulana Al Ba I | Restrukturisasi monorepo (M0), backend dan 100 tes, integrasi dan review, peralihan ke build React (M4) |
| Ernando Febrian | Scaffold Vite, rute, dan `api.js` (M1), Dasbor Kurasi Dosen (M2), desain dan implementasi Beranda serta Panduan Demo (M5) |
| Candra Afriansyah | Kuis Mahasiswa (M3), review alur Mahasiswa pada M5, umpan balik replay (M6) |

### Batas dan tindak lanjut

- Mode replay bukan LLM live: kandidat soal dibaca dari berkas replay yang sudah disiapkan.
- Sandbox bukan batas keamanan sungguhan: kode dijalankan di subprocess lokal dengan batas waktu dan ukuran keluaran.
- Modul unggahan hanya hidup selama server berjalan: restart mengembalikan modul demo.
- Kualitas umpan balik dan manfaat pembelajaran masih memerlukan penilaian. Skor kelayakan ahli dan SUS di proposal adalah usulan target dan baru dilaporkan bila data penilaiannya sudah dikumpulkan.
