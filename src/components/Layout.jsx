import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { COMPANIES, useStore } from '../store.jsx'

const NAV = [
  ['/', 'Home'], ['/housing', 'Housing'], ['/transport', 'Transport'], ['/concern', 'Raise a concern'],
  ['/careers', 'Careers'], ['/mentorship', 'Mentorship'], ['/benefits', 'Benefits'], ['/policy', 'Policy & law'],
  ['/requests', 'My requests'], ['/hr', 'For HR'],
]

export default function Layout() {
  const { profile, toast } = useStore()
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <header className="top">
        <div className="wrap">
          <Link className="brand" to="/">
            <span className="mark" aria-hidden="true" />
            <span><b>Saathi</b><br />Inclusion services · Godrej Industries Group</span>
          </Link>
          <Link className="co" to="/profile" title="Your company and profile">
            {profile.company ? COMPANIES[profile.company] : 'Choose your company'}
          </Link>
          <nav className="menu" aria-label="Main">
            {NAV.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="band">
        <div className="wrap">
          <div className="g4">
            <div><b style={{ color: 'var(--ink)' }}>Services</b><Link to="/housing">Housing</Link><Link to="/transport">Transport</Link><Link to="/concern">Raise a concern</Link><Link to="/mentorship">Mentorship</Link></div>
            <div><b style={{ color: 'var(--ink)' }}>Work and wellbeing</b><Link to="/careers">Careers and hiring</Link><Link to="/benefits">Health and benefits</Link><Link to="/profile">Name and profile</Link></div>
            <div><b style={{ color: 'var(--ink)' }}>Policy</b><Link to="/policy">Policy and law</Link><Link to="/maturity">Inclusion maturity card</Link><Link to="/about">About and sources</Link></div>
            <div><b style={{ color: 'var(--ink)' }}>Track</b><Link to="/requests">My requests</Link><Link to="/hr">HR console</Link></div>
          </div>
          <p style={{ marginTop: 24 }}>
            Saathi is a concept prototype prepared for an academic report on trans employee inclusion at Godrej Industries Group.
            It is not an official Godrej website. Data you enter stays in this browser only and is not sent anywhere.
          </p>
        </div>
      </footer>
      <div className={`toast${toast ? ' on' : ''}`} role="status">{toast}</div>
    </>
  )
}

export function PageHead({ crumb, title, lead }) {
  return (
    <section className="band ph">
      <div className="wrap">
        <div className="crumb"><Link to="/">Home</Link> / {crumb}</div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  )
}
