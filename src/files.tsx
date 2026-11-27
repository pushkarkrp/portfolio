import type { ReactNode } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import Highlights from './pages/Highlights'
import Skills from './pages/Skills'
import Education from './pages/Education'
import Contact from './pages/Contact'

export type FileDef = {
  id: string
  name: string
  lang: string
  icon: { label: string; color: string }
  render: (open: (id: string) => void) => ReactNode
}

export const FILES: FileDef[] = [
  { id: 'home', name: 'README.md', lang: 'Markdown', icon: { label: 'M↓', color: '#519aba' }, render: (o) => <Home open={o} /> },
  { id: 'about', name: 'about.md', lang: 'Markdown', icon: { label: 'M↓', color: '#519aba' }, render: () => <About /> },
  { id: 'experience', name: 'Experience.java', lang: 'Java', icon: { label: 'J', color: '#e76f00' }, render: () => <Experience /> },
  { id: 'highlights', name: 'highlights.md', lang: 'Markdown', icon: { label: 'M↓', color: '#519aba' }, render: () => <Highlights /> },
  { id: 'skills', name: 'skills.json', lang: 'JSON', icon: { label: '{}', color: '#cbcb41' }, render: () => <Skills /> },
  { id: 'education', name: 'education.yml', lang: 'YAML', icon: { label: 'Y', color: '#a074c4' }, render: () => <Education /> },
  { id: 'contact', name: 'contact.sh', lang: 'Shell Script', icon: { label: '$', color: '#89e051' }, render: () => <Contact /> },
]

export const fileById = (id: string) => FILES.find((f) => f.id === id)
