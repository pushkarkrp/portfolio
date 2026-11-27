import { experience } from '../data'

export default function Experience() {
  return (
    <div className="page">
      <h1 className="h1">
        <span className="kw">public class</span> <span className="type">Experience</span> {'{'}
      </h1>
      <div className="timeline">
        {experience.map((job, i) => (
          <article className="tl-item reveal" style={{ animationDelay: `${i * 0.08}s` }} key={job.company}>
            <span className="tl-dot" />
            <div className="card">
              <header className="job-head">
                <h2 className="job-company">{job.company}</h2>
                <span className="muted small">{job.location}{job.tag ? ` · ${job.tag}` : ''}</span>
              </header>
              {job.roles.map((r) => (
                <div className="role" key={r.title}>
                  <div className="role-head">
                    <span className="role-title">{r.title}</span>
                    <span className="role-period">{r.period}</span>
                  </div>
                  <ul className="bullets">
                    {r.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              ))}
              <div className="chips">
                {job.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="h1 close">{'}'}</p>
    </div>
  )
}
