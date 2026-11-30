import { useEffect, useRef } from 'react'
import ResultBadge from './Badge'

const PARTS = [
  ['diagnosis', 'Diagnosis'],
  ['explanation', 'Penjelasan'],
  ['next_step', 'Langkah berikutnya'],
]

/**
 * Umpan balik tiga bagian. Hanya dirender setelah server menilai jawaban,
 * dan selalu diletakkan di bawah kartu soal (di bawah kode).
 */
export default function FeedbackPanel({ result, isLast, onRetry, onNext }) {
  const ref = useRef(null)
  useEffect(() => { ref.current?.focus({ preventScroll: false }) }, [result])

  const nextLabel = isLast ? 'Lihat rekap' : 'Soal berikutnya'
  const actions = [
    { label: 'Coba lagi', onClick: onRetry },
    { label: nextLabel, onClick: onNext },
  ]
  if (result.correct) actions.reverse()

  return (
    <section ref={ref} tabIndex={-1} aria-live="polite" aria-label="Umpan balik jawaban"
      className={'feedback-panel ' + (result.correct ? 'correct' : 'wrong')}>
      <div className="feedback-head">
        <ResultBadge correct={result.correct} />
        {result.expected_output && (
          <span className="mono-chip">Keluaran yang benar: {result.expected_output}</span>
        )}
      </div>
      {PARTS.map(([key, label]) => (
        <div className="feedback-part" key={key}>
          <h3>{label}</h3>
          <p>{result.feedback[key]}</p>
        </div>
      ))}
      <div className="feedback-actions">
        {actions.map((action, i) => (
          <button key={action.label} type="button" className={'btn ' + (i === 0 ? 'primary' : 'secondary')}
            onClick={action.onClick}>{action.label}</button>
        ))}
      </div>
    </section>
  )
}
