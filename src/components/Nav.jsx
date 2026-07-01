import { useState, useEffect } from 'react'
import { WA, IG, NAV_LINKS } from '../data.js'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <nav className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="wrap">
        <a href="#" className="brand">
          <span className="dot">🎈</span>
          <span>Fashion <b>Party</b></span>
        </a>
        <div className="nav-links">
          {NAV_LINKS.map((l) => (
            <a key={l[1]} href={l[1]}>{l[0]}</a>
          ))}
        </div>
        <div className="nav-cta">
          <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa" style={{ padding: '.7rem 1.2rem', fontSize: '.95rem' }}>
            💬 Reservar
          </a>
          <button className="burger" onClick={() => setOpen(true)} aria-label="Abrir menú">☰</button>
        </div>
      </div>
      <div className={'mobile-menu' + (open ? ' open' : '')}>
        <button className="burger" style={{ position: 'absolute', top: '1.2rem', right: '1.5rem' }} onClick={() => setOpen(false)} aria-label="Cerrar menú">✕</button>
        {NAV_LINKS.map((l) => (
          <a key={l[1]} href={l[1]} onClick={() => setOpen(false)}>{l[0]}</a>
        ))}
        <a href={WA} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} style={{ color: '#25d366' }}>
          💬 Reservar por WhatsApp
        </a>
      </div>
    </nav>
  )
}
