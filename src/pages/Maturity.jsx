import { PageHead } from '../components/Layout.jsx'
import { useStore } from '../store.jsx'

const AREAS = [
  ['Policy and legal compliance', 'Gender Transition Guidelines; Manifesto for Trans Inclusion; gender-neutral anti-harassment policy'],
  ['Hiring and onboarding', 'TWEET Foundation fair (Godrej Capital); Chengalpattu 5% commitment (GCPL)'],
  ['Safe reporting', 'Policy in place; no public data on use or outcomes'],
  ['Health and benefits', 'Affirmation cover since 2018, upgraded in 2024'],
  ['Housing and transport support', "A Room of One's Own (Godrej Properties); no commute support found"],
  ['Mentorship and leadership', 'Qnity (Godrej Capital); no group-wide programme found'],
]
const LEVELS = ['Aware', 'Policy', 'Practice', 'Measured', 'Leading']

export default function Maturity() {
  const { maturity, setMaturity, notify } = useStore()
  const scores = maturity && maturity.length === AREAS.length ? maturity : AREAS.map(() => 1)
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length
  const low = Math.min(...scores)
  const set = (i, v) => { const next = [...scores]; next[i] = v; setMaturity(next) }

  const copy = async () => {
    const text = `Godrej inclusion maturity card\n${AREAS.map(([a], i) => `${a}: ${scores[i]} (${LEVELS[scores[i] - 1]})`).join('\n')}\nOverall: ${avg.toFixed(1)}`
    try { await navigator.clipboard.writeText(text); notify('Summary copied') } catch { notify('Copy failed in this view') }
  }

  return (
    <>
      <PageHead crumb="Inclusion maturity card" title="Inclusion maturity card" lead="Rate Godrej across six areas, from Aware to Leading, using the public evidence shown for each." />
      <section className="band">
        <div className="wrap cols">
          <div>
            <h2>Rate each area</h2>
            {AREAS.map(([a, ev], i) => (
              <div key={a} className="mrow">
                <label htmlFor={`m${i}`} style={{ margin: 0 }}>{a}<small>Public evidence: {ev}</small></label>
                <select id={`m${i}`} value={scores[i]} onChange={(e) => set(i, Number(e.target.value))}>
                  {LEVELS.map((l, j) => <option key={l} value={j + 1}>{j + 1} · {l}</option>)}
                </select>
                <div className="bar"><i style={{ width: `${scores[i] * 20}%` }} /></div>
              </div>
            ))}
          </div>
          <aside className="card tint" style={{ position: 'sticky', top: 100 }}>
            <small className="src">Overall level</small>
            <div style={{ font: "600 52px/1 'Inter Tight',sans-serif", margin: '6px 0' }}>{avg.toFixed(1)}</div>
            <p><b>{LEVELS[Math.floor(avg + 1e-9) - 1]}</b></p>
            <p style={{ fontSize: 15 }}>Priority: {AREAS.filter((_, i) => scores[i] === low).map(([a]) => a).join(', ')}.</p>
            <div className="row">
              <button type="button" onClick={copy}>Copy summary</button>
              <button type="button" className="ghost" onClick={() => setMaturity(AREAS.map(() => 1))}>Reset</button>
            </div>
            <p className="src" style={{ marginTop: 16 }}>Levels: 1 Aware · 2 Policy · 3 Practice · 4 Measured · 5 Leading. This is a framework built for this project, not an industry standard. Godrej has not been rated here because no internal data is public. Ratings are for HR or the project team to complete during interviews.</p>
          </aside>
        </div>
      </section>
    </>
  )
}
