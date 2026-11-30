import pdfDark from '../assets/pdf-dark.svg'
import pdfLight from '../assets/pdf-light.svg'

function ResourcePanel({ title, resource, children }) {
  return (
    <section className="panel" aria-label={title}>
      <h2>{title}</h2>
      {resource.pending && <p className="notice" role="status">Memuat…</p>}
      {resource.error && (
        <div className="notice">
          <p role="alert">{resource.error}</p>
          <button type="button" className="retry" onClick={resource.retry}>Coba lagi</button>
        </div>
      )}
      {resource.data && children}
    </section>
  )
}

export function ModulePanel({ modul }) {
  const data = modul.data
  return (
    <ResourcePanel title="Modul aktif" resource={modul}>
      {data && (
        <>
          <p className="filename">
            <img alt="" className="dark-asset" src={pdfDark} />
            <img alt="" className="light-asset" src={pdfLight} />
            {data.filename}
          </p>
          <dl className="facts">
            <div><dt>Halaman</dt><dd>{data.pages}</dd></div>
            <div><dt>Potongan sumber</dt><dd>{data.chunks}</dd></div>
            <div><dt>ID modul</dt><dd>{data.module_id}</dd></div>
          </dl>
        </>
      )}
    </ResourcePanel>
  )
}

export function ServerPanel({ health }) {
  const data = health.data
  return (
    <ResourcePanel title="Status server" resource={health}>
      {data && (
        <>
          <p className="connection">{data.status === 'ok' ? 'FastAPI terhubung' : data.status}</p>
          <dl className="facts">
            <div><dt>Mode</dt><dd>{data.mode}</dd></div>
            <div><dt>Python</dt><dd>{data.python_target}</dd></div>
            <div><dt>Versi API</dt><dd>{data.version}</dd></div>
          </dl>
        </>
      )}
    </ResourcePanel>
  )
}
