import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const KEY = 'saathi.react.v1'

export const COMPANIES = {
  gpl: 'Godrej Properties',
  gcpl: 'Godrej Consumer Products',
  gcap: 'Godrej Capital',
  gil: 'Godrej Industries / other group company',
}
export const STATUSES = ['Submitted', 'In review', 'Action taken', 'Closed']
const PREFIX = { Housing: 'HS', Transport: 'TR', Concern: 'RC', Mentorship: 'MN', Profile: 'PR', Benefits: 'BN', Hiring: 'HR' }

const initial = { profile: { company: '', name: '', pronouns: '' }, requests: [], maturity: null, hiringChecklist: [] }

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...initial, ...JSON.parse(raw) } : initial
  } catch {
    return initial
  }
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)
  const [toast, setToast] = useState('')
  const timer = useRef(null)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage unavailable */ }
  }, [state])

  const notify = useCallback((msg) => {
    setToast(msg)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), 2600)
  }, [])

  const setProfile = useCallback((patch) => setState((s) => ({ ...s, profile: { ...s.profile, ...patch } })), [])

  const addRequest = useCallback((type, fields, opts = {}) => {
    const ref = `SA-${PREFIX[type] || 'GN'}-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.random().toString(36).slice(2, 4).toUpperCase()}`
    const req = {
      ref, type, fields,
      company: opts.company ?? '',
      anon: !!opts.anon, sample: !!opts.sample,
      status: 'Submitted', created: new Date().toISOString(), notes: [],
    }
    setState((s) => ({ ...s, requests: [req, ...s.requests] }))
    return req
  }, [])

  const updateRequest = useCallback((ref, patch) =>
    setState((s) => ({ ...s, requests: s.requests.map((r) => (r.ref === ref ? { ...r, ...patch } : r)) })), [])
  const removeRequest = useCallback((ref) => setState((s) => ({ ...s, requests: s.requests.filter((r) => r.ref !== ref) })), [])
  const clearSamples = useCallback(() => setState((s) => ({ ...s, requests: s.requests.filter((r) => !r.sample) })), [])
  const setMaturity = useCallback((m) => setState((s) => ({ ...s, maturity: m })), [])
  const setHiringChecklist = useCallback((c) => setState((s) => ({ ...s, hiringChecklist: c })), [])

  const value = {
    ...state, toast, notify, setProfile, addRequest, updateRequest, removeRequest, clearSamples, setMaturity, setHiringChecklist,
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)

export const fmtDate = (d) => {
  try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) } catch { return d }
}
