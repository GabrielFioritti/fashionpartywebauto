import Confetti from './Confetti.jsx'
import { WA } from '../data.js'

export default function FinalCTA() {
  return (
    <section className="pad">
      <div className="wrap">
        <div className="cta-final reveal">
          <Confetti count={16} />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <h2>¿Listo para la mejor fiesta? 🎉</h2>
            <p>Tu fecha te está esperando. Escribinos ahora y armamos juntos una celebración inolvidable.</p>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa">💬 Reservar por WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}
