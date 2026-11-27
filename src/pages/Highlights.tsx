import { highlights } from '../data'

export default function Highlights() {
  return (
    <div className="page">
      <h1 className="h1"># Selected highlights</h1>
      <p className="muted lead">Work I'm proud of, by the numbers.</p>
      <div className="hl-grid">
        {highlights.map((h, i) => (
          <article className="card hl reveal" style={{ animationDelay: `${i * 0.06}s` }} key={h.title}>
            <div className="hl-metric">{h.metric}</div>
            <h2 className="hl-title">{h.title}</h2>
            <p className="hl-org">{h.org}</p>
            <p className="hl-blurb">{h.blurb}</p>
            <div className="chips">
              {h.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
