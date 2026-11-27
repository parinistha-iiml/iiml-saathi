import { PageHead } from '../components/Layout.jsx'
import RequestForm from '../components/RequestForm.jsx'
import { useStore } from '../store.jsx'

export function Housing() {
  const { profile } = useStore()
  return (
    <>
      <PageHead crumb="Housing" title="Housing support" lead="Safe, single-occupancy accommodation through Godrej's employer-assisted housing programme." />
      <section className="band">
        <div className="wrap cols">
          <div>
            <h2>A Room of One's Own</h2>
            <p>Godrej Properties' Employer Assisted Accommodation Programme, launched in June 2023, offers safe, single-occupancy housing to trans, genderqueer and gender non-conforming colleagues. Finding a rental can be hard: a 2017 NHRC-commissioned study in Delhi and Uttar Pradesh reported discrimination in access to accommodation.</p>
            <h3>Who can apply</h3>
            <ul>
              <li>Full-time employees, contractual staff and interns</li>
              <li>Trans, genderqueer and gender non-conforming colleagues</li>
              <li>Today: Godrej Properties. <b>Proposed:</b> all Godrej group companies</li>
            </ul>
            <h3>How it works</h3>
            <ol className="steps">
              <li>Submit the application on this page. Your HR Business Partner receives it.</li>
              <li>HR confirms availability in your city and shares the room details.</li>
              <li>Rent and an interest-free security deposit are deducted from your salary.</li>
              <li>You move in. Single occupancy, no flatmate needed.</li>
            </ol>
            {profile.company === 'gcap' && (
              <div className="notice b"><b>Godrej Capital colleagues:</b> Godrej Capital also offers a home loan that same-sex partners can take jointly.</div>
            )}
            <p className="src" style={{ marginTop: 14 }}>Source: Godrej DEI Lab, A Room of One's Own (programme page, undated). The page lists 8 guesthouses with 6 residents settled in. Current availability is confirmed by HR when you apply.</p>
          </div>
          <RequestForm
            type="Housing" title="Apply for accommodation" submitLabel="Submit application"
            next="Your HR Business Partner will confirm availability within 5 working days."
            fields={[
              { name: 'type', label: 'Employment type', type: 'select', options: ['Full-time', 'Contractual', 'Intern'] },
              { name: 'city', label: 'City', required: true, placeholder: 'e.g. Mumbai' },
              { name: 'date', label: 'Move-in date', type: 'date', required: true },
              { name: 'notes', label: 'Anything we should know?', hint: 'Optional', type: 'textarea', placeholder: 'Accessibility needs, preferred area near your office' },
            ]}
          >
            {profile.company && profile.company !== 'gpl' && (
              <div className="notice" style={{ marginTop: 12 }}>The programme currently runs at Godrej Properties. Your application will join the group-wide waitlist proposed under Saathi.</div>
            )}
          </RequestForm>
        </div>
      </section>
    </>
  )
}

