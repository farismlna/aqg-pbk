import { useState } from 'react'
import { useResource } from '../hooks/useWorkspace'
import { getItems } from '../api'
import { ModuleReader, UploadForm } from '../components/dosen/ModuleWorkspace'
import ResourceNotice from '../components/dosen/ResourceNotice'
import { GenerateForm } from '../components/dosen/Generation'
import './dasbor.css'

const loadBank = (signal) => getItems(undefined, signal)

export default function DasborDosen({ modul, health }) {
  const bank = useResource(loadBank)
  const [tab, setTab] = useState('bank')
  const info = modul.data
  return (
    <div className="teacher" data-panel={tab}>
      <div className="dashboard-meta">
        <p>{info && `Modul aktif: ${info.filename} (${info.pages} halaman, ${info.chunks} potongan, id ${info.module_id})`}
          {health.data && ` · Mode ${health.data.mode} aktif`}</p>
        <span className="pdf-limit">Batas PDF: teks ≤ 10 hal, ≤ 5 MB</span>
      </div>
      {health.error && <ResourceNotice resource={health} />}
      <div className="teacher-forms">
        <UploadForm onUploaded={modul.retry} />
        <GenerateForm onGenerated={bank.retry} />
      </div>
      <div className="panel-selector" aria-label="Panel dasbor" role="group">
        <button aria-pressed={tab === 'module'} onClick={() => setTab('module')}>Modul</button>
        <button aria-pressed={tab === 'bank'} onClick={() => setTab('bank')}>Butir soal</button>
      </div>
      <div className="review-grid">
        <div className="module-column"><ModuleReader modul={modul} /></div>
        <section className="bank-column" aria-labelledby="bank-heading">
          <h2 id="bank-heading" tabIndex="-1">Bank Soal &amp; Kurasi{bank.data && ` (${bank.data.length} butir)`}</h2>
          <ResourceNotice resource={bank} />
          {bank.data?.length === 0 && <p className="surface empty">Belum ada butir soal. Buat soal dari modul aktif.</p>}
          {bank.data?.map(({ item }) => <article className="surface" key={item.item_id}>{item.stem}</article>)}
        </section>
      </div>
    </div>
  )
}
