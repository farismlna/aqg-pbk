import { useRef, useState } from 'react'
import { approveItem, publishItem, rejectItem, regenerateItem } from '../../api'
import { concepts, GenerationResult } from './Generation'
import Modal from './Modal'
import { Icon, statusNames } from './Status'

const operations = { approve: approveItem, publish: publishItem, reject: rejectItem, regenerate: regenerateItem }
const labels = { publish: 'Terbitkan', reject: 'Tolak', regenerate: 'Buat ulang' }

export function useCuration(refresh, announce) {
  const active = useRef(new Set())
  const [pending, setPending] = useState(new Set())
  const [result, setResult] = useState(null)
  const [dialogError, setDialogError] = useState('')

  async function submit(action, stored, body, dismiss) {
    const id = stored.item.item_id
    if (active.current.has(id)) return
    active.current.add(id)
    setPending(new Set(active.current))
    setResult(null)
    announce('')
    setDialogError('')
    try {
      const response = await operations[action](id, body)
      if (action === 'regenerate') {
        setResult(response)
        announce('Buat ulang selesai untuk ' + id + '. Status butir yang sudah ada dipertahankan.')
      } else {
        announce(id + ' sekarang berstatus ' + statusNames[response.status] + '.')
      }
      refresh()
      dismiss?.()
    } catch (error) {
      announce(id + ' · ' + error.message)
      if (error.status === 404 || error.status === 409) {
        refresh()
        dismiss?.()
      } else {
        setDialogError(error.message)
      }
    } finally {
      active.current.delete(id)
      setPending(new Set(active.current))
      requestAnimationFrame(() => {
        if (!document.querySelector('dialog[open]')) document.getElementById('bank-heading')?.focus()
      })
    }
  }
  function clearResult() {
    setDialogError('')
    setResult(null)
  }
  return { pending, submit, clearResult, dialogError, result: result && <GenerationResult result={result} /> }
}

export function ActionDialog({ dialog, pending, error, onClose, onSubmit }) {
  const { action, stored } = dialog
  const item = stored.item
  function confirm(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = {}
    if (action === 'regenerate') {
      if (data.get('query').trim()) body.query = data.get('query').trim()
      if (data.get('concepts').trim()) body.key_concepts = concepts(data.get('concepts'))
      if (data.get('limit')) body.limit = Number(data.get('limit'))
    }
    onSubmit(body)
  }
  return <Modal title={labels[action] + ' ' + item.item_id} pending={pending} onClose={onClose}>
    <form className="stack" onSubmit={confirm}>
      <p><Icon name="info" /> {item.topic} · {action === 'publish' && 'Butir akan tersedia di Kuis Mahasiswa.'}
        {action === 'reject' && 'Penolakan bersifat final. Butir ini tidak akan muncul di kuis.'}
        {action === 'regenerate' && 'Gunakan topik asal untuk membuat kandidat. ID yang sudah tersimpan mempertahankan statusnya.'}</p>
      {action === 'regenerate' && <fieldset className="stack" disabled={pending}>
        <label>Query opsional<input name="query" /></label>
        <label>Konsep kunci opsional (pisah koma)<input name="concepts" /></label>
        <label>Limit opsional (1–10)<input name="limit" type="number" min="1" max="10" placeholder="1" /></label>
      </fieldset>}
      {error && <p className="error-box" role="alert">{error}</p>}
      <div className="dialog-footer"><button type="button" onClick={onClose} disabled={pending}>Batal</button>
        <button className="primary" disabled={pending}>{pending ? 'Memproses…' : labels[action]}</button></div>
    </form>
  </Modal>
}
