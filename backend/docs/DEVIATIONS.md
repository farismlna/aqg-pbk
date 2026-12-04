# Penyimpangan yang Dicatat (DEVIATIONS)

Setiap perbedaan antara proposal dan purwarupa dicatat di sini,
supaya tidak disembunyikan. Dokumen ini diperbarui pada setiap
fase kalau ada keputusan baru.

Sumber kebenaran saat ini adalah repo agq-pbk di GitHub
(`aqg-pbk`), yang sudah menyelesaikan Fase 1 sampai Fase 4
(commit terakhir `5f6404b`, 27 Oktober 2026). Salinan di
workspace Muse adalah cerminan dari repo itu. Jangan
membangun dari scaffold Fase 1 Muse yang lama, karena
scaffold itu memakai API config, skema, dan lokasi token
yang berbeda dan sudah digantikan oleh repo ini.

## Sudah diputuskan

1. **Desain prompt dan batas token.** Proposal menulis batas
   1.500 token tanpa menyatakan apakah batas itu untuk konteks
   terambil saja atau untuk seluruh request. Purwarupa
   menetapkan 1.500 berlaku untuk konteks terambil saja, lalu
   memakai prompt ringkas dengan contoh JSON di dalam teksnya
   (bukan skema JSON lengkap yang dikirim terpisah). Prompt
   itu terukur 328 token, batas prompt 600 token, total
   rakitan 1.800 token. Pengukuran 1.000/2.200 token yang
   pernah dibuat Muse berlaku untuk desain prompt yang lebih
   panjang dan sudah digantikan oleh desain ini. Kedua angka
   itu tidak boleh dicampur.
2. **Tumpang tindih potongan 0 token.** Angka 50 token yang
   pernah dikunci sebelumnya digantikan oleh 0 token, karena
   pemotong teks bekerja per bagian materi dan per blok kode
   utuh, dan pengujiannya menuntut isi potongan utuh tanpa
   hilang atau ganda. `chunk_pages` menolak nilai tumpang
   tindih selain 0. Keputusan ini tercatat sebagai keputusan
   sementara di kontrak data, dan hanya boleh diubah bersama
   pengujian pemotong yang baru.
3. **Penandaan distraktor.** Proposal menuntut satu distraktor
   per tipe miskonsepsi per soal. Purwarupa menghapus aturan
   itu, mengizinkan tipe ganda dan tag `other`, supaya
   penandaan jujur. Contoh: distraktor 30 pada soal
   skor/pengali ditandai `other` dengan catatan
   partial_branch_update.
4. **Field coverage.** Keluaran Planner punya field `coverage`
   berisi heading dan konstruk kode yang tercakup, tanpa
   tampilan baru di v1. Field ini diisi dari potongan terambil
   pada Fase 2A lanjutan (app/pipeline/coverage.py).

## Belum diputuskan atau masih terbuka

5. **Label isian rumpang.** Skema memakai `syntax_error`
   untuk kedua jawaban salah isian rumpang, yaitu `if`
   terpisah (subtipe `independent-if`) dan `else if`
   (subtipe `else-if-separate`), padahal `if` terpisah itu
   berjalan dan bukan kesalahan sintaks. Kontrak data bagian
   9 sudah mencatat keraguan ini. Nama payung
   `syntax_or_structure` pernah diusulkan, tetapi belum
   diadopsi di kode yang sudah di-commit. Keputusan ini
   ditunda sampai validator isian rumpang pada Fase 2B.
6. **Retriever TF-IDF.** Proposal menulis dense embeddings +
   vector database. Purwarupa memakai TF-IDF + cosine
   (scikit-learn) di `app/pipeline/retriever.py`, karena untuk
   modul maksimal 10 halaman cara itu deterministik, offline,
   dan tidak butuh torch di Windows. Retriever hanya
   mengembalikan potongan beserta skornya; gerbang skor untuk
   materi yang tidak cukup dibuat di orchestrator Fase 2B.
7. **Sandbox subprocess.** Tanpa Docker di Windows, sandbox
   subprocess bukan batas keamanan yang sesungguhnya. Hal
   itu harus ditulis di README sebelum sandbox dipakai.
   Cara ini hanya diterima karena v1 menjalankan kode replay
   yang sudah ditulis sebelumnya. Belum diimplementasikan.
