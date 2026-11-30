import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/data.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  // close the mobile menu when the screen becomes wide
  useEffect(() => {
    const onResize = () => window.innerWidth > 820 && setOpen(false)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header className={open ? 'open' : ''}>
      <div className="wrap nav">
        <a className="logo" href="#home">
          <i>🎓</i>Learn<b>Hub</b>
        </a>
        <nav>
          <ul>
            {NAV_LINKS.map((l, i) => (
              <li key={l.href}>
                <a className={i === 0 ? 'on' : ''} href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mnav-cta">
            <button className="btn w">Login</button>
          </div>
        </nav>
        <div className="btns">
          <button className="btn w sm hide">Login</button>
          <button className="btn p sm">Get Started</button>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}
