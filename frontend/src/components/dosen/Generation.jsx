import { useState } from 'react'
import { generateItems } from '../../api'
import useTask from '../../hooks/useTask'

export function concepts(value) {
  return value.split(',').map(word => word.trim()).filter(Boolean)
}

export function GenerationResult({ result }) {
  const { planner, items, rejected } = result
  if (planner.status === 'insufficient_context') {
    return <p className="result" role="status">Materi yang cocok belum ditemukan. Sesuaikan query atau konsep kunci.</p>
  }
  return (
    <section className="result stack" aria-label="Hasil pembuatan">
      <strong role="status">{items.length} butir tersedia · {rejected.length} kandidat ditolak</strong>
      <div><b>Cakupan materi</b><p>{planner.coverage.headings.join(' · ') || '—'}</p>
        <p className="mono">{planner.coverage.code_constructs.join(', ')}</p></div>
      {items.length > 0 && <p className="mono">{items.map(x => x.item.item_id).join(' · ')}</p>}
      {rejected.length > 0 && <ul>{rejected.map(r => <li key={r.candidate_id}>
        <strong>{r.candidate_id}</strong> · {r.failed_validators.join(', ')}
      </li>)}</ul>}
    </section>
  )
}

export function GenerateForm({ onGenerated }) {
  const [result, setResult] = useState(null)
  const task = useTask()
  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    task.run(async () => {
      setResult(null)
      const topic = data.get('topic').trim()
      const query = data.get('query').trim()
      const key_concepts = concepts(data.get('concepts'))
      if (!topic || !query || !key_concepts.length) throw new Error('Isi topik, query, dan setidaknya satu konsep.')
      const next = await generateItems({ topic, query, key_concepts, limit: Number(data.get('limit')) })
      setResult(next)
      onGenerated()
    })
  }
  return (
    <form className="surface stack" onSubmit={submit} aria-label="Buat kandidat soal">
      <h3>Buat kandidat soal dari modul aktif</h3>
      <div className="generate-fields">
        <label>Topik<input name="topic" defaultValue="Percabangan" required /></label>
        <label>Query pencarian<input name="query" defaultValue="percabangan if elif" required /></label>
        <label>Konsep (pisah koma)<input name="concepts" defaultValue="if, elif, else" required /></label>
        <label>Jumlah (1–10)<input type="number" name="limit" min="1" max="10" defaultValue="2" required /></label>
        <button className="primary" disabled={task.pending}>{task.pending ? 'Membuat…' : 'Buat soal'}</button>
      </div>
      {task.error && <p role="alert">{task.error.message}</p>}
      {result && <GenerationResult result={result} />}
    </form>
  )
}
