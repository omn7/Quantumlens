import { useState } from 'react'
import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import { 
  Terminal, Download, Rocket, BookOpen, HelpCircle, Check, Copy,
  Shield, Layers, Cpu, Clock, Zap, ArrowRight, ArrowLeft, Activity,
  CheckCircle2, ExternalLink, Sliders, ChevronRight, Sparkles, Package
} from 'lucide-react'
import './Setup.css'

const PIP_INSTALL_CMD = "pip install quantumlens";
const WINDOWS_INSTALL_CMD = "powershell -c \"iwr https://quantumlens.io/install.ps1 | iex\"";
const UNIX_INSTALL_CMD = "curl -fsSL https://quantumlens.io/install.sh | bash";

export default function Setup() {
  const [copiedText, setCopiedText] = useState('');
  const [installerOS, setInstallerOS] = useState('pip'); // 'pip', 'windows', 'unix'

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(id);
      setTimeout(() => setCopiedText(''), 2000);
    });
  };

  const currentCmd = installerOS === 'pip' 
    ? PIP_INSTALL_CMD 
    : installerOS === 'windows' 
      ? WINDOWS_INSTALL_CMD 
      : UNIX_INSTALL_CMD;

  return (
    <main className="setup-page-container" style={{ padding: '2rem 0 6rem', marginTop: '80px' }}>
      {/* Ambient Radial Background Glows */}
      <div className="setup-bg-glow-hero" />
      <div className="setup-bg-glow-side" />

      <div className="container">
        
        {/* ─── Hero Header ─── */}
        <div className="setup-hero">
          <div className="setup-hero-top">
            <div className="setup-hero-text">
              <div className="setup-hero-pill">
                <Rocket size={13} />
                <span>Developer Setup &amp; Quickstart</span>
              </div>
              
              <h1 className="setup-hero-title">
                <span className="title-large">Deploy QuantumLens Engine.</span>
                <span className="title-small">Complete Setup &amp; Audit in 60 Seconds.</span>
              </h1>

              <p className="setup-hero-desc">
                Automated static AST cryptographic discovery across 10+ languages, Mosca's Theorem 
                inequality evaluation, and instant OWASP CycloneDX v1.6 CBOM generation.
              </p>
            </div>

            <div className="setup-hero-actions">
              <Link to="/dashboard" className="setup-btn-primary">
                <Zap size={15} />
                <span>Launch Web Dashboard</span>
              </Link>
              <Link to="/docs" className="setup-btn-secondary">
                <BookOpen size={15} />
                <span>Full Documentation</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ─── Interactive Quick-Installer Bar with Docs-Style Copy Button ─── */}
        <div className="setup-quick-install-box">
          <div className="setup-quick-top-row">
            <div className="setup-quick-title">
              <Package size={18} style={{ color: 'var(--setup-accent)' }} />
              <span>One-Command Automated Installation</span>
            </div>

            <div className="setup-quick-tabs">
              <button 
                className={`setup-tab-btn ${installerOS === 'pip' ? 'active' : ''}`}
                onClick={() => setInstallerOS('pip')}
              >
                <Package size={13} />
                <span>Python PIP</span>
              </button>

              <button 
                className={`setup-tab-btn ${installerOS === 'windows' ? 'active' : ''}`}
                onClick={() => setInstallerOS('windows')}
              >
                <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                  <path d="M0 3.449L9.75 2.1v9.45H0V3.449zM0 12.45h9.75v9.45L0 20.551v-8.1zM10.95 1.95L24 0v11.55H10.95V1.95zM10.95 12.45H24v11.55l-13.05-1.95v-9.6z"/>
                </svg>
                <span>Windows PowerShell</span>
              </button>

              <button 
                className={`setup-tab-btn ${installerOS === 'unix' ? 'active' : ''}`}
                onClick={() => setInstallerOS('unix')}
              >
                <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5M15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.73 2.64C13.07 3.41 12.49 4.52 12.64 5.78C13.87 5.87 15.12 5.17 15.97 4.17Z"/>
                </svg>
                <span>macOS / Linux Bash</span>
              </button>
            </div>
          </div>

          <div className="setup-cmd-strip">
            <span className="setup-cmd-code">
              <code>{currentCmd}</code>
            </span>
            <button 
              className={`copy-btn ${copiedText === 'quick-cmd' ? 'copied' : ''}`}
              onClick={() => handleCopy(currentCmd, 'quick-cmd')}
            >
              {copiedText === 'quick-cmd' ? (
                <><Check size={13} /> Copied</>
              ) : (
                <><Copy size={13} /> Copy Command</>
              )}
            </button>
          </div>
        </div>

        {/* ─── 2-Column Wide Architecture Grid (1440px) ─── */}
        <div className="setup-grid">
          
          {/* Left Column: Step-by-Step Walkthrough */}
          <div className="setup-workflow-col">

            {/* Prerequisites */}
            <div className="setup-step-box">
              <div className="setup-step-header">
                <div className="setup-step-icon">
                  <Download size={20} />
                </div>
                <div className="setup-step-title-wrap">
                  <span className="setup-step-num">Checklist</span>
                  <h2 className="setup-step-heading">Prerequisites &amp; Environment</h2>
                </div>
              </div>

              <p className="setup-step-desc">
                QuantumLens is engineered as a lightweight, 100% offline static analyzer with zero external network telemetry.
              </p>

              <ul className="setup-prereq-list">
                <li className="setup-prereq-item">
                  <span className="setup-prereq-dot" />
                  <div>
                    <strong>Python 3.10+</strong> — Required runtime. Available via system PATH on Windows, macOS, and Linux.
                  </div>
                </li>
                <li className="setup-prereq-item">
                  <span className="setup-prereq-dot" />
                  <div>
                    <strong>pip / virtualenv</strong> — Standard Python package manager or active virtual environment.
                  </div>
                </li>
                <li className="setup-prereq-item">
                  <span className="setup-prereq-dot" />
                  <div>
                    <strong>Local Ollama (Optional)</strong> — Enables local air-gapped AI Co-Pilot synthesis. Download from{' '}
                    <a href="https://ollama.ai" target="_blank" rel="noopener noreferrer">ollama.ai</a>.
                  </div>
                </li>
              </ul>
            </div>

            {/* Step 1: Install Engine */}
            <div className="setup-step-box">
              <div className="setup-step-header">
                <div className="setup-step-icon">
                  <Terminal size={20} />
                </div>
                <div className="setup-step-title-wrap">
                  <span className="setup-step-num">Step 01</span>
                  <h2 className="setup-step-heading">Install QuantumLens CLI</h2>
                </div>
              </div>

              <p className="setup-step-desc">
                Install the official package directly from PyPI or clone the GitHub repository for development:
              </p>

              <CodeBlock 
                language="bash" 
                filename="terminal (pip)" 
                code={`# Install via Python PIP
pip install quantumlens

# Verify installation & view version
quantumlens --version
qlens --version`} 
              />

              <div style={{ marginTop: '1.25rem' }}>
                <p className="setup-step-desc" style={{ marginBottom: '0.65rem' }}>
                  Or build locally from source:
                </p>
                <CodeBlock 
                  language="bash" 
                  filename="terminal (git clone)" 
                  code={`git clone https://github.com/quantumlens/quantumlens.git
cd quantumlens
pip install -e .`} 
                />
              </div>
            </div>

            {/* Step 2: Execute Cryptographic Scan */}
            <div className="setup-step-box">
              <div className="setup-step-header">
                <div className="setup-step-icon">
                  <Rocket size={20} />
                </div>
                <div className="setup-step-title-wrap">
                  <span className="setup-step-num">Step 02</span>
                  <h2 className="setup-step-heading">Execute Codebase Scan</h2>
                </div>
              </div>

              <p className="setup-step-desc">
                Point QuantumLens at any source repository or compiled binary folder. It will recursively parse AST rules, 
                compute Mosca HNDL exposure, and start the FastAPI dashboard server:
              </p>

              <CodeBlock 
                language="bash" 
                filename="terminal" 
                code={`# Scan current directory and launch interactive dashboard
quantumlens scan . --port 8000

# Or use the shorthand command alias
qlens scan /path/to/project --port 8000

# Terminal-only mode (audit without web server)
quantumlens scan . --no-server`} 
              />
            </div>

            {/* Step 3: Open Web Dashboard */}
            <div className="setup-step-box">
              <div className="setup-step-header">
                <div className="setup-step-icon">
                  <BookOpen size={20} />
                </div>
                <div className="setup-step-title-wrap">
                  <span className="setup-step-num">Step 03</span>
                  <h2 className="setup-step-heading">Access Interactive Dashboard</h2>
                </div>
              </div>

              <p className="setup-step-desc">
                When the scanner completes, the local dashboard is accessible in your web browser:
              </p>

              <div className="setup-cmd-strip" style={{ marginBottom: '1.25rem' }}>
                <span className="setup-cmd-code">
                  <code>http://127.0.0.1:8000</code>
                </span>
                <a 
                  href="http://127.0.0.1:8000" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="copy-btn"
                >
                  <ExternalLink size={13} />
                  <span>Open URL</span>
                </a>
              </div>

              <p style={{ color: 'var(--setup-text-muted)', fontSize: '0.88rem', margin: 0 }}>
                The interactive dashboard renders executive KPI metrics, live Mosca Theorem parameter sliders, 
                the 5-Area Blast Radius scorecard, an OWASP CycloneDX v1.6 CBOM explorer, and AI refactoring diffs.
              </p>
            </div>

          </div>

          {/* Right Column: Technical References, Flags & FAQ */}
          <div className="setup-reference-col">
            
            {/* CLI Reference */}
            <div className="setup-ref-box">
              <div className="setup-ref-title-row">
                <div className="setup-ref-title">
                  <Terminal size={18} style={{ color: 'var(--setup-accent)' }} />
                  <span>CLI Command Reference</span>
                </div>
                <span className="setup-ref-tag">CLI v1.6.0</span>
              </div>

              <div className="command-table-wrapper">
                <table className="command-table">
                  <thead>
                    <tr>
                      <th>Command</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>qlens scan &lt;dir&gt;</code></td>
                      <td>Scan directory and launch dashboard</td>
                    </tr>
                    <tr>
                      <td><code>qlens scan . --no-server</code></td>
                      <td>Terminal-only stdout report</td>
                    </tr>
                    <tr>
                      <td><code>qlens scan . --port 9000</code></td>
                      <td>Custom HTTP server port</td>
                    </tr>
                    <tr>
                      <td><code>qlens scan . --host 0.0.0.0</code></td>
                      <td>Expose dashboard across LAN</td>
                    </tr>
                    <tr>
                      <td><code>qlens --help</code></td>
                      <td>Print all flags &amp; parameters</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mosca Flags */}
            <div className="setup-ref-box">
              <div className="setup-ref-title-row">
                <div className="setup-ref-title">
                  <Sliders size={18} style={{ color: 'var(--setup-accent)' }} />
                  <span>Mosca Parameter Flags</span>
                </div>
                <span className="setup-ref-tag">Risk Math</span>
              </div>

              <div className="command-table-wrapper">
                <table className="command-table">
                  <thead>
                    <tr>
                      <th>Flag</th>
                      <th>Short</th>
                      <th>Default</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code>--shelf-life</code></td>
                      <td><code>-x</code></td>
                      <td>10.0 y</td>
                      <td>Data confidentiality shelf-life</td>
                    </tr>
                    <tr>
                      <td><code>--migration-time</code></td>
                      <td><code>-y</code></td>
                      <td>5.0 y</td>
                      <td>Migration rollout timeline</td>
                    </tr>
                    <tr>
                      <td><code>--crqc-timeline</code></td>
                      <td><code>-z</code></td>
                      <td>8.0 y</td>
                      <td>Estimated quantum arrival</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Troubleshooting & FAQ */}
            <div className="setup-ref-box">
              <div className="setup-ref-title-row">
                <div className="setup-ref-title">
                  <HelpCircle size={18} style={{ color: 'var(--setup-accent)' }} />
                  <span>Troubleshooting &amp; FAQ</span>
                </div>
                <span className="setup-ref-tag">Solutions</span>
              </div>

              <div className="setup-faq-grid">
                {[
                  {
                    q: "ModuleNotFoundError: No module named 'quantumlens'",
                    a: "Run `pip install -e .` from the root directory to register local package bindings."
                  },
                  {
                    q: "Port 8000 already bound by another process",
                    a: "Specify an alternate port using `quantumlens scan . --port 8001`."
                  },
                  {
                    q: "Ollama offline / Heuristic fallback notice",
                    a: "Normal behavior. QuantumLens falls back to static AST rules if Ollama is not detected."
                  },
                  {
                    q: "Zero cryptographic primitives discovered",
                    a: "Confirm the path contains supported files (.py, .java, .c, .cpp, .go, .rs, .sql) or compiled ELF/PE binaries."
                  }
                ].map((faq, i) => (
                  <div key={i} className="setup-faq-card">
                    <div className="setup-faq-q">
                      <span style={{ color: 'var(--setup-accent)', fontWeight: 700 }}>Q:</span>
                      <span>{faq.q}</span>
                    </div>
                    <div className="setup-faq-a">
                      <strong style={{ color: 'var(--setup-text-muted)' }}>A: </strong>
                      {faq.a}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* ─── Bottom Navigation Strip ─── */}
        <div className="setup-bottom-nav">
          <Link to="/" className="setup-nav-card">
            <div className="setup-nav-icon">
              <ArrowLeft size={18} />
            </div>
            <div className="setup-nav-text">
              <span className="setup-nav-sub">Return</span>
              <span className="setup-nav-main">Home Overview</span>
            </div>
          </Link>

          <Link to="/docs" className="setup-nav-card" style={{ marginLeft: 'auto' }}>
            <div className="setup-nav-text" style={{ textAlign: 'right' }}>
              <span className="setup-nav-sub">Next Step</span>
              <span className="setup-nav-main">Explore Full Documentation</span>
            </div>
            <div className="setup-nav-icon">
              <ArrowRight size={18} />
            </div>
          </Link>
        </div>

      </div>
    </main>
  );
}
