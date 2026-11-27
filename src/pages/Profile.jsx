import { useState } from 'react'
import { Link } from 'react-router-dom'
import CompanySelect from '../components/CompanySelect.jsx'
import { PageHead } from '../components/Layout.jsx'
import { useStore } from '../store.jsx'

const SYSTEMS = [['email', 'Email', true], ['id', 'ID card', true], ['dir', 'Directory', false], ['cards', 'Business cards', false]]

export default function Profile() {
  const { profile, setProfile, addRequest, notify } = useStore()
  const [name, setName] = useState(profile.name)
  const [pronouns, setPronouns] = useState(profile.pronouns)
  const [systems, setSystems] = useState(Object.fromEntries(SYSTEMS.map(([k, , d]) => [k, d])))
  const [done, setDone] = useState(null)

  const save = (e) => { e.preventDefault(); setProfile({ name: name.trim(), pronouns }); notify('Profile saved') }
  const requestUpdate = () => {
    if (!name.trim()) { notify('Add the name to use at work first'); return }
    if (!profile.company) { notify('Choose your company first'); return }
    setProfile({ name: name.trim(), pronouns })
    const list = SYSTEMS.filter(([k]) => systems[k]).map(([, l]) => l).join(', ')
    const r = addRequest('Profile', { Name: name.trim(), Pronouns: pronouns || 'Not set', Systems: list || 'None' }, { company: profile.company })
    setDone({ ref: r.ref, list })
  }

  return (
    <>
      <PageHead crumb="Name and profile" title="Name and profile" lead="Set your company, chosen name and pronouns, and ask HR to update your records." />
      <section className="band">
        <div className="wrap cols">
          <form className="card" onSubmit={save}>
            <h3>Your profile</h3>
            <CompanySelect id="co-profile" />
            <label htmlFor="p-name">Name to use at work</label>
            <input id="p-name" autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="p-pro">Pronouns</label>
            <select id="p-pro" value={pronouns} onChange={(e) => setPronouns(e.target.value)}>
              <option value="">Select</option><option>she/her</option><option>he/him</option><option>they/them</option><option>Use my name only</option>
            </select>
            <div className="row"><button type="submit">Save profile</button></div>
            <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '22px 0' }} />
            <h4>Update company systems</h4>
            <p className="src">This sends a request to HR to update the systems you tick.</p>
            {SYSTEMS.map(([k, l]) => (
              <label key={k} className="chk"><input type="checkbox" checked={systems[k]} onChange={(e) => setSystems((s) => ({ ...s, [k]: e.target.checked }))} /> {l}</label>
            ))}
            <div className="row"><button type="button" className="ghost" onClick={requestUpdate}>Request system update</button></div>
            {done && (
              <div className="done on">
                <h4>Update requested</h4>
                <p>Reference <span className="ref">{done.ref}</span>. HR will update {done.list || 'your records'} within 5 working days.</p>
                <Link className="btn ghost" to="/requests">Track my requests</Link>
              </div>
            )}
          </form>
          <div>
            <h2>Your name, your pronouns</h2>
            <p>Godrej's DEI head wrote in 2024 that official communication uses chosen names and pronouns, whatever the official documents say.</p>
            <h3>Two separate things</h3>
            <div className="g2">
              <div className="card"><h4>Workplace practice</h4><p>Display name, email, ID card, pronouns and washrooms. Godrej sets this, and Saathi applies your choice. No source found says an employer is penalised for respecting it.</p></div>
              <div className="card"><h4>Legal records</h4><p>PF, tax and other statutory records follow government identity documents. The 2026 Amendment changed how those certificates are issued.</p></div>
            </div>
            <p style={{ marginTop: 16 }}>Your legal name is kept only in payroll and statutory systems, and is seen by the fewest people possible. The 2019 Act limits how much personal data employers collect about trans employees.</p>
            <p className="src">Sources: Span magazine (2024); Transgender Persons (Protection of Rights) Act, 2019; ELP Law (April 2026).</p>
          </div>
        </div>
      </section>
    </>
  )
}
