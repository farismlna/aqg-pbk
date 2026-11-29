#!/bin/sh
if [ -f .venv/bin/activate ]; then
  . .venv/bin/activate
else
  echo "Virtual environment .venv tidak ditemukan. Jalankan setup di README.md dulu."
  exit 1
fi
exec uvicorn app.main:app --reload