export function Transport() {
  const options = [
    ['Shift cab', 'A company cab for early, late and night shifts. You can choose not to be grouped by gender on the manifest.'],
    ['Transport allowance', 'Where no cab route exists, a monthly allowance for safer private travel.'],
    ['Route change', 'A different pickup point or route if your current one feels unsafe.'],
    ['Flag a trip', 'Report driver conduct or an incident. It goes to the transport desk and, if needed, into a formal concern.'],
  ]
  return (
    <>
      <PageHead crumb="Transport" title="Transport and commute" lead="Shift cabs, allowances and safer routes, requested privately." />
      <section className="band">
        <div className="wrap cols">
          <div>
            <h2>Getting to work safely</h2>
            <p>Commuting can be the most exposed part of the working day, especially on early or late shifts at plants and sites. Saathi lets you ask for support privately, without explaining yourself to your manager.</p>
            <div className="g2">
              {options.map(([h, t]) => <div key={h} className="card"><h4>{h}</h4><p>{t}</p></div>)}
            </div>
            <h3 style={{ marginTop: 24 }}>Our commitments</h3>
            <ul>
              <li>Drivers and vendors are briefed on respectful conduct and correct names</li>
              <li>Only the transport desk sees your request unless you choose otherwise</li>
              <li>Every flagged trip is followed up within 48 hours</li>
            </ul>
            <p className="src">Proposed service. Godrej has not published any commute support specific to trans employees.</p>
          </div>
          <RequestForm
            type="Transport" title="Request commute support" submitLabel="Submit request"
            next="The transport desk will respond within 3 working days."
            fields={[
              { name: 'site', label: 'Site', type: 'select', options: ['Godrej One, Vikhroli, Mumbai', 'GCPL factory, Chengalpattu', 'Godrej Properties, Bengaluru', 'Other office or plant'] },
              { name: 'shift', label: 'Shift', type: 'select', options: ['General (day)', 'Early morning', 'Late evening or night', 'Rotating'] },
              { name: 'need', label: 'Support', type: 'select', options: ['Shift cab', 'Transport allowance', 'Route or pickup change', 'Flag a trip'] },
              { name: 'area', label: 'Pickup locality', hint: 'Locality only, not your address', required: true },
              { name: 'private', label: 'Share only with the transport desk, not my manager', type: 'checkbox', defaultChecked: true },
            ]}
          />
        </div>
      </section>
    </>
  )
}

export function Concern() {
  return (
    <>
      <PageHead crumb="Raise a concern" title="Raise a concern" lead="A confidential route to the complaint officer, with tracking from start to finish." />
      <section className="band">
        <div className="wrap cols">
          <div>
            <h2>You can speak up safely</h2>
            <p>Godrej has Gender Transition Guidelines and a gender-neutral anti-sexual-harassment policy, and has published a Manifesto for Trans Inclusion in the Workplace. The Transgender Persons (Protection of Rights) Act, 2019 bars discrimination in employment and requires every establishment to name a complaint officer.</p>
            <h3>What happens after you submit</h3>
            <ol className="steps">
              <li>You get a reference number at once. Use it to track progress on My requests.</li>
              <li>Acknowledgement within 2 working days, from the complaint officer, or from the Internal Committee for sexual harassment.</li>
              <li>A confidential inquiry. You decide how much you take part.</li>
              <li>An outcome is shared with you, and the case is closed only after your sign-off.</li>
            </ol>
            <h3>What you can report</h3>
            <ul>
              <li>Misgendering or deliberate use of a former name</li>
              <li>Harassment, bullying or exclusion</li>
              <li>Unfair treatment in hiring, pay, appraisal or promotion</li>
              <li>Being denied a facility such as a washroom</li>
            </ul>
            <div className="notice b">No action will be taken against anyone who raises a concern in good faith. Anonymised yearly counts of concerns and outcomes are published so colleagues can see the process works.</div>
          </div>
          <RequestForm
            type="Concern" title="Raise a concern" submitLabel="Submit concern" allowAnon
            next="It has been routed to the complaint officer for your company."
            fields={[
              { name: 'kind', label: 'Type', type: 'select', options: ['Misgendering or deadnaming', 'Harassment or bullying', 'Sexual harassment', 'Unfair treatment in hiring, pay or promotion', 'Denied access to a facility', 'Other'] },
              { name: 'when', label: 'Date', type: 'date' },
              { name: 'detail', label: 'Description', type: 'textarea', required: true, placeholder: 'Describe what happened, where, and who was involved, if you are comfortable.' },
              { name: 'outcome', label: 'Desired outcome', hint: 'Optional' },
            ]}
          />
        </div>
      </section>
    </>
  )
}

