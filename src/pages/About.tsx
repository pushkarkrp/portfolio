import { about, quickFacts } from '../data'

export default function About() {
  return (
    <div className="page">
      <h1 className="h1"># About me</h1>
      <div className="about-grid">
        <div>
          {about.map((p, i) => (
            <p className="prose reveal" style={{ animationDelay: `${i * 0.08}s` }} key={i}>{p}</p>
          ))}
        </div>
        <aside className="card facts reveal">
          <p className="comment">/* quick facts */</p>
          {quickFacts.map((f) => (
            <div className="fact" key={f.k}>
              <span className="var">{f.k}</span>
              <span className="muted">:</span>
              <span className="str">{f.v}</span>
            </div>
          ))}
        </aside>
      </div>
    </div>
  )
}
