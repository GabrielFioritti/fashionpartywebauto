import { IG } from '../data.js'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <a href="#" className="brand">
          <span className="dot">🎈</span>
          <span>Fashion <b>Party</b></span>
        </a>
        <div className="fl">
          <a href="#servicios">Servicios</a>
          <a href="#galeria">Galería</a>
          <a href="#contacto">Contacto</a>
          <a href={IG} target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <small>© {new Date().getFullYear()} Fashion Party · Salón para eventos infantiles · Despedidas · Reuniones · Uruguay</small>
      </div>
    </footer>
  )
}
