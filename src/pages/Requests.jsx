import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHead } from '../components/Layout.jsx'
import { fmtDate, useStore } from '../store.jsx'

export const TYPES = ['Housing', 'Transport', 'Concern', 'Mentorship', 'Benefits', 'Profile', 'Hiring']
const STATUS_CLASS = { Submitted: '', 'In review': 'w', 'Action taken': 'ok', Closed: 'p' }

export default function Requests() {
  const { requests, removeRequest, notify } = useStore()
  const [filter, setFilter] = useState('')
  const list = requests.filter((r) => !filter || r.type === filter)

  return (
    <>
      <PageHead crumb="My requests" title="My requests" lead="Track every request you have made, from submission to closure." />
      <section className="band">
        <div className="wrap">
          <div className="row" style={{ marginTop: 0, justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0 }}>Your requests</h2>
            <label className="hint" style={{ margin: 0 }}>Filter{' '}
              <select style={{ width: 'auto', marginLeft: 6 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="">All types</option>{TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </div>
          <div style={{ marginTop: 18 }}>
            {!list.length ? (
              <div className="empty">No requests yet. Start from any service page, such as <Link to="/housing">Housing</Link> or <Link to="/concern">Raise a concern</Link>.</div>
            ) : (
              <div className="scroll">
                <table className="stack">
                  <thead><tr><th>Reference</th><th>Type</th><th>Summary</th><th>Submitted</th><th>Status</th><th></th></tr></thead>
                  <tbody>
                    {list.map((r) => (
                      <tr key={r.ref}>
                        <td data-l="Reference" className="ref">{r.ref}{r.sample && <> <span className="pill p">sample</span></>}</td>
                        <td data-l="Type">{r.type}{r.anon && <> <span className="pill">anonymous</span></>}</td>
                        <td data-l="Summary">
                          {Object.entries(r.fields).slice(0, 2).map(([k, v]) => `${k}: ${v}`).join(' · ')}
                          {r.notes.map((n, i) => <small key={i} style={{ display: 'block' }}>HR: {n}</small>)}
                        </td>
                        <td data-l="Submitted">{fmtDate(r.created)}</td>
                        <td data-l="Status"><span className={`pill ${STATUS_CLASS[r.status] || ''}`}>{r.status}</span></td>
                        <td data-l="">{r.status === 'Submitted' && <button className="ghost" onClick={() => { removeRequest(r.ref); notify('Request withdrawn') }}>Withdraw</button>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
