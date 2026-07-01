const COLORS = ['#ff5a7e', '#ffcb3d', '#25d0c0', '#8a5cf6', '#3db2ff']

export default function Confetti({ count = 22 }) {
  const pieces = Array.from({ length: count }).map((_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 6,
    dur: 5 + Math.random() * 5,
    color: COLORS[i % COLORS.length],
    rot: Math.random() * 360,
    round: i % 2 === 0,
  }))
  return pieces.map((p, i) => (
    <span
      key={i}
      className="confetti"
      style={{
        left: p.left + '%',
        background: p.color,
        animationDuration: p.dur + 's',
        animationDelay: p.delay + 's',
        transform: `rotate(${p.rot}deg)`,
        borderRadius: p.round ? '50%' : '2px',
      }}
    />
  ))
}
