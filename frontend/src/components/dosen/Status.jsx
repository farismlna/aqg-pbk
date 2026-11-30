const icons = import.meta.glob('../../assets/ic-*.svg', { eager: true, query: '?url', import: 'default' })

export const statusNames = { draft: 'Draft', approved: 'Disetujui', published: 'Terbit', rejected: 'Ditolak' }

export function Icon({ name }) {
  return <>{['dark', 'light'].map(theme => <img key={theme} alt="" className={theme + '-asset'}
    src={icons['../../assets/ic-' + name + '-' + theme + '.svg']} />)}</>
}

export function StatusBadge({ status }) {
  return <span className={'status-badge ' + status}><Icon name={status} />{statusNames[status]}</span>
}

export function ValidatorReport({ report }) {
  if (!report) return <p className="muted">Laporan belum tersedia.</p>
  const passed = report.results.filter(row => row.passed).length
  return <div className="validator-report"><strong>Laporan validator · {passed}/{report.results.length} lolos</strong>
    <ul>{report.results.map(row => <li key={row.name}>
      <span className={'verdict ' + (row.passed ? 'pass' : 'fail')}>{row.passed ? 'Lolos' : 'Gagal'}</span>
      <span className="mono">{row.name}</span><span>{row.detail}</span></li>)}</ul>
  </div>
}
