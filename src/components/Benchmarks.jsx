import React, { useEffect, useRef, useState } from 'react'
import './Benchmarks.css'

const BENCHMARKS = [
  {
    id: 'startup',
    value: '12 ms',
    label: 'Cold Startup Time',
    desc: 'Opens in the blink of an eye. VS Code averages 1,200ms+ on standard projects.',
    barWidth: '10%',
    sub: '100x Faster Than Electron',
  },
  {
    id: 'ram',
    value: '45 MB',
    label: 'Idle RAM Footprint',
    desc: 'Lightweight memory footprint that keeps your laptop cool and fans silent.',
    barWidth: '15%',
    sub: 'vs 680MB industry average',
  },
  {
    id: 'fps',
    value: '120 FPS',
    label: 'GPU Canvas Rendering',
    desc: 'Hardware accelerated glyph pipeline. Smooth scrolling even on 100,000 line minified bundles.',
    barWidth: '95%',
    sub: 'ProMotion 120Hz locked',
  },
  {
    id: 'search',
    value: '500,000+',
    label: 'Files Searched Instantly',
    desc: 'Native Rust ripgrep search engine indexing millions of lines across monorepos in <100ms.',
    barWidth: '88%',
    sub: 'Instant regex file matching',
  },
]

function BenchmarkCard({ bench, visible }) {
  return (
    <div className={`bench-card glass-card ${visible ? 'bench-card--visible' : ''}`} id={`bench-${bench.id}`}>
      <div className="bench-card__value">{bench.value}</div>
      <h4 className="bench-card__label">{bench.label}</h4>
      <p className="bench-card__desc">{bench.desc}</p>
      <div className="bench-card__bar-track">
        <div
          className="bench-card__bar"
          style={{ width: visible ? bench.barWidth : '0%' }}
        />
      </div>
      <span className="bench-card__sub">{bench.sub}</span>
    </div>
  )
}

export default function Benchmarks() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="benchmarks" id="benchmarks" ref={ref}>
      <div className="section-container">
        <div className="benchmarks__header">
          <span className="section-tag">Built For High Velocity</span>
          <h2 className="section-title">Engineered to outpace legacy Electron editors.</h2>
          <p className="section-subtitle">
            We replaced webview abstractions with high-performance native Rust core and GPU rasterization.
          </p>
        </div>
        <div className="benchmarks__grid">
          {BENCHMARKS.map((b) => (
            <BenchmarkCard key={b.id} bench={b} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}
