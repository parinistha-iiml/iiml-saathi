import { Link } from 'react-router-dom'
import { PageHead } from '../components/Layout.jsx'
import RequestForm from '../components/RequestForm.jsx'
import { useStore } from '../store.jsx'

const PRACTICES = [
  ['Community hiring fair', 'Godrej Capital', 'In place', 'A career fair with the TWEET Foundation reportedly led to 50 trans hires. Godrej Capital also reports a five-fold rise in LGBTQIA+ onboarding in one Pride Month, after screening more than 500 profiles.'],
  ['Site hiring commitment', 'GCPL, Chengalpattu', 'In place', 'A commitment that at least 5% of the factory workforce will be from the LGBTQIA+ community (2024).'],
  ['Inclusive forms', 'Group', 'In place', '"Other" has been a gender option in policy documents since 2018.'],
  ['Chosen name from the offer letter onward', 'All companies', 'Proposed', 'Legal name used only where a law requires it, such as PF and tax.'],
  ['No certificate needed to apply', 'All companies', 'Proposed', 'In line with employer guidance after the 2026 Amendment.'],
  ['Annual hiring and retention report', 'All companies', 'Proposed', 'Aggregated counts only, shared with consent, published alongside the BRSR.'],
]
const CHECKLIST = [
  'Job ads say trans, genderqueer and GNC applicants are welcome',
  'The application form offers "other" and a chosen-name field',
  'Panel briefed on pronouns and on avoiding questions about transition or medical history',
  'No identity certificate asked for at application or interview',
  'Panel includes at least one trained ally',
  'Offer letter and day-one ID use the chosen name',
  'Onboarding buddy offered, from Qnity or a trained ally',
]

export default function Careers() {
  const { hiringChecklist, setHiringChecklist } = useStore()
  const done = CHECKLIST.filter((_, i) => hiringChecklist[i]).length
  const toggle = (i, v) => { const next = [...hiringChecklist]; next[i] = v; setHiringChecklist(next) }

  return (
    <>
      <PageHead crumb="Careers and hiring" title="Careers and inclusive hiring" lead="What applicants can expect, and a working checklist for hiring managers." />
      <section className="band">
        <div className="wrap">
          <h2>How Godrej hires inclusively</h2>
          <div className="scroll">
            <table className="stack">
              <thead><tr><th>Practice</th><th>Where</th><th>Status</th><th>Detail</th></tr></thead>
              <tbody>
                {PRACTICES.map(([p, w, s, d]) => (
                  <tr key={p}>
                    <td data-l="Practice">{p}</td><td data-l="Where">{w}</td>
                    <td data-l="Status"><span className={`pill${s === 'In place' ? ' ok' : ''}`}>{s}</span></td>
                    <td data-l="Detail">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="src">Company-reported. Sources: The Logical Indian, PR Newswire India, HR Katha, People Matters.</p>
        </div>
      </section>
      <section className="band alt">
        <div className="wrap cols">
          <div>
            <h2>Hiring manager checklist</h2>
            <p>Work through this before every hiring drive. Your progress is saved in this browser.</p>
            <div className="card">
              {CHECKLIST.map((t, i) => (
                <label key={t} className="chk" style={{ margin: '10px 0' }}>
                  <input type="checkbox" checked={!!hiringChecklist[i]} onChange={(e) => toggle(i, e.target.checked)} /> {t}
                </label>
              ))}
              <p style={{ marginTop: 14 }}><b>{done} of {CHECKLIST.length}</b> complete</p>
              <div className="bar"><i style={{ width: `${(done / CHECKLIST.length) * 100}%` }} /></div>
            </div>
          </div>
          <div>
            <div className="card" style={{ marginBottom: 20 }}>
              <h3>For applicants</h3>
              <p>You can apply with the name you use. You don't need to share a certificate, a medical history or your legal name until an offer requires it for statutory records.</p>
              <p>If anything in the process feels wrong, you can <Link to="/concern">raise a concern</Link>, even before you join.</p>
            </div>
            <RequestForm
              type="Hiring" title="Request an interview accommodation" submitLabel="Send" needsCompany={false}
              next="The talent team will contact you about accommodations."
              fields={[
                { name: 'role', label: 'Role', required: true },
                { name: 'need', label: 'Accommodation', type: 'select', options: ['Use my chosen name with the panel', 'Virtual interview', 'Panel briefed on pronouns', 'Other'] },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  )
}