8. **Penyorotan sumber tingkat chunk.** Penyorotan di Teacher
   Dashboard direncanakan pada tingkat teks chunk, bukan
   penyorotan di dalam file PDF. Belum diimplementasikan.
9. **Validator berurutan dengan short-circuit.** Validator
   dijalankan berurutan schema, ast, lint, sandbox, lalu
   fill_blank, dan berhenti di kegagalan pertama, supaya
   kode yang sudah terbukti rusak tidak ikut dijalankan
   atau diperiksa gayanya.
10. **Gerbang skor di orchestrator.** Bila potongan teratas
    berskor 0, materi dinyatakan tidak cukup
    (`insufficient_context`) tanpa mencoba kandidat apa
    pun. Ambang ini adalah 0 persis, bukan ambang yang
    disetel (tuned).
11. **Sandbox subprocess.** Sandbox diimplementasikan pada
    Fase 2B (`app/pipeline/validators/sandbox.py`) sebagai
    subprocess dengan batas waktu 2 detik dan keluaran
    yang dibatasi, dan tetap bukan batas keamanan yang
    sesungguhnya tanpa Docker di Windows.

## Sudah diputuskan (Fase 3)

12. **Penyimpanan SQLite lokal.** Penyimpanan v1 memakai
    `sqlite3` bawaan Python dengan berkas `data/aqg.db`
    (diabaikan git), bukan database relasional kampus.
    Butir soal disimpan sebagai JSON utuh ditambah status
    kurasi, supaya skema `Item` tidak berubah.
13. **Modul hasil upload hanya di memori.** Upload
    mengganti potongan aktif selama server berjalan dan
    berkasnya tidak ditulis permanen. Restart server
    kembali ke modul demo. Keterbatasan ini disengaja
    untuk v1 dan harus dihapus bila penyimpanan modul
    permanen ditambahkan.
14. **Umpan balik jawaban benar dan jawaban tak dikenal.**
    Jawaban benar mendapat umpan balik yang dibangun dari
    `explanation` pada kunci. Jawaban salah yang tidak
    cocok dengan distraktor mana pun mendapat umpan balik
    umum yang juga memakai `explanation` kunci, bukan
    umpan balik distraktor yang salah.
15. **Generate tidak menimpa.** Generate atau regenerate
    yang menemukan `item_id` yang sudah tersimpan
    mengembalikan butir lama apa adanya, supaya kurasi
    dosen tidak hilang.

## Sudah diputuskan (Fase 4)

16. **Frontend vanila tanpa build.** Frontend memakai
    HTML, CSS, dan JavaScript vanila dari `app/static/`,
    disajikan FastAPI, tanpa Node dan tanpa aset luar.
    Routing memakai hash (`#/dosen`, `#/siswa`).
17. **Panel PDF lewat iframe.** Teacher Dashboard
    menampilkan PDF modul aktif di iframe lewat
    `GET /api/modules/file`, dengan daftar teks potongan
    di bawahnya. Penyorotan sumber bekerja pada teks
    potongan, bukan di dalam PDF (butir 8). Isi PDF hasil
    upload disimpan di memori di `ModuleStore` hanya
    untuk keperluan tampilan ini.
18. **Kunci ikut menjadi pilihan.** Daftar soal siswa
    untuk pilihan ganda memuat kunci sebagai salah satu
    pilihan, diurutkan menurut huruf pilihan, tanpa
    penanda. Tanpa ini, siswa tidak bisa menjawab benar
    dari daftar pilihan, karena kunci sebelumnya
    disembunyikan seluruhnya.

## Sudah diputuskan (Fase 5)

19. **Verifikasi clean checkout.** Keadaan akhir repo
    dibuktikan dengan clone segar dari GitHub, venv baru,
    pemasangan dependensi, dan `pytest` sampai hijau,
    tanpa memakai berkas lokal dari pengembangan. Hasil
    verifikasi dicatat di naskah demo, bukan diklaim
    tanpa bukti.
20. **Naskah demo memakai mode replay.** Naskah demo
    (`docs/DEMO_SCRIPT.md`) menyatakan secara eksplisit
    bahwa kandidat berasal dari adapter replay, bukan
    dari LLM live, dan memuat kalimat kejujuran tentang
    sandbox dan modul upload di memori yang wajib
    diucapkan saat demo.

## Migrasi frontend M1

21. **Cakupan klien API.** Tabel kontrak pada bagian 4 brief memuat 16 operasi.
    M1 menyediakan seluruh 16 operasi tersebut, termasuk PDF modul dan rekap sesi.
