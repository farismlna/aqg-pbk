import { useEffect, useState } from 'react'
import AppHeader from './components/AppHeader'

function currentRole() {
  return window.location.hash === '#/siswa' ? 'siswa' : 'dosen'
}

export default function App() {
  const [role, setRole] = useState(currentRole)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const title = role === 'dosen' ? 'Dasbor Dosen' : 'Kuis Mahasiswa'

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
      <AppHeader role={role} theme={theme} onToggleTheme={toggleTheme} />
      <main><h1>{title}</h1></main>
    </>
  )
}
