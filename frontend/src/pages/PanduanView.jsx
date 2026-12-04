import { BAGIAN } from '../routes'

export default function PanduanView() {
  return (
    <>
      <h1 tabIndex={-1}>Panduan Demo AQG-DDP</h1>
      {BAGIAN.map(id => <h2 key={id} id={'bagian-' + id} tabIndex={-1}>{id}</h2>)}
    </>
  )
}
