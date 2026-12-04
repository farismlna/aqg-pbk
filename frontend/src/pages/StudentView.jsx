import { useEffect, useState } from 'react'
import spotKosong from '../assets/m5/spot-kuis-kosong-s02.png'
import useKuis from '../hooks/useKuis'
import QuizProgress from '../components/siswa/QuizProgress'
import QuestionCard from '../components/siswa/QuestionCard'
import FeedbackPanel from '../components/siswa/FeedbackPanel'
import SessionSummary from '../components/siswa/SessionSummary'
import { Notice } from '../components/siswa/Badge'
import './kuis.css'

function Loading() {
  return (
    <section className="quiz-card" aria-busy="true">
      <p className="state-title" role="status">Memuat sesi &amp; daftar soal terbit…</p>
      <p className="muted">Memeriksa sesi anonim aqg-sesi lalu mengambil soal yang sudah diterbitkan dosen.</p>
      <div className="skeleton" aria-hidden="true"><span /><span /><span /><span /></div>
    </section>
  )
}

function LoadError({ error, onRetry }) {
  const offline = !error?.status
  return (
    <section className="quiz-card tone-error">
      <p className="state-title error">Gagal membuat sesi atau memuat soal</p>
      <Notice title={offline ? 'Gagal terhubung ke server kuis' : 'Server menolak permintaan'}>
        {error?.message}
      </Notice>
      <button type="button" className="btn primary fit" onClick={onRetry}>Coba muat ulang</button>
    </section>
  )
}

function Empty({ onRetry }) {
  return (
    <section className="quiz-card empty-state" aria-labelledby="empty-title">
      <img className="empty-spot" src={spotKosong} alt="Ilustrasi modul Python terhubung ke kartu kuis yang menunggu soal diterbitkan dosen" />
      <p className="card-label">KUIS MAHASISWA · #/siswa</p>
      <h2 id="empty-title" className="summary-title">Belum ada soal terbit.</h2>
      <p className="lead">Setelah dosen menerbitkan soal di Dasbor Dosen, klik Muat ulang untuk mulai berlatih. Sedang menjalankan demo dari awal? Ikuti Panduan Demo.</p>
      <div className="button-row">
        <button type="button" className="btn primary" onClick={onRetry}>Muat ulang</button>
        <a className="btn" href="#/panduan/dosen">Lihat Panduan Demo</a>
      </div>
      <p className="micro-mono">Sesi anonim aktif · Tidak memerlukan nama atau NIM</p>
    </section>
  )
}

export default function StudentView({ health }) {
  const kuis = useKuis()
  const { phase, item, answer } = kuis
  // Kartu soal pertama setelah rute dibuka tidak merebut fokus dari judul
  // halaman. Setelah kuis pernah tampil (mis. kembali dari rekap atau muat
  // ulang), kartu yang dipasang ulang memfokuskan judul soalnya sendiri.
  const [hasPresented, setHasPresented] = useState(false)
  useEffect(() => {
    if (phase !== 'loading' && !hasPresented) setHasPresented(true)
  }, [phase, hasPresented])

  return (
    <div className="student">
      {kuis.notice && <Notice tone="warning" title="Soal tidak lagi tersedia">{kuis.notice}</Notice>}
      {phase === 'loading' && <Loading />}
      {phase === 'error' && <LoadError error={kuis.loadError} onRetry={kuis.reload} />}
      {phase === 'empty' && <Empty onRetry={kuis.reload} />}
      {phase === 'question' && item && (
        <>
          <QuizProgress index={kuis.index} total={kuis.items.length} topic={item.topic} />
          <QuestionCard focusOnMount={hasPresented} item={item} answer={answer} attempts={kuis.attempts[item.item_id] || 0} onSubmit={kuis.submit} />
          {answer.result ? (
            <FeedbackPanel result={answer.result} isLast={kuis.index + 1 >= kuis.items.length}
              onRetry={kuis.retry} onNext={kuis.next} />
          ) : item.item_format === 'mcq' && (
            <p className="micro">Tip keyboard: gunakan Tab atau panah atas/bawah untuk berpindah opsi, lalu Enter atau Spasi untuk mengirim jawaban.</p>
          )}
        </>
      )}
      {phase === 'summary' && (
        <SessionSummary summary={kuis.summary} items={kuis.items} mode={health.data?.mode}
          onRetry={kuis.loadSummary} onNewSession={kuis.newSession} onBack={kuis.backToQuiz} />
      )}
    </div>
  )
}
