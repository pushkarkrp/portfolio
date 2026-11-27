import { profile } from '../data'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons'

const links = [
  { label: 'LinkedIn', handle: 'in/pushkarkrp', href: profile.linkedin, Icon: LinkedInIcon },
  { label: 'GitHub', handle: '@pushkarkrp', href: profile.github, Icon: GitHubIcon },
  { label: 'Email', handle: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
]

export default function Contact() {
  return (
    <div className="page">
      <h1 className="h1"><span className="comment">#!/bin/bash</span></h1>
      <p className="prose">
        <span className="kw">echo</span> <span className="str">"I'm always open to talking about distributed systems, AI tooling, or new opportunities."</span>
      </p>
      <div className="contact-list">
        {links.map(({ label, handle, href, Icon }, i) => (
          <a className="card contact reveal" style={{ animationDelay: `${i * 0.08}s` }} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" key={label}>
            <Icon size={26} />
            <div>
              <div className="contact-label">{label}</div>
              <div className="muted small">{handle}</div>
            </div>
            <span className="arrow">→</span>
          </a>
        ))}
      </div>
      <p className="muted small">Based in {profile.location}.</p>
    </div>
  )
}
