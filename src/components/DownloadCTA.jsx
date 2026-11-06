import React, { useState } from 'react'
import { useOsDownload } from '../hooks/useOsDetect'
import './DownloadCTA.css'

const LOGO_URL = '/omnia-icon.png'

const ALL_DOWNLOADS = [
  {
    os: 'mac',
    icon: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13.97 3.37c.61-.75 1.04-1.8.92-2.85-.92.04-2.08.62-2.73 1.37-.58.67-.99 1.74-.86 2.76 1.03.08 2.06-.53 2.67-1.28z"/>
      </svg>
    ),
    label: 'Download for macOS',
    sublabel: 'Universal (.dmg)',
    href: '/downloads/OmniaStudioCode-1.0.0-macOS.dmg',
    fileName: 'OmniaStudioCode-1.0.0-macOS.dmg',
    primary: true,
  },
  {
    os: 'windows',
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4h-13.051M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.951-1.8"/>
      </svg>
    ),
    label: 'Windows (x64)',
    sublabel: '.exe installer',
    href: '/downloads/OmniaStudioCode-1.0.1-Setup.exe',
    fileName: 'OmniaStudioCode-1.0.1-Setup.exe',
  },
  {
    os: 'linux',
    icon: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
    label: 'Linux (.deb / .rpm)',
    sublabel: 'tar.gz available',
    href: '#download',
  },
]

export default function DownloadCTA() {
  const { os } = useOsDownload()
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText('curl -fsSL https://omniastudiocode.dev/install.sh | sh')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Sort downloads so user's OS is first and marked primary
  const sorted = [...ALL_DOWNLOADS].sort((a, b) => {
    if (a.os === os) return -1
    if (b.os === os) return 1
    return 0
  }).map((d, i) => ({ ...d, primary: i === 0 }))

  return (
    <section className="download-cta" id="download">
      {/* Halo */}
      <div className="download-cta__halo" aria-hidden="true" />

      <div className="section-container download-cta__inner">
        <div className="download-cta__card glass-card">
          <img src={LOGO_URL} alt="Omnia Studio Code Icon" className="download-cta__logo" />
          <h2 className="download-cta__title">Ready to code differently?</h2>
          <p className="download-cta__subtitle">
            Download Omnia Studio Code today. Free for individual developers,
            open source contributors, and students.
          </p>

          {/* Download buttons */}
          <div className="download-cta__buttons">
            {sorted.map((dl) => (
              <a
                key={dl.os}
                href={dl.href}
                download={dl.fileName || undefined}
                className={`download-cta__btn ${dl.primary ? 'download-cta__btn--primary' : 'download-cta__btn--secondary'}`}
                id={`download-${dl.os}`}
              >
                <span className="download-cta__btn-icon">{dl.icon}</span>
                <span>{dl.label}</span>
                {dl.primary && dl.sublabel && (
                  <span className="download-cta__btn-badge">{dl.sublabel}</span>
                )}
              </a>
            ))}
          </div>

          {/* CLI Install */}
          <div className="download-cta__cli">
            <div className="download-cta__cli-box">
              <span className="download-cta__cli-cmd">curl -fsSL https://omniastudiocode.dev/install.sh | sh</span>
              <button className="download-cta__cli-copy" onClick={handleCopy} id="cli-copy-btn">
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <p className="download-cta__cli-note">SHA-256 Checksum verified on all distributed release binaries</p>
          </div>
        </div>
      </div>
    </section>
  )
}
