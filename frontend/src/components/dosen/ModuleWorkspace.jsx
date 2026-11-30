import { useEffect, useRef, useState } from 'react'
import { getModuleFile, uploadModule } from '../../api'
import { useResource } from '../../hooks/useWorkspace'
import useTask from '../../hooks/useTask'
import ResourceNotice from './ResourceNotice'
import darkPdf from '../../assets/pdf-dark.svg'
import lightPdf from '../../assets/pdf-light.svg'

function PdfIcon() {
  return <><img className="dark-asset" src={darkPdf} alt="" /><img className="light-asset" src={lightPdf} alt="" /></>
}

export function UploadForm({ onUploaded }) {
  const input = useRef(null)
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const task = useTask()
  function submit(event) {
    event.preventDefault()
    task.run(async () => {
      setMessage('')
      if (!file) throw new Error('Pilih berkas PDF terlebih dahulu.')
      if (!file.name.toLowerCase().endsWith('.pdf') || file.size > 5 * 1024 * 1024) {
        throw new Error('Pilih PDF teks berukuran maksimal 5 MB.')
      }
      const result = await uploadModule(file)
      onUploaded()
      setMessage('Modul aktif diganti dengan ' + result.filename + '.')
      setFile(null)
      if (input.current) input.current.value = ''
    })
  }
  return (
    <form className="surface stack" onSubmit={submit}>
      <h3>Unggah modul PDF</h3>
      <p className="muted">PDF berbasis teks (maks. 10 halaman, 5 MB). Modul unggahan tersedia selama server berjalan.</p>
      <div className="controls">
        <label className="file-picker"><PdfIcon /><span>{file?.name || 'Pilih PDF'}</span>
          <input ref={input} aria-label="Pilih PDF" type="file" accept=".pdf,application/pdf" disabled={task.pending}
            onChange={e => setFile(e.target.files[0] || null)} />
        </label>
        <button disabled={task.pending}>{task.pending ? 'Mengunggah…' : 'Unggah modul'}</button>
      </div>
      {task.error && <p role="alert">{task.error.message}</p>}
      {message && <p role="status">{message}</p>}
    </form>
  )
}

async function loadPdf(signal) {
  const blob = await getModuleFile(signal)
  if (!blob.size) throw new Error('Berkas PDF kosong.')
  return blob
}

function PdfPreview({ info }) {
  const pdf = useResource(loadPdf)
  const [url, setUrl] = useState('')
  const [viewerFailed, setViewerFailed] = useState(false)
  const canEmbed = navigator.pdfViewerEnabled !== false
  useEffect(() => {
    if (!pdf.data) { setUrl(''); return }
    const next = URL.createObjectURL(pdf.data)
    setUrl(next)
    setViewerFailed(false)
    return () => URL.revokeObjectURL(next)
  }, [pdf.data])
  return (
    <div className="pdf-preview stack">
      <div className="card-top"><span className="file-title mono"><PdfIcon />{info.filename} · {info.pages} hal.</span>
        <a href="/api/modules/file" target="_blank" rel="noreferrer">Buka/Unduh PDF</a></div>
      {pdf.pending && <p role="status">Memuat PDF…</p>}
      {(pdf.error || viewerFailed || (url && !canEmbed)) && <div className="notice-box">
        <p role="status">Pratinjau PDF tidak tersedia. Buka berkas langsung atau baca potongan di bawah.</p>
        {url && pdf.data && <a href={url} download={info.filename}>Unduh salinan PDF</a>}
        {(pdf.error || viewerFailed) && <button onClick={pdf.retry}>Coba lagi</button>}
        {info.potongan[0] && <div className="paper-excerpt">
          <small>Cuplikan teks modul · Halaman {info.potongan[0].page}</small>
          <strong>{info.potongan[0].heading}</strong><p>{info.potongan[0].text.slice(0, 320)}{info.potongan[0].text.length > 320 && '…'}</p>
        </div>}</div>}
      {url && pdf.data && canEmbed && !viewerFailed && <iframe title={'Pratinjau ' + info.filename} src={url} onError={() => setViewerFailed(true)} />}
    </div>
  )
}

export function ModuleReader({ modul, source }) {
  const info = modul.data
  const match = info?.potongan.find(chunk => chunk.chunk_id === source?.id)
  useEffect(() => {
    if (!source || !info) return
    const target = document.getElementById(match ? 'chunk-' + match.chunk_id : 'source-missing')
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest' })
  }, [source, info, match])
  return (
    <section className="surface stack" aria-label="Modul dan potongan sumber">
      <h2>Modul Aktif &amp; Potongan Sumber{info && ` (${info.chunks})`}</h2>
      <ResourceNotice resource={modul} />
      {info && <>
        <PdfPreview info={info} />
        {source && !match && <p id="source-missing" className="result" role="status" tabIndex="-1">
          Potongan sumber tidak tersedia di modul aktif. {source.id} · Halaman {source.page}
        </p>}
        <p className="muted">Daftar potongan terindeks</p>
        {info.potongan.map(chunk => <article className="chunk stack" data-selected={chunk === match} key={chunk.chunk_id} id={'chunk-' + chunk.chunk_id} tabIndex="-1">
          <span className="mono">{chunk.chunk_id} · Halaman {chunk.page}</span>
          <strong>{chunk.heading}</strong>
          <details key={chunk.chunk_id + String(chunk === match)} open={chunk === match || undefined}>
            <summary>Baca potongan</summary><p>{chunk.text}</p>
          </details>
        </article>)}
      </>}
    </section>
  )
}
