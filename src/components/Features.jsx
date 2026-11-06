import React from 'react'
import './Features.css'

const FEATURES = [
  {
    id: 'code-editor',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
      </svg>
    ),
    title: 'Intelligent Code Editor',
    desc: 'Deep semantic comprehension for 40+ languages. AST-level multi-cursor edits, instant variable rename, and auto-import that never hallucinates.',
    badge: '$ omnia ast --index src/ (140,000 lines/sec)',
  },
  {
    id: 'gpu-terminal',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
      </svg>
    ),
    title: 'GPU Accelerated Terminal',
    desc: 'Render millions of terminal output rows without skipping a beat. Seamless split-quadrant panes with zsh, fish, powershell, and bash support.',
    badge: '⚡ WebGL / Metal 120 FPS scroll stream',
  },
  {
    id: 'git-graph',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
      </svg>
    ),
    title: 'Built-in Git & Visual Graph',
    desc: 'Interactive visual 3-way merge editor, branch tree visualization, inline author blame lens, and one-click atomic rebase squash.',
    badge: '✓ 0 merge conflicts left unresolved',
  },
  {
    id: 'time-travel',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
      </svg>
    ),
    title: 'Time-Travel Debugger',
    desc: 'Step backwards and forwards through code execution. Real-time heap memory profiling, conditional logpoints, and live variable watch towers.',
    badge: '⏸ Breakpoint at agent.ts:42 (T - 240ms)',
  },
  {
    id: 'extensions',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M17 14v6m-3-3h6M6 10h2a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2zm10 0h2a2 2 0 002-2V6a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 002 2zM6 20h2a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
      </svg>
    ),
    title: 'Extensions Ecosystem',
    desc: 'Drop-in compatibility with the Open VSX registry and existing VS Code extensions. Run extensions inside sandboxed WebAssembly for zero crashes.',
    badge: '📦 35,000+ community extensions ready',
  },
  {
    id: 'polyglot',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
      </svg>
    ),
    title: 'Polyglot First-Class Support',
    desc: 'Native language servers pre-bundled for TypeScript, Rust, Python, Go, C++, Java, and Zig. Zero complex configuration files required.',
    badge: '🚀 Zero-config LSP bootstrapping',
  },
]

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="section-container">
        <div className="features__header">
          <span className="section-tag">The Modern IDE</span>
          <h2 className="section-title">Everything you need to build at lightspeed.</h2>
          <p className="section-subtitle">
            Architected from the bare metal up with Rust. No Electron bloat, zero frame drops,
            and infinite contextual memory.
          </p>
        </div>
        <div className="features__grid">
          {FEATURES.map((f) => (
            <div key={f.id} className="feature-card glass-card" id={`feature-${f.id}`}>
              <div className="feature-card__icon">
                {f.icon}
              </div>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
              <div className="feature-card__badge">{f.badge}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
