<div align="center">

# AQG Distraktor Cerdas DDP

Purwarupa pembangkit soal Python dengan distraktor berbasis miskonsepsi untuk mata kuliah Dasar-Dasar Programming (DDP).

![Python](https://img.shields.io/badge/Python-3.13-blue?logo=python&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-100%20passed-brightgreen)
![Status](https://img.shields.io/badge/Status-Prototype-orange)
![LLM](https://img.shields.io/badge/LLM-Replay%20only-lightgrey)

</div>

Monorepo dengan dua bagian: `backend/` (Python/FastAPI, Fase 1–5 selesai, 100 test lolos) dan `frontend/` (Vite + React, migrasi M0–M4 sedang berjalan).

## Struktur

```
aqg-pbk/
├── backend/    # Python/FastAPI: API, pipeline, validator, kuis, frontend vanila
├── frontend/   # Vite + React (dibuat di M1)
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
pnpm install
pnpm dev                   # http://localhost:5173/
```

Detail migrasi ada di brief frontend (di luar repo ini). Sampai frontend React lolos daftar periksa browser, presentasi tetap memakai frontend vanila di `backend/app/static`.
