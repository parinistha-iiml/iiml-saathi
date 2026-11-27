import { COMPANIES, useStore } from '../store.jsx'

export default function CompanySelect({ id = 'company', label = 'Your Godrej company' }) {
  const { profile, setProfile, notify } = useStore()
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={profile.company}
        onChange={(e) => { setProfile({ company: e.target.value }); notify(`Company set to ${COMPANIES[e.target.value]}`) }}
      >
        <option value="" disabled>Select company</option>
        {Object.entries(COMPANIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
    </>
  )
}
