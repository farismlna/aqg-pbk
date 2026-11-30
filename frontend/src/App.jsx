import { useEffect, useState } from 'react'
import AppHeader from './components/AppHeader'
import { useHealth, useModul } from './hooks/useWorkspace'
import DasborDosen from './pages/DasborDosen'
import StudentView from './pages/StudentView'

function currentRole() {
  return window.location.hash === '#/siswa' ? 'siswa' : 'dosen'
}

export default function App() {
  const [role, setRole] = useState(currentRole)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const health = useHealth()
  const modul = useModul()
  const title = role === 'dosen' ? 'Dasbor Kurasi Dosen' : 'Kuis Mahasiswa'
  const Page = role === 'dosen' ? DasborDosen : StudentView

  useEffect(() => {
    function syncRoute() {
      const next = currentRole()
      if (location.hash !== '#/' + next) {
        history.replaceState(history.state, '', '#/' + next)
      }
      setRole(next)
    }
    syncRoute()
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  useEffect(() => {
    document.title = title + ' · AQG-DDP'
  }, [title])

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
      <AppHeader role={role} theme={theme} onToggleTheme={toggleTheme} health={health.data} />
      <main>
        <h1>{title}</h1>
        <Page health={health} modul={modul} theme={theme} onToggleTheme={toggleTheme} />
      </main>
    </>
  )
}
