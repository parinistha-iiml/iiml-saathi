const PATHS = {
  housing: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
  transport: <><rect x="4" y="5" width="16" height="11" rx="2" /><path d="M4 11h16" /><circle cx="8" cy="18.5" r="1.5" /><circle cx="16" cy="18.5" r="1.5" /></>,
  concern: <><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M12 8v5" /><path d="M12 16h.01" /></>,
  careers: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2" /><path d="M3 12h18" /></>,
  mentorship: <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="10" r="2.5" /><path d="M2.5 20c.8-3.5 3-5.5 5.5-5.5s4.7 2 5.5 5.5" /><path d="M14 19.5c.5-2.4 1.7-3.8 3-3.8s2.8 1.4 3.5 3.8" /></>,
  benefits: <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />,
  profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6" /></>,
  policy: <><path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4" /><path d="M9 12h7M9 16h7" /></>,
}

export default function Icon({ name }) {
  return (
    <div className="ico">
      <svg viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg>
    </div>
  )
}
