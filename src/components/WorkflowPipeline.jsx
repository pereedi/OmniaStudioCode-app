import React from 'react'
import './WorkflowPipeline.css'

const STEPS = [
  { id: 1, icon: '💡', label: 'Ideate', desc: 'Describe your idea in plain language to Omnia.' },
  { id: 2, icon: '🏗️', label: 'Scaffold', desc: 'AI generates full project boilerplate in seconds.' },
  { id: 3, icon: '⚙️', label: 'Code', desc: 'Write and iterate with deep AI context awareness.' },
  { id: 4, icon: '🧪', label: 'Test', desc: 'Auto-generated tests validate every path and edge case.' },
  { id: 5, icon: '🔍', label: 'Review', desc: 'Visual diffs, PR integration, and co-pilot review.' },
  { id: 6, icon: '🚀', label: 'Deploy', desc: 'One-click deploy to Vercel, AWS, Railway, or Kubernetes.' },
]

export default function WorkflowPipeline() {
  return (
    <section className="workflow" id="workflow">
      <div className="section-container">
        <div className="workflow__header">
          <span className="section-tag">From Idea to Production</span>
          <h2 className="section-title">Streamlined workflow without the context switching.</h2>
          <p className="section-subtitle">
            Stay in the zone. Everything from ideation to production edge deployment is
            orchestrated right inside Omnia Studio Code.
          </p>
        </div>

        <div className="workflow__pipeline">
          {STEPS.map((step, i) => (
            <React.Fragment key={step.id}>
              <div className="workflow-step glass-card" id={`workflow-step-${step.id}`}>
                <div className="workflow-step__num">{step.id}</div>
                <div className="workflow-step__icon">{step.icon}</div>
                <div className="workflow-step__label">{step.label}</div>
                <p className="workflow-step__desc">{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="workflow__arrow" aria-hidden="true">→</div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
