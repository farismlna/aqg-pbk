import { useState } from 'react'
import { useModul, useResource } from '../hooks/useWorkspace'
import { getItems } from '../api'
import { ModuleReader, UploadForm } from '../components/dosen/ModuleWorkspace'
import ResourceNotice from '../components/dosen/ResourceNotice'
import { GenerateForm } from '../components/dosen/Generation'
import ItemBank from '../components/dosen/ItemBank'
import './dasbor.css'

const loadBank = (signal) => getItems(undefined, signal)

export default function DasborDosen({ health, theme, onToggleTheme }) {
  const modul = useModul()
  const bank = useResource(loadBank)
  const [tab, setTab] = useState('bank')
  const [source, setSource] = useState(null)
  function showSource(item) {
    setTab('module')
    setSource({ id: item.source_chunk_id, page: item.source_page })
  }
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
        <div className="module-column"><ModuleReader modul={modul} source={source} /></div>
        <ItemBank bank={bank} onSource={showSource} theme={theme} onToggleTheme={onToggleTheme} />
      </div>
    </div>
  )
}
