import React from 'react'
import './AiShowcase.css'

const AI_CAPABILITIES = [
  {
    id: 'multifile',
    icon: '✦',
    title: 'Project-Aware Multi-File Editing',
    desc: 'Say "refactor user auth to OAuth2 with Google and GitHub". Omnia updates routes, DB migrations, env specs, and unit tests in one single click.',
    active: true,
  },
  {
    id: 'local-ai',
    icon: '⚡',
    title: 'Local Zero-Data Leakage Engine',
    desc: 'Optionally run state-of-the-art quantized LLMs (Llama 3, DeepSeek-Coder, Qwen) 100% locally on your Apple Silicon Neural Engine or NVIDIA RTX GPU.',
  },
  {
    id: 'test-gen',
    icon: '🧪',
    title: 'Autonomous Test Generation',
    desc: 'Detects edge cases, null pointers, and missing coverage paths automatically while you code, generating complete Jest/Vitest or Cargo test suites.',
  },
  {
    id: 'nl-terminal',
    icon: '💬',
    title: 'Natural Language Terminal',
    desc: 'Run complex bash / docker pipelines by describing the goal in English. Omnia outputs the command with security bounds checking.',
  },
]

export default function AiShowcase() {
  return (
    <section className="ai-showcase" id="ai-engine">
      <div className="ai-showcase__glow" aria-hidden="true" />
      <div className="section-container">
        <div className="ai-showcase__header">
          <span className="section-tag">AI-Native Development</span>
          <h2 className="section-title">Build with intelligence, not just auto-complete.</h2>
          <p className="section-subtitle">
            AI that understands your entire codebase, your database schemas,
            your microservices, and what you are trying to ship.
          </p>
        </div>
        <div className="ai-showcase__grid">
          {/* Left: Capability Cards */}
          <div className="ai-showcase__left">
            {AI_CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className={`ai-cap-card ${cap.active ? 'ai-cap-card--active' : ''}`}
                id={`ai-cap-${cap.id}`}
              >
                <div className="ai-cap-card__icon">{cap.icon}</div>
                <div>
                  <h4 className="ai-cap-card__title">{cap.title}</h4>
                  <p className="ai-cap-card__desc">{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Diff Visualizer */}
          <div className="ai-diff-panel glass-card">
            <div className="ai-diff-panel__header">
              <div className="ai-diff-panel__title">
                <span className="ai-diff-panel__dot" />
                <span>Omnia Neural Action: Multi-File Synchronizer</span>
              </div>
              <span className="ai-diff-panel__staged">3 files staged</span>
            </div>

            {/* File List */}
            <div className="ai-diff-files">
              {[
                { name: 'src/auth/session.ts', change: '+42 lines / -12 lines', active: true },
                { name: 'prisma/schema.prisma', change: '+1 model added' },
                { name: 'tests/auth.test.ts', change: '+6 new assertions' },
              ].map((file) => (
                <div key={file.name} className={`ai-diff-file ${file.active ? 'ai-diff-file--active' : ''}`}>
                  <div className="ai-diff-file__name">{file.name}</div>
                  <div className="ai-diff-file__change">{file.change}</div>
                </div>
              ))}
            </div>

            {/* Diff Window */}
            <div className="ai-diff-code">
              <div className="ai-diff-code__comment">// Comparing workspace head against AI proposed patch</div>
              <div className="ai-diff-code__context">export async function validateSession(token: string) {'{'}</div>
              <div className="ai-diff-code__del">- const user = await db.user.findUnique({'{ where: { oldToken: token } }'});</div>
              <div className="ai-diff-code__add">+ const session = await cache.getOrSet(`session:${'{token}'}`, () =&gt; db.session.validate(token), {'{ ttl: 3600 }'});</div>
              <div className="ai-diff-code__add">+ if (!session?.isValid) throw new SecurityRevocationError("Revoked Session ID");</div>
              <div className="ai-diff-code__context ai-diff-code__context--indent">return session.user;</div>
              <div className="ai-diff-code__context">{'}'}</div>
            </div>

            {/* Action Bar */}
            <div className="ai-diff-actions">
              <span className="ai-diff-actions__confidence">
                Confidence Score: <strong>99.4% (Deterministic AST Validated)</strong>
              </span>
              <div className="ai-diff-actions__btns">
                <button className="ai-diff-actions__reject">Reject</button>
                <button className="ai-diff-actions__apply">Apply All Changes (⌘↵)</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
