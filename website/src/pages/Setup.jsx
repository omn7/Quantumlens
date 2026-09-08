import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { Terminal, Download, Rocket, BookOpen, HelpCircle, Check, Copy } from 'lucide-react'

export default function Setup() {
  const [copiedText, setCopiedText] = useState('')

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(id);
      setTimeout(() => setCopiedText(''), 2000);
    });
  };

  return (
    <main style={{ padding: '4rem 0 6rem', marginTop: '80px' }}>
      <div className="container" style={{ maxWidth: 900 }}>

        <div className="section-header" style={{ textAlign: 'left', marginBottom: '3rem' }}>
          <div className="technical-stamp">
            <Rocket size={13} style={{ color: 'var(--color-primary)' }} />
            SETUP & INSTALLATION
          </div>
          <h2 className="section-title" style={{ textAlign: 'left' }}>Get Started with QuantumLens</h2>
          <p className="section-subtitle" style={{ textAlign: 'left', margin: 0, maxWidth: '100%' }}>
            Install, configure, and execute your first post-quantum cryptographic scan in under 60 seconds.
          </p>
        </div>

        {/* ─── Prerequisites ─── */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Download size={20} style={{ color: 'var(--color-primary)' }} />
            Prerequisites & System Requirements
          </h3>
          <ul style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8, paddingLeft: '1.25rem' }}>
            <li><strong>Python 3.10+</strong> installed and available on system PATH</li>
            <li><strong>pip</strong> package manager (or standard venv environment)</li>
            <li><strong>Ollama</strong> (optional) — for local air-gapped AI Co-Pilot cipher variable resolution. Download from <a href="https://ollama.ai" target="_blank" rel="noopener noreferrer">ollama.ai</a></li>
          </ul>
        </div>

        {/* ─── Step 1 — Install ─── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Terminal size={20} style={{ color: 'var(--color-primary)' }} />
            Step 1 — Install QuantumLens Engine
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Install via pip package manager or clone the GitHub repository:
          </p>
          <CodeBlock language="bash" filename="terminal" code={`# Install via Python PIP
pip install quantumlens

# Or clone from official repository for editable setup
git clone https://github.com/quantumlens/quantumlens.git
cd quantumlens
pip install -e .`} />
        </div>

        {/* ─── Step 2 — Run Scan ─── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Rocket size={20} style={{ color: 'var(--color-primary)' }} />
            Step 2 — Execute Cryptographic Scan
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Point QuantumLens at any target directory to analyze ciphers and launch the interactive dashboard:
          </p>
          <CodeBlock language="bash" filename="terminal" code={`# Scan target project directory & launch web dashboard
quantumlens scan /path/to/your/project --port 8000

# Or use the shorthand command alias
qlens scan . --port 8000

# Terminal-only mode (no web UI server)
quantumlens scan . --no-server`} />
        </div>

        {/* ─── Step 3 — Open Dashboard ─── */}
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <BookOpen size={20} style={{ color: 'var(--color-primary)' }} />
            Step 3 — Open Web Dashboard
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Open your browser and navigate to the dashboard server endpoint:
          </p>
          <CodeBlock language="text" filename="browser" code={`http://127.0.0.1:8000`} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
            The web dashboard presents KPI metrics, Mosca Theorem interactive sliders, 5-Area Blast Radius scorecards, filterable CBOM data grid, and AI refactoring diffs.
          </p>
        </div>

        {/* ─── CLI Reference ─── */}
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>
            CLI Command Reference
          </h3>
          <table className="command-table">
            <thead>
              <tr><th>Command</th><th>Description</th></tr>
            </thead>
            <tbody>
              <tr><td><code>quantumlens scan &lt;dir&gt;</code></td><td>Scan directory and launch interactive web dashboard</td></tr>
              <tr><td><code>quantumlens scan . --no-server</code></td><td>Terminal-only scan execution output (no web server)</td></tr>
              <tr><td><code>quantumlens scan . --port 9000</code></td><td>Use custom HTTP port for local dashboard server</td></tr>
              <tr><td><code>quantumlens scan . --host 0.0.0.0</code></td><td>Expose dashboard server across local network</td></tr>
              <tr><td><code>quantumlens --help</code></td><td>Display full CLI options and help instructions</td></tr>
            </tbody>
          </table>
        </div>

        {/* ─── Mosca Flags ─── */}
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>
            Mosca Theorem Parameter Flags
          </h3>
          <table className="command-table">
            <thead>
              <tr><th>Flag</th><th>Short</th><th>Default</th><th>Description</th></tr>
            </thead>
            <tbody>
              <tr><td><code>--shelf-life</code></td><td><code>-x</code></td><td>10.0</td><td>Data confidentiality shelf-life in years</td></tr>
              <tr><td><code>--migration-time</code></td><td><code>-y</code></td><td>5.0</td><td>Infrastructure migration window in years</td></tr>
              <tr><td><code>--crqc-timeline</code></td><td><code>-z</code></td><td>8.0</td><td>Estimated CRQC quantum computer arrival in years</td></tr>
            </tbody>
          </table>
        </div>

        {/* ─── Troubleshooting FAQ ─── */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <HelpCircle size={20} style={{ color: 'var(--color-primary)' }} />
            Troubleshooting & Common Questions
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { q: 'ModuleNotFoundError: No module named \'quantumlens\'', a: 'Run `pip install -e .` from the repository root directory to register module bindings.' },
              { q: 'Port 8000 already bound by another process', a: 'Pass `--port 8001` or any available port parameter when running `quantumlens scan`.' },
              { q: 'Ollama offline / Heuristic fallback notice', a: 'This is normal. QuantumLens uses static regex AST pattern matching if Ollama is unavailable. Install Ollama for enhanced AI variable resolution.' },
              { q: 'No cryptographic findings returned in scan', a: 'Ensure the target path contains source files (.py, .java, .c, .sql) or compiled ELF/PE binary executables.' },
            ].map((faq, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '0.95rem', fontWeight: 'bold', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                  Q: {faq.q}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  A: {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  )
}
