import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { 
  Terminal, Download, Rocket, HelpCircle, Check, Copy,
  ExternalLink, Sliders, Server, AlertTriangle
} from 'lucide-react'
import './Setup.css'

export default function Setup() {
  const [copiedUrl, setCopiedUrl] = useState(false)

  const handleCopyUrl = (url) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedUrl(true)
      setTimeout(() => setCopiedUrl(false), 2000)
    })
  }

  return (
    <main className="setup-page-container" style={{ padding: '2rem 0 6rem', marginTop: '80px' }}>
      {/* Ambient Radial Background Glows */}
      <div className="setup-bg-glow-hero" />
      <div className="setup-bg-glow-side" />

      <div className="container">
        <article className="setup-article">
          
          {/* ─── Hero Header ─── */}
          <header className="setup-hero">
            <div className="setup-hero-badge">
              <span className="setup-badge-dot" />
              <span className="setup-badge-label">Quickstart</span>
              <span className="setup-badge-sep">&bull;</span>
              <span className="setup-badge-sub">Setup Guide</span>
            </div>

            <h1 className="setup-hero-title">
              <span className="title-large">
                Deploy <span className="title-accent-cyan">QuantumLens</span> Engine.
              </span>
              <span className="title-small">
                Complete Setup <span className="title-amp">&amp;</span> <span className="title-accent-gradient">Audit in 60 Seconds</span>.
              </span>
            </h1>

            <p className="setup-hero-desc">
              Zero-telemetry cryptographic discovery, Mosca risk evaluation, and instant post-quantum CBOM audit.
            </p>

            <div className="setup-hero-pills">
              <div className="setup-pill-item setup-pill-emerald">
                <span className="setup-pill-dot" />
                <span>Python 3.10+</span>
              </div>
              <div className="setup-pill-item setup-pill-cyan">
                <span className="setup-pill-dot" />
                <span>100% Offline</span>
              </div>
              <div className="setup-pill-item setup-pill-purple">
                <span className="setup-pill-dot" />
                <span>NIST FIPS 203/204</span>
              </div>
              <div className="setup-pill-item setup-pill-blue">
                <span className="setup-pill-dot" />
                <span>Zero Telemetry</span>
              </div>
            </div>
          </header>

          {/* ─── Section 1: Prerequisites & Environment ─── */}
          <section>
            <h2>
              <Download size={22} style={{ color: 'var(--setup-accent)' }} />
              Prerequisites &amp; Environment
            </h2>
            <p>
              QuantumLens is engineered as a lightweight, 100% offline static analyzer with zero external network telemetry. 
              Before installing, ensure your development environment satisfies the runtime requirements below:
            </p>

            <div className="setup-callout-card">
              <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>Python 3.10+</strong> — Required runtime environment. Available via system <code>PATH</code> on Windows, macOS, and Linux.
                </li>
                <li>
                  <strong>pip / virtualenv</strong> — Standard Python package manager or active virtual environment (recommended for isolated dependencies).
                </li>
                <li>
                  <strong>Local Ollama (Optional)</strong> — Enables local air-gapped AI Co-Pilot synthesis for automated code remediation (e.g., <code>qwen2.5-coder:7b</code>). If Ollama is not running, QuantumLens seamlessly falls back to offline heuristic lookup tables.
                </li>
              </ul>
            </div>
          </section>

          {/* ─── Section 2: Installation ─── */}
          <section>
            <h2>
              <Terminal size={22} style={{ color: '#818cf8' }} />
              Installation
            </h2>
            <p>
              QuantumLens can be installed directly from PyPI via <code>pip</code>, or built locally from source for development and air-gapped enterprise environments:
            </p>

            <h3>Option A: Python Package Index (Recommended)</h3>
            <p>
              Install the official package and verify the command-line interface:
            </p>
            <CodeBlock 
              language="bash" 
              filename="terminal (pip)" 
              code={`# Install QuantumLens package from PyPI
pip install quantumlens

# Verify installation and view engine version
quantumlens --version
qlens --version`} 
            />

            <h3>Option B: Build from Source</h3>
            <p>
              For air-gapped environments or local development, clone the repository and install in editable mode:
            </p>
            <CodeBlock 
              language="bash" 
              filename="terminal (git clone)" 
              code={`# Clone the repository
git clone https://github.com/quantumlens/quantumlens.git
cd quantumlens

# Install local dependencies in editable mode
pip install -e .`} 
            />
          </section>

          {/* ─── Section 3: Executing Codebase Scan ─── */}
          <section>
            <h2>
              <Rocket size={22} style={{ color: '#10b981' }} />
              Executing Codebase Scan
            </h2>
            <p>
              Point QuantumLens at any source code repository, compiled binary directory, or configuration file tree. 
              The engine traverses the target directory recursively, identifies classical cryptographic primitives using AST pattern matching, 
              evaluates Mosca's Theorem exposure windows, and boots an embedded FastAPI server:
            </p>

            <CodeBlock 
              language="bash" 
              filename="terminal" 
              code={`# Scan current directory and launch interactive web dashboard on port 8000
quantumlens scan . --port 8000

# Scan a specific repository or project path using the shorthand alias
qlens scan /path/to/project --port 8000

# Terminal-only audit (runs static audit and outputs CBOM without starting web server)
quantumlens scan . --no-server`} 
            />
          </section>

          {/* ─── Section 4: Accessing Interactive Web Dashboard ─── */}
          <section>
            <h2>
              <Server size={22} style={{ color: 'var(--setup-accent)' }} />
              Accessing Interactive Web Dashboard
            </h2>
            <p>
              Once the scan initializes, the interactive audit console is available in your browser:
            </p>

            <div className="setup-callout-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--setup-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Local Server Endpoint</span>
                <code style={{ fontSize: '1.05rem', fontWeight: 600 }}>http://127.0.0.1:8000</code>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button 
                  className={`copy-btn ${copiedUrl ? 'copied' : ''}`}
                  onClick={() => handleCopyUrl('http://127.0.0.1:8000')}
                >
                  {copiedUrl ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy URL</>}
                </button>
                <a 
                  href="http://127.0.0.1:8000" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="copy-btn"
                  style={{ textDecoration: 'none' }}
                >
                  <ExternalLink size={13} />
                  <span>Open Dashboard</span>
                </a>
              </div>
            </div>

            <p>
              The web dashboard renders comprehensive post-quantum risk analytics, including:
            </p>
            <ul>
              <li><strong>Executive Risk KPIs:</strong> Overall Post-Quantum Readiness grade, Total Primitives audited, and Active HNDL Vulnerability counts.</li>
              <li><strong>Mosca's Theorem Sliders:</strong> Interactive parameter adjustment for Data Shelf-Life ($X$), Migration Time ($Y$), and Quantum Threat Horizon ($Z$).</li>
              <li><strong>5-Area Blast Radius Scorecard:</strong> Quantitative impact analysis across Databases, Tokens &amp; Sessions, Network MTU, Direct Calls, and Hardware/Embedded MCUs.</li>
              <li><strong>OWASP CycloneDX v1.6 CBOM:</strong> Complete Cryptographic Bill of Materials viewer with one-click JSON export.</li>
              <li><strong>AI Co-Pilot Remediation Diffs:</strong> Side-by-side post-quantum code refactoring suggestions with NIST FIPS 203/204 replacements (ML-KEM, ML-DSA, SLH-DSA).</li>
            </ul>
          </section>

          {/* ─── Section 5: CLI Command Reference ─── */}
          <section>
            <h2>
              <Terminal size={22} style={{ color: '#c084fc' }} />
              CLI Command Reference
            </h2>
            <p>
              The QuantumLens CLI provides modular subcommands and execution flags to adapt to any CI/CD pipeline or local workflow:
            </p>

            <div className="command-table-wrapper">
              <table className="command-table">
                <thead>
                  <tr>
                    <th>Command</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>qlens scan &lt;dir&gt;</code></td>
                    <td>Recursively analyze target directory and boot the local dashboard</td>
                  </tr>
                  <tr>
                    <td><code>qlens scan . --no-server</code></td>
                    <td>Execute static scan in headless mode; print JSON/CBOM to stdout</td>
                  </tr>
                  <tr>
                    <td><code>qlens scan . --port 9000</code></td>
                    <td>Specify a custom HTTP server port if port 8000 is occupied</td>
                  </tr>
                  <tr>
                    <td><code>qlens scan . --host 0.0.0.0</code></td>
                    <td>Bind web server to all network interfaces for LAN / container access</td>
                  </tr>
                  <tr>
                    <td><code>qlens --help</code></td>
                    <td>Display comprehensive help manual and available CLI arguments</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* ─── Section 6: Mosca Theorem Parameter Flags ─── */}
          <section>
            <h2>
              <Sliders size={22} style={{ color: '#818cf8' }} />
              Mosca Theorem Parameter Flags
            </h2>
            <p>
              Mosca's Theorem determines Harvest-Now-Decrypt-Later (HNDL) exposure by comparing data shelf-life plus migration duration against the estimated time to a Cryptographically Relevant Quantum Computer (CRQC). You can override default values using command-line flags:
            </p>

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
                    <td>10.0 years</td>
                    <td>$X$: Data confidentiality retention window before secrecy expires</td>
                  </tr>
                  <tr>
                    <td><code>--migration-time</code></td>
                    <td><code>-y</code></td>
                    <td>5.0 years</td>
                    <td>$Y$: Estimated timeline required to deploy PQC algorithms across infrastructure</td>
                  </tr>
                  <tr>
                    <td><code>--crqc-timeline</code></td>
                    <td><code>-z</code></td>
                    <td>8.0 years</td>
                    <td>$Z$: Estimated years until a quantum adversary achieves cryptographic breakage</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* ─── Section 7: Troubleshooting & FAQ ─── */}
          <section>
            <h2>
              <HelpCircle size={22} style={{ color: 'var(--setup-accent)' }} />
              Troubleshooting &amp; Frequently Asked Questions
            </h2>
            <p>
              Common issues and resolutions when installing or executing QuantumLens:
            </p>

            <div className="setup-faq-item">
              <div className="setup-faq-question">
                <AlertTriangle size={16} />
                <span>ModuleNotFoundError: No module named 'quantumlens'</span>
              </div>
              <p className="setup-faq-answer">
                Run <code>pip install -e .</code> from the project root directory or ensure your active virtual environment is selected in your IDE and system <code>PATH</code>.
              </p>
            </div>

            <div className="setup-faq-item">
              <div className="setup-faq-question">
                <AlertTriangle size={16} />
                <span>Port 8000 already bound by another process</span>
              </div>
              <p className="setup-faq-answer">
                Another service is utilizing port 8000. Launch QuantumLens on an alternate port using <code>quantumlens scan . --port 8001</code>.
              </p>
            </div>

            <div className="setup-faq-item">
              <div className="setup-faq-question">
                <AlertTriangle size={16} />
                <span>Ollama offline / Heuristic fallback notice</span>
              </div>
              <p className="setup-faq-answer">
                This is expected and non-blocking. QuantumLens automatically falls back to deterministic static AST rules and built-in NIST replacement mappings if a local Ollama instance is not running.
              </p>
            </div>

            <div className="setup-faq-item">
              <div className="setup-faq-question">
                <AlertTriangle size={16} />
                <span>Zero cryptographic primitives discovered</span>
              </div>
              <p className="setup-faq-answer">
                Verify that the target path contains supported source files (<code>.py</code>, <code>.java</code>, <code>.c</code>, <code>.cpp</code>, <code>.go</code>, <code>.rs</code>, <code>.sql</code>) or compiled ELF/PE binaries, and that files are not excluded by <code>.gitignore</code>.
              </p>
            </div>
          </section>

        </article>

      </div>
    </main>
  );
}
