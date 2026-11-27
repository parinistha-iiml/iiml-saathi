import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const STOPS = [
  ['Housing', '/housing'], ['Commute', '/transport'], ['Speak up', '/concern'], ['Join', '/careers'],
  ['Grow', '/mentorship'], ['Health', '/benefits'], ['Profile', '/profile'],
]

export default function RouteMap() {
  const box = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const navigate = useNavigate()

  useEffect(() => {
    const el = box.current
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { w: W, h: H } = size
  const small = W < 520
  const n = STOPS.length
  const pts = STOPS.map((_, i) => {
    const t = i / (n - 1)
    return [W * 0.08 + t * W * 0.84, H * (0.55 + 0.24 * Math.sin(t * Math.PI * 1.6 + 0.4))]
  })
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')

  return (
    <div className="fig" ref={box} aria-label="Services along a route">
      {W > 0 && (
        <svg role="img" aria-label="Route map of Saathi services">
          <rect width={W} height={H} rx="18" fill="var(--band)" />
          {Array.from({ length: 7 }, (_, k) => (
            <rect key={k} x={W * (0.05 + k * 0.135)} y={H * 0.08} width={W * 0.09} height={H * (0.1 + 0.05 * ((k * 2) % 3))} rx="4" fill="var(--line)" />
          ))}
          <path d={d} fill="none" stroke="var(--blue)" strokeWidth={small ? 9 : 12} strokeLinecap="round" strokeLinejoin="round" />
          {pts.map((p, i) => {
            const go = () => navigate(STOPS[i][1])
            return (
              <g key={STOPS[i][0]} className="stop" tabIndex={0} role="link" aria-label={STOPS[i][0]} onClick={go}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } }}>
                <circle className="o" cx={p[0]} cy={p[1]} r={small ? 10 : 13} fill="var(--bg)" stroke="var(--ink)" strokeWidth="4" />
                <circle cx={p[0]} cy={p[1]} r={small ? 4 : 5} fill="var(--pink)" />
                <text x={p[0]} y={i % 2 ? p[1] + 34 : p[1] - 24} textAnchor="middle" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="600" fontSize={small ? 12 : 14} fill="var(--ink)">{STOPS[i][0]}</text>
              </g>
            )
          })}
        </svg>
      )}
    </div>
  )
}