export function Mentorship() {
  const offers = [
    ['Mentor match', 'A trans or queer leader, or a trained ally, in your function or another one.'],
    ['Leadership track', 'Sponsorship for high-potential colleagues, reviewed every year.'],
    ['Peer circles', 'Monthly confidential circles, run with Qnity.'],
    ['Ally training', 'Builds on the 2024 Pride Month allyship workshops.'],
  ]
  return (
    <>
      <PageHead crumb="Mentorship" title="Mentorship and career growth" lead="Mentors, sponsors and peer circles across Godrej group companies." />
      <section className="band">
        <div className="wrap cols">
          <div>
            <h2>Grow with a mentor from across the group</h2>
            <p>Qnity, Godrej Capital's LGBTQIA+ employee resource group, shows what peer support can do. Godrej Properties reports about 130 out queer colleagues. Saathi links these communities across every group company.</p>
            <div className="g2">{offers.map(([h, t]) => <div key={h} className="card"><h4>{h}</h4><p>{t}</p></div>)}</div>
            <h3 style={{ marginTop: 24 }}>How matching works</h3>
            <ol className="steps">
              <li>Tell us your goals and preferences.</li>
              <li>The programme team suggests up to three mentors within two weeks.</li>
              <li>You choose one and agree on a six-month plan together.</li>
              <li>Check in every quarter. Conversations stay confidential.</li>
            </ol>
            <p className="src">Sources: Tribune India and HR Katha (Qnity); Span magazine, 2024 (Godrej Properties); PR Newswire India, 2024.</p>
          </div>
          <RequestForm
            type="Mentorship" title="Request a mentor" submitLabel="Request a match"
            next="You will receive up to three mentor suggestions within two weeks."
            fields={[
              { name: 'fn', label: 'Function', type: 'select', options: ['Sales and marketing', 'Finance', 'Plant operations', 'Real estate projects', 'HR', 'Technology', 'Other'] },
              { name: 'scope', label: 'Scope', type: 'select', options: ['My own company', 'Any Godrej group company'] },
              { name: 'pref', label: 'Preference', type: 'select', options: ['Trans or queer leader', 'Trained ally', 'No preference'] },
              { name: 'goal', label: 'Goal', type: 'textarea', required: true, placeholder: 'e.g. prepare for a people-manager role' },
            ]}
          />
        </div>
      </section>
    </>
  )
}

export function Benefits() {
  const faq = [
    ['Do I need a transgender certificate to claim?', "Under Saathi's proposal, no. Godrej cover would be based on your employment, not a government certificate. HR will confirm the current policy wording for your company."],
    ['Who sees my claim?', 'Only the benefits team and the insurer. Your manager is not told.'],
    ['Is counselling covered?', 'Ask the benefits team. The upgraded 2024 policies cover queer and trans employees, but the full details are not public.'],
  ]
  return (
    <>
      <PageHead crumb="Health and benefits" title="Health and benefits" lead="Gender-affirming care cover, inclusive facilities and confidential help." />
      <section className="band">
        <div className="wrap cols">
          <div>
            <h2>Gender-affirming care</h2>
            <p>Since 2018, Godrej's gender affirmation policy has covered the costs of hormone therapy and gender-affirming surgery. Medical policies for queer and trans employees were upgraded in Pride Month 2024.</p>
            <h3>Facilities</h3>
            <ul>
              <li>Two gender-neutral washrooms at Godrej One, Mumbai (Godrej Consumer Products)</li>
              <li>All-gender restrooms across Godrej Capital offices</li>
            </ul>
            <div className="notice"><b>Effect of the 2026 Amendment.</b> Hospitals must now report gender-affirming surgery to the authorities (Section 7(1A)). Reports say some hospitals are waiting for a medical board's recommendation before they proceed. If your treatment has been delayed, use the form so the benefits team can help you find another provider in the network.</div>
            <h3 style={{ marginTop: 22 }}>Frequently asked</h3>
            {faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            <p className="src">Sources: SHRM India; People Matters; PR Newswire India (2024); godrejcp.com; HR Katha; Verdictum (2026).</p>
          </div>
          <RequestForm
            type="Benefits" title="Ask the benefits team" submitLabel="Send confidentially"
            next="The benefits team will reply confidentially within 3 working days."
            fields={[
              { name: 'topic', label: 'Topic', type: 'select', options: ['Coverage question', 'Treatment delayed by a hospital', 'Find a network provider', 'Claim problem', 'Facilities request'] },
              { name: 'q', label: 'Question', type: 'textarea', required: true },
            ]}
          />
        </div>
      </section>
    </>
  )
}
