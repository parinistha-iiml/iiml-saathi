import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store.jsx'
import CompanySelect from './CompanySelect.jsx'

/*
  fields: [{ name, label, type: 'text'|'date'|'select'|'textarea'|'checkbox', options, required, placeholder, hint, defaultChecked }]
*/
export default function RequestForm({ type, title, fields, next, submitLabel = 'Submit', needsCompany = true, allowAnon = false, children }) {
  const { profile, addRequest, notify } = useStore()
  const blank = () => Object.fromEntries(fields.map((f) => [f.name, f.type === 'checkbox' ? !!f.defaultChecked : f.type === 'select' ? f.options[0] : '']))
  const [values, setValues] = useState(blank)
  const [anon, setAnon] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)

  const set = (name, v) => setValues((s) => ({ ...s, [name]: v }))

  const submit = (e) => {
    e.preventDefault()
    setError('')
    const missing = fields.filter((f) => f.required && (f.type === 'checkbox' ? !values[f.name] : !String(values[f.name]).trim()))
    if (missing.length) { setError(`Please complete: ${missing.map((f) => f.label).join(', ')}.`); return }
    if (needsCompany && !profile.company) { setError('Please choose your Godrej company at the top of the form.'); return }
    const out = {}
    fields.forEach((f) => {
      const v = values[f.name]
      if (f.type === 'checkbox') { if (v) out[f.label] = 'Yes' } else if (String(v).trim()) out[f.label] = String(v)
    })
    const r = addRequest(type, out, { anon, company: needsCompany ? profile.company : '' })
    setDone(r)
    setValues(blank())
    setAnon(false)
    notify(`Saved: ${r.ref}`)
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h3>{title}</h3>
      {needsCompany && <CompanySelect id={`co-${type}`} />}
      {children}
      {fields.map((f) => {
        const id = `${type}-${f.name}`
        if (f.type === 'checkbox') {
          return (
            <label key={f.name} className="chk" htmlFor={id}>
              <input id={id} type="checkbox" checked={values[f.name]} onChange={(e) => set(f.name, e.target.checked)} /> {f.label}
            </label>
          )
        }
        return (
          <div key={f.name}>
            <label htmlFor={id}>{f.label}{f.hint && <span className="hint"> {f.hint}</span>}</label>
            {f.type === 'select' ? (
              <select id={id} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)}>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea id={id} value={values[f.name]} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
            ) : (
              <input id={id} type={f.type || 'text'} value={values[f.name]} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
            )}
          </div>
        )
      })}
      {allowAnon && (
        <label className="chk" htmlFor={`${type}-anon`}>
          <input id={`${type}-anon`} type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} /> Submit anonymously. Your name will not be attached.
        </label>
      )}
      <button type="submit" style={{ marginTop: 16 }}>{submitLabel}</button>
      <div className="err" role="alert">{error}</div>
      {done && (
        <div className="done on">
          <h4>Request received</h4>
          <p>Your reference number is <span className="ref">{done.ref}</span>. {next}</p>
          <Link className="btn ghost" to="/requests">Track my requests</Link>
        </div>
      )}
    </form>
  )
}
