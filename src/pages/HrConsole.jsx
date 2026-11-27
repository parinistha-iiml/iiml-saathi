import { useState } from 'react'
import { PageHead } from '../components/Layout.jsx'
import { COMPANIES, STATUSES, fmtDate, useStore } from '../store.jsx'
import { TYPES } from './Requests.jsx'

const SAMPLES = [
  ['Housing', { 'Employment type': 'Full-time', City: 'Bengaluru', 'Move-in date': '2026-12-15' }, 'gpl'],
  ['Transport', { Site: 'GCPL factory, Chengalpattu', Shift: 'Late evening or night', Support: 'Shift cab' }, 'gcpl'],
  ['Concern', { Type: 'Misgendering or deadnaming', Description: 'Sample entry for demonstration.' }, 'gcap', true],
  ['Mentorship', { Function: 'Finance', Scope: 'Any Godrej group company', Preference: 'Trained ally' }, 'gil'],
]

function NoteInput({ onAdd }) {
  const [v, setV] = useState('')
  return (
    <input value={v} placeholder="Add note, press Enter" aria-label="Note" onChange={(e) => setV(e.target.value)}
      onKeyDown={(e) => { if (e.key === 'Enter' && v.trim()) { e.preventDefault(); onAdd(v.trim()); setV('') } }} />
  )
}

export default function HrConsole() {
  const { requests, updateRequest, addRequest, clearSamples, notify } = useStore()
  const [type, setType] = useState('')
  const [status, setStatus] = useState('')
  const list = requests.filter((r) => (!type || r.type === type) && (!status || r.status === status))

  const kpis = [
    ['Total requests', requests.length],
    ['Open', requests.filter((r) => r.status !== 'Closed').length],
    ['Concerns raised', requests.filter((r) => r.type === 'Concern').length],
    ['Actioned or closed', requests.filter((r) => r.status === 'Action taken' || r.status === 'Closed').length],
  ]

  const loadSamples = () => {
    SAMPLES.forEach(([t, f, c, anon]) => addRequest(t, f, { company: c, sample: true, anon: !!anon }))
    notify('Sample requests loaded')
  }
  const copyCsv = async () => {
    const q = (v) => `"${String(v).replace(/"/g, '""')}"`
    const csv = ['Reference,Type,Company,Status,Submitted,Details',
      ...requests.map((r) => [r.ref, r.type, COMPANIES[r.company] || '', r.status, r.created,
        Object.entries(r.fields).map(([k, v]) => `${k}: ${v}`).join('; ')].map(q).join(','))].join('\n')
    try { await navigator.clipboard.writeText(csv); notify('CSV copied') } catch { notify('Copy failed in this view') }
  }

  return (
    <>
      <PageHead crumb="HR console" title="HR console" lead="Review requests from all services, update their status and send notes back to the employee." />
      <section className="band">
        <div className="wrap">
          <div className="g4">{kpis.map(([l, v]) => <div key={l} className="card kpi"><small>{l}</small><b>{v}</b></div>)}</div>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'end' }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <label className="hint" style={{ margin: 0 }}>Type
                <select style={{ marginTop: 4 }} value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="">All</option>{TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label className="hint" style={{ margin: 0 }}>Status
                <select style={{ marginTop: 4 }} value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="">All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="ghost" type="button" onClick={loadSamples}>Load sample requests</button>
              <button className="ghost" type="button" onClick={() => { clearSamples(); notify('Samples removed') }}>Remove samples</button>
              <button type="button" onClick={copyCsv}>Copy as CSV</button>
            </div>
          </div>
          <div style={{ marginTop: 18 }}>
            {!list.length ? (
              <div className="empty">No requests match. Submit one from a service page, or load sample requests to try the console.</div>
            ) : (
              <div className="scroll">
                <table className="stack">
                  <thead><tr><th>Reference</th><th>Type</th><th>Company</th><th>Details</th><th>Status</th><th>Note to employee</th></tr></thead>
                  <tbody>
                    {list.map((r) => (
                      <tr key={r.ref}>
                        <td data-l="Reference" className="ref">{r.ref}{r.sample && <><br /><span className="pill p">sample</span></>}<br /><small>{fmtDate(r.created)}</small></td>
                        <td data-l="Type">{r.type}{r.anon && <><br /><span className="pill">anonymous</span></>}</td>
                        <td data-l="Company">{COMPANIES[r.company] || 'Applicant'}</td>
                        <td data-l="Details">{Object.entries(r.fields).map(([k, v]) => <div key={k}><b>{k}:</b> {v}</div>)}</td>
                        <td data-l="Status">
                          <select aria-label="Status" value={r.status} onChange={(e) => { updateRequest(r.ref, { status: e.target.value }); notify(`${r.ref} → ${e.target.value}`) }}>
                            {STATUSES.map((s) => <option key={s}>{s}</option>)}
                          </select>
                        </td>
                        <td data-l="Note">
                          <NoteInput onAdd={(n) => { updateRequest(r.ref, { notes: [...r.notes, n] }); notify('Note added') }} />
                          {r.notes.map((n, i) => <small key={i} style={{ display: 'block' }}>{n}</small>)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <p className="src" style={{ marginTop: 14 }}>The console shows requests saved in this browser. In a live deployment it would connect to HRMS. Names on anonymous concerns are never stored.</p>
        </div>
      </section>
    </>
  )
}
