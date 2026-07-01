import { FEATURES } from '../data.js'

export default function Experience() {
  return (
    <section id="experiencia" className="pad">
      <div className="wrap">
        <div className="exp reveal">
          <div className="head">
            <span className="kicker" style={{ color: '#ffcb3d' }}>La experiencia Fashion Party</span>
            <h2>Todo incluido, cero preocupaciones</h2>
            <p>Llegás, festejás y disfrutás. Del resto nos ocupamos nosotros.</p>
          </div>
          <div className="exp-grid">
            {FEATURES.map((f, i) => (
              <div className="feat" key={i}>
                <div className="e">{f.e}</div>
                <b>{f.t}</b>
                <span>{f.d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
