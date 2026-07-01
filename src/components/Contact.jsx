import { WA, IG } from '../data.js'

export default function Contact() {
  return (
    <section id="contacto" className="pad">
      <div className="wrap">
        <div className="contact">
          <div className="box reveal">
            <h2>Contactanos</h2>
            <p>Escribinos y armamos la fiesta perfecta para vos.</p>
            <div className="line">
              <span className="ci">💬</span>
              <a href={WA} target="_blank" rel="noreferrer">+598 98 656 914</a>
            </div>
            <div className="line">
              <span className="ci">📸</span>
              <a href={IG} target="_blank" rel="noreferrer">@fashionparty2025</a>
            </div>
            <div className="line">
              <span className="ci">📍</span>
              <span>Uruguay — consultá ubicación</span>
            </div>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Reservar ahora
            </a>
          </div>
          <div className="map reveal">
            <div>
              <div className="e">🎈</div>
              <b>Fashion Party</b>
              <span style={{ opacity: 0.9 }}>La diversión asegurada</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
