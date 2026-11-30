import { useEffect, useRef } from 'react'
import ThemeSwitch from '../ThemeSwitch'

export default function Modal({ title, drawer = false, pending, onClose, children, theme, onToggleTheme }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return <dialog ref={ref} className={drawer ? 'teacher-dialog drawer' : 'teacher-dialog'}
    aria-labelledby="teacher-dialog-title" onCancel={event => { event.preventDefault(); if (!pending) onClose() }}>
    <div className="dialog-heading"><h2 id="teacher-dialog-title">{title}</h2>
      {drawer && <ThemeSwitch theme={theme} onToggle={onToggleTheme} />}</div>
    {children}
  </dialog>
}
