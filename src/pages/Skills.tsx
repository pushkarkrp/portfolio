import { skills } from '../data'

export default function Skills() {
  const entries = Object.entries(skills)
  return (
    <div className="page">
      <h1 className="h1"># Skills</h1>
      <pre className="json reveal">
        <span className="punc">{'{'}</span>
        {'\n'}
        {entries.map(([k, list], i) => (
          <span key={k}>
            {'  '}<span className="key">"{k}"</span><span className="punc">: [</span>
            {list.map((s, j) => (
              <span key={s}>
                <span className="str skill">"{s}"</span>
                {j < list.length - 1 && <span className="punc">, </span>}
              </span>
            ))}
            <span className="punc">]{i < entries.length - 1 ? ',' : ''}</span>
            {'\n'}
          </span>
        ))}
        <span className="punc">{'}'}</span>
      </pre>
    </div>
  )
}
