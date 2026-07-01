import { QUOTES } from '../data.js'

export default function Testimonials() {
  return (
    <section className="pad" style={{ background: 'linear-gradient(180deg,#fff0f6,#fff7f0)' }}>
      <div className="wrap">
        <div className="head reveal">
          <span className="kicker">Familias felices</span>
          <h2>Lo que dicen quienes ya festejaron</h2>
          <p>Cientos de fiestas, cientos de sonrisas.</p>
        </div>
        <div className="quotes">
          {QUOTES.map((q, i) => (
            <div className="quote reveal" key={i} style={{ transitionDelay: i * 0.1 + 's' }}>
              <div className="stars">★★★★★</div>
              <p>“{q.s}”</p>
              <div className="who">
                <div className="av" style={{ background: q.av }}>{q.n[0]}</div>
                <div>
                  <b>{q.n}</b>
                  <span>{q.r}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
