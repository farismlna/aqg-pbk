# Frontend AQG-DDP

## Menjalankan produksi

Dari root repo pada PowerShell, jalankan perintah berikut. Bundel produksi sudah tersedia di `backend/app/static`.

```powershell
cd backend
python -m pip install -r requirements-dev.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Buka [Beranda](http://127.0.0.1:8000/). Untuk memulai demo dari bank kosong, tetapkan `$env:AQG_DB_PATH = Join-Path $env:TEMP ('aqg-demo-' + [guid]::NewGuid() + '.db')` sebelum menjalankan server.

## Rute

| Tujuan | Hash |
| --- | --- |
| Beranda | `#/` |
| Panduan Demo | `#/panduan` |
| Bagian Panduan | `#/panduan/persiapan`, `#/panduan/dosen`, `#/panduan/mahasiswa`, `#/panduan/pemulihan`, `#/panduan/batas` |
| Dasbor Dosen | `#/dosen` |
| Kuis Mahasiswa | `#/siswa` |

Logo kembali ke Beranda. Tema tersimpan di `localStorage['aqg-tema']` dan UUID kuis di `sessionStorage['aqg-sesi']`. Preview MCQ-01 pada Beranda bersifat statis. Jumlah soal mengikuti daftar terbit di API.

## Pengembangan dan build

Gunakan Node 20.19+ pada lini 20 atau Node 22.12+, serta pnpm sesuai `packageManager`. Dari direktori ini jalankan `pnpm install --frozen-lockfile` dan `pnpm dev`. Buka [Vite](http://localhost:5173/static/). Proxy API menuju FastAPI pada port 8000.

Jalankan `pnpm build` dan sinkronkan **seluruh isi** `dist/` ke `../backend/app/static/` pada setiap commit frontend. Singkirkan aset hash lama yang sudah digantikan. Verifikasi halaman di `/` dan berkas yang diminta dari `/static/`. Dari `backend/`, jalankan `python -m pytest -o addopts= -q`.

Aset spot Panduan dan Kuis Kosong berasal dari file Figma tim. Ikon langkah dan bagian mengikuti gaya Lucide (ISC/MIT). [Handoff aset dan token M5c](https://www.figma.com/design/b0GbCgES1zdpf7J5TUZ0MX/AQG-PBK?node-id=66-1922)
