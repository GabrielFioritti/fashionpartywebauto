import Confetti from './Confetti.jsx'
import { WA } from '../data.js'

export default function Hero() {
  return (
    <section className="hero">
      <Confetti />
      <span className="balloon b1"></span>
      <span className="balloon b2"></span>
      <span className="balloon b3"></span>
      <span className="balloon b4"></span>
      <span className="balloon b5"></span>
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <span className="pill">⭐ El salón #1 en diversión de Uruguay</span>
        <h1>
          El cumple de tu hijo<br />
          <span className="grad">tiene que ser acá</span> 🎉
        </h1>
        <p className="lead">
          Salón especializado en eventos infantiles, despedidas y reuniones. Decoración de película,
          animación, juegos y momentos que no se olvidan más. <b>La diversión asegurada.</b>
        </p>
        <div className="hero-cta">
          <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa">💬 Reservá tu fecha</a>
          <a href="#experiencia" className="btn btn-ghost">✨ Ver la experiencia</a>
        </div>
        <div className="hero-stats">
          <div className="s"><b>+500</b><span>fiestas realizadas</span></div>
          <div className="s"><b>5★</b><span>valoración de familias</span></div>
          <div className="s"><b>100%</b><span>diversión asegurada</span></div>
        </div>
      </div>
    </section>
  )
}
