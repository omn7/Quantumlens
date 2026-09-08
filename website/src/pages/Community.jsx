import { ExternalLink, Heart, GitBranch, Star, Package, Scale, Users, ArrowRight } from 'lucide-react'

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

export default function Community() {
  return (
    <main style={{ padding: '4rem 0 6rem', marginTop: '80px' }}>
      <div className="container">

        <div className="section-header">
          <div className="technical-stamp">
            <Heart size={13} style={{ color: 'var(--color-primary)' }} />
            OPEN SOURCE COMMUNITY
          </div>
          <h2 className="section-title">Built in the Open</h2>
          <p className="section-subtitle">
            QuantumLens is free, open-source software licensed under MIT. Contributions, security rules, and feature requests are welcome.
          </p>
        </div>

        {/* ─── Platform Cards ─── */}
        <div className="grid-3" style={{ marginBottom: '4rem' }}>
          <div className="feature-card glass-card">
            <div className="feature-icon-wrapper">
              <GithubIcon size={22} />
            </div>
            <h3>GitHub Repository</h3>
            <p style={{ marginBottom: '1.5rem' }}>Browse source code, submit pull requests, report issues, and star the project on GitHub.</p>
            <a href="https://github.com/quantumlens/quantumlens" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm flex items-center gap-1">
              <GithubIcon size={14} /> View on GitHub
            </a>
          </div>

          <div className="feature-card glass-card">
            <div className="feature-icon-wrapper">
              <Package size={22} />
            </div>
            <h3>npm Registry</h3>
            <p style={{ marginBottom: '1.5rem' }}>Inspect published QuantumLens packages and CLI version release notes on npm.</p>
            <a href="https://www.npmjs.com/package/quantumlens" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm flex items-center gap-1">
              <ExternalLink size={14} /> View on npm
            </a>
          </div>

          <div className="feature-card glass-card">
            <div className="feature-icon-wrapper">
              <Scale size={22} />
            </div>
            <h3>MIT License</h3>
            <p style={{ marginBottom: '1.5rem' }}>Use, modify, and distribute freely. No vendor lock-in. Enterprise-friendly open-source licensing.</p>
            <a href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm flex items-center gap-1">
              <ExternalLink size={14} /> View License
            </a>
          </div>
        </div>

        {/* ─── Contributing Section ─── */}
        <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '4rem' }}>
          <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 420px' }}>
              <div className="technical-stamp" style={{ marginBottom: '1rem' }}>
                <GitBranch size={13} style={{ color: 'var(--color-primary)' }} />
                CONTRIBUTING
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 400, marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
                Help Shape Post-Quantum Migration Tools
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                We welcome contributions of all types — scanner rules, 5-area blast radius audit rules, CBOM schema enhancements, documentation fixes, and feature requests.
              </p>
              <ol style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.8, paddingLeft: '1.25rem' }}>
                <li>Fork the repository on GitHub</li>
                <li>Create a feature branch: <code style={{ backgroundColor: 'var(--bg-inner)', padding: '0.2rem 0.4rem', border: '1px solid var(--border-light)', color: 'var(--color-primary)' }}>git checkout -b feat/your-feature</code></li>
                <li>Commit your changes with concise messages</li>
                <li>Push and submit a Pull Request</li>
              </ol>
            </div>

            <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { icon: <Star size={18} />, label: 'Star on GitHub', desc: 'Show project support', href: 'https://github.com/quantumlens/quantumlens' },
                { icon: <GitBranch size={18} />, label: 'Fork Repository', desc: 'Start contributing code', href: 'https://github.com/quantumlens/quantumlens/fork' },
                { icon: <Users size={18} />, label: 'Discussions', desc: 'Ask questions & discuss ideas', href: 'https://github.com/quantumlens/quantumlens/discussions' },
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="glass-card" 
                  style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}
                >
                  <div style={{ width: 38, height: 38, border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-inner)', color: 'var(--color-primary)', flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{item.label}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                  </div>
                  <ArrowRight size={16} style={{ color: 'var(--text-muted)' }} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ─── Roadmap ─── */}
        <div className="section-header" style={{ marginBottom: '2.5rem' }}>
          <div className="technical-stamp">
            <Star size={13} style={{ color: 'var(--color-primary)' }} />
            ROADMAP
          </div>
          <h2 className="section-title">What's Coming Next</h2>
        </div>
        
        <div className="grid-2">
          {[
            { title: 'CI/CD GitHub Actions & GitLab Plugin', desc: 'Continuous post-quantum cryptographic posture auditing in automated build runners.', badge: 'Planned' },
            { title: 'SPDX & CycloneDX SBOM Federation', desc: 'Merge CBOM cryptographic outputs into enterprise supply-chain software bills of materials.', badge: 'Planned' },
            { title: 'Automated Compliance PDF Export', desc: 'One-click compliance reports mapped to NIST SP 1800-38B, CNSA 2.0, and ISO/IEC controls.', badge: 'In Progress' },
            { title: 'Multi-Repository Org Scanner', desc: 'Scan and aggregate cryptographic risk across enterprise GitHub organizations.', badge: 'Planned' },
          ].map((item, i) => (
            <div key={i} className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>{item.title}</h4>
                <span className={`badge ${item.badge === 'In Progress' ? 'badge-warning' : 'badge-info'}`}>{item.badge}</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}
