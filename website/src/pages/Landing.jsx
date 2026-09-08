import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield, Search, BarChart3, FileCode2, Brain, Layers, Cpu, Clock, 
  Database, Globe, Zap, ArrowRight, Copy, Check, Terminal as TerminalIcon,
  CheckCircle2, Lock, Package, Key, ShieldCheck
} from 'lucide-react'

const PIP_INSTALL_CMD = "pip install quantumlens";
const WINDOWS_INSTALL_CMD = "powershell -c \"iwr https://quantumlens.io/install.ps1 | iex\"";
const UNIX_INSTALL_CMD = "curl -fsSL https://quantumlens.io/install.sh | bash";

export default function Landing() {
  const [copiedText, setCopiedText] = useState('');
  const [featuresTab, setFeaturesTab] = useState('core'); // core, mosca, blast
  
  // OS Quick Install Toggles
  const [installerOS, setInstallerOS] = useState('pip'); // pip, windows, unix
  const [isInstalling, setIsInstalling] = useState(false);
  const [installLines, setInstallLines] = useState([]);
  const installTerminalBottomRef = useRef(null);

  // Copy to clipboard utility
  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(id);
      setTimeout(() => setCopiedText(''), 2000);
    });
  };

  // Run Automated Installer Simulation
  const startInstallSimulation = async (os) => {
    if (isInstalling) return;
    setIsInstalling(true);
    setInstallLines([]);

    const log = (text, type = 'normal', delay = 350) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          setInstallLines((prev) => [...prev, { text, type }]);
          resolve();
        }, delay);
      });
    };

    if (os === 'pip') {
      await log('$ ' + PIP_INSTALL_CMD, 'input', 200);
      await log('Collecting quantumlens...', 'primary', 300);
      await log('Downloading quantumlens-1.6.0-py3-none-any.whl (2.4 MB)', 'muted', 400);
      await log('Installing collected packages: pyelftools, pefile, cyclonedx-python-lib, quantumlens', 'primary', 450);
      await log('✓ Successfully installed quantumlens-1.6.0', 'success', 300);
      await log('qlens --version => QuantumLens Engine v1.6.0', 'muted', 200);
      await log('✓ QuantumLens CLI registered. Run "quantumlens scan ." to audit your codebase.', 'warning', 400);
    } else if (os === 'windows') {
      await log('PowerShell - Global Setup Sequence Started', 'primary', 100);
      await log('PS C:\\> ' + WINDOWS_INSTALL_CMD, 'input', 300);
      await log('quantumlens-installer: Downloading installation binary...', 'primary', 400);
      await log('✓ Verified SHA-256 signature for quantumlens-win64.exe', 'success', 300);
      await log('✓ Registered environment executable path: C:\\Program Files\\QuantumLens\\bin', 'success', 400);
      await log('quantumlens scan --version => QuantumLens Engine v1.6.0', 'muted', 200);
      await log('✓ Installation complete! Run "quantumlens scan ." in PowerShell.', 'warning', 400);
    } else {
      await log('Bash - Linux / macOS Installer Sequence Started', 'primary', 100);
      await log('$ ' + UNIX_INSTALL_CMD, 'input', 300);
      await log('quantumlens-installer: Checking dependencies (python3, gcc)...', 'primary', 400);
      await log('✓ System requirements passed.', 'success', 300);
      await log('sudo cp quantumlens /usr/local/bin/quantumlens', 'muted', 250);
      await log('✓ Configured executable permissions (chmod +x)', 'success', 300);
      await log('quantumlens --version => QuantumLens Engine v1.6.0', 'muted', 200);
      await log('✓ Installation complete. Run "quantumlens scan ." to initiate audit.', 'warning', 400);
    }

    setIsInstalling(false);
  };

  useEffect(() => {
    if (installTerminalBottomRef.current) {
      installTerminalBottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [installLines]);

  return (
    <main>
      {/* ─── Hero Section ─────────────────── */}
      <header className="hero-gradient">
        <div className="container animate-fade">
          <div className="hero-grid">
            <div className="hero-left-content">
              <div className="technical-stamp">
                <Shield size={13} style={{ color: 'var(--color-primary)' }} />
                POST-QUANTUM CRYPTOGRAPHIC INTELLIGENCE
              </div>
              
              <h1 className="hero-title animate-slide" style={{ animationDelay: '0.1s' }}>
                Discover Every Cipher.<br />
                <span>Quantify Quantum Risk.</span>
              </h1>
              
              <p className="hero-subtitle animate-slide" style={{ animationDelay: '0.2s' }}>
                QuantumLens scans your codebase to discover cryptographic primitives, evaluates Mosca Theorem Harvest-Now-Decrypt-Later (HNDL) threats, and generates CycloneDX v1.6 CBOMs.
              </p>

              {/* Install snippet copy bar */}
              <div className="install-bar animate-slide" style={{ animationDelay: '0.3s' }}>
                <span className="install-cmd-text">
                  <code>{PIP_INSTALL_CMD}</code>
                </span>
                <button 
                  className="copy-btn-small" 
                  onClick={() => handleCopy(PIP_INSTALL_CMD, 'hero-install')}
                  title="Copy Command"
                >
                  {copiedText === 'hero-install' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex gap-4 animate-slide" style={{ animationDelay: '0.4s' }}>
                <Link to="/dashboard" className="btn btn-primary">
                  Open Dashboard
                  <BarChart3 className="w-4 h-4" />
                </Link>
                <Link to="/setup" className="btn btn-secondary">
                  Installation Guide
                </Link>
              </div>

              {/* Specs grid */}
              <div className="hero-specs-grid animate-slide" style={{ animationDelay: '0.5s' }}>
                <div className="spec-item">
                  <span className="spec-label">CRYPTO MAPPED</span>
                  <span className="spec-val" style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>40+ Primitives</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">BLAST AUDIT</span>
                  <span className="spec-val">5 Infrastructure Areas</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">NIST PQC</span>
                  <span className="spec-val">FIPS 203/204/205</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">CBOM FORMAT</span>
                  <span className="spec-val">CycloneDX v1.6</span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Diff Remediation Preview */}
            <div className="terminal-wrapper animate-slide" style={{ animationDelay: '0.6s' }}>
              <div className="terminal-mock glass-card">
                <div className="terminal-header">
                  <div className="terminal-dots">
                    <div className="terminal-dot" />
                    <div className="terminal-dot" />
                    <div className="terminal-dot" />
                  </div>
                  <div className="terminal-title">PQC Migration Diff Preview</div>
                </div>
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {/* Before / Unsecured */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <span className="spec-label" style={{ color: 'var(--color-error)' }}>❌ LEGACY CRYPTO (CRITICAL HNDL THREAT)</span>
                    <pre className="issue-snippet-pre" style={{ borderLeft: '3px solid var(--color-error)' }}>
                      <code>{`// Vulnerable RSA-2048 Asymmetric Key Exchange
PrivateKey rsaKey = KeyFactory.getInstance("RSA")
    .generatePrivate(new RSAPrivateKeySpec(mod, exp));
byte[] sharedSecret = cipher.doFinal(encryptedData);`}</code>
                    </pre>
                  </div>
                  
                  {/* Divider */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ArrowRight className="w-5 h-5" style={{ color: 'var(--color-primary)', transform: 'rotate(90deg)' }} />
                  </div>
                  
                  {/* After / Secured */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <span className="spec-label" style={{ color: 'var(--color-success)' }}>✓ NIST FIPS 203 PQC (QUANTUM SAFE)</span>
                    <pre className="issue-snippet-pre" style={{ borderLeft: '3px solid var(--color-success)' }}>
                      <code>{`// Post-Quantum ML-KEM-768 Encapsulation Wrapper
KyberKemWithAes256 hybridKem = new KyberKemWithAes256();
byte[] sharedSecret = hybridKem.decapsulate(encapsulatedCiphertext);`}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Quick Install Section ───────── */}
      <section id="installation" className="quick-install-section">
        <div className="container">
          <div className="section-header">
            <div className="technical-stamp">
              <Package size={13} style={{ color: 'var(--color-primary)' }} />
              AUTOMATED INSTALLER
            </div>
            <h2 className="section-title">One-Command System Setup</h2>
            <p className="section-subtitle">Install QuantumLens via pip or fetch precompiled CLI binaries directly to your workstation.</p>
          </div>

          <div className="install-grid">
            <div className="glass-card installer-controls-card">
              <div className="installer-os-selector">
                <button 
                  className={`installer-os-btn ${installerOS === 'pip' ? 'active' : ''}`}
                  onClick={() => { setInstallerOS('pip'); startInstallSimulation('pip'); }}
                >
                  <Package className="w-4 h-4" />
                  PIP (Python)
                </button>
                <button 
                  className={`installer-os-btn ${installerOS === 'windows' ? 'active' : ''}`}
                  onClick={() => { setInstallerOS('windows'); startInstallSimulation('windows'); }}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M0 3.449L9.75 2.1v9.45H0V3.449zM0 12.45h9.75v9.45L0 20.551v-8.1zM10.95 1.95L24 0v11.55H10.95V1.95zM10.95 12.45H24v11.55l-13.05-1.95v-9.6z"/>
                  </svg>
                  Windows
                </button>
                <button 
                  className={`installer-os-btn ${installerOS === 'unix' ? 'active' : ''}`}
                  onClick={() => { setInstallerOS('unix'); startInstallSimulation('unix'); }}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5M15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.73 2.64C13.07 3.41 12.49 4.52 12.64 5.78C13.87 5.87 15.12 5.17 15.97 4.17Z"/>
                  </svg>
                  macOS / Linux
                </button>
              </div>

              <div className="installer-cmd-box">
                <pre><code>{installerOS === 'pip' ? PIP_INSTALL_CMD : installerOS === 'windows' ? WINDOWS_INSTALL_CMD : UNIX_INSTALL_CMD}</code></pre>
                <button 
                  className="copy-btn-small" 
                  onClick={() => handleCopy(
                    installerOS === 'pip' ? PIP_INSTALL_CMD : installerOS === 'windows' ? WINDOWS_INSTALL_CMD : UNIX_INSTALL_CMD, 
                    'cmd-install'
                  )}
                  title="Copy Command"
                >
                  {copiedText === 'cmd-install' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Simulation Terminal Log */}
              {installLines.length > 0 && (
                <div className="terminal-mock" style={{ minHeight: '160px', maxHeight: '220px', overflowY: 'auto' }}>
                  <div className="terminal-header" style={{ padding: '0.4rem 0.8rem' }}>
                    <div className="terminal-title" style={{ fontSize: '0.65rem' }}>Automated Install Execution Log</div>
                  </div>
                  <div className="terminal-body" style={{ padding: '0.75rem 1rem', fontSize: '0.75rem' }}>
                    {installLines.map((line, idx) => (
                      <div key={idx} className={`terminal-output-line terminal-${line.type}`}>
                        {line.text}
                      </div>
                    ))}
                    <div ref={installTerminalBottomRef} />
                  </div>
                </div>
              )}

              <div className="installer-details-list">
                <h5>What the installer configures:</h5>
                <ul>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Installs AST pattern matcher and ELF/PE binary analysis modules</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Registers `quantumlens` and `qlens` global shell commands</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Initializes Mosca Theorem mathematical risk calculator engine</span>
                  </li>
                  <li>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Configures OWASP CycloneDX v1.6 CBOM schema generator</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4 Steps Process Timeline ─────── */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <div className="technical-stamp">
              <Zap size={13} style={{ color: 'var(--color-primary)' }} />
              WORKFLOW PIPELINE
            </div>
            <h2 className="section-title">Four Steps to Quantum Migration</h2>
            <p className="section-subtitle">From initial scan to NIST PQC compliance in a single automated pipeline.</p>
          </div>

          <div className="grid-3" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
            {[
              { num: 1, title: '1. Scan', desc: 'Point QuantumLens at source code or compiled ELF/PE binaries across 10+ languages.', icon: <Search size={20} /> },
              { num: 2, title: '2. Analyze', desc: 'Mosca\'s Theorem evaluator computes X+Y>Z inequality for Harvest-Now-Decrypt-Later threats.', icon: <BarChart3 size={20} /> },
              { num: 3, title: '3. Report', desc: 'Generates OWASP CycloneDX v1.6 CBOM with NIST PQC target algorithm mappings.', icon: <FileCode2 size={20} /> },
              { num: 4, title: '4. Migrate', desc: 'AI Co-Pilot synthesizes hybrid KEM/DEM wrappers & NIST FIPS compliant code diffs.', icon: <Brain size={20} /> },
            ].map(s => (
              <div key={s.num} className="feature-card">
                <div className="feature-icon-wrapper">
                  {s.icon}
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive Features Tabs Section ─── */}
      <section id="features" className="features-section" style={{ backgroundColor: '#020202' }}>
        <div className="container">
          <div className="section-header">
            <div className="technical-stamp">
              <Layers size={13} style={{ color: 'var(--color-primary)' }} />
              CORE CAPABILITIES
            </div>
            <h2 className="section-title">Enterprise Cryptographic Intelligence</h2>
            <p className="section-subtitle">Comprehensive tools for SecOps, DevSecOps, and compliance teams preparing for Quantum Day.</p>
          </div>

          {/* Tab Switcher */}
          <div className="features-tabs-container">
            <button 
              className={`features-tab-btn ${featuresTab === 'core' ? 'active' : ''}`}
              onClick={() => setFeaturesTab('core')}
            >
              <Search className="w-4 h-4" />
              Code & Binary Scanner
            </button>
            <button 
              className={`features-tab-btn ${featuresTab === 'mosca' ? 'active' : ''}`}
              onClick={() => setFeaturesTab('mosca')}
            >
              <Clock className="w-4 h-4" />
              Mosca Theorem Engine
            </button>
            <button 
              className={`features-tab-btn ${featuresTab === 'blast' ? 'active' : ''}`}
              onClick={() => setFeaturesTab('blast')}
            >
              <ShieldCheck className="w-4 h-4" />
              5-Area Blast Radius
            </button>
          </div>

          {/* Features Grid Panel */}
          <div className="features-tab-panel">
            {featuresTab === 'core' && (
              <div className="grid-3 animate-fade">
                <div className="glass-card" style={{ padding: '2rem 1.75rem' }}>
                  <div className="feature-icon-wrapper">
                    <Search className="w-5 h-5" />
                  </div>
                  <h3>AST & Binary Symbol Scanner</h3>
                  <p style={{ marginBottom: '1.25rem' }}>Performs regex and AST pattern matching across source files and parses ELF/PE binary export tables.</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Scans Python, Java, C/C++, JS/TS, Go, Rust, and SQL schemas</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Analyzes OpenSSL, MbedTLS, and BoringSSL compiled symbols</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Zero network overhead: 100% offline local static analysis</li>
                  </ul>
                </div>

                <div className="glass-card" style={{ padding: '2rem 1.75rem' }}>
                  <div className="feature-icon-wrapper">
                    <Database className="w-5 h-5" />
                  </div>
                  <h3>CycloneDX v1.6 CBOM Spec</h3>
                  <p style={{ marginBottom: '1.25rem' }}>Generates OWASP CycloneDX Cryptographic Bills of Material with complete component evidence.</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Machine-readable JSON output for CI/CD and SBOM tools</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Catalogs classical & quantum security levels per asset</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Maps legacy ciphers directly to NIST PQC targets</li>
                  </ul>
                </div>

                <div className="glass-card" style={{ padding: '2rem 1.75rem' }}>
                  <div className="feature-icon-wrapper">
                    <Brain className="w-5 h-5" />
                  </div>
                  <h3>Air-Gapped AI Co-Pilot</h3>
                  <p style={{ marginBottom: '1.25rem' }}>Connects to local Ollama LLMs to resolve dynamic cipher variables and formulate migration diffs.</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Resolves variables like <code>algo = config.get('cipher')</code></li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Synthesizes hybrid KEM/DEM refactoring code snippets</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Zero data leakage: runs entirely offline on localhost</li>
                  </ul>
                </div>
              </div>
            )}

            {featuresTab === 'mosca' && (
              <div className="grid-3 animate-fade">
                <div className="glass-card" style={{ padding: '2rem 1.75rem' }}>
                  <div className="feature-icon-wrapper">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3>Mosca X + Y &gt; Z Calculator</h3>
                  <p style={{ marginBottom: '1.25rem' }}>Evaluates mathematical threshold for when data confidentiality expires before quantum migration completes.</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> X = Data Shelf-Life (years required confidential)</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Y = Migration Time (years to transition codebase)</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Z = CRQC Arrival (years to quantum computer break)</li>
                  </ul>
                </div>

                <div className="glass-card" style={{ padding: '2rem 1.75rem' }}>
                  <div className="feature-icon-wrapper">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h3>HNDL Threat Auditor</h3>
                  <p style={{ marginBottom: '1.25rem' }}>Flags Harvest-Now-Decrypt-Later threats where encrypted data captured today can be decrypted later.</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Identifies vulnerable RSA, ECC, and DH key exchanges</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Real-time slider recalculations in interactive web dashboard</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Computes Crypto-Agility score (0-100 index)</li>
                  </ul>
                </div>

                <div className="glass-card" style={{ padding: '2rem 1.75rem' }}>
                  <div className="feature-icon-wrapper">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h3>NIST FIPS Target Mapping</h3>
                  <p style={{ marginBottom: '1.25rem' }}>Maps classical ciphers to official NIST post-quantum standards automatically.</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> FIPS 203: ML-KEM (Module-Lattice Key Encapsulation)</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> FIPS 204: ML-DSA (Module-Lattice Digital Signatures)</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> FIPS 205: SLH-DSA (Stateless Hash-Based Signatures)</li>
                  </ul>
                </div>
              </div>
            )}

            {featuresTab === 'blast' && (
              <div className="grid-3 animate-fade">
                <div className="glass-card" style={{ padding: '2rem 1.75rem' }}>
                  <div className="feature-icon-wrapper">
                    <Database className="w-5 h-5" />
                  </div>
                  <h3>Database & Token Inflation</h3>
                  <p style={{ marginBottom: '1.25rem' }}>Audits SQL column limits and HTTP cookie caps against PQC key and signature size expansion.</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> VARCHAR(255) overflows on 2,420-byte ML-DSA signatures</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> JWT cookies exceed 4 KB browser limits, breaking auth</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Auto-remediates DB schema column sizing</li>
                  </ul>
                </div>

                <div className="glass-card" style={{ padding: '2rem 1.75rem' }}>
                  <div className="feature-icon-wrapper">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3>Network & Protocol Fragmentation</h3>
                  <p style={{ marginBottom: '1.25rem' }}>Detects handshake fragmentation risks when PQC payloads exceed Ethernet MTU limits.</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> 3,000+ byte PQC certificates exceed 1,500 MTU</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Identifies UDP packet drop hazards in TLS handshakes</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Evaluates TCP segment size requirements</li>
                  </ul>
                </div>

                <div className="glass-card" style={{ padding: '2rem 1.75rem' }}>
                  <div className="feature-icon-wrapper">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3>Edge MCU Stack Limits</h3>
                  <p style={{ marginBottom: '1.25rem' }}>Checks embedded firmware memory footprints against PQC stack RAM demands.</p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> ML-DSA requires 30-60 KB active RAM for operations</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Flags overflow risks on 32 KB microcontrollers</li>
                    <li><span style={{ color: 'var(--color-primary)' }}>■</span> Recommends SLH-DSA hash-based alternative schemes</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── Call To Action Section ───────── */}
      <section className="quick-install-section" style={{ textAlign: 'center' }}>
        <div className="container">
          <div className="technical-stamp" style={{ margin: '0 auto 1.5rem auto' }}>
            <Cpu size={13} style={{ color: 'var(--color-primary)' }} />
            READY FOR QUANTUM DAY?
          </div>
          <h2 className="section-title">Protect Your Systems Before Quantum Day</h2>
          <p className="section-subtitle" style={{ marginBottom: '2.5rem' }}>
            Install QuantumLens in under 30 seconds and discover your cryptographic attack surface.
          </p>
          <div className="flex gap-4 justify-center" style={{ flexWrap: 'wrap' }}>
            <Link to="/setup" className="btn btn-primary btn-lg">
              Installation Guide
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="https://github.com/quantumlens/quantumlens" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
              View on GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
