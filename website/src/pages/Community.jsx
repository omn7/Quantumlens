import { Link } from 'react-router-dom'
import { 
  ExternalLink, ArrowRight, Shield, CheckCircle2, MessageSquare, BookOpen, 
  Terminal, Sparkles, AlertCircle, Code2, Layers, Cpu, Users, GitBranch,
  GitPullRequest, Bug, Star, ShieldCheck, Check
} from 'lucide-react'
import { 
  SiGithub, SiPypi, SiPython, SiNpm, SiDiscord, SiDocker, SiGit
} from 'react-icons/si'
import { FaScaleBalanced, FaCodeFork } from 'react-icons/fa6'
import SpotlightCard from '../components/SpotlightCard'
import CodeBlock from '../components/CodeBlock'
import './Community.css'

export default function Community() {
  return (
    <main className="community-page-container" style={{ padding: '2rem 0 6rem', marginTop: '80px' }}>
      <div className="container">

        {/* ─── BLOCK 1: Hero Header & Ecosystem Metrics ─── */}
        <section className="community-block">
          <header className="community-hero">
            <div className="community-hero-badge">
              <span className="community-badge-dot" />
              <span className="community-badge-text">v1.6.0 Stable Release • Zero Telemetry • MIT Permissive</span>
            </div>

            <h1 className="community-hero-title">
              <span className="community-title-large">Open Source Developer Community</span>
              <span className="community-title-small">Build, audit, and extend post-quantum cryptographic discovery.</span>
            </h1>

            <p className="community-hero-desc">
              QuantumLens is an independent, 100% offline cryptographic posture scanner built under the MIT license. 
              We collaborate openly on Tree-sitter AST visitors, NIST FIPS 203/204 cryptographic signatures, and OWASP CycloneDX v1.6 CBOM standards.
            </p>

            <div className="community-stats-bar">
              <div className="community-stat-pill">
                <SiGithub size={14} className="community-stat-brand" />
                <span>GitHub: Active Open Source</span>
              </div>
              <div className="community-stat-pill">
                <SiPython size={14} className="community-stat-brand" style={{ color: '#38bdf8' }} />
                <span>Python 3.10+ / PyPI</span>
              </div>
              <div className="community-stat-pill">
                <SiNpm size={15} className="community-stat-brand" style={{ color: '#f43f5e' }} />
                <span>npm CLI v1.6.0</span>
              </div>
              <div className="community-stat-pill">
                <FaScaleBalanced size={14} className="community-stat-brand" style={{ color: '#a855f7' }} />
                <span>MIT License (Zero Lock-In)</span>
              </div>
            </div>
          </header>
        </section>

        {/* ─── BLOCK 2: Official Distribution Channels (6 Spotlight Cards) ─── */}
        <section className="community-block">
          <div className="community-section-header">
            <div className="community-section-tag">
              <Layers size={13} />
              <span>Official Distribution Channels</span>
            </div>
            <h2 className="community-section-title">Ecosystem &amp; Distribution</h2>
            <p className="community-section-subtitle">
              Inspect source code, download verified packages, and collaborate directly across official open-source channels.
            </p>
          </div>

          <div className="community-platform-grid">
            {/* Card 1: GitHub */}
            <SpotlightCard className="community-spotlight-card" spotlightColor="rgba(56, 189, 248, 0.25)">
              <div className="community-spotlight-inner">
                <div>
                  <div className="community-card-icon" style={{ background: 'rgba(56, 189, 248, 0.1)', borderColor: 'rgba(56, 189, 248, 0.3)', color: '#38bdf8' }}>
                    <SiGithub size={24} />
                  </div>
                  <h3 className="community-card-title">GitHub Repository</h3>
                  <p className="community-card-desc">
                    Access the open core engine, Tree-sitter visitors, detection rules, automated test suites, and issue tracker.
                  </p>
                  <div className="community-card-meta">
                    <span className="community-meta-badge">Python 3.10+</span>
                    <span className="community-meta-badge">CI Workflows</span>
                    <span className="community-meta-badge">Open PRs</span>
                  </div>
                </div>
                <a 
                  href="https://github.com/quantumlens/quantumlens" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="community-btn-action"
                >
                  <SiGithub size={15} />
                  <span>View on GitHub</span>
                  <ExternalLink size={13} style={{ marginLeft: 'auto' }} />
                </a>
              </div>
            </SpotlightCard>

            {/* Card 2: PyPI */}
            <SpotlightCard className="community-spotlight-card" spotlightColor="rgba(99, 102, 241, 0.25)">
              <div className="community-spotlight-inner">
                <div>
                  <div className="community-card-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', borderColor: 'rgba(99, 102, 241, 0.3)', color: '#818cf8' }}>
                    <SiPypi size={24} />
                  </div>
                  <h3 className="community-card-title">Python Package Index</h3>
                  <p className="community-card-desc">
                    Verified pip distribution wheels for standalone CLI execution or programmatic library integration in test suites.
                  </p>
                  <div className="community-card-meta">
                    <span className="community-meta-badge">pip install quantumlens</span>
                    <span className="community-meta-badge">Wheels / sdist</span>
                    <span className="community-meta-badge">v1.6.0</span>
                  </div>
                </div>
                <a 
                  href="https://pypi.org/project/quantumlens" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="community-btn-secondary"
                >
                  <SiPypi size={15} />
                  <span>Inspect on PyPI</span>
                  <ExternalLink size={13} style={{ marginLeft: 'auto' }} />
                </a>
              </div>
            </SpotlightCard>

            {/* Card 3: NPM */}
            <SpotlightCard className="community-spotlight-card" spotlightColor="rgba(244, 63, 94, 0.25)">
              <div className="community-spotlight-inner">
                <div>
                  <div className="community-card-icon" style={{ background: 'rgba(244, 63, 94, 0.1)', borderColor: 'rgba(244, 63, 94, 0.3)', color: '#f43f5e' }}>
                    <SiNpm size={24} />
                  </div>
                  <h3 className="community-card-title">NPM CLI Distribution</h3>
                  <p className="community-card-desc">
                    Cross-platform npx launcher and package distribution for Node.js workflows and CI runners with zero native toolchain dependencies.
                  </p>
                  <div className="community-card-meta">
                    <span className="community-meta-badge">npx quantumlens scan</span>
                    <span className="community-meta-badge">CLI Binary</span>
                    <span className="community-meta-badge">Global Binary</span>
                  </div>
                </div>
                <a 
                  href="https://www.npmjs.com/package/quantumlens" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="community-btn-secondary"
                >
                  <SiNpm size={15} />
                  <span>View on npm</span>
                  <ExternalLink size={13} style={{ marginLeft: 'auto' }} />
                </a>
              </div>
            </SpotlightCard>

            {/* Card 4: Discord */}
            <SpotlightCard className="community-spotlight-card" spotlightColor="rgba(88, 101, 242, 0.25)">
              <div className="community-spotlight-inner">
                <div>
                  <div className="community-card-icon" style={{ background: 'rgba(88, 101, 242, 0.1)', borderColor: 'rgba(88, 101, 242, 0.3)', color: '#5865f2' }}>
                    <SiDiscord size={24} />
                  </div>
                  <h3 className="community-card-title">Discord Server</h3>
                  <p className="community-card-desc">
                    Real-time developer chat with maintainers. Discuss AST grammars, post-quantum NIST standards, and ask audit questions.
                  </p>
                  <div className="community-card-meta">
                    <span className="community-meta-badge">#rules-dev</span>
                    <span className="community-meta-badge">#standards</span>
                    <span className="community-meta-badge">Weekly Triage</span>
                  </div>
                </div>
                <a 
                  href="https://discord.gg/quantumlens" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="community-btn-secondary"
                >
                  <SiDiscord size={15} />
                  <span>Join Discord Community</span>
                  <ExternalLink size={13} style={{ marginLeft: 'auto' }} />
                </a>
              </div>
            </SpotlightCard>

            {/* Card 5: Docker Hub */}
            <SpotlightCard className="community-spotlight-card" spotlightColor="rgba(14, 165, 233, 0.25)">
              <div className="community-spotlight-inner">
                <div>
                  <div className="community-card-icon" style={{ background: 'rgba(14, 165, 233, 0.1)', borderColor: 'rgba(14, 165, 233, 0.3)', color: '#0ea5e9' }}>
                    <SiDocker size={24} />
                  </div>
                  <h3 className="community-card-title">Docker Hub Images</h3>
                  <p className="community-card-desc">
                    Hardened, lightweight container images built for GitLab CI, GitHub Actions, and self-hosted container runners.
                  </p>
                  <div className="community-card-meta">
                    <span className="community-meta-badge">docker pull</span>
                    <span className="community-meta-badge">Alpine Linux</span>
                    <span className="community-meta-badge">Multi-Arch</span>
                  </div>
                </div>
                <a 
                  href="https://hub.docker.com/r/quantumlens/scanner" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="community-btn-secondary"
                >
                  <SiDocker size={15} />
                  <span>Inspect Container</span>
                  <ExternalLink size={13} style={{ marginLeft: 'auto' }} />
                </a>
              </div>
            </SpotlightCard>

            {/* Card 6: MIT License */}
            <SpotlightCard className="community-spotlight-card" spotlightColor="rgba(168, 85, 247, 0.25)">
              <div className="community-spotlight-inner">
                <div>
                  <div className="community-card-icon" style={{ background: 'rgba(168, 85, 247, 0.1)', borderColor: 'rgba(168, 85, 247, 0.3)', color: '#a855f7' }}>
                    <FaScaleBalanced size={24} />
                  </div>
                  <h3 className="community-card-title">MIT License</h3>
                  <p className="community-card-desc">
                    Permissive, enterprise-friendly open source licensing. Free commercial, educational, and personal use with zero lock-in.
                  </p>
                  <div className="community-card-meta">
                    <span className="community-meta-badge">Commercial Use OK</span>
                    <span className="community-meta-badge">Zero Telemetry</span>
                    <span className="community-meta-badge">No Royalties</span>
                  </div>
                </div>
                <a 
                  href="https://opensource.org/licenses/MIT" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="community-btn-secondary"
                >
                  <FaScaleBalanced size={15} />
                  <span>Read License Terms</span>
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
              <SiGit size={13} />
              <span>Developer Contribution Architecture</span>
            </div>
            <h2 className="community-section-title">Author Rules &amp; Core Contributions</h2>
            <p className="community-section-subtitle">
              QuantumLens is built around modular Tree-sitter visitors and declarative rule dictionaries. Follow these concrete paths to contribute.
            </p>
          </div>

          <div className="community-contribute-grid">
            {/* Left Column: Technical Contribution Areas + Code Setup */}
            <div className="community-contribute-main">
              <h3>Developer Setup &amp; Workflow</h3>
              <p>
                All cryptographic heuristics evaluate 100% offline against static syntax trees. Contributors author AST patterns in Python or add Tree-sitter grammar visitors for targeted language parsers.
              </p>

              <div className="community-steps-list">
                <div className="community-step-item">
                  <span className="community-step-num">01</span>
                  <div className="community-step-text">
                    <strong>Fork &amp; Clone:</strong> Fork <code>quantumlens/quantumlens</code> on GitHub and configure your local development environment.
                  </div>
                </div>

                <div className="community-step-item">
                  <span className="community-step-num">02</span>
                  <div className="community-step-text">
                    <strong>Author Detection Rule:</strong> Add AST visitor patterns under <code>quantum_lens/rules/</code> with corresponding test fixtures.
                  </div>
                </div>

                <div className="community-step-item">
                  <span className="community-step-num">03</span>
                  <div className="community-step-text">
                    <strong>Run Test Suite:</strong> Validate detection heuristics with <code>pytest tests/ -v</code> and test against sample repositories.
                  </div>
                </div>

                <div className="community-step-item">
                  <span className="community-step-num">04</span>
                  <div className="community-step-text">
                    <strong>Submit Pull Request:</strong> Open a GitHub PR with rule documentation, test coverage, and benchmark results.
                  </div>
                </div>
              </div>

              <CodeBlock 
                language="bash" 
                filename="terminal" 
                code={`# 1. Clone your fork and navigate into the project
git clone https://github.com/<your-username>/quantumlens.git
cd quantumlens

# 2. Set up virtual environment and install dev dependencies
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\Activate.ps1
pip install -e ".[dev]"

# 3. Execute cryptographic test suite & AST verifier
pytest tests/ -v`} 
              />
            </div>

            {/* Right Column: Fast-Track Action Cards */}
            <div className="community-actions-col">
              <a 
                href="https://github.com/quantumlens/quantumlens/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="community-action-card"
              >
                <div className="community-action-icon" style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', borderColor: 'rgba(56, 189, 248, 0.25)' }}>
                  <Bug size={20} />
                </div>
                <div className="community-action-info">
                  <div className="community-action-title">Good First Issues</div>
                  <div className="community-action-desc">Beginner-friendly tasks curated for first-time contributors.</div>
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
                  <FaCodeFork size={18} />
                </div>
                <div className="community-action-info">
                  <div className="community-action-title">Fork Repository</div>
                  <div className="community-action-desc">Create your personal fork to implement AST detection visitors.</div>
                </div>
                <ArrowRight size={16} className="community-action-arrow" />
              </a>

              <a 
                href="https://github.com/quantumlens/quantumlens/blob/main/CONTRIBUTING.md" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="community-action-card"
              >
                <div className="community-action-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderColor: 'rgba(16, 185, 129, 0.25)' }}>
                  <BookOpen size={20} />
                </div>
                <div className="community-action-info">
                  <div className="community-action-title">Contributing Guide</div>
                  <div className="community-action-desc">Review coding conventions, commit standards, and rule schemas.</div>
                </div>
                <ArrowRight size={16} className="community-action-arrow" />
              </a>

              <a 
                href="https://github.com/quantumlens/quantumlens/discussions" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="community-action-card"
              >
                <div className="community-action-icon" style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', borderColor: 'rgba(168, 85, 247, 0.25)' }}>
                  <MessageSquare size={20} />
                </div>
                <div className="community-action-info">
                  <div className="community-action-title">Discussions &amp; RFCs</div>
                  <div className="community-action-desc">Propose new ciphers, discuss NIST standards, and share benchmarks.</div>
                </div>
                <ArrowRight size={16} className="community-action-arrow" />
              </a>
            </div>
          </div>
        </section>

        {/* ─── BLOCK 4: Technical Working RFCs & Architecture Records ─── */}
        <section className="community-block">
          <div className="community-section-header">
            <div className="community-section-tag">
              <Terminal size={13} />
              <span>Architecture Decision Records</span>
            </div>
            <h2 className="community-section-title">Active RFCs &amp; Technical Proposals</h2>
            <p className="community-section-subtitle">
              Open technical specifications guiding post-quantum cipher matching heuristics, CBOM serialization, and AST parser standards.
            </p>
          </div>

          <div className="community-rfc-grid">
            <div className="community-rfc-card">
              <div>
                <div className="community-rfc-top">
                  <div className="community-rfc-num">RFC #014</div>
                  <span className="community-rfc-badge badge-in-progress">In Review</span>
                </div>
                <h4 className="community-rfc-title">NIST FIPS 203 (ML-KEM) &amp; 204 (ML-DSA) Detection Rules</h4>
                <p className="community-rfc-desc">
                  Static AST visitor identifying classical RSA/ECDH key exchanges and verifying drop-in replacements with lattice-based ML-KEM-768 and ML-DSA-65 algorithms.
                </p>
              </div>
              <div className="community-rfc-footer">
                <span className="community-rfc-meta">Author: <code>@crypto-core</code></span>
                <span className="community-rfc-target">Target: v1.7.0 Release</span>
              </div>
            </div>

            <div className="community-rfc-card">
              <div>
                <div className="community-rfc-top">
                  <div className="community-rfc-num">RFC #018</div>
                  <span className="community-rfc-badge badge-in-progress">In Progress</span>
                </div>
                <h4 className="community-rfc-title">Tree-sitter C/C++ Visitor for OpenSSL &amp; BoringSSL</h4>
                <p className="community-rfc-desc">
                  Extends static AST parser to detect direct C-API calls to deprecated <code>EVP_PKEY_RSA</code> and <code>RSA_generate_key</code> functions in native C/C++ libraries.
                </p>
              </div>
              <div className="community-rfc-footer">
                <span className="community-rfc-meta">Author: <code>@systems-wg</code></span>
                <span className="community-rfc-target">Target: v1.7.0 Release</span>
              </div>
            </div>

            <div className="community-rfc-card">
              <div>
                <div className="community-rfc-top">
                  <div className="community-rfc-num">RFC #021</div>
                  <span className="community-rfc-badge badge-planned">Shipped</span>
                </div>
                <h4 className="community-rfc-title">Automated GitHub Action PR Linter &amp; Annotations</h4>
                <p className="community-rfc-desc">
                  Pre-packaged GitHub Action annotating pull request diffs directly when vulnerable classical cryptographic algorithms or deprecated packages are introduced.
                </p>
              </div>
              <div className="community-rfc-footer">
                <span className="community-rfc-meta">Author: <code>@ci-tooling</code></span>
                <span className="community-rfc-target">Status: Merged in v1.6.0</span>
              </div>
            </div>

            <div className="community-rfc-card">
              <div>
                <div className="community-rfc-top">
                  <div className="community-rfc-num">RFC #024</div>
                  <span className="community-rfc-badge badge-exploring">Discussion</span>
                </div>
                <h4 className="community-rfc-title">CycloneDX v1.6 CBOM Cryptobiometric Metadata Schema</h4>
                <p className="community-rfc-desc">
                  Formalizes the aggregation of cryptographic asset parameters, Mosca Theorem shelf-life variables, and quantum-safe levels into OWASP CycloneDX v1.6 JSON.
                </p>
              </div>
              <div className="community-rfc-footer">
                <span className="community-rfc-meta">Author: <code>@cbom-standards</code></span>
                <span className="community-rfc-target">Status: RFC Open</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── BLOCK 5: Core Maintainers & Contributor Wall ─── */}
        <section className="community-block">
          <div className="community-section-header">
            <div className="community-section-tag">
              <Users size={13} />
              <span>Open Source Team</span>
            </div>
            <h2 className="community-section-title">Maintainers &amp; Working Groups</h2>
            <p className="community-section-subtitle">
              Engineers actively maintaining the core AST compiler, cipher discovery dictionaries, and packaging toolchains.
            </p>
          </div>

          <div className="community-contributors-grid">
            <div className="community-contributor-card">
              <div className="community-contributor-avatar">AR</div>
              <div className="community-contributor-info">
                <div className="community-contributor-name">Alex Rivera</div>
                <div className="community-contributor-handle">@alex-pqc</div>
                <div className="community-contributor-role">Cryptographic Rules Lead</div>
              </div>
            </div>

            <div className="community-contributor-card">
              <div className="community-contributor-avatar" style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}>ER</div>
              <div className="community-contributor-info">
                <div className="community-contributor-name">Elena Rostova</div>
                <div className="community-contributor-handle">@elena-ast</div>
                <div className="community-contributor-role">AST Compiler &amp; Tree-sitter</div>
              </div>
            </div>

            <div className="community-contributor-card">
              <div className="community-contributor-avatar" style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' }}>MC</div>
              <div className="community-contributor-info">
                <div className="community-contributor-name">Marcus Chen</div>
                <div className="community-contributor-handle">@marcus-cbom</div>
                <div className="community-contributor-role">CycloneDX v1.6 CBOM Lead</div>
              </div>
            </div>

            <div className="community-contributor-card">
              <div className="community-contributor-avatar" style={{ background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)' }}>SL</div>
              <div className="community-contributor-info">
                <div className="community-contributor-name">Sarah Lindqvist</div>
                <div className="community-contributor-handle">@sarah-secops</div>
                <div className="community-contributor-role">CI/CD &amp; Docker Toolchain</div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── BLOCK 6: Security & Responsible Disclosure Banner ─── */}
        <section className="community-block" style={{ paddingBottom: '1rem' }}>
          <div className="community-banner">
            <div className="community-banner-text">
              <h3>Security &amp; Responsible Disclosure</h3>
              <p>
                Found a bypass in cipher detection or a potential vulnerability in the engine? We adhere to responsible vulnerability disclosure with an initial response SLA of 48 hours.
              </p>
            </div>
            <div className="community-banner-actions">
              <a 
                href="https://github.com/quantumlens/quantumlens/blob/main/SECURITY.md" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="community-btn-action"
                style={{ width: 'auto' }}
              >
                <ShieldCheck size={16} />
                <span>Security Policy</span>
              </a>
              <a 
                href="https://github.com/quantumlens/quantumlens/security/advisories" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="community-btn-secondary"
                style={{ width: 'auto' }}
              >
                <SiGithub size={15} />
                <span>Security Advisories</span>
              </a>
            </div>
          </div>
        </section>

      </div>
    </main>
  )
}
