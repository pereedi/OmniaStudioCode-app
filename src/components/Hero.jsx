import React from 'react'
import { useOsDownload } from '../hooks/useOsDetect'
import './Hero.css'

const LOGO_URL = '/omnia-icon.png'

const OS_ICONS = {
  apple: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13.97 3.37c.61-.75 1.04-1.8.92-2.85-.92.04-2.08.62-2.73 1.37-.58.67-.99 1.74-.86 2.76 1.03.08 2.06-.53 2.67-1.28z"/>
    </svg>
  ),
  windows: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4h-13.051M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.951-1.8"/>
    </svg>
  ),
  linux: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  ),
  download: (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  ),
  web: (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
    </svg>
  ),
}

const OS_LABELS = {
  mac: 'macOS',
  windows: 'Windows',
  linux: 'Linux',
  ios: 'iOS',
  android: 'Android',
  unknown: 'All Platforms',
}

export default function Hero() {
  const { os, download } = useOsDownload()

  return (
    <section className="hero bg-mesh" id="hero">
      {/* Ambient glow */}
      <div className="hero__glow anim-glow-pulse" aria-hidden="true" />

      <div className="section-container hero__container">
        {/* Top pill */}
        <div className="hero__pill" id="hero-intro-pill">
          <span className="hero__pill-dot anim-pulse" />
          <span>✨ Introducing Omnia Studio Code with Deep Context AI Engine</span>
          <span className="hero__pill-arrow">→</span>
        </div>

        {/* Main headline */}
        <h1 className="hero__headline">
          Code. Create.{' '}
          <span className="hero__headline-gradient">Ship.</span>
        </h1>

        {/* Subtitle */}
        <p className="hero__subtitle">
          Omnia Studio Code is a modern development environment built to help developers turn ideas into
          production-ready software — faster. An intelligent IDE for developers who want more from their code editor.
        </p>

        {/* CTA Buttons */}
        <div className="hero__ctas">
          {/* OS-aware primary download */}
          <a
            href={download.href}
            download={download.fileName || undefined}
            className="btn-primary hero__cta-primary"
            id="hero-download-btn"
          >
            {OS_ICONS[download.icon]}
            <span>{download.label}</span>
            {download.sublabel && (
              <span className="hero__cta-badge">{download.sublabel}</span>
            )}
          </a>

          {/* Secondary CTA */}
          <a href="#features" className="btn-secondary hero__cta-secondary" id="hero-explore-btn">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
              <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
            </svg>
            <span>Live Web Playground</span>
          </a>
        </div>

        {/* OS & platform indicator */}
        <div className="hero__platform-row">
          <span className="hero__platform-item hero__platform-item--active">
            <span className="hero__dot" />
            {OS_LABELS[os]} detected
          </span>
          <span className="hero__platform-sep">•</span>
          <span className="hero__platform-item">macOS (Apple Silicon &amp; Intel)</span>
          <span className="hero__platform-sep">•</span>
          <span className="hero__platform-item">Windows x64 / ARM64</span>
          <span className="hero__platform-sep">•</span>
          <span className="hero__platform-item">Linux (.deb, .rpm, tar.gz)</span>
        </div>

        {/* Performance trust pill */}
        <div className="hero__trust">
          <span className="hero__trust-item hero__trust-item--green">⚡ 12ms cold startup</span>
          <span className="hero__trust-divider">|</span>
          <span className="hero__trust-item">🦀 Built on Rust-core engine</span>
          <span className="hero__trust-divider">|</span>
          <span className="hero__trust-item hero__trust-item--violet">🔒 100% Privacy-First AI</span>
        </div>

        {/* === Floating IDE Mockup === */}
        <div className="hero__ide-wrap" id="hero-ide-mockup">
          {/* Halo */}
          <div className="hero__ide-halo" aria-hidden="true" />

          {/* Floating badges */}
          <div className="hero__badge hero__badge--tl anim-float">
            <span className="hero__badge-dot" />
            <span>⚡ Instant AST Indexing (140k LoC/s)</span>
          </div>
          <div className="hero__badge hero__badge--mr">
            <span>🧠</span>
            <span>128k Local Token Context</span>
          </div>
          <div className="hero__badge hero__badge--bl">
            <span>🔒</span>
            <span>Zero-Cloud Telemetry Mode: Active</span>
          </div>

          {/* IDE Window */}
          <div className="ide">
            {/* Titlebar */}
            <div className="ide__titlebar">
              <div className="ide__traffic-lights">
                <span className="ide__dot ide__dot--red" />
                <span className="ide__dot ide__dot--yellow" />
                <span className="ide__dot ide__dot--green" />
                <span className="ide__titlebar-title">
                  <img src={LOGO_URL} alt="mini icon" className="ide__titlebar-icon" />
                  omnia-workspace — src/ai/agent.ts
                </span>
              </div>
              <div className="ide__search-bar">
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                </svg>
                <span>Search files, symbols &amp; docs</span>
                <kbd>⌘K</kbd>
              </div>
              <div className="ide__status">
                <span className="ide__status-ready">
                  <span className="ide__dot ide__dot--green ide__dot--sm" />
                  Neural Engine Ready
                </span>
                <span className="ide__status-badge">Rust v1.78</span>
              </div>
            </div>

            {/* Body */}
            <div className="ide__body">
              {/* Activity Bar */}
              <div className="ide__activity-bar">
                <div className="ide__activity-top">
                  <button className="ide__activity-btn ide__activity-btn--active" title="Explorer">
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                    </svg>
                  </button>
                  <button className="ide__activity-btn" title="Search">
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                    </svg>
                  </button>
                  <div className="ide__activity-relative">
                    <button className="ide__activity-btn" title="Git">
                      <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                      </svg>
                    </button>
                    <span className="ide__activity-badge">3</span>
                  </div>
                  <button className="ide__activity-btn" title="Debug">
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                      <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                    </svg>
                  </button>
                </div>
                <button className="ide__activity-btn ide__activity-btn--ai anim-pulse" title="Omnia AI">
                  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                  </svg>
                </button>
              </div>

              {/* File Explorer */}
              <div className="ide__explorer">
                <div className="ide__explorer-header">EXPLORER <span>...</span></div>
                <div className="ide__file-tree">
                  <div className="ide__file-dir">▾ <span className="ide__file-icon ide__file-icon--folder">📁</span> src/</div>
                  <div className="ide__file-subtree">
                    <div className="ide__file-row">▸ 📁 auth/</div>
                    <div className="ide__file-row">▸ 📁 services/</div>
                    <div className="ide__file-row ide__file-row--active">
                      <span className="ide__lang-badge ide__lang-badge--ts">TS</span> agent.ts
                    </div>
                    <div className="ide__file-row">
                      <span className="ide__lang-badge ide__lang-badge--ts">TS</span> server.ts
                    </div>
                    <div className="ide__file-row">
                      <span className="ide__lang-badge ide__lang-badge--rs">RS</span> native_core.rs
                    </div>
                  </div>
                  <div className="ide__file-row">
                    <span className="ide__file-icon ide__file-icon--json">{'{}'}</span> package.json
                  </div>
                  <div className="ide__file-row">
                    <span className="ide__file-icon ide__file-icon--config">⚡</span> omnia.config.ts
                  </div>
                </div>
              </div>

              {/* Editor */}
              <div className="ide__editor">
                {/* Tabs */}
                <div className="ide__tabs">
                  <div className="ide__tab ide__tab--active">
                    <span className="ide__lang-badge ide__lang-badge--ts">TS</span>
                    <span>agent.ts</span>
                    <span className="ide__tab-close">×</span>
                  </div>
                  <div className="ide__tab">
                    <span className="ide__lang-badge ide__lang-badge--ts">TS</span>
                    <span>server.ts</span>
                  </div>
                  <div className="ide__tab">
                    <span className="ide__lang-badge ide__lang-badge--rs">RS</span>
                    <span>native_core.rs</span>
                  </div>
                </div>

                {/* Code */}
                <div className="ide__code">
                  <div className="ide__line"><span className="ide__ln">1</span><span><span className="syn-keyword">import</span> {`{ createOmniaEngine, NeuralContext }`} <span className="syn-keyword">from</span> <span className="syn-string">"@omnia-studio/core"</span>;</span></div>
                  <div className="ide__line"><span className="ide__ln">2</span><span className="syn-comment">// Autonomous agent pipeline with real-time semantic indexing</span></div>
                  <div className="ide__line"><span className="ide__ln">3</span><span><span className="syn-keyword">export const</span> <span className="syn-func">app</span> = <span className="syn-func">createOmniaEngine</span>({'({'}</span></div>
                  <div className="ide__line"><span className="ide__ln">4</span><span className="ide__indent"><span className="syn-prop">name</span>: <span className="syn-string">"Omnia Studio Code"</span>,</span></div>
                  <div className="ide__line"><span className="ide__ln">5</span><span className="ide__indent"><span className="syn-prop">mode</span>: <span className="syn-string">"intelligent-agent"</span>,</span></div>
                  <div className="ide__line"><span className="ide__ln">6</span><span className="ide__indent"><span className="syn-prop">telemetry</span>: <span className="syn-keyword">false</span>,</span></div>
                  <div className="ide__line"><span className="ide__ln">7</span><span className="ide__indent"><span className="syn-prop">latencyTarget</span>: <span className="syn-string">"sub-10ms"</span></span></div>
                  <div className="ide__line"><span className="ide__ln">8</span><span>{'});'}</span></div>
                  <div className="ide__line"><span className="ide__ln">9</span><span></span></div>
                  <div className="ide__line"><span className="ide__ln">10</span><span><span className="syn-keyword">export async function</span> <span className="syn-func">optimizePipeline</span>(<span className="syn-param">ctx</span>: <span className="syn-type">NeuralContext</span>) {'{'}</span></div>
                  <div className="ide__line"><span className="ide__ln">11</span><span className="ide__indent"><span className="syn-keyword">const</span> intent = <span className="syn-keyword">await</span> ctx.<span className="syn-func">resolveIntent</span>{'({ deepAnalysis: '}<span className="syn-keyword">true</span> {'});'}</span></div>
                  <div className="ide__line ide__line--ghost">
                    <span className="ide__ln ide__ln--ghost">12</span>
                    <span className="ide__ghost-text">
                      return app.streamSolution(intent);
                      <span className="ide__ghost-pill">Tab to accept ⇥</span>
                    </span>
                  </div>
                  <div className="ide__line"><span className="ide__ln">13</span><span>{'}'}</span></div>
                </div>

                {/* Terminal */}
                <div className="ide__terminal">
                  <div className="ide__terminal-header">
                    <div className="ide__terminal-tabs">
                      <span className="ide__terminal-tab ide__terminal-tab--active">Terminal</span>
                      <span className="ide__terminal-tab">Output</span>
                      <span className="ide__terminal-tab">Problems (0)</span>
                      <span className="ide__terminal-tab">Neural Log</span>
                    </div>
                    <span className="ide__terminal-info">zsh • node v22.4</span>
                  </div>
                  <div className="ide__terminal-body">
                    <p><span className="ide__t-prompt">➜</span> <span className="ide__t-path">~/omnia-workspace</span> <span className="ide__t-branch">git:(main)</span> pnpm run test:fast</p>
                    <p className="ide__t-pass">✓ PASS src/ai/agent.test.ts (24 tests)</p>
                    <p className="ide__t-pass">✓ PASS src/core/ast-indexer.test.ts (118 tests)</p>
                    <p className="ide__t-summary">Test Suites: <span className="ide__t-pass">2 passed</span>, 2 total | <span className="ide__t-pass">✓ 142 tests passed in 0.84s</span></p>
                  </div>
                </div>
              </div>

              {/* AI Panel */}
              <div className="ide__ai-panel">
                <div className="ide__ai-header">
                  <span className="ide__ai-title">Omnia Copilot Prime</span>
                  <span className="ide__ai-model">Praxiom 2.0</span>
                </div>
                <div className="ide__ai-chat">
                  <div className="ide__chat-user">
                    <p className="ide__chat-label">Developer:</p>
                    <p>"Find why authentication is failing on token renewal under high concurrency."</p>
                  </div>
                  <div className="ide__chat-ai">
                    <div className="ide__chat-ai-header">
                      <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
                      </svg>
                      <span>Root cause diagnosed:</span>
                    </div>
                    <p className="ide__chat-ai-body">Found 3 race conditions in <code>jwt.verify()</code>. Applying atomic refresh locks with redis token pool.</p>
                    <div className="ide__diff-box">
                      <div className="ide__diff-del">- await redis.set(tokenKey, true)</div>
                      <div className="ide__diff-add">+ await redis.set(tokenKey, true, 'NX', 'EX', 60)</div>
                    </div>
                    <div className="ide__chat-actions">
                      <button className="ide__btn-accept">Accept Change</button>
                      <button className="ide__btn-diff">Diff</button>
                    </div>
                  </div>
                </div>
                <div className="ide__ai-input">
                  <input type="text" placeholder="Ask Omnia anything or generate code..." className="ide__ai-text" />
                  <button className="ide__ai-send">↵</button>
                </div>
              </div>
            </div>

            {/* Status Bar */}
            <div className="ide__statusbar">
              <div className="ide__statusbar-left">
                <span className="ide__statusbar-branch">
                  <svg width="10" height="10" fill="currentColor" viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>
                  main*
                </span>
                <span>0 errors, 0 warnings</span>
                <span className="ide__statusbar-fps">⚡ 120 FPS Native Metal Canvas</span>
              </div>
              <div className="ide__statusbar-right">
                <span>UTF-8</span>
                <span>TypeScript 5.5</span>
                <span className="ide__statusbar-space">Space: 2</span>
                <span className="ide__statusbar-index">Omnia Index: 100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
