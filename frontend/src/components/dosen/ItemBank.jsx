import { useState } from 'react'
import { useCuration, ActionDialog } from './Curation'
import ResourceNotice from './ResourceNotice'
import EditItem from './EditItem'
import { Icon, StatusBadge, statusNames, ValidatorReport } from './Status'

function CodeBlock({ code }) {
  return <div className="code-block">
    <div className="code-caption mono"><span>Python 3 · Hanya baca</span><span>≤ 79 kol</span></div>
    <pre tabIndex="0" aria-label="Kode soal">{code.split('\n').map((line, i) => <span className="code-row" key={i}>
      <span className="line-no" aria-hidden="true">{i + 1}</span>{line}{'\n'}</span>)}</pre>
  </div>
}

function ItemCard({ stored, onSource, children }) {
  const { item, status, report } = stored
  return <article className="surface item-card stack" data-item={item.item_id} aria-label={item.item_id}>
    <div className="card-top">
      <div className="controls"><StatusBadge status={status} /><span className="mono">
        {item.item_id} · {item.item_format === 'mcq' ? 'Pilihan ganda' : 'Isian rumpang'} · {item.topic}</span></div>
      <button className="source-pill" onClick={() => onSource(item)}><Icon name="source" /> Sumber: {item.source_chunk_id} · Hal. {item.source_page}</button>
    </div>
    <h3>{item.stem}</h3>
    {item.code && <CodeBlock code={item.code} />}
    <div className="answer-box"><small>Kunci jawaban &amp; penjelasan</small>
      <p><strong>{[item.answer_key.option_id, item.answer_key.text].filter(Boolean).join(' · ')}</strong> — {item.answer_key.explanation}</p>
      {item.accepted_answers?.length > 0 && <p>Diterima: {item.accepted_answers.join(', ')}</p>}
    </div>
    <div><small>Pengecoh &amp; tipe miskonsepsi</small><ul>{item.distractors.map((d, i) => <li key={i}>
      {d.option_id && d.option_id + ' · '}{d.text} — {d.misconception_type}{d.subtype && ' · ' + d.subtype}
      {d.misconception_note && ' (' + d.misconception_note + ')'}
    </li>)}</ul></div>
    <ValidatorReport report={report} />
    {children}
  </article>
}

export default function ItemBank({ bank, onSource, theme, onToggleTheme }) {
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')
  const [dialog, setDialog] = useState(null)
  const actions = useCuration(bank.retry, setMessage)
  function ask(action, stored) {
    actions.clearResult()
    setDialog({ action, stored })
  }
  function saved(stored) {
    setEditing(null)
    setMessage(stored.item.item_id + ' tersimpan sebagai Draft.')
    bank.retry()
    requestAnimationFrame(() => document.getElementById('bank-heading')?.focus())
  }
  const [filter, setFilter] = useState('')
  const items = bank.data || []
  const visible = items.filter(item => !filter || item.status === filter)
  return <section className="bank-column" aria-labelledby="bank-heading">
    <div className="bank-toolbar"><h2 id="bank-heading" tabIndex="-1">Bank Soal &amp; Kurasi{bank.data && ` (${items.length} butir)`}</h2></div>
    <div className="filter-list" role="group" aria-label="Filter status">
      {Object.entries({ '': 'Semua', ...statusNames }).map(([key, name]) => <button key={key}
        aria-pressed={key === filter} onClick={() => setFilter(key)}>
        {name}{bank.data && ` (${items.filter(i => !key || i.status === key).length})`}
      </button>)}
    </div>
    <ResourceNotice resource={bank} />
    {bank.data && !visible.length && <p className="surface empty">{items.length ? 'Tidak ada butir dengan status ini.' : 'Belum ada butir soal. Buat soal dari modul aktif.'}</p>}
    {message && <p role="status" className="result">{message}</p>}
    {visible.map(stored => <ItemCard key={stored.item.item_id} stored={stored} onSource={onSource}>
      <fieldset className="item-actions controls" disabled={actions.pending.has(stored.item.item_id)}>
        {stored.status === 'draft' && <button className="primary" onClick={() => actions.submit('approve', stored)}>Setujui</button>}
        {stored.status === 'approved' && <button className="primary" onClick={() => ask('publish', stored)}>Terbitkan</button>}
        {stored.status !== 'rejected' && <button onClick={() => setEditing(stored.item.item_id)}>Edit</button>}
        <button onClick={() => ask('regenerate', stored)}>Buat ulang</button>
        {['draft', 'approved'].includes(stored.status) && <button className="quiet" onClick={() => ask('reject', stored)}>Tolak</button>}
      </fieldset>
    </ItemCard>)}
    {actions.result}
    {dialog && <ActionDialog dialog={dialog} error={actions.dialogError} pending={actions.pending.has(dialog.stored.item.item_id)}
      onClose={() => setDialog(null)} onSubmit={body => actions.submit(dialog.action, dialog.stored, body, () => setDialog(null))} />}
    {editing && <EditItem id={editing} onClose={() => setEditing(null)} onStale={bank.retry} onSave={saved}
      theme={theme} onToggleTheme={onToggleTheme} />}
  </section>
}
