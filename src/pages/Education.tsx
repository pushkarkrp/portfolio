import { education } from '../data'

export default function Education() {
  return (
    <div className="page">
      <h1 className="h1"># Education</h1>
      <div className="edu-list">
        {education.map((e, i) => (
          <div className="card edu reveal" style={{ animationDelay: `${i * 0.08}s` }} key={e.school}>
            <div className="yaml"><span className="key">- school</span>: <span className="str">{e.school}</span></div>
            <div className="yaml indent"><span className="key">degree</span>: <span className="str">{e.degree}</span></div>
            <div className="yaml indent"><span className="key">period</span>: <span className="num">{e.period}</span></div>
            <div className="yaml indent"><span className="key">location</span>: <span className="str">{e.location}</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}
