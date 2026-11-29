# Saathi: Improving Workplace Equity for Trans Employees

A React + Vite version of the Saathi concept portal for trans employee inclusion at Godrej Industries Group.

## Run it

```bash
npm install
npm run dev        # local dev server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```

Requires Node.js 18 or later.

## Structure

```
src/
  main.jsx              entry point
  App.jsx               routes (HashRouter, works on any static host)
  store.jsx             shared state: profile, requests, maturity, checklist (saved to localStorage)
  styles.css            all styling
  components/
    Layout.jsx          header, nav, footer, page header
    RequestForm.jsx     reusable form: validation, reference numbers, confirmation
    CompanySelect.jsx   Godrej company picker
    RouteMap.jsx        home page route illustration
    Icon.jsx            service icons
  pages/
    Home.jsx            overview, services, company-specific programmes
    Services.jsx        Housing, Transport, Concern, Mentorship, Benefits
    Careers.jsx         hiring practices, manager checklist, applicant form
    Profile.jsx         chosen name, pronouns, system update request
    Policy.jsx          2026 Amendment summary, case status, timeline
    Requests.jsx        employee request tracker
    HrConsole.jsx       HR view: filters, status updates, notes, CSV export
    Maturity.jsx        inclusion maturity card
    About.jsx           method and sources
  data/sources.js       source list
```

## Notes

- All data is stored in the browser (localStorage). The HR console sees only requests made in the same browser.
  For real multi-user use, replace the functions in `store.jsx` with API calls to a backend.
- Concept prototype for an academic report. Not an official Godrej website.
