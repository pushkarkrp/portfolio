import { useEffect, useRef, useState } from 'react'
import { FILES } from '../files'

export default function Palette({ onPick, onClose }: { onPick: (id: string) => void; onClose: () => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => input.current?.focus(), [])
  const matches = FILES.filter((f) => f.name.toLowerCase().includes(q.toLowerCase()) || f.id.includes(q.toLowerCase()))

  return (
    <div className="palette-scrim" onClick={onClose}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          value={q}
          placeholder="Search files by name"
          onChange={(e) => { setQ(e.target.value); setSel(0) }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, matches.length - 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
            if (e.key === 'Enter' && matches[sel]) onPick(matches[sel].id)
            if (e.key === 'Escape') onClose()
          }}
        />
        <ul>
          {matches.map((f, i) => (
            <li key={f.id} className={i === sel ? 'sel' : ''} onMouseEnter={() => setSel(i)} onClick={() => onPick(f.id)}>
              <span className="ficon" style={{ color: f.icon.color }}>{f.icon.label}</span> {f.name}
              <span className="muted small">{f.lang}</span>
            </li>
          ))}
          {!matches.length && <li className="muted">No matching files</li>}
        </ul>
      </div>
    </div>
  )
}
