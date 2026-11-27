import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import RouteMap from '../components/RouteMap.jsx'
import { COMPANIES, useStore } from '../store.jsx'

const BY_COMPANY = {
  gpl: [["A Room of One's Own", 'Single-occupancy accommodation', '/housing']],
  gcpl: [['Gender-neutral washrooms', 'Two at Godrej One, Mumbai', '/benefits'], ['Chengalpattu hiring commitment', 'At least 5% LGBTQIA+ workforce', '/careers']],
  gcap: [['Qnity', 'LGBTQIA+ employee resource group', '/mentorship'], ['All-gender restrooms', 'Across offices', '/benefits'], ['Housing loan for same-sex partners', 'Through Godrej Capital', '/housing']],
  gil: [],
}
const GROUP_WIDE = [
  ['Gender affirmation cover', 'Hormone therapy and surgery', '/benefits'],
  ['Chosen name and pronouns', 'In official communication', '/profile'],
  ['Gender-neutral anti-harassment policy', 'Covers all genders', '/concern'],
]
const SERVICES = [
  ['housing', '/housing', 'Housing', 'Employer-assisted, single-occupancy accommodation and help with rentals.'],
  ['transport', '/transport', 'Transport', 'Shift cabs, allowances and a way to flag an unsafe trip.'],
  ['concern', '/concern', 'Raise a concern', 'Report bias or harassment, anonymously if you prefer.'],
  ['careers', '/careers', 'Careers and hiring', 'How Godrej hires inclusively, for applicants and hiring managers.'],
  ['mentorship', '/mentorship', 'Mentorship', 'A mentor or ally from across the group, and a path to leadership.'],
  ['benefits', '/benefits', 'Health and benefits', 'Gender-affirming care cover, and help using it.'],
  ['profile', '/profile', 'Name and profile', 'Your chosen name and pronouns on email, ID and systems.'],
  ['policy', '/policy', 'Policy and law', 'Godrej commitments and the 2026 Amendment, in plain language.'],
]
const KPIS = [
  ['Gender affirmation cover', '2018', 'Hormone therapy and surgery costs are covered.'],
  ['Trans housing programme', '2023', "A Room of One's Own, at Godrej Properties."],
  ['Hiring commitment, Chengalpattu', '5%', 'Minimum LGBTQIA+ share of the factory workforce.'],
  ['Trans hires via the TWEET fair', '50', 'Reported for Godrej Capital.'],
]

export default function Home() {
  const { profile } = useStore()
  const c = profile.company
  const rows = c ? [...BY_COMPANY[c].map((r) => [...r, COMPANIES[c]]), ...GROUP_WIDE.map((r) => [...r, 'All group companies'])] : []

  return (
    <>
      <section className="band">
        <div className="wrap hero">
          <div>
            <span className="pill">Employee welfare platform · concept</span>
            <h1 style={{ marginTop: 12 }}>Support for trans, genderqueer and gender non-conforming colleagues across every Godrej company</h1>
            <p className="lead">Housing, safe commutes, a confidential way to raise concerns, inclusive hiring and mentorship, all in one place. Requests are tracked from submission to closure.</p>
            <div className="row">
              <Link className="btn" to="/profile">Set up your profile</Link>
              <Link className="btn ghost" to="/policy">What the 2026 law means for you</Link>
            </div>
          </div>
          <RouteMap />
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <h2>Services</h2>
          <div className="g4">
            {SERVICES.map(([icon, to, title, text]) => (
              <Link key={to} className="card svc" to={to}><Icon name={icon} /><h3>{title}</h3><p>{text}</p></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap cols">
          <div>
            <h2>Available to you today</h2>
            {!c ? (
              <p>Choose your company to see which programmes you can use now. <Link to="/profile">Set your company</Link></p>
            ) : (
              <div className="scroll">
                <table className="stack">
                  <thead><tr><th>Programme</th><th>What it is</th><th>Offered by</th></tr></thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r[0]}><td data-l="Programme"><Link to={r[2]}>{r[0]}</Link></td><td data-l="What it is">{r[1]}</td><td data-l="Offered by">{r[3]}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <aside className="card tint">
            <h3>Policy update</h3>
            <p>The Transgender Persons (Protection of Rights) Amendment Act, 2026 came into force on 25 May 2026. It changes how the government issues identity certificates. Its validity is being challenged in the Supreme Court.</p>
            <p><b>Your Godrej benefits and workplace name do not depend on a certificate.</b></p>
            <Link className="btn ghost" to="/policy">Read the summary</Link>
          </aside>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <h2>Godrej's commitments so far</h2>
          <div className="g4">
            {KPIS.map(([label, value, note]) => (
              <div key={label} className="card kpi"><small>{label}</small><b>{value}</b><p className="src">{note}</p></div>
            ))}
          </div>
          <p className="src" style={{ marginTop: 14 }}>
            All figures are company-reported. Sources: Godrej DEI Lab, godrejcp.com, SHRM India, PR Newswire, The Logical Indian. See <Link to="/about">About and sources</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
