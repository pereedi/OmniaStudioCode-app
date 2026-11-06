import React, { useEffect, useRef, useState } from 'react'
import './CommunityMetrics.css'

const STATS = [
  { id: 'discord', value: '45,000+', label: 'Discord Community Members' },
  { id: 'devs', value: '1.8M+', label: 'Active Developers Weekly' },
  { id: 'contributors', value: '350+', label: 'Open Source Contributors' },
  { id: 'releases', value: 'Weekly', label: 'Release Cadence' },
]

export default function CommunityMetrics() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="community" ref={ref}>
      <div className="section-container">
        <div className="community__grid">
          {STATS.map((s, i) => (
            <div
              key={s.id}
              className={`community__stat ${visible ? 'community__stat--visible' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
              id={`stat-${s.id}`}
            >
              <div className="community__stat-value">{s.value}</div>
              <div className="community__stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
