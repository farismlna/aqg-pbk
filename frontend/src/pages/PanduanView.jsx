import { Fragment } from 'react'
import { BAGIAN } from '../routes'
import './publik.css'

const sections = {
  persiapan: {
    title: 'Persiapan', icon: 'compass-prep',
    tips: [
      'Buka aplikasi melalui server FastAPI lokal (/) atau build produksi; rute awal otomatis membuka Beranda.',
      'Modul demo bawaan langsung tersedia (2 halaman, 5 potongan) tanpa perlu mengunggah berkas terlebih dahulu.',
      'Kuis memakai sesi anonim di sessionStorage[\'aqg-sesi\'] — tidak memerlukan login, nama, atau NIM.',
      'Bila belum ada soal terbit, rute Mahasiswa menampilkan keadaan kosong dengan tombol Muat ulang dan tautan ke panduan Dosen.',
      <>Untuk menjalankan server, ikuti <a href="https://github.com/farismlna/aqg-pbk#backend">petunjuk di README</a>.</>,
    ],
  },
  dosen: {
    title: 'Dosen', icon: 'clipboard-dosen',
    tips: [
      'Buka Dasbor Dosen dan pastikan modul demo aktif (atau unggah PDF teks maksimal 10 halaman dan 5 MB).',
      'Gunakan parameter demo: Topik Percabangan · Query: percabangan if elif · Konsep: if, elif, else · Jumlah: 2.',
      'Klik Buat soal untuk memunculkan kandidat dari mode replay beserta laporan lima validator.',
      'Klik pil sumber pada kartu soal (misalnya DEMO-P02-C01 · hal. 2) untuk menyorot potongan materi yang relevan.',
      'Selesaikan kurasi dengan klik Setujui lalu Terbitkan untuk kedua butir soal agar muncul di Kuis Mahasiswa.',
    ],
  },
  mahasiswa: {
    title: 'Mahasiswa', icon: 'book-mahasiswa',
    tips: [
      'Masuk lewat tombol Mulai Latihan setelah dosen menerbitkan minimal satu soal.',
      'Baca stimulus kode Python bernomor baris, lalu kirim jawaban (Pilihan Ganda atau Isian Rumpang).',
      'Pelajari panel umpan balik tiga bagian (Diagnosis, Penjelasan, Langkah berikutnya), gunakan Coba lagi untuk mengulang, lalu lanjut hingga Lihat rekap.',
      'Catatan sesi: berpindah ke rute lain di tengah kuis melepas komponen kuis sehingga posisi soal diulang saat kembali, sementara UUID sesi (aqg-sesi) tetap bertahan.',
    ],
  },
  pemulihan: {
    title: 'Pemulihan', icon: 'life-buoy-recovery',
    tips: [
      'Bank soal masih kosong di Kuis: terbitkan soal di Dasbor Dosen, lalu kembali ke Kuis dan klik Muat ulang.',
      'Pratinjau PDF tidak tampil: baca daftar potongan teks pada panel sumber sebagai jalur cadangan, atau klik Buka PDF / Unduh PDF.',
      'Backend belum berjalan atau gagal terhubung: jalankan server FastAPI lokal sesuai README.md, lalu klik Muat ulang.',
    ],
  },
  batas: {
    title: 'Batas purwarupa', icon: 'shield-limit',
    tips: [
      'Mode replay bukan LLM live: kandidat soal dibaca dari data fixture JSON yang sudah disiapkan sebelumnya.',
      'Sandbox eksekusi bukan batas keamanan sungguhan dan tidak ditujukan untuk kode yang tidak tepercaya.',
      'Modul unggahan hanya hidup selama server berjalan; memulai ulang server akan mengembalikan modul demo bawaan.',
      'Catatan evaluasi: klaim pedagogis dan skor target di proposal hanya ditampilkan sebagai hasil bila data penilaian resmi telah dikumpulkan.',
    ],
  },
}

const stages = [
  ['Persiapan', 'Modul demo · 2 hal', 'compass-prep'],
  ['Dosen', 'Buat & terbitkan 2 soal', 'clipboard-dosen'],
  ['Mahasiswa', 'Jawab & 3 bagian umpan balik', 'book-mahasiswa'],
  ['Rekap', 'Percobaan sesi anonim', 'code-feedback'],
]
const params = ['Topik: Percabangan', 'Query: percabangan if elif', 'Konsep: if, elif, else', 'Jumlah: 2']

export default function PanduanView({ bagian }) {
  return (
    <>
      <header><h1 tabIndex={-1}>Panduan Demo AQG-DDP</h1>
        <p>Alur langkah demi langkah menjalankan purwarupa dari modul demo hingga rekap kuis, beserta pemulihan dan batas sistem.</p>
      </header>
      <div className="demo-stages panel">
        {stages.map(([label, detail, icon], i) => <Fragment key={label}>
          {i > 0 && <i className="m5-icon arrow-flow" aria-hidden="true" />}
          <div className="demo-stage"><span className="icon-box"><i className={'m5-icon ' + icon} aria-hidden="true" /></span>
            <div><strong>0{i + 1} · {label}</strong><small>{detail}</small></div>
          </div>
        </Fragment>)}
      </div>
      <nav className="guide-toc panel" aria-labelledby="daftar-isi"><h2 id="daftar-isi">Daftar isi</h2>
        <div>{BAGIAN.map((id, i) => <a key={id} href={'#/panduan/' + id} aria-current={bagian === id ? 'page' : undefined}>
          {i + 1}. {sections[id].title}<small>#/panduan/{id}</small>
        </a>)}</div>
      </nav>
      {BAGIAN.map((id, i) => {
        const { title, icon, tips } = sections[id]
        return (
          <section className={'guide-section panel' + (bagian === id ? ' current' : '')} key={id} aria-labelledby={'bagian-' + id}>
            <div className="section-heading"><h2 tabIndex={-1} id={'bagian-' + id}>
              <span className="icon-box"><i className={'m5-icon ' + icon} aria-hidden="true" /></span>0{i + 1}. {title}
            </h2><small>#/panduan/{id}</small></div>
            {id === 'dosen' && <div className="demo-params">{params.map(p => <span key={p}>{p}</span>)}</div>}
            <ul>{tips.map((tip, index) => <li key={index}>{tip}</li>)}</ul>
            {id === 'dosen' && <a className="btn primary" href="#/dosen">Buka Dasbor Dosen</a>}
            {id === 'mahasiswa' && <a className="btn" href="#/siswa">Mulai Latihan</a>}
          </section>
        )
      })}
    </>
  )
}
