import { Fragment } from 'react'
import { getQuiz } from '../api'
import { useResource } from '../hooks/useWorkspace'
import CodeBlock from '../components/siswa/CodeBlock'
import { Notice } from '../components/siswa/Badge'
import { Icon } from '../components/dosen/Status'
import spotPanduan from '../assets/m5/spot-panduan-demo.png'
import './publik.css'

const code = `skor = 10
pengali = 2
if skor > 5:
    pengali = pengali * 2
    skor == skor + 5
print(skor * pengali)`

const steps = [
  ['file-module', 'Peran Dosen', 'Modul', 'Unggah modul', 'Gunakan modul demo bawaan (2 hal., 5 potongan) atau unggah PDF teks maks. 10 halaman dan 5 MB.'],
  ['shield-validator', 'Mode replay', 'Kandidat', 'Buat kandidat', 'Planner membaca materi aktif. Mode replay menyajikan kandidat soal yang lolos 5 validator.'],
  ['check-curate', 'Peran Dosen', 'Kurasi', 'Periksa dan terbitkan', 'Tinjau pil sumber dan laporan validator, sunting bila perlu, lalu klik Setujui → Terbitkan.'],
  ['code-feedback', 'Peran Mahasiswa', 'Kuis', 'Kerjakan dan baca umpan balik', 'Mahasiswa menjawab satu soal, membaca 3 bagian umpan balik, lalu Coba lagi hingga rekap.'],
]

function ContohSoal() {
  return (
    <section className="contoh panel" aria-label="Contoh soal: program Python enam baris dengan if, dan panel umpan balik tiga bagian">
      <div className="preview-header">
        <span className="contoh-badge">Contoh dari modul demo</span>
        <span className="source-preview"><Icon name="source" />Modul demo · hal. 2</span>
      </div>
      <div><p className="card-label">Pilihan ganda · MCQ-01 · Percabangan</p><h2>Apa keluaran program berikut?</h2></div>
      <CodeBlock code={code} />
      <div className="trace-strip"><i aria-hidden="true" className="m5-icon shield-validator" />5/5 validator lulus <span>· AST · Lint · Sandbox</span> <span>· Sumber DEMO-P02-C01</span></div>
      <div className="preview-feedback">
        <div className="preview-header"><strong>Panel umpan balik</strong><small>Muncul setelah jawaban dikirim</small></div>
        <ol>{['Diagnosis', 'Penjelasan', 'Langkah berikutnya'].map((label, i) =>
          <li key={label}><span aria-hidden="true">{i + 1}</span>{label}</li>)}</ol>
      </div>
    </section>
  )
}

function Alur() {
  return (
    <section className="alur">
      <h2>Dari modul ke latihan dalam empat langkah</h2>
      <div className="step-grid">
        {steps.map(([icon, role, stage, title, body], i) => (
          <Fragment key={stage}>
            {i > 0 && <i className="m5-icon arrow-flow" aria-hidden="true" />}
            <article className="step-card panel">
              <div className="step-head"><span className="icon-box"><i className={'m5-icon ' + icon} aria-hidden="true" /></span><small>{role}</small></div>
              <div className="step-meta"><span>0{i + 1}</span> {stage}</div>
              <h3>{title}</h3><p>{body}</p>
            </article>
          </Fragment>
        ))}
      </div>
    </section>
  )
}

export default function BerandaView() {
  const { data: quiz } = useResource(getQuiz)
  return (
    <>
      <div className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Purwarupa PBK · Dasar-Dasar Programming</span>
          <h1 tabIndex={-1}>Dari modul Python ke latihan dengan umpan balik</h1>
          <p>Dosen meninjau dan menerbitkan soal dari modul. Mahasiswa berlatih, memahami kesalahan, lalu mencoba lagi.</p>
          <div className="hero-actions">
            <a className="btn primary" href="#/dosen">Buka Dasbor Dosen</a>
            <div><a className="btn" href="#/siswa">Mulai Latihan</a>
              {Array.isArray(quiz) && <small className="quiz-count">{quiz.length ? quiz.length + ' soal terbit siap dikerjakan' : 'Belum ada soal terbit. Mulai dari Dasbor Dosen.'}</small>}
            </div>
          </div>
          <a className="guide-link" href="#/panduan">Lihat Panduan Demo <i aria-hidden="true" className="m5-icon chevron-right" /></a>
        </div>
        <ContohSoal />
      </div>
      <Alur />
      <div className="penutup">
        <aside className="guide-callout panel">
          <img src={spotPanduan} alt="Ilustrasi tiga tahap alur demo: modul materi, pemeriksaan sumber, dan umpan balik tiga bagian" />
          <div><h3>Ingin mencoba alur lengkap? Buka Panduan Demo.</h3><p>Ikuti 5 bagian panduan langkah demi langkah: Persiapan, Dosen, Mahasiswa, Pemulihan, dan Batas purwarupa.</p></div>
          <a className="btn" href="#/panduan">Buka Panduan Demo</a>
        </aside>
        <Notice tone="info" title="Catatan mode replay">Kandidat soal pada purwarupa ini dibaca dari data replay yang sudah disiapkan, bukan dari LLM live.</Notice>
        <footer><p>AQG-DDP · Purwarupa Pengajaran Berbantuan Komputer (DDP · Kelompok 13)</p>
          <div><a href="https://github.com/farismlna/aqg-pbk">Repositori farismlna/aqg-pbk</a><a href="https://github.com/farismlna/aqg-pbk#studi-kasus-aqg-ddp">Studi Kasus</a><a href="#/panduan">Panduan Demo</a></div>
        </footer>
      </div>
    </>
  )
}
