import { PageHead } from '../components/Layout.jsx'
import SOURCES from '../data/sources.js'

export default function About() {
  return (
    <>
      <PageHead crumb="About and sources" title="About and sources" lead="How this platform was prepared, and where every fact comes from." />
      <section className="band">
        <div className="wrap cols">
          <div>
            <h2>About Saathi</h2>
            <p>Saathi is the employee welfare platform proposed in a report on trans employee inclusion at Godrej Industries Group. It brings together programmes that today sit with separate group companies, and adds services for commute safety, reporting, hiring and mentorship.</p>
            <h3>How the content was prepared</h3>
            <ul>
              <li>Godrej facts are company-reported, from Godrej websites and press coverage.</li>
              <li>Where Godrej has not published data, such as the number of trans employees, retention or pay, this site does not estimate it.</li>
              <li>Legal content reflects sources available on 25 November 2026.</li>
              <li>Employee stories will be added only with written consent. No quote on this site is invented.</li>
            </ul>
            <h3>Scope</h3>
            <p>"Godrej Industries Group" covers several separate companies, including Godrej Industries, Godrej Consumer Products, Godrej Capital and Godrej Properties. Each programme is credited to the company that runs it.</p>
          </div>
          <div className="card">
            <h3>Sources</h3>
            <ol style={{ fontSize: 14 }}>
              {SOURCES.map(([title, url]) => (
                <li key={title}>{url ? <a href={url} target="_blank" rel="noreferrer">{title}</a> : title}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
