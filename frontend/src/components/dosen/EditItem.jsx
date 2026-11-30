import { useCallback, useEffect, useRef, useState } from 'react'
import { getItem, updateItem } from '../../api'
import useTask from '../../hooks/useTask'
import { useResource } from '../../hooks/useWorkspace'
import Modal from './Modal'
import ResourceNotice from './ResourceNotice'
import { Icon, StatusBadge, ValidatorReport } from './Status'

function EditForm({ stored, task, onClose, onSave }) {
  const initial = stored.item
  const alert = useRef(null)
  useEffect(() => { if (task.error) alert.current?.focus() }, [task.error])
  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const item = structuredClone(initial)
    item.stem = data.get('stem')
    item.code = data.get('code').trim() ? data.get('code') : null
    item.answer_key.text = data.get('key')
    item.answer_key.explanation = data.get('explanation')
    if (item.item_format === 'fill_in_blank') {
      item.accepted_answers = data.get('accepted').split(',').map(x => x.trim()).filter(Boolean)
    }
    item.distractors.forEach((d, i) => {
      d.text = data.get('text-' + i)
      d.misconception_note = data.get('note-' + i).trim() || null
    })
    task.run(async () => onSave(await updateItem(item.item_id, item)))
  }
  return <form className="stack" onSubmit={submit}>
    <div className="controls"><StatusBadge status={stored.status} /><span className="mono">{initial.item_id} · {initial.topic}</span></div>
    {task.error && <div ref={alert} tabIndex="-1" role="alert" className="error-box stack">
      <strong><Icon name="errorlight" /> {task.error.message}</strong>
      {task.error.detail?.report && <ValidatorReport report={task.error.detail.report} />}
    </div>}
    <fieldset className="stack" disabled={task.pending}>
      <label>Kalimat pertanyaan (stem)<textarea name="stem" defaultValue={initial.stem} required /></label>
      <label>Kode Python{initial.item_format === 'fill_in_blank' ? ' (sertakan ____)' : ' (opsional)'}
        <textarea className="code-input" name="code" rows="7" defaultValue={initial.code || ''} /></label>
      <label>Teks kunci<input name="key" defaultValue={initial.answer_key.text} required /></label>
      <label>Penjelasan kunci<textarea name="explanation" defaultValue={initial.answer_key.explanation} required /></label>
      {initial.item_format === 'fill_in_blank' && <label>Jawaban diterima (pisah koma)
        <input name="accepted" defaultValue={initial.accepted_answers.join(', ')} required /></label>}
      {initial.distractors.map((d, i) => <fieldset className="distractor stack" key={i}>
        <legend>Pengecoh {d.option_id || i + 1} · {d.misconception_type}</legend>
        <label>Teks pengecoh<input name={'text-' + i} defaultValue={d.text} required /></label>
        <label>Catatan miskonsepsi{d.misconception_type === 'other' && ' (wajib)'}
          <input name={'note-' + i} defaultValue={d.misconception_note || ''} required={d.misconception_type === 'other'} /></label>
      </fieldset>)}
    </fieldset>
    <p className="muted">Simpan valid akan mengembalikan status ke Draft.</p>
    <div className="dialog-footer">
      <button type="button" onClick={onClose} disabled={task.pending}>Batal</button>
      <button className="primary" disabled={task.pending}>{task.pending ? 'Menyimpan…' : 'Simpan perubahan'}</button>
    </div>
  </form>
}

export default function EditItem({ id, onClose, onStale, onSave, theme, onToggleTheme }) {
  const load = useCallback(signal => getItem(id, signal), [id])
  const resource = useResource(load)
  const task = useTask()
  const [confirmed, setConfirmed] = useState(false)
  const stored = resource.data
  const warn = stored?.status === 'published' && !confirmed
  function close() {
    if ([404, 409].includes(resource.status) || [404, 409].includes(task.error?.status) || stored?.status === 'rejected') onStale()
    onClose()
  }
  return <Modal title={'Edit butir ' + id} drawer={!warn} pending={task.pending} onClose={close} theme={theme} onToggleTheme={onToggleTheme}>
    <ResourceNotice resource={resource} />
    {warn && <p><Icon name="warning" /> Menyimpan perubahan akan menarik butir dari kuis mahasiswa sampai disetujui dan diterbitkan lagi.</p>}
    {stored?.status === 'rejected' && <p>Butir ini sudah ditolak.</p>}
    {stored && !warn && stored.status !== 'rejected'
      ? <EditForm stored={stored} task={task} onClose={close} onSave={onSave} />
      : <div className="dialog-footer"><button onClick={close}>Batal</button>
        {warn && <button className="primary" onClick={() => setConfirmed(true)}>Lanjut edit</button>}</div>}
  </Modal>
}
