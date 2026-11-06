import React, { useState } from 'react'
import './Themes.css'

const THEMES = [
  {
    id: 'obsidian',
    swatches: ['#07050F', '#8B5CF6', '#6D28D9'],
    name: 'Obsidian Purple (Default)',
    active: true,
  },
  {
    id: 'cyberpunk',
    swatches: ['#03001C', '#B5179E', '#7209B7'],
    name: 'Cyberpunk Violet',
  },
  {
    id: 'oled',
    swatches: ['#000000', '#333333', '#A855F7'],
    name: 'Minimal Pure OLED',
  },
  {
    id: 'nordic',
    swatches: ['#2E3440', '#88C0D0', '#81A1C1'],
    name: 'Nordic Frost',
  },
]

const FEATURES = [
  'Vim Modal Editing with full macro & register support',
  'Custom Statusbar widgets with CPU & Token meters',
  'Custom font ligatures for JetBrains Mono & Fira Code',
]

export default function Themes() {
  const [activeTheme, setActiveTheme] = useState('obsidian')

  return (
    <section className="themes">
      <div className="section-container">
        <div className="themes__grid">
          {/* Left: Text */}
          <div className="themes__text">
            <span className="section-tag">Tailored To Your Flow</span>
            <h2 className="themes__title">Personalized down to the last pixel.</h2>
            <p className="themes__desc">
              Switch seamlessly between Vim keybindings, Emacs chords, or customized Sublime/VS Code
              shortcut maps. Pick from handcrafted dark palettes optimized for OLED screens and eye comfort.
            </p>
            <ul className="themes__features">
              {FEATURES.map((f) => (
                <li key={f} className="themes__feature">
                  <span className="themes__feature-dot" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Theme Selector */}
          <div className="themes__picker glass-card">
            <h4 className="themes__picker-title">Curated Themes</h4>
            <div className="themes__picker-list">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  className={`theme-row ${activeTheme === theme.id ? 'theme-row--active' : ''}`}
                  onClick={() => setActiveTheme(theme.id)}
                  id={`theme-${theme.id}`}
                >
                  <div className="theme-row__left">
                    <div className="theme-row__swatches">
                      {theme.swatches.map((c) => (
                        <span key={c} className="theme-row__swatch" style={{ background: c }} />
                      ))}
                    </div>
                    <span className="theme-row__name">{theme.name}</span>
                  </div>
                  <span className="theme-row__status">
                    {activeTheme === theme.id ? 'Active' : 'Select'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
