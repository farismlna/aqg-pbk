export default function QuizProgress({ index, total, topic }) {
  const position = `Soal ${index + 1} dari ${total} · ${topic}`
  return (
    <div className="quiz-progress">
      <div className="progress-text">
        <p className="position">{position}</p>
        <p className="session-tag">Sesi anonim · aqg-sesi</p>
      </div>
      <div className="progress-track" role="progressbar" aria-label="Posisi soal"
        aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-valuetext={position}>
        <span style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>
    </div>
  )
}
