import { useEffect, useRef } from 'react'
import ResultBadge, { Notice } from './Badge'

const FORMAT = { mcq: 'Pilihan ganda', fill_in_blank: 'Isian rumpang' }

function chosenLabel(answer, item) {
  if (item?.item_format !== 'mcq') return answer.chosen
  const option = item.distractors.find((d) => d.option_id === answer.chosen)
  return option ? `${answer.chosen} (${option.text})` : answer.chosen
}

function shortId(id) {
  return id ? id.split('-').slice(0, 2).join('-') : '—'
}

export default function SessionSummary({ summary, items, mode, onRetry, onNewSession, onBack }) {
  const heading = useRef(null)
  const data = summary.data
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [data, summary.error])

  if (summary.pending) {
    return <section className="quiz-card" aria-busy="true"><p className="card-label">REKAP SESI LATIHAN</p><p role="status">Memuat rekap…</p></section>
  }

  if (summary.error) {
    return (
      <section className="quiz-card tone-error" aria-labelledby="summary-title">
        <p className="card-label">REKAP SESI LATIHAN</p>
        <h2 id="summary-title" tabIndex={-1} ref={heading} className="summary-title small">Rekap belum bisa dimuat</h2>
        <Notice title="Gagal memuat rekap dari server">
          {summary.error} Data sesi aqg-sesi di peramban tetap aman, sehingga Anda dapat mencoba lagi tanpa kehilangan riwayat percobaan.
        </Notice>
        <div className="button-row">
          <button type="button" className="btn primary" onClick={onRetry}>Coba muat rekap</button>
          <button type="button" className="btn secondary" onClick={onNewSession}>Mulai sesi baru</button>
        </div>
      </section>
    )
  }

  const { total, correct, answers } = data
  const byId = Object.fromEntries(items.map((item) => [item.item_id, item]))
  const unique = new Set(answers.map((row) => row.item_id)).size

  return (
    <section className="quiz-card summary" aria-labelledby="summary-title">
      <div className="summary-meta">
        <p className="card-label">REKAP SESI LATIHAN</p>
        <p className="session-tag">aqg-sesi: {shortId(data.session_id)}{mode ? ` · Mode ${mode}` : ''}</p>
      </div>
      <h2 id="summary-title" tabIndex={-1} ref={heading} className="summary-title">
        {correct} benar dari {total} percobaan
      </h2>
      {total === 0 ? (
        <>
          <p className="lead">Belum ada jawaban yang tercatat pada sesi ini. Persentase hanya dihitung bila sudah ada percobaan.</p>
          <div className="button-row">
            <button type="button" className="btn primary" onClick={onBack}>Kembali ke soal</button>
          </div>
        </>
      ) : (
        <>
          <p className="lead">
            Anda menjawab {unique} soal terbit dengan {total} total percobaan
            {total > unique ? ' (termasuk percobaan ulang)' : ''}. Akurasi percobaan: {Math.round((correct / total) * 100)}%.
          </p>
          <dl className="stat-row">
            <div><dt>Total percobaan</dt><dd>{total} percobaan</dd></div>
            <div><dt>Jawaban benar</dt><dd className="good">{correct} benar</dd></div>
            <div><dt>Soal dijawab</dt><dd className="accent">{unique} soal</dd></div>
          </dl>
          <h3 className="list-title">Riwayat percobaan berurutan</h3>
          <ol className="attempt-list">
            {answers.map((row, i) => (
              <li key={i} className={row.correct ? 'correct' : 'wrong'}>
                <span className="attempt-id">
                  <span className="micro-mono">#{i + 1}</span>
                  <strong>{row.item_id}</strong>
                  <span className="micro">· {FORMAT[byId[row.item_id]?.item_format] || 'Soal'}</span>
                </span>
                <span className="attempt-result">
                  <span className="mono-chip">Jawaban: {chosenLabel(row, byId[row.item_id])}</span>
                  <ResultBadge correct={row.correct} />
                </span>
              </li>
            ))}
          </ol>
          <div className="summary-foot">
            <p className="micro">Mulai sesi baru akan membuat UUID baru dan mengulang dari Soal 1.</p>
            <button type="button" className="btn primary" onClick={onNewSession}>Mulai sesi baru</button>
          </div>
        </>
      )}
    </section>
  )
}
