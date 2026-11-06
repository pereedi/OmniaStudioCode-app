import React from 'react'
import './Languages.css'

const LANGUAGES = [
  { emoji: '🟦', name: 'TypeScript', sub: 'v5.5 Ready' },
  { emoji: '🟨', name: 'JavaScript', sub: 'ESNext & Node' },
  { emoji: '🐍', name: 'Python', sub: 'Pyright / Ruff' },
  { emoji: '🦀', name: 'Rust', sub: 'Cargo & Analyzer' },
  { emoji: '🐹', name: 'Go', sub: 'gopls Turbo' },
  { emoji: '⚡', name: 'C++ / C', sub: 'Clangd 18' },
  { emoji: '🟣', name: 'C#', sub: '.NET 8.0 Roslyn' },
  { emoji: '☕', name: 'Java', sub: 'OpenJDK 21' },
  { emoji: '🐘', name: 'PHP', sub: 'PHP 8.3 & Laravel' },
  { emoji: '🍏', name: 'Swift', sub: 'SourceKit-LSP' },
  { emoji: '🎯', name: 'Kotlin', sub: 'Kotlin 2.0' },
  { emoji: '⚡', name: 'Zig', sub: 'ZLS Native' },
]

export default function Languages() {
  return (
    <section className="languages" id="languages">
      <div className="section-container">
        <div className="languages__header">
          <span className="section-tag">Polyglot First</span>
          <h2 className="section-title">Your language. Your stack. Your way.</h2>
          <p className="section-subtitle">
            Zero setup required. Omnia Studio Code downloads, activates, and configures modern LSP
            servers in the background.
          </p>
        </div>
        <div className="languages__grid">
          {LANGUAGES.map((lang) => (
            <div key={lang.name} className="lang-card glass-card" id={`lang-${lang.name.toLowerCase().replace(/[^a-z]/g, '')}`}>
              <span className="lang-card__emoji">{lang.emoji}</span>
              <div className="lang-card__name">{lang.name}</div>
              <div className="lang-card__sub">{lang.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
