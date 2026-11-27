import { useEffect, useState } from 'react'
import { profile, stats } from '../data'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons'

function useTyping(words: string[], speed = 70, pause = 1400) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    if (!deleting && text === word) {
      const t = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(t)
    }
    if (deleting && text === '') {
      setDeleting(false)
      setI((n) => n + 1)
      return
    }
    const t = setTimeout(
      () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
      deleting ? speed / 2 : speed,
    )
    return () => clearTimeout(t)
  }, [text, deleting, i, words, speed, pause])
  return text
}

export default function Home({ open }: { open: (id: string) => void }) {
  const typed = useTyping(profile.roles)
  return (
    <div className="home">
      <div className="home-hero">
        <div className="avatar" aria-hidden>
          <span>PP</span>
        </div>
        <div className="home-text">
          <p className="comment">// hello, world</p>
          <h1 className="hero-name">{profile.name}</h1>
          <h2 className="hero-title">
            {profile.title} <span className="muted">@</span> <span className="accent-2">{profile.company}</span>
          </h2>
          <p className="hero-typed">
            <span className="kw">const</span> <span className="var">focus</span> = <span className="str">"{typed}</span>
            <span className="caret" />
            <span className="str">"</span>;
          </p>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
          </div>
          <div className="cta-row">
            <button className="btn primary" onClick={() => open('experience')}>View experience</button>
            <button className="btn" onClick={() => open('contact')}>Get in touch</button>
          </div>
        </div>
      </div>
      <div className="stats">
        {stats.map((s, i) => (
          <div className="stat reveal" style={{ animationDelay: `${0.15 + i * 0.08}s` }} key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <p className="hint">
        Tip: press <kbd>Ctrl</kbd> <kbd>P</kbd> to jump to a file, or <kbd>Ctrl</kbd> <kbd>`</kbd> to open the terminal.
      </p>
    </div>
  )
}
