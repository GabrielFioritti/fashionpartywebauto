import { useState } from 'react'
import { FAQS } from '../data.js'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="pad">
      <div className="wrap">
        <div className="head reveal">
          <span className="kicker">Preguntas frecuentes</span>
          <h2>Resolvemos tus dudas</h2>
        </div>
        <div className="faq">
          {FAQS.map((f, i) => (
            <div className={'qa reveal' + (open === i ? ' open' : '')} key={i}>
              <button onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}
                <span className="chev">+</span>
              </button>
              <div className="a">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
