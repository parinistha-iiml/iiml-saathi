import { PageHead } from '../components/Layout.jsx'

const CHANGES = [
  ['Narrower definition', 'Fewer people are legally a "transgender person".', "Some colleagues may fall outside the law's protection. Godrej policy should still cover them."],
  ['Section 4(2) deleted', 'The right to a self-perceived gender identity is removed from the Act.', 'Affects legal recognition, not your workplace name or pronouns.'],
  ['Medical board', 'A board must recommend you before the District Magistrate issues a certificate.', "Getting certificates may take longer. Don't make benefits depend on one."],
  ['Hospital reporting, Section 7(1A)', 'Gender-affirming surgery must be reported to the authorities.', 'Care covered by Godrej may be delayed. See Benefits.'],
  ['New offences', 'Coercion, such as forcing someone into a trans identity, begging or servitude.', 'These do not cover workplace names or pronouns.'],
]
const TIMELINE = [
  ['2018', 'Godrej gender affirmation policy', false],
  ['Jun 2023', "A Room of One's Own launched", false],
  ['Jun 2024', 'Medical upgrades, Chengalpattu 5% commitment', false],
  ['13 Mar 2026', 'Amendment Bill introduced in the Lok Sabha', true],
  ['25 Mar 2026', 'Passed by Parliament', true],
  ['30 Mar 2026', 'Presidential assent', true],
  ['4 May 2026', 'Supreme Court issues notice, no stay', true],
  ['25 May 2026', 'Act in force', true],
  ['17 Aug 2026', 'Latest listed hearing', true],
]

export default function Policy() {
  return (
    <>
      <PageHead crumb="Policy and law" title="Policy and law" lead="Godrej's commitments and the 2026 Amendment, and what they mean for you." />
      <section className="band">
        <div className="wrap cols">
          <div>
            <h2>The 2026 Amendment in brief</h2>
            <p>The Transgender Persons (Protection of Rights) Amendment Act, 2026 changes the 2019 Act. It received Presidential assent on 30 March 2026 and came into force on 25 May 2026.</p>
            <div className="scroll">
              <table className="stack">
                <thead><tr><th>Change</th><th>What it means</th><th>Effect at work</th></tr></thead>
                <tbody>
                  {CHANGES.map(([a, b, c]) => <tr key={a}><td data-l="Change">{a}</td><td data-l="What it means">{b}</td><td data-l="Effect at work">{c}</td></tr>)}
                </tbody>
              </table>
            </div>
            <h3 style={{ marginTop: 28 }}>What Godrej should do now</h3>
            <ul>
              <li>Take no adverse action against existing employees because of the Amendment alone</li>
              <li>Keep current protections and benefits until the courts decide</li>
              <li>Keep covering trans, genderqueer and gender non-conforming colleagues, with or without a certificate</li>
              <li>Collect the minimum personal data, as the 2019 Act requires</li>
            </ul>
            <p className="src">Employer guidance: ELP Law, Impact of the 2026 Amendment on Employers and Employees (April 2026). Changes: PRS Legislative Research; SCC Online (28 May 2026); Vidhi Centre for Legal Policy (2026).</p>
            <h3 style={{ marginTop: 28 }}>Godrej's own commitments</h3>
            <ul>
              <li>Manifesto for Trans Inclusion in the Workplace</li>
              <li>Gender Transition Guidelines</li>
              <li>Gender-neutral anti-sexual-harassment policy</li>
              <li>Gender affirmation policy (2018), upgraded in 2024</li>
              <li>Chosen names and pronouns in official communication</li>
            </ul>
            <p className="src">Company-reported. Sources: godrejcp.com; SHRM India; People Matters; Span magazine (2024).</p>
          </div>
          <aside>
            <div className="card tint">
              <h3>Case status</h3>
              <p><b>Laxmi Narayan Tripathi v. Union of India</b>, W.P.(C) 548/2026</p>
              <p>On 4 May 2026 the Supreme Court issued notice, refused an interim stay and referred the case to a three-judge bench. The latest listed hearing date found is 17 August 2026.</p>
              <p className="src">Source: Supreme Court Observer. Last checked 25 November 2026; no later hearing was found.</p>
            </div>
            <h3 style={{ marginTop: 24 }}>Timeline</h3>
            <ol className="tl">
              {TIMELINE.map(([d, t, law]) => <li key={d} className={law ? 'law' : ''}><b>{d}</b><br />{t}</li>)}
            </ol>
            <p className="src">One legal blog gives 30 March as the start date. The official notification sets 25 May.</p>
          </aside>
        </div>
      </section>
    </>
  )
}
