import { STEPS } from '../data.js'

export default function Steps() {
  return (
    <section id="pasos" className="pad">
      <div className="wrap">
        <div className="head reveal">
          <span className="kicker">Cómo reservar</span>
          <h2>Reservá en 3 pasos simples</h2>
          <p>Fácil, rápido y sin vueltas.</p>
        </div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <div className="step reveal" key={i} style={{ transitionDelay: i * 0.12 + 's' }}>
              <div className="n">{s.n}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
