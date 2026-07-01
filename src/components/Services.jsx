import { SERVICES } from '../data.js'

export default function Services() {
  return (
    <section id="servicios" className="pad">
      <div className="wrap">
        <div className="head reveal">
          <span className="kicker">Nuestros servicios</span>
          <h2>Todo lo que tu celebración necesita</h2>
          <p>Vos ponés las ganas de festejar, nosotros ponemos todo lo demás.</p>
        </div>
        <div className="cards">
          {SERVICES.map((s, i) => (
            <div className="card reveal" key={i} style={{ transitionDelay: i * 0.1 + 's' }}>
              <div className={'ico ' + s.cls}>{s.ic}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <ul>{s.li.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
