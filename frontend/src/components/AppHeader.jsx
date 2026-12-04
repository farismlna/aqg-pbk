import brandDark from '../assets/brand-dark.svg'
import brandLight from '../assets/brand-light.svg'
import serverDark from '../assets/server-dark.svg'
import serverLight from '../assets/server-light.svg'
import ThemeSwitch from './ThemeSwitch'

function RoleNav({ role }) {
  return (
    <nav aria-label="Navigasi utama">
      <a href="#/panduan" aria-current={role === 'panduan' ? 'page' : undefined}>Panduan Demo</a>
      <a href="#/dosen" aria-current={role === 'dosen' ? 'page' : undefined}>Dosen</a>
      <a href="#/siswa" aria-current={role === 'siswa' ? 'page' : undefined}>Mahasiswa</a>
    </nav>
  )
}

export default function AppHeader({ role, theme, onToggleTheme, health }) {
  const appHealth = (role === 'dosen' || role === 'siswa') && health
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand-group">
          <a className="brand" href="#/" aria-current={role === 'beranda' ? 'page' : undefined}>
            <img alt="" src={theme === 'dark' ? brandDark : brandLight} />
            AQG-DDP
          </a>
          {appHealth && <span className="mode-badge">Mode {health.mode} · v{health.version.split('-')[0]}</span>}
        </div>
        <RoleNav role={role} />
        <div className="header-tools">
          {appHealth && (
            <span className="server-info">
              {health.status === 'ok' && <img alt="" src={theme === 'dark' ? serverDark : serverLight} />}
              FastAPI · Py {health.python_target}
            </span>
          )}
          <ThemeSwitch theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  )
}
