import { useEffect, useRef } from 'react'
import { Icon } from '../dosen/Status'

// Status hasil selalu ditulis dengan ikon dan teks, bukan warna saja.
export default function ResultBadge({ correct }) {
  return (
    <span className={'result-badge ' + (correct ? 'correct' : 'wrong')}>
      <Icon name={correct ? 'correct' : 'warning'} />
      {correct ? 'Benar' : 'Belum tepat'}
    </span>
  )
}

export function Notice({ tone = 'error', title, children, focus = false }) {
  const ref = useRef(null)
  useEffect(() => { if (focus) ref.current?.focus() }, [focus])
  return (
    <div ref={ref} className={'quiz-notice ' + tone} role={tone === 'error' ? 'alert' : 'status'}
      tabIndex={focus ? -1 : undefined}>
      <Icon name={tone === 'error' ? 'errorlight' : tone === 'info' ? 'info' : 'warning'} />
      <div><strong>{title}</strong>{children && <p>{children}</p>}</div>
    </div>
  )
}
