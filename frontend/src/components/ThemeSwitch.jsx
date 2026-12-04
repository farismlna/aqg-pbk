import moon from '../assets/moon.svg'
import sun from '../assets/sun.svg'
import switchDark from '../assets/switch-dark.svg'
import switchLight from '../assets/switch-light.svg'

export default function ThemeSwitch({ theme, onToggle }) {
  const light = theme === 'light'
  return (
    <button className="theme-switch" type="button" role="switch" aria-checked={light} onClick={onToggle}>
      <img src={light ? sun : moon} alt="" />
      Mode terang
      <span className="switch-track" aria-hidden="true">
        <span className="switch-thumb" style={{ backgroundImage: 'url(' + (light ? switchLight : switchDark) + ')' }} />
      </span>
    </button>
  )
}
