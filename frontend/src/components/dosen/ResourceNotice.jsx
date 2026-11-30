export default function ResourceNotice({ resource }) {
  if (resource.pending) return <p role="status">Memuat…</p>
  if (!resource.error) return null
  return <div className="notice-box"><p role="alert">{resource.error}</p><button onClick={resource.retry}>Coba lagi</button></div>
}
