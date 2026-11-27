import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FILES, fileById } from './files'
import { profile } from './data'
import Terminal from './components/Terminal'
import Palette from './components/Palette'
import {
  BranchIcon, ChevronIcon, CloseIcon, FilesIcon, MenuIcon, SearchIcon, TerminalIcon, UserIcon,
} from './components/Icons'

const idFromHash = () => {
  const id = window.location.hash.replace(/^#\/?/, '')
  return fileById(id) ? id : 'home'
}

function FileIcon({ id }: { id: string }) {
  const f = fileById(id)!
  return <span className="ficon" style={{ color: f.icon.color }}>{f.icon.label}</span>
}

export default function App() {
  const [active, setActive] = useState(idFromHash)
  const [tabs, setTabs] = useState<string[]>(() => Array.from(new Set(['home', idFromHash()])))
  const [sidebar, setSidebar] = useState(() => window.innerWidth > 900)
  const [terminal, setTerminal] = useState(false)
  const [palette, setPalette] = useState(false)
  const editorRef = useRef<HTMLDivElement>(null)
  const isMobile = () => window.innerWidth <= 900

  const open = useCallback((id: string) => {
    if (!fileById(id)) return
    setTabs((t) => (t.includes(id) ? t : [...t, id]))
    setActive(id)
    if (window.location.hash !== `#/${id}`) window.history.pushState(null, '', `#/${id}`)
    if (isMobile()) setSidebar(false)
    editorRef.current?.scrollTo({ top: 0 })
  }, [])

  const close = (id: string) => {
    setTabs((t) => {
      const next = t.filter((x) => x !== id)
      if (id === active) {
        const fallback = next[next.length - 1] ?? 'home'
        setActive(fallback)
        window.history.pushState(null, '', `#/${fallback}`)
        return next.length ? next : ['home']
      }
      return next.length ? next : ['home']
    })
  }

  useEffect(() => {
    const onPop = () => open(idFromHash())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey
      if (mod && e.key.toLowerCase() === 'p') { e.preventDefault(); setPalette((p) => !p) }
      else if (mod && e.key === '`') { e.preventDefault(); setTerminal((t) => !t) }
      else if (mod && e.key.toLowerCase() === 'b') { e.preventDefault(); setSidebar((s) => !s) }
      else if (e.key === 'Escape') setPalette(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const file = fileById(active)!
  const content = useMemo(() => file.render(open), [file, open])
  const lineCount = 400

  return (
    <div className="ide">
      <div className="titlebar">
        <div className="dots"><i /><i /><i /></div>
        <button className="titlebar-search" onClick={() => setPalette(true)}>
          <SearchIcon size={14} /> pushkar-pandey — portfolio
        </button>
        <span className="titlebar-spacer" />
      </div>

      <div className="workbench">
        <nav className="activitybar" aria-label="Activity bar">
          <button className={sidebar ? 'on' : ''} onClick={() => setSidebar((s) => !s)} title="Explorer (Ctrl+B)">
            <span className="only-desktop"><FilesIcon /></span>
            <span className="only-mobile"><MenuIcon /></span>
          </button>
          <button onClick={() => setPalette(true)} title="Go to file (Ctrl+P)"><SearchIcon /></button>
          <a href={profile.github} target="_blank" rel="noreferrer" title="GitHub"><BranchIcon /></a>
          <button className={terminal ? 'on' : ''} onClick={() => setTerminal((t) => !t)} title="Terminal (Ctrl+`)"><TerminalIcon /></button>
          <span className="grow" />
          <button onClick={() => open('about')} title="About"><UserIcon /></button>
        </nav>

        {sidebar && <div className="scrim" onClick={() => setSidebar(false)} />}
        <aside className={`sidebar ${sidebar ? 'open' : ''}`}>
          <div className="sidebar-title">Explorer</div>
          <div className="folder"><ChevronIcon /> PUSHKAR-PORTFOLIO</div>
          <ul className="tree">
            {FILES.map((f) => (
              <li key={f.id}>
                <button className={f.id === active ? 'active' : ''} onClick={() => open(f.id)}>
                  <FileIcon id={f.id} /> {f.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <main className="editor-area">
          <div className="tabs" role="tablist">
            {tabs.map((id) => {
              const f = fileById(id)!
              return (
                <div key={id} role="tab" aria-selected={id === active} className={`tab ${id === active ? 'active' : ''}`} onClick={() => open(id)}>
                  <FileIcon id={id} />
                  <span>{f.name}</span>
                  <button className="tab-close" aria-label={`Close ${f.name}`} onClick={(e) => { e.stopPropagation(); close(id) }}>
                    <CloseIcon />
                  </button>
                </div>
              )
            })}
          </div>
          <div className="breadcrumbs">
            pushkar-portfolio <span className="muted">›</span> <FileIcon id={active} /> {file.name}
          </div>
          <div className="editor" ref={editorRef}>
            <div className="editor-inner">
              <div className="gutter" aria-hidden>
                {Array.from({ length: lineCount }, (_, i) => <span key={i}>{i + 1}</span>)}
              </div>
              <div className="content" key={active}>{content}</div>
            </div>
          </div>
          {terminal && <Terminal open={open} onClose={() => setTerminal(false)} />}
        </main>
      </div>

      <footer className="statusbar">
        <span className="sb-item"><BranchIcon size={13} /> main</span>
        <span className="sb-item only-desktop">✓ 0 ⚠ 0</span>
        <span className="grow" />
        <span className="sb-item only-desktop">Open to opportunities</span>
        <span className="sb-item">{file.lang}</span>
        <span className="sb-item only-desktop">UTF-8</span>
      </footer>

      {palette && <Palette onPick={(id) => { open(id); setPalette(false) }} onClose={() => setPalette(false)} />}
    </div>
  )
}
