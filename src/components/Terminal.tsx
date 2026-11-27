import { useEffect, useRef, useState, type ReactNode } from 'react'
import { FILES } from '../files'
import { profile, skills } from '../data'
import { CloseIcon } from './Icons'

type Line = { kind: 'in' | 'out'; text: ReactNode }

const PROMPT = 'pushkar@portfolio:~$'

export default function Terminal({ open, onClose }: { open: (id: string) => void; onClose: () => void }) {
  const [lines, setLines] = useState<Line[]>([
    { kind: 'out', text: "Welcome! Type 'help' to see what you can do." },
  ])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [hIdx, setHIdx] = useState(-1)
  const input = useRef<HTMLInputElement>(null)
  const body = useRef<HTMLDivElement>(null)

  useEffect(() => input.current?.focus(), [])
  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight }) }, [lines])

  const run = (raw: string) => {
    const cmd = raw.trim()
    const [name, ...args] = cmd.split(/\s+/)
    const out: ReactNode[] = []
    switch (name) {
      case '': break
      case 'help':
        out.push('help           show this list', 'whoami         who is Pushkar?', 'ls             list files', 'open <file>    open a file in the editor', 'skills         print top skills', 'github | linkedin | email', 'clear          clear the terminal')
        break
      case 'whoami':
        out.push(`${profile.name}, ${profile.title} @ ${profile.company} (${profile.location})`)
        break
      case 'ls':
        out.push(FILES.map((f) => f.name).join('   '))
        break
      case 'open':
      case 'cat':
      case 'code': {
        const target = (args[0] ?? '').toLowerCase()
        const f = FILES.find((x) => x.name.toLowerCase() === target || x.id === target || x.name.toLowerCase().startsWith(target))
        if (f && target) { open(f.id); out.push(`opened ${f.name}`) } else out.push(`no such file: ${args[0] ?? ''}. Try 'ls'.`)
        break
      }
      case 'skills':
        out.push([...skills.languages, ...skills.frameworks, 'Kafka', 'AWS', 'Kubernetes', 'LLMs/MCP'].join(' · '))
        break
      case 'github': window.open(profile.github, '_blank'); out.push('opening GitHub…'); break
      case 'linkedin': window.open(profile.linkedin, '_blank'); out.push('opening LinkedIn…'); break
      case 'email': window.location.href = `mailto:${profile.email}`; out.push(profile.email); break
      case 'sudo': out.push('nice try 🙂'); break
      case 'clear': setLines([]); return
      default: out.push(`command not found: ${name}. Type 'help'.`)
    }
    setLines((l) => [...l, { kind: 'in', text: cmd }, ...out.map((t) => ({ kind: 'out' as const, text: t }))])
  }

  return (
    <section className="terminal" onClick={() => input.current?.focus()}>
      <div className="terminal-head">
        <span className="terminal-tab">TERMINAL</span>
        <span className="muted small">bash</span>
        <span className="grow" />
        <button aria-label="Close terminal" onClick={onClose}><CloseIcon /></button>
      </div>
      <div className="terminal-body" ref={body}>
        {lines.map((l, i) => (
          <div key={i} className={l.kind === 'in' ? 'tin' : 'tout'}>
            {l.kind === 'in' && <span className="prompt">{PROMPT} </span>}
            {l.text}
          </div>
        ))}
        <div className="tin">
          <span className="prompt">{PROMPT} </span>
          <input
            ref={input}
            value={value}
            spellCheck={false}
            autoCapitalize="off"
            aria-label="Terminal input"
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') { run(value); if (value.trim()) setHistory((h) => [value, ...h]); setValue(''); setHIdx(-1) }
              if (e.key === 'ArrowUp' && history.length) { e.preventDefault(); const n = Math.min(hIdx + 1, history.length - 1); setHIdx(n); setValue(history[n]) }
              if (e.key === 'ArrowDown') { e.preventDefault(); const n = hIdx - 1; setHIdx(n); setValue(n >= 0 ? history[n] : '') }
            }}
          />
        </div>
      </div>
    </section>
  )
}
