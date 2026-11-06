import React from 'react'
import './Extensions.css'

const EXTENSIONS = [
  {
    id: 'eslint',
    icon: '◈',
    iconColor: '#34D399',
    name: 'ESLint Prime',
    rating: '★ 5.0',
    desc: 'Real-time lint with auto-fix, rule overrides, and inline error explanations powered by Omnia.',
    installs: '4.2M installs',
    status: 'installed',
  },
  {
    id: 'prisma',
    icon: '◬',
    iconColor: '#67E8F9',
    name: 'Prisma ORM Lens',
    rating: '★ 4.8',
    desc: 'Interactive ER diagrams, schema linting, and auto-generated migrations.',
    installs: '890k installs',
    status: 'get',
  },
  {
    id: 'tailwind',
    icon: '≈',
    iconColor: '#38BDF8',
    name: 'Tailwind IntelliSense Pro',
    rating: '★ 5.0',
    desc: 'Real-time color decorators, class sorting, and JIT CSS previews.',
    installs: '2.4M installs',
    status: 'installed',
  },
  {
    id: 'docker',
    icon: '🐳',
    iconColor: '#60A5FA',
    name: 'Docker Container Runtime',
    rating: '★ 4.9',
    desc: 'Manage volumes, multi-container compose stacks, and live container logs.',
    installs: '1.1M installs',
    status: 'get',
  },
  {
    id: 'rust',
    icon: '🦀',
    iconColor: '#F59E0B',
    name: 'Rust Analyzer Turbo',
    rating: '★ 4.9',
    desc: 'Deep macro expansion, type hints, cargo check on save with zero latency.',
    installs: '640k installs',
    status: 'get',
  },
  {
    id: 'github',
    icon: '🐙',
    iconColor: '#E2E8F0',
    name: 'GitHub PRs & Issues Pro',
    rating: '★ 4.8',
    desc: 'Review pull requests, comment on inline diffs, and close issues from editor.',
    installs: '3.1M installs',
    status: 'installed',
  },
]

export default function Extensions() {
  return (
    <section className="extensions" id="extensions">
      <div className="section-container">
        <div className="extensions__header">
          <span className="section-tag">Extensions Marketplace</span>
          <h2 className="section-title">Supercharge your workflow with 35,000+ extensions.</h2>
          <p className="section-subtitle">
            Install from the Open VSX registry. All extensions run in sandboxed WebAssembly
            — zero performance impact on the native Rust core.
          </p>
        </div>
        <div className="extensions__grid">
          {EXTENSIONS.map((ext) => (
            <div key={ext.id} className="ext-card glass-card" id={`ext-${ext.id}`}>
              <div className="ext-card__icon" style={{ color: ext.iconColor }}>{ext.icon}</div>
              <div className="ext-card__body">
                <div className="ext-card__top">
                  <h4 className="ext-card__name">{ext.name}</h4>
                  <span className="ext-card__rating">{ext.rating}</span>
                </div>
                <p className="ext-card__desc">{ext.desc}</p>
                <div className="ext-card__footer">
                  <span className="ext-card__installs">{ext.installs}</span>
                  <button className={`ext-card__btn ext-card__btn--${ext.status}`}>
                    {ext.status === 'installed' ? 'Installed' : 'Get'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
