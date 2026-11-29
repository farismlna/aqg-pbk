@echo off
if exist .venv\Scripts\activate.bat (
  call .venv\Scripts\activate.bat
) else (
  echo Virtual environment .venv tidak ditemukan. Jalankan setup di README.md dulu.
  exit /b 1
)
uvicorn app.main:app --reload