22. **Riwayat commit M1.** Sesuai arahan pelaksanaan Ernando, branch
    `feat/frontend-react` mencatat scaffold, navigasi dan tema, klien API,
    halaman kerangka, serta serah terima dalam commit terpisah.

## Migrasi frontend M3 (Student View)

23. **Tanpa penyorotan sintaksis.** Proposal (REQ-STU-02) menyebut
    penyorotan sintaksis dasar, sedangkan brief migrasi bagian 7
    melarangnya. Student View mengikuti brief: kode tampil sebagai teks
    polos dengan nomor baris, font monospace, dan gulir horizontal lokal.
24. **Isian rumpang di bawah kode.** Proposal (REQ-STU-03) menaruh kolom
    isian di dalam baris kode. Desain Figma (S04) menaruhnya di bawah kode
    dengan penanda baris rumpang, dan itu yang dipakai. Setelah jawaban
    benar, penanda `____` di kode diganti dengan jawaban siswa.
25. **Warna panel umpan balik.** Proposal (REQ-STU-05) menyebut latar
    kuning `#D97706`. Student View memakai token Figma: garis tepi kuning
    (`status/warning`) untuk "Belum tepat" dan hijau (`status/success`)
    untuk "Benar", selalu disertai ikon dan teks, dengan kontras teks
    minimal 4,5:1 pada mode gelap dan terang.
26. **Ringkasan capaian.** Proposal (REQ-STU-08) meminta ringkasan per
    topik dan jenis galat. Rekap M3 hanya memakai data
    `GET /api/quiz/summary` (jumlah percobaan, jumlah benar, riwayat
    berurutan), karena jenis miskonsepsi tidak dikirim ke siswa. Kartu
    ketiga diberi label "Soal dijawab" (jumlah soal unik yang dicoba),
    bukan "Soal unik terbit" seperti di Figma, supaya angkanya tidak
    disalahartikan sebagai jumlah soal terbit.
27. **Sesi dan posisi soal.** Hanya UUID sesi yang disimpan, di
    `sessionStorage['aqg-sesi']`. UUID lama diganti hanya bila server
    menolaknya dengan 422; jawaban yang sedang dikirim lalu diulang sekali
    dengan sesi baru. Posisi soal tidak disimpan, jadi pindah ke peran
    Dosen lalu kembali memulai lagi dari Soal 1 dengan sesi yang sama.

## Migrasi frontend M4

28. **Frontend vanila diganti hasil build React.** Isi
    `backend/app/static` (dulu `index.html`, `app.js`, `style.css`
    vanila) diganti seluruhnya dengan hasil `pnpm build` dari
    `frontend/` (`index.html`, `assets/`, dan aset lainnya).
    `vite.config.js` memakai `base: '/static/'` karena
    `backend/app/main.py` menyajikan `index.html` di `/` dan
    me-mount aset di `/static`; tanpa base itu aset diminta ke
    `/assets/...` dan 404. Route di `main.py` tidak berubah, hanya
    nomor versi yang naik ke `0.5.0-m4`. Alur dev tidak berubah:
    `pnpm dev` di `:5173` dengan proxy `/api` ke backend. Setiap
    perubahan frontend harus di-build ulang dan disalin lagi ke
    `backend/app/static` sebelum di-commit.

## Beranda dan Panduan Demo M5

29. **Beranda menjadi tujuan awal.** Hash kosong dan rute tak dikenal membuka `#/`.
    Tautan langsung `#/dosen` dan `#/siswa` tetap tersedia. Daftar isi Panduan
    memakai `#/panduan/<bagian>` karena aplikasi sudah memakai hash untuk navigasi.
    Normalisasi mengganti entri riwayat saat ini. Pilihan peran merupakan navigasi.
    Beranda menghitung soal terbit melalui `GET /api/quiz`. Permintaan yang gagal
    menyembunyikan baris jumlah. Sesi anonim dibuat saat masuk ke Kuis Mahasiswa.
    K07 menetapkan versi API `0.6.0-m5`. Proposal §1.4 poin 4 membatasi
    purwarupa antarmuka pada dua layar utama, Teacher Dashboard dan Student
    View. Beranda dan Panduan Demo adalah layar pengantar tambahan yang
    mengarah ke kedua layar itu, tanpa mengubah fungsinya.
