import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import AppHeader from './components/AppHeader'
import { useHealth } from './hooks/useWorkspace'
import DasborDosen from './pages/DasborDosen'
import StudentView from './pages/StudentView'
import BerandaView from './pages/BerandaView'
import PanduanView from './pages/PanduanView'
import { parseHash, TITLES } from './routes'

export default function App() {
  const [route, setRoute] = useState(() => parseHash(location.hash))
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const previous = useRef(route.canonical)
  const main = useRef(null)
  const health = useHealth()
  const { page, bagian, canonical } = route
  const title = TITLES[page]

  useEffect(() => {
    function syncRoute() {
      const next = parseHash(location.hash)
      if (location.hash !== next.canonical) history.replaceState(history.state, '', next.canonical)
      setRoute(current => current.canonical === next.canonical ? current : next)
    }
    window.addEventListener('hashchange', syncRoute)
    syncRoute()
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  useLayoutEffect(() => {
    const changed = previous.current !== canonical
    previous.current = canonical
    document.title = title + ' · AQG-DDP'
    const heading = bagian ? document.getElementById('bagian-' + bagian) : main.current.querySelector('h1')
    if (changed) heading?.focus({ preventScroll: true })
    if (bagian) {
      const smooth = changed && !matchMedia('(prefers-reduced-motion: reduce)').matches
      heading?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
    } else if (changed) {
      window.scrollTo(0, 0)
    }
  }, [canonical, bagian, title])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem('aqg-tema', next)
    } catch { /* Pilihan berlaku untuk halaman ini jika penyimpanan dibatasi. */ }
  }

  return (
    <>
      <AppHeader role={page} theme={theme} onToggleTheme={toggleTheme} health={health.data} />
      <main ref={main} className={'page-' + page} key={page}>
        {page === 'beranda' && <BerandaView />}
        {page === 'panduan' && <PanduanView bagian={bagian} />}
        {(page === 'dosen' || page === 'siswa') && <h1 tabIndex={-1}>{title}</h1>}
        {page === 'dosen' && <DasborDosen health={health} theme={theme} onToggleTheme={toggleTheme} />}
        {page === 'siswa' && <StudentView health={health} />}
      </main>
    </>
  )
}
