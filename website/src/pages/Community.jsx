import { Link } from 'react-router-dom'
import { 
  ExternalLink, Heart, GitBranch, Star, Package, Scale, Users, 
  ArrowRight, Shield, CheckCircle2, MessageSquare, BookOpen, 
  Terminal, Sparkles, AlertCircle, Code2, Layers, Download
} from 'lucide-react'
import SpotlightCard from '../components/SpotlightCard'
import CodeBlock from '../components/CodeBlock'
import './Community.css'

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
    <main className="community-page-container" style={{ padding: '2rem 0 6rem', marginTop: '80px' }}>
      <div className="container">

        {/* ─── BLOCK 1: Hero Header & Overview ─── */}
        <section className="community-block">
          <header className="community-hero">
            <div className="community-hero-badge">
              <span className="community-badge-dot" />
              <span className="community-badge-text">Open Source Ecosystem • Community Driven</span>
            </div>

            <h1 className="community-hero-title">
              <span className="community-title-large">Built in the Open.</span>
              <span className="community-title-small">Securing Post-Quantum Cryptography Together.</span>
            </h1>

            <p className="community-hero-desc">
              QuantumLens is free, open-source software licensed under MIT. We welcome cryptographic discovery rules, 
              AST grammar contributions, 5-Area Blast Radius enhancements, and community feedback.
            </p>

            <div className="community-stats-bar">
              <div className="community-stat-pill">
                <Code2 size={15} className="community-stat-icon" />
                <span>100% Offline Static AST Engine</span>
              </div>
              <div className="community-stat-pill">
                <Layers size={15} className="community-stat-icon" />
                <span>10+ Programming Languages</span>
              </div>
              <div className="community-stat-pill">
                <Shield size={15} className="community-stat-icon" />
                <span>OWASP CycloneDX v1.6 Standard</span>
              </div>
              <div className="community-stat-pill">
                <Scale size={15} className="community-stat-icon" />
                <span>MIT License (Zero Lock-In)</span>
              </div>
            </div>
          </header>
        </section>

        {/* ─── BLOCK 2: Platform & Ecosystem Cards (Spotlight Cards) ─── */}
        <section className="community-block">
          <div className="community-section-header">
            <div className="community-section-tag">
              <Star size={13} />
              <span>Official Repositories &amp; Distribution</span>
            </div>
            <h2 className="community-section-title">Open Source Infrastructure</h2>
            <p className="community-section-subtitle">
              Inspect source code, download verified distribution packages, and deploy QuantumLens across your development fleets.
            </p>
          </div>

          <div className="community-platform-grid">
            {/* Card 1: GitHub */}
            <SpotlightCard className="community-spotlight-card" spotlightColor="rgba(56, 189, 248, 0.25)">
              <div className="community-spotlight-inner">
                <div>
                  <div className="community-card-icon">
                    <GithubIcon size={24} />
                  </div>
                  <h3 className="community-card-title">GitHub Repository</h3>
                  <p className="community-card-desc">
                    Browse the core Python AST engine, submit pull requests for new ciphers, track security advisories, and star the project.
                  </p>
                  <div className="community-card-meta">
                    <span className="community-meta-badge">Python 3.10+</span>
                    <span className="community-meta-badge">CLI v1.6.0</span>
                    <span className="community-meta-badge">Open Pull Requests</span>
                  </div>
                </div>
                <a 
                  href="https://github.com/quantumlens/quantumlens" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="community-btn-action"
                >
                  <GithubIcon size={15} />
                  <span>View on GitHub</span>
                  <ExternalLink size={13} style={{ marginLeft: 'auto' }} />
                </a>
              </div>
            </SpotlightCard>

            {/* Card 2: PyPI / Package Registry */}
            <SpotlightCard className="community-spotlight-card" spotlightColor="rgba(99, 102, 241, 0.25)">
              <div className="community-spotlight-inner">
                <div>
                  <div className="community-card-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', borderColor: 'rgba(99, 102, 241, 0.3)', color: '#818cf8' }}>
                    <Package size={24} />
                  </div>
                  <h3 className="community-card-title">Package Registries</h3>
                  <p className="community-card-desc">
                    Official distribution packages published on Python PyPI and npm. Inspect release signatures, dependencies, and automated build wheels.
                  </p>
                  <div className="community-card-meta">
                    <span className="community-meta-badge">pip install quantumlens</span>
                    <span className="community-meta-badge">Pre-built Binaries</span>
                  </div>
                </div>
                <a 
                  href="https://pypi.org/project/quantumlens" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="community-btn-secondary"
                >
                  <Package size={15} />
                  <span>Inspect on PyPI</span>
                  <ExternalLink size={13} style={{ marginLeft: 'auto' }} />
                </a>
              </div>
            </SpotlightCard>

            {/* Card 3: MIT License */}
            <SpotlightCard className="community-spotlight-card" spotlightColor="rgba(168, 85, 247, 0.25)">
              <div className="community-spotlight-inner">
                <div>
                  <div className="community-card-icon" style={{ background: 'rgba(168, 85, 247, 0.1)', borderColor: 'rgba(168, 85, 247, 0.3)', color: '#a855f7' }}>
                    <Scale size={24} />
                  </div>
                  <h3 className="community-card-title">MIT License</h3>
                  <p className="community-card-desc">
                    Enterprise-friendly permissive open source licensing. Use, embed, and customize without licensing fees or proprietary vendor lock-in.
                  </p>
                  <div className="community-card-meta">
                    <span className="community-meta-badge">Commercial Use Allowed</span>
                    <span className="community-meta-badge">Zero Telemetry</span>
                  </div>
                </div>
                <a 
                  href="https://opensource.org/licenses/MIT" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="community-btn-secondary"
                >
                  <Scale size={15} />
                  <span>View License Terms</span>
                  <ExternalLink size={13} style={{ marginLeft: 'auto' }} />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* ─── BLOCK 3: How to Contribute (2-Column Architecture) ─── */}
        <section className="community-block">
          <div className="community-section-header">
            <div className="community-section-tag">
              <GitBranch size={13} />
              <span>Developer Contribution Flow</span>
            </div>
            <h2 className="community-section-title">Help Shape Post-Quantum Migration</h2>
            <p className="community-section-subtitle">
              Whether you are authoring new static AST rules, adding binary signatures, or refining documentation, here is how to get involved.
            </p>
          </div>

          <div className="community-contribute-grid">
            {/* Left Column: Detailed Step-by-Step Flow with Code */}
            <div className="community-contribute-main">
              <h3>Contributing Guide</h3>
              <p>
                QuantumLens follows a standard open-source GitHub fork-and-pull workflow. Every rule addition is validated against unit test suites covering classical algorithms and NIST FIPS 203/204 replacements.
              </p>

              <div className="community-steps-list">
                <div className="community-step-item">
                  <span className="community-step-num">01</span>
                  <div className="community-step-text">
                    <strong>Fork &amp; Clone:</strong> Fork the official repository and clone your personal remote locally.
                  </div>
                </div>

                <div className="community-step-item">
                  <span className="community-step-num">02</span>
                  <div className="community-step-text">
                    <strong>Create Feature Branch:</strong> Branch off <code>main</code> with a descriptive branch name (e.g., <code>feat/golang-rsa-rules</code>).
                  </div>
                </div>

                <div className="community-step-item">
                  <span className="community-step-num">03</span>
                  <div className="community-step-text">
                    <strong>Run Tests &amp; Audits:</strong> Verify detection heuristics using the CLI scan engine against sample repos.
                  </div>
                </div>

                <div className="community-step-item">
                  <span className="community-step-num">04</span>
                  <div className="community-step-text">
                    <strong>Submit Pull Request:</strong> Open a PR with clear documentation of your rules and test coverage.
                  </div>
                </div>
              </div>

              <CodeBlock 
                language="bash" 
                filename="terminal" 
                code={`# Clone your fork and install dependencies
git clone https://github.com/<your-username>/quantumlens.git
cd quantumlens
pip install -e .

# Create feature branch and run tests
git checkout -b feat/new-cryptographic-rule
pytest tests/ -v`} 
              />
            </div>

            {/* Right Column: Fast-Track Action Cards */}
            <div className="community-actions-col">
              <a 
                href="https://github.com/quantumlens/quantumlens" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="community-action-card"
              >
                <div className="community-action-icon">
                  <Star size={20} />
                </div>
                <div className="community-action-info">
                  <div className="community-action-title">Star on GitHub</div>
                  <div className="community-action-desc">Support the project and help more security engineers find it.</div>
                </div>
                <ArrowRight size={16} className="community-action-arrow" />
              </a>

              <a 
                href="https://github.com/quantumlens/quantumlens/fork" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="community-action-card"
              >
                <div className="community-action-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8', borderColor: 'rgba(99, 102, 241, 0.25)' }}>
                  <GitBranch size={20} />
                </div>
                <div className="community-action-info">
                  <div className="community-action-title">Fork Repository</div>
                  <div className="community-action-desc">Create your personal fork to author new AST detection patterns.</div>
                </div>
                <ArrowRight size={16} className="community-action-arrow" />
              </a>

              <a 
                href="https://github.com/quantumlens/quantumlens/discussions" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="community-action-card"
              >
                <div className="community-action-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.25)' }}>
                  <Users size={20} />
                </div>
                <div className="community-action-info">
                  <div className="community-action-title">Join Discussions</div>
                  <div className="community-action-desc">Discuss post-quantum migration benchmarks and NIST standards.</div>
                </div>
                <ArrowRight size={16} className="community-action-arrow" />
              </a>

              <Link to="/docs" className="community-action-card">
                <div className="community-action-icon" style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', borderColor: 'rgba(168, 85, 247, 0.25)' }}>
                  <BookOpen size={20} />
                </div>
                <div className="community-action-info">
                  <div className="community-action-title">Technical Documentation</div>
                  <div className="community-action-desc">Explore AST scanner internals, Mosca formulas, and REST APIs.</div>
                </div>
                <ArrowRight size={16} className="community-action-arrow" />
              </Link>
            </div>
          </div>
        </section>

        {/* ─── BLOCK 4: Strategic Roadmap & Engineering Milestones ─── */}
        <section className="community-block">
          <div className="community-section-header">
            <div className="community-section-tag">
              <Sparkles size={13} />
              <span>Project Roadmap</span>
            </div>
            <h2 className="community-section-title">What's Coming Next</h2>
            <p className="community-section-subtitle">
              Prioritized engineering milestones driven by DevSecOps feedback and NIST post-quantum compliance timelines.
            </p>
          </div>

          <div className="community-roadmap-grid">
            <div className="community-roadmap-card">
              <div>
                <div className="community-roadmap-top">
                  <h4 className="community-roadmap-title">CI/CD GitHub Actions &amp; GitLab Plugin</h4>
                  <span className="community-roadmap-badge badge-planned">Planned</span>
                </div>
                <p className="community-roadmap-desc">
                  Automated post-quantum cryptographic posture auditing executed directly within PR pipelines, blocking regressions before merge.
                </p>
              </div>
              <div className="community-roadmap-footer">
                <span className="community-roadmap-dot" />
                <span>Target: Q4 2026 Release Cycle</span>
              </div>
            </div>

            <div className="community-roadmap-card">
              <div>
                <div className="community-roadmap-top">
                  <h4 className="community-roadmap-title">SPDX &amp; CycloneDX SBOM Federation</h4>
                  <span className="community-roadmap-badge badge-in-progress">In Progress</span>
                </div>
                <p className="community-roadmap-desc">
                  Unified aggregation of Cryptographic Bills of Materials (CBOM) with upstream enterprise Software Bills of Materials (SBOM).
                </p>
              </div>
              <div className="community-roadmap-footer">
                <span className="community-roadmap-dot" style={{ background: '#f59e0b' }} />
                <span>Status: Active Implementation</span>
              </div>
            </div>

            <div className="community-roadmap-card">
              <div>
                <div className="community-roadmap-top">
                  <h4 className="community-roadmap-title">Automated Compliance PDF Export</h4>
                  <span className="community-roadmap-badge badge-in-progress">In Progress</span>
                </div>
                <p className="community-roadmap-desc">
                  One-click executive compliance reporting mapped to NIST SP 1800-38B, CNSA 2.0 timelines, and ISO/IEC post-quantum security controls.
                </p>
              </div>
              <div className="community-roadmap-footer">
                <span className="community-roadmap-dot" style={{ background: '#f59e0b' }} />
                <span>Status: Beta Preview Testing</span>
              </div>
            </div>

            <div className="community-roadmap-card">
              <div>
                <div className="community-roadmap-top">
                  <h4 className="community-roadmap-title">Multi-Repository Organization Scanner</h4>
                  <span className="community-roadmap-badge badge-exploring">Exploring</span>
                </div>
                <p className="community-roadmap-desc">
                  Parallelized scanner orchestrator to discover classical ciphers and aggregate risk scores across hundreds of organization repos simultaneously.
                </p>
              </div>
              <div className="community-roadmap-footer">
                <span className="community-roadmap-dot" style={{ background: '#818cf8' }} />
                <span>Architecture RFC Open</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── BLOCK 5: Support & Community Banner ─── */}
        <section className="community-block" style={{ paddingBottom: '1rem' }}>
          <div className="community-banner">
            <div className="community-banner-text">
              <h3>Have Questions or Discovered a Vulnerability?</h3>
              <p>
                Our community is dedicated to safe, transparent cryptographic disclosure. Open an issue on GitHub or reach out to our security team.
              </p>
            </div>
            <div className="community-banner-actions">
              <a 
                href="https://github.com/quantumlens/quantumlens/issues" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="community-btn-action"
                style={{ width: 'auto' }}
              >
                <AlertCircle size={15} />
                <span>Open an Issue</span>
              </a>
              <Link 
                to="/docs" 
                className="community-btn-secondary"
                style={{ width: 'auto' }}
              >
                <BookOpen size={15} />
                <span>Read Docs</span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </main>
  )
}
