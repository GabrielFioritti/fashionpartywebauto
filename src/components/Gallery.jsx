import { TILES, IG } from '../data.js'

export default function Gallery() {
  return (
    <section id="galeria" className="pad" style={{ background: 'linear-gradient(180deg,#fff7f0,#fff0f6)' }}>
      <div className="wrap">
        <div className="head reveal">
          <span className="kicker">Galería</span>
          <h2>Un vistazo a la diversión</h2>
          <p>Cada fiesta es única. Así se vive Fashion Party.</p>
        </div>
        <div className="gallery reveal">
          {TILES.map((t, i) => (
            <div className={'tile ' + t.c + (t.big ? ' big' : '')} key={i}>
              {t.e}
              <span className="lbl">{t.l}</span>
            </div>
          ))}
        </div>
        <p className="gallery-note">
          📸 Mirá todas las fiestas reales en{' '}
          <a href={IG} target="_blank" rel="noreferrer" style={{ color: 'var(--coral)', fontWeight: 800 }}>@fashionparty2025</a>
        </p>
      </div>
    </section>
  )
}
