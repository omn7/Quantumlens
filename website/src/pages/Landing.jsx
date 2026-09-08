import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield, Search, BarChart3, FileCode2, Brain, Layers, Cpu, Clock, 
  Database, Globe, Zap, ArrowRight, Copy, Check, Terminal as TerminalIcon,
  CheckCircle2, Lock, Package, Key, ShieldCheck, Sparkles, Activity,
  Sliders, TrendingUp, AlertTriangle, ChevronRight, FileJson
} from 'lucide-react'
import './Landing.css'

const PIP_INSTALL_CMD = "pip install quantumlens";
const WINDOWS_INSTALL_CMD = "powershell -c \"iwr https://quantumlens.io/install.ps1 | iex\"";
const UNIX_INSTALL_CMD = "curl -fsSL https://quantumlens.io/install.sh | bash";

export default function Landing() {
  const [copiedText, setCopiedText] = useState('');
  const [featuresTab, setFeaturesTab] = useState('core'); // core, mosca, blast
  const [showcaseTab, setShowcaseTab] = useState('overview'); // overview, diff
  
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

    const log = (text, type = 'primary', delay = 320) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          setInstallLines((prev) => [...prev, { text, type }]);
          resolve();
        }, delay);
      });
    };

    if (os === 'pip') {
      await log('$ ' + PIP_INSTALL_CMD, 'input', 150);
      await log('Collecting quantumlens...', 'primary', 250);
      await log('Downloading quantumlens-1.6.0-py3-none-any.whl (2.4 MB)', 'muted', 350);
      await log('Installing dependencies: pyelftools, pefile, cyclonedx-python-lib, quantumlens', 'primary', 400);
      await log('✓ Successfully installed quantumlens-1.6.0', 'success', 250);
      await log('qlens --version => QuantumLens Engine v1.6.0', 'muted', 180);
      await log('✓ QuantumLens CLI registered. Run "quantumlens scan ." to audit your codebase.', 'warning', 300);
    } else if (os === 'windows') {
      await log('PowerShell - Global Setup Sequence Initiated', 'primary', 120);
      await log('PS C:\\> ' + WINDOWS_INSTALL_CMD, 'input', 250);
      await log('quantumlens-installer: Fetching authenticated binary...', 'primary', 350);
      await log('✓ Verified SHA-256 signature for quantumlens-win64.exe', 'success', 250);
      await log('✓ Registered executable path: C:\\Program Files\\QuantumLens\\bin', 'success', 350);
      await log('quantumlens scan --version => QuantumLens Engine v1.6.0', 'muted', 180);
      await log('✓ Installation complete! Run "quantumlens scan ." in PowerShell.', 'warning', 300);
    } else {
      await log('Bash - Linux / macOS Installer Sequence Started', 'primary', 120);
      await log('$ ' + UNIX_INSTALL_CMD, 'input', 250);
      await log('quantumlens-installer: Checking environment (python3, gcc)...', 'primary', 350);
      await log('✓ System requirements verified.', 'success', 250);
      await log('sudo cp quantumlens /usr/local/bin/quantumlens', 'muted', 200);
      await log('✓ Executable permissions granted (chmod +x)', 'success', 250);
      await log('quantumlens --version => QuantumLens Engine v1.6.0', 'muted', 180);
      await log('✓ Installation complete. Run "quantumlens scan ." to start audit.', 'warning', 300);
    }

    setIsInstalling(false);
  };

  useEffect(() => {
    if (installTerminalBottomRef.current) {
      installTerminalBottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [installLines]);

  return (
    <main className="landing-page-container" style={{ marginTop: '80px' }}>
      {/* Luminous Background Mesh Orbs */}
      <div className="landing-bg-glow-top" />
      <div className="landing-bg-glow-middle" />

      {/* ─── 1. HERO SECTION (Beast Insights Reference Style) ─── */}
      <header className="landing-hero">
        <div className="container">
          <div className="landing-hero-center">
            
            {/* Status Pill Badge */}
            <div className="landing-status-pill">
              <span className="landing-status-dot" />
              <span>NIST FIPS 203/204/205 READY &bull; OWASP CYCLONEDX v1.6</span>
            </div>

            {/* Bold Beast Insights Headline */}
            <h1 className="landing-hero-title">
              Discover Every Cipher.<br />
              <span className="hero-highlight">Eliminate Quantum Risk.</span>
            </h1>

            {/* Spacious Subtitle */}
            <p className="landing-hero-subtitle">
              Automated static AST &amp; binary cryptographic discovery across 10+ languages, 
              Mosca's Theorem Harvest-Now-Decrypt-Later risk calculations, 
              5-area blast radius audits, and instant CycloneDX v1.6 CBOM generation.
            </p>

            {/* Beast Insights Dual CTA Buttons */}
            <div className="landing-cta-group">
              <Link to="/dashboard" className="btn-beast-dark">
                <span>Launch Live Dashboard</span>
                <div className="btn-beast-arrow-circle">
                  <ArrowRight size={17} />
                </div>
              </Link>

              <a href="#installation" className="btn-beast-white">
                <TerminalIcon size={17} />
                <span>Quick Install</span>
              </a>
            </div>

            {/* Quick pip Install Bar */}
            <div className="landing-install-bar">
              <span className="landing-install-code">
                <code>{PIP_INSTALL_CMD}</code>
              </span>
              <button 
                className="landing-copy-btn" 
                onClick={() => handleCopy(PIP_INSTALL_CMD, 'hero-install')}
                title="Copy Command"
              >
                {copiedText === 'hero-install' ? <Check size={15} /> : <Copy size={15} />}
              </button>
            </div>

            {/* Key Specification Metrics Row */}
            <div className="landing-specs-row">
              <div className="landing-spec-card">
                <span className="landing-spec-val">40+</span>
                <span className="landing-spec-lbl">Primitives Mapped</span>
              </div>
              <div className="landing-spec-card">
                <span className="landing-spec-val">5 Areas</span>
                <span className="landing-spec-lbl">Blast Radius Audit</span>
              </div>
              <div className="landing-spec-card">
                <span className="landing-spec-val">10+ Langs</span>
                <span className="landing-spec-lbl">AST &amp; Binary Scanner</span>
              </div>
              <div className="landing-spec-card">
                <span className="landing-spec-val">100%</span>
                <span className="landing-spec-lbl">Air-Gapped Offline</span>
              </div>
            </div>

          </div>
        </div>
      </header>


      {/* ─── 2. INTERACTIVE CENTERPIECE APP SHOWCASE (Beast Insights Images 1 & 2) ─── */}
      <section className="landing-showcase-section">
        <div className="container">
          <div className="showcase-glass-frame">
            
            {/* Crisp High-Contrast White Card (Beast Insights Reference) */}
            <div className="showcase-white-card">
              
              {/* Top App Bar inside White Card */}
              <div className="showcase-top-bar">
                <div className="showcase-top-left">
                  <span className="showcase-top-title">Cryptographic Posture Overview</span>
                  <div className="showcase-live-badge">
                    <span className="showcase-live-dot" />
                    <span>Live Audit</span>
                  </div>
                </div>

                <div className="showcase-top-right">
                  <div className="showcase-filter-pill">
                    <Clock size={14} />
                    <span>Last 30 Days</span>
                  </div>
                  <Link to="/dashboard" className="showcase-edit-btn">
                    <Sliders size={14} />
                    <span>Inspect Parameters</span>
                  </Link>
                </div>
              </div>

              {/* 3-Column Metrics Grid (Beast Insights Image 2 Equivalent) */}
              <div className="showcase-metrics-grid">
                
                {/* Sub-Card 1: Primitives Inventory Breakdown */}
                <div className="white-sub-card">
                  <div>
                    <div className="white-sub-card-header">
                      <span className="white-sub-card-title">Cryptographic Assets</span>
                      <span className="white-sub-card-tag tag-red">18 Critical HNDL</span>
                    </div>
                    <div className="white-sub-card-big-num">42 Assets Mapped</div>
                    
                    {/* Multi-Segmented Color Bar */}
                    <div className="segmented-bar">
                      <div className="segment-blue" style={{ width: '43%' }} title="RSA Classical (43%)" />
                      <div className="segment-purple" style={{ width: '33%' }} title="ECC Classical (33%)" />
                      <div className="segment-cyan" style={{ width: '24%' }} title="NIST PQC Target (24%)" />
                    </div>

                    <div className="white-breakdown-list">
                      <div className="breakdown-row">
                        <div className="breakdown-label-group">
                          <span className="breakdown-dot" style={{ background: '#2563eb' }} />
                          <span>RSA-2048 / 4096 (Vulnerable)</span>
                        </div>
                        <span className="breakdown-val">18 (42.8%)</span>
                      </div>
                      <div className="breakdown-row">
                        <div className="breakdown-label-group">
                          <span className="breakdown-dot" style={{ background: '#8b5cf6' }} />
                          <span>ECDSA / ECDH P-256 (Vulnerable)</span>
                        </div>
                        <span className="breakdown-val">14 (33.3%)</span>
                      </div>
                      <div className="breakdown-row">
                        <div className="breakdown-label-group">
                          <span className="breakdown-dot" style={{ background: '#0284c7' }} />
                          <span>ML-KEM / ML-DSA (PQC Target)</span>
                        </div>
                        <span className="breakdown-val" style={{ color: '#059669' }}>10 (23.8%)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sub-Card 2: Mosca Theorem Risk Inequality Trend */}
                <div className="white-sub-card">
                  <div>
                    <div className="white-sub-card-header">
                      <span className="white-sub-card-title">Mosca's Theorem (X + Y &gt; Z)</span>
                      <span className="white-sub-card-tag tag-red">Active Threat Window</span>
                    </div>
                    <div className="white-sub-card-big-num">
                      7 Years <span style={{ fontSize: '0.9rem', color: '#dc2626', fontWeight: 600 }}>HNDL Exposure</span>
                    </div>
                    
                    {/* Dynamic Simulated Trend SVG Chart */}
                    <div className="chart-sim-container">
                      <svg className="chart-svg" viewBox="0 0 300 80" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path 
                          d="M 0 65 Q 45 40, 90 48 T 180 25 T 240 50 T 300 15 L 300 80 L 0 80 Z" 
                          fill="url(#chartGrad)" 
                        />
                        <path 
                          d="M 0 65 Q 45 40, 90 48 T 180 25 T 240 50 T 300 15" 
                          fill="none" 
                          stroke="#2563eb" 
                          strokeWidth="2.5" 
                        />
                      </svg>
                    </div>

                    <div className="white-breakdown-list" style={{ marginTop: '0.75rem' }}>
                      <div className="breakdown-row">
                        <span>Shelf-Life (X) + Migration (Y)</span>
                        <span className="breakdown-val">10y + 5y = 15 Years</span>
                      </div>
                      <div className="breakdown-row">
                        <span>CRQC Threat Arrival (Z)</span>
                        <span className="breakdown-val">8.0 Years</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sub-Card 3: 5-Area Blast Radius Readiness */}
                <div className="white-sub-card">
                  <div>
                    <div className="white-sub-card-header">
                      <span className="white-sub-card-title">Infrastructure Blast Radius</span>
                      <span className="white-sub-card-tag tag-green">92% Audited</span>
                    </div>
                    <div className="white-sub-card-big-num">
                      88 <span style={{ fontSize: '1.05rem', color: '#64748b', fontWeight: 600 }}>/ 100 Agility</span>
                    </div>

                    <div className="white-breakdown-list" style={{ gap: '0.75rem' }}>
                      <div className="breakdown-row">
                        <div className="breakdown-label-group">
                          <CheckCircle2 size={15} color="#10b981" />
                          <span>Database VARCHAR Sizing</span>
                        </div>
                        <span className="breakdown-val" style={{ color: '#059669' }}>SAFE</span>
                      </div>
                      <div className="breakdown-row">
                        <div className="breakdown-label-group">
                          <CheckCircle2 size={15} color="#10b981" />
                          <span>JWT Cookie 4 KB Cap</span>
                        </div>
                        <span className="breakdown-val" style={{ color: '#059669' }}>PASS</span>
                      </div>
                      <div className="breakdown-row">
                        <div className="breakdown-label-group">
                          <AlertTriangle size={15} color="#f59e0b" />
                          <span>Network MTU 1500 Fragment</span>
                        </div>
                        <span className="breakdown-val" style={{ color: '#d97706' }}>1 WARN</span>
                      </div>
                      <div className="breakdown-row">
                        <div className="breakdown-label-group">
                          <CheckCircle2 size={15} color="#10b981" />
                          <span>Embedded MCU RAM Footprint</span>
                        </div>
                        <span className="breakdown-val" style={{ color: '#059669' }}>CHECKED</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Standards Row inside White Card */}
              <div className="showcase-standards-row">
                <div className="standard-brand-item">
                  <Shield size={16} color="#0284c7" />
                  <span>Standard: <strong>NIST FIPS 203 / 204 / 205</strong></span>
                </div>
                <div className="standard-brand-item">
                  <FileJson size={16} color="#0284c7" />
                  <span>CBOM: <strong>OWASP CycloneDX v1.6</strong></span>
                </div>
                <div className="standard-brand-item">
                  <Cpu size={16} color="#0284c7" />
                  <span>Inspection: <strong>ELF / PE Binaries &amp; Source AST</strong></span>
                </div>
                <div className="standard-brand-item">
                  <Activity size={16} color="#059669" />
                  <span>Migration Status: <strong>Ready to Deploy</strong></span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>


      {/* ─── 3. 4-STEP WORKFLOW PIPELINE ─── */}
      <section className="landing-section">
        <div className="container">
          <div className="section-header-center">
            <div className="section-tag">
              <Zap size={13} />
              <span>Workflow Pipeline</span>
            </div>
            <h2 className="section-heading">Four Steps to Post-Quantum Agility</h2>
            <p className="section-description">
              From automated repository discovery to validated NIST FIPS compliance in an integrated developer pipeline.
            </p>
          </div>

          <div className="workflow-grid">
            {[
              {
                num: '01',
                title: 'Scan Code & Binaries',
                desc: 'Point QuantumLens at codebases across 10+ languages or compiled ELF/PE binaries for automated cryptographic discovery.',
                icon: Search,
              },
              {
                num: '02',
                title: 'Evaluate Mosca Risk',
                desc: 'Computes mathematical inequality X + Y > Z to identify active Harvest-Now-Decrypt-Later windows and calculate Agility scores.',
                icon: Clock,
              },
              {
                num: '03',
                title: 'Generate CycloneDX CBOM',
                desc: 'Exports valid OWASP CycloneDX v1.6 Cryptographic Bills of Materials with NIST algorithm targets and security levels.',
                icon: FileCode2,
              },
              {
                num: '04',
                title: 'Synthesize Migration Diffs',
                desc: 'Air-gapped AI Co-Pilot generates drop-in hybrid KEM/DEM wrappers and FIPS-203 compliant refactoring patches.',
                icon: Brain,
              },
            ].map((step) => {
              const IconComp = step.icon
              return (
                <div key={step.num} className="workflow-card">
                  <div className="workflow-icon-box">
                    <IconComp size={22} />
                  </div>
                  <span className="workflow-number">Step {step.num}</span>
                  <h3 className="workflow-title">{step.title}</h3>
                  <p className="workflow-desc">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>


      {/* ─── 4. INTERACTIVE REMEDIATION ENGINE (Beast Insights Image 3 style) ─── */}
      <section className="landing-section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="landing-remediation-card">
            
            <div className="remediation-header-row">
              <div className="remediation-title-box">
                <span className="remediation-tag">Code Remediation Engine</span>
                <h2 className="remediation-title">
                  Turn Classical Vulnerabilities into Quantum-Safe Code
                </h2>
                <p className="remediation-desc">
                  A detected classical cipher isn't a dead end. QuantumLens inspects protocol context, 
                  evaluates parameter weights, and generates NIST FIPS-203 hybrid ML-KEM refactoring diffs.
                </p>
              </div>

              <Link to="/docs#ai-copilot" className="btn-beast-dark" style={{ alignSelf: 'center' }}>
                <span>Inspect AI Heuristics</span>
                <div className="btn-beast-arrow-circle">
                  <ArrowRight size={15} />
                </div>
              </Link>
            </div>

            {/* 3-Step Visual Flow Diagram */}
            <div className="remediation-flow-steps">
              <div className="flow-step-box">
                <div className="flow-step-label" style={{ color: '#ef4444' }}>❌ Vulnerable Primitive</div>
                <div className="flow-step-content">RSA-2048 / ECDH P-256 Key Exchange</div>
              </div>

              <div className="flow-arrow-box">
                <ArrowRight size={22} />
              </div>

              <div className="flow-step-box" style={{ background: '#f0f9ff', borderColor: '#bae6fd' }}>
                <div className="flow-step-label" style={{ color: '#0284c7' }}>⚡ QuantumLens Synthesis Engine</div>
                <div className="flow-step-content">AST Parser + Local Ollama Hybrid Wrapper Generator</div>
              </div>

              <div className="flow-arrow-box">
                <ArrowRight size={22} />
              </div>

              <div className="flow-step-box">
                <div className="flow-step-label" style={{ color: '#10b981' }}>✓ NIST PQC Target</div>
                <div className="flow-step-content">FIPS 203 ML-KEM-768 Hybrid Encapsulation</div>
              </div>
            </div>

            {/* Side-by-Side Code Diff Comparison */}
            <div className="remediation-code-grid">
              <div className="diff-box">
                <div className="diff-header">
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#94a3b8' }}>Legacy Asymmetric Wrapper</span>
                  <span className="diff-badge-vuln">Vulnerable RSA / HNDL Risk</span>
                </div>
                <pre className="diff-pre">
                  <code>{`// Classical RSA Key Exchange (Critical Quantum Threat)
KeyFactory kf = KeyFactory.getInstance("RSA");
PrivateKey rsaKey = kf.generatePrivate(new RSAPrivateKeySpec(mod, exp));

Cipher cipher = Cipher.getInstance("RSA/ECB/OAEPWithSHA-256");
cipher.init(Cipher.DECRYPT_MODE, rsaKey);
byte[] sharedSecret = cipher.doFinal(encData);`}</code>
                </pre>
              </div>

              <div className="diff-box">
                <div className="diff-header">
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#94a3b8' }}>QuantumLens NIST PQC Wrapper</span>
                  <span className="diff-badge-safe">NIST FIPS 203 ML-KEM Hybrid</span>
                </div>
                <pre className="diff-pre">
                  <code>{`// Post-Quantum ML-KEM-768 Hybrid Wrapper (Quantum Safe)
MLKEMParameterSpec params = MLKEMParameterSpec.ml_kem_768;
KEM kem = KEM.getInstance("ML-KEM", "BCPQC");
KEM.Decapsulator decaps = kem.newDecapsulator(kemPrivateKey, params);

SecretKey sharedSecret = decaps.decapsulate(encapsulatedCiphertext);
// Zero database column expansion & MTU compliant`}</code>
                </pre>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ─── 5. ONE-COMMAND AUTOMATED INSTALLER ─── */}
      <section id="installation" className="landing-section">
        <div className="container">
          <div className="section-header-center">
            <div className="section-tag">
              <Package size={13} />
              <span>Automated Setup</span>
            </div>
            <h2 className="section-heading">One-Command System Setup</h2>
            <p className="section-description">
              Install QuantumLens via pip or fetch precompiled CLI binaries directly to your workstation or CI/CD container.
            </p>
          </div>

          <div className="installer-card">
            
            {/* OS Selector Tabs */}
            <div className="installer-tabs">
              <button 
                className={`installer-tab-btn ${installerOS === 'pip' ? 'active' : ''}`}
                onClick={() => { setInstallerOS('pip'); startInstallSimulation('pip'); }}
              >
                <Package size={16} />
                <span>PIP (Python 3.10+)</span>
              </button>
              
              <button 
                className={`installer-tab-btn ${installerOS === 'windows' ? 'active' : ''}`}
                onClick={() => { setInstallerOS('windows'); startInstallSimulation('windows'); }}
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                  <path d="M0 3.449L9.75 2.1v9.45H0V3.449zM0 12.45h9.75v9.45L0 20.551v-8.1zM10.95 1.95L24 0v11.55H10.95V1.95zM10.95 12.45H24v11.55l-13.05-1.95v-9.6z"/>
                </svg>
                <span>Windows PowerShell</span>
              </button>

              <button 
                className={`installer-tab-btn ${installerOS === 'unix' ? 'active' : ''}`}
                onClick={() => { setInstallerOS('unix'); startInstallSimulation('unix'); }}
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5M15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.73 2.64C13.07 3.41 12.49 4.52 12.64 5.78C13.87 5.87 15.12 5.17 15.97 4.17Z"/>
                </svg>
                <span>macOS / Linux Bash</span>
              </button>
            </div>

            {/* Command Copy Bar */}
            <div className="installer-cmd-wrapper">
              <span className="installer-cmd-text">
                <code>
                  {installerOS === 'pip' ? PIP_INSTALL_CMD : installerOS === 'windows' ? WINDOWS_INSTALL_CMD : UNIX_INSTALL_CMD}
                </code>
              </span>
              <button 
                className="landing-copy-btn" 
                onClick={() => handleCopy(
                  installerOS === 'pip' ? PIP_INSTALL_CMD : installerOS === 'windows' ? WINDOWS_INSTALL_CMD : UNIX_INSTALL_CMD,
                  'cmd-install'
                )}
                title="Copy Command"
              >
                {copiedText === 'cmd-install' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            {/* Simulation Terminal Log */}
            {installLines.length > 0 && (
              <div className="sim-terminal-box">
                <div className="sim-terminal-header">
                  <div className="sim-terminal-dots">
                    <span className="sim-terminal-dot" style={{ background: '#ef4444' }} />
                    <span className="sim-terminal-dot" style={{ background: '#f59e0b' }} />
                    <span className="sim-terminal-dot" style={{ background: '#10b981' }} />
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontFamily: 'var(--landing-mono)' }}>
                    install-simulation.log
                  </span>
                </div>
                <div className="sim-terminal-body">
                  {installLines.map((line, idx) => (
                    <div key={idx} className={`term-line-${line.type}`}>
                      {line.text}
                    </div>
                  ))}
                  <div ref={installTerminalBottomRef} />
                </div>
              </div>
            )}

            {/* Checklist */}
            <div className="installer-checklist">
              <div className="installer-check-item">
                <CheckCircle2 size={16} color="#10b981" />
                <span>Registers global <code>quantumlens</code> &amp; <code>qlens</code> CLI commands</span>
              </div>
              <div className="installer-check-item">
                <CheckCircle2 size={16} color="#10b981" />
                <span>Includes ELF &amp; PE binary export table symbol parsers</span>
              </div>
              <div className="installer-check-item">
                <CheckCircle2 size={16} color="#10b981" />
                <span>Initializes real-time Mosca Theorem risk calculator</span>
              </div>
              <div className="installer-check-item">
                <CheckCircle2 size={16} color="#10b981" />
                <span>Generates valid OWASP CycloneDX v1.6 CBOM schemas</span>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ─── 6. CORE CAPABILITIES TABS (Beast Insights Image 4 Pill Tab Style) ─── */}
      <section id="capabilities" className="landing-section" style={{ background: 'rgba(5, 8, 15, 0.7)' }}>
        <div className="container">
          <div className="section-header-center">
            <div className="section-tag">
              <Layers size={13} />
              <span>Core Capabilities</span>
            </div>
            <h2 className="section-heading">Enterprise Cryptographic Intelligence</h2>
            <p className="section-description">
              Engineered for DevSecOps, enterprise security architects, and compliance teams preparing for Quantum Day.
            </p>
          </div>

          {/* Pill Switcher */}
          <div className="capabilities-pills-row">
            <button 
              className={`capability-pill-btn ${featuresTab === 'core' ? 'active' : ''}`}
              onClick={() => setFeaturesTab('core')}
            >
              <Search size={16} />
              <span>Code &amp; Binary Scanner</span>
            </button>
            <button 
              className={`capability-pill-btn ${featuresTab === 'mosca' ? 'active' : ''}`}
              onClick={() => setFeaturesTab('mosca')}
            >
              <Clock size={16} />
              <span>Mosca Theorem Engine</span>
            </button>
            <button 
              className={`capability-pill-btn ${featuresTab === 'blast' ? 'active' : ''}`}
              onClick={() => setFeaturesTab('blast')}
            >
              <ShieldCheck size={16} />
              <span>5-Area Blast Radius</span>
            </button>
          </div>

          {/* Capabilities Grid */}
          <div className="capabilities-grid">
            {featuresTab === 'core' && (
              <>
                <div className="capability-card">
                  <div className="capability-icon-box">
                    <Search size={22} />
                  </div>
                  <h3 className="capability-title">Multi-Language AST Scanner</h3>
                  <p className="capability-desc">
                    Directly parses syntax trees for Python, Java (JCA), C/C++ (OpenSSL/mbedTLS), Go, Rust, and SQL schemas.
                  </p>
                  <ul className="capability-features-list">
                    <li><span className="capability-bullet">&bull;</span> Detects hardcoded keys, obsolete IVs, and weak modes</li>
                    <li><span className="capability-bullet">&bull;</span> Scans both source code files and binary libraries</li>
                    <li><span className="capability-bullet">&bull;</span> 100% offline static analysis with zero telemetry</li>
                  </ul>
                </div>

                <div className="capability-card">
                  <div className="capability-icon-box">
                    <Cpu size={22} />
                  </div>
                  <h3 className="capability-title">ELF &amp; PE Binary Symbol Audit</h3>
                  <p className="capability-desc">
                    Parses compiled Linux ELF shared libraries and Windows PE executables to catalog cryptographic exports.
                  </p>
                  <ul className="capability-features-list">
                    <li><span className="capability-bullet">&bull;</span> Inspects OpenSSL, MbedTLS, and BoringSSL symbols</li>
                    <li><span className="capability-bullet">&bull;</span> Maps dynamically loaded cryptographic libraries</li>
                    <li><span className="capability-bullet">&bull;</span> No source code required for pre-compiled audits</li>
                  </ul>
                </div>

                <div className="capability-card">
                  <div className="capability-icon-box">
                    <FileCode2 size={22} />
                  </div>
                  <h3 className="capability-title">CycloneDX v1.6 CBOM Serializer</h3>
                  <p className="capability-desc">
                    Exports official OWASP standard Cryptographic Bills of Materials for automated audit and pipeline integration.
                  </p>
                  <ul className="capability-features-list">
                    <li><span className="capability-bullet">&bull;</span> Machine-readable JSON output for CI/CD gates</li>
                    <li><span className="capability-bullet">&bull;</span> Catalogs classical &amp; quantum security bits</li>
                    <li><span className="capability-bullet">&bull;</span> Direct algorithm target mappings to NIST standards</li>
                  </ul>
                </div>
              </>
            )}

            {featuresTab === 'mosca' && (
              <>
                <div className="capability-card">
                  <div className="capability-icon-box">
                    <Clock size={22} />
                  </div>
                  <h3 className="capability-title">Mosca X + Y &gt; Z Inequality</h3>
                  <p className="capability-desc">
                    Computes whether confidential data will be compromised before post-quantum migration can be completed.
                  </p>
                  <ul className="capability-features-list">
                    <li><span className="capability-bullet">&bull;</span> X = Shelf-Life (years data must stay secret)</li>
                    <li><span className="capability-bullet">&bull;</span> Y = Migration Time (years to complete rollout)</li>
                    <li><span className="capability-bullet">&bull;</span> Z = CRQC Arrival (years to quantum computer break)</li>
                  </ul>
                </div>

                <div className="capability-card">
                  <div className="capability-icon-box">
                    <Shield size={22} />
                  </div>
                  <h3 className="capability-title">HNDL Threat Assessment</h3>
                  <p className="capability-desc">
                    Quantifies Harvest-Now-Decrypt-Later windows where adversary surveillance captures ciphertext today.
                  </p>
                  <ul className="capability-features-list">
                    <li><span className="capability-bullet">&bull;</span> Flags vulnerable RSA, Diffie-Hellman, and ECC links</li>
                    <li><span className="capability-bullet">&bull;</span> Interactive sliders in live web dashboard</li>
                    <li><span className="capability-bullet">&bull;</span> Instant recalculations of enterprise vulnerability</li>
                  </ul>
                </div>

                <div className="capability-card">
                  <div className="capability-icon-box">
                    <Globe size={22} />
                  </div>
                  <h3 className="capability-title">NIST FIPS Standards Mapping</h3>
                  <p className="capability-desc">
                    Pre-configured mappings for NIST's final post-quantum cryptography standards released in 2024.
                  </p>
                  <ul className="capability-features-list">
                    <li><span className="capability-bullet">&bull;</span> FIPS 203: ML-KEM (Module-Lattice Key Encapsulation)</li>
                    <li><span className="capability-bullet">&bull;</span> FIPS 204: ML-DSA (Module-Lattice Signatures)</li>
                    <li><span className="capability-bullet">&bull;</span> FIPS 205: SLH-DSA (Stateless Hash Signatures)</li>
                  </ul>
                </div>
              </>
            )}

            {featuresTab === 'blast' && (
              <>
                <div className="capability-card">
                  <div className="capability-icon-box">
                    <Database size={22} />
                  </div>
                  <h3 className="capability-title">Database &amp; Token Inflation</h3>
                  <p className="capability-desc">
                    Audits SQL columns and HTTP cookie caps against PQC key and signature byte expansion.
                  </p>
                  <ul className="capability-features-list">
                    <li><span className="capability-bullet">&bull;</span> VARCHAR(255) overflows on 2,420-byte ML-DSA keys</li>
                    <li><span className="capability-bullet">&bull;</span> JWT cookies exceeding 4 KB browser limits</li>
                    <li><span className="capability-bullet">&bull;</span> Schema migration recommendations provided</li>
                  </ul>
                </div>

                <div className="capability-card">
                  <div className="capability-icon-box">
                    <Zap size={22} />
                  </div>
                  <h3 className="capability-title">Network &amp; Protocol Fragmentation</h3>
                  <p className="capability-desc">
                    Detects handshake fragmentation hazards when large PQC payloads exceed Ethernet MTU limits.
                  </p>
                  <ul className="capability-features-list">
                    <li><span className="capability-bullet">&bull;</span> Multi-kilobyte PQC cert chains exceeding 1500 MTU</li>
                    <li><span className="capability-bullet">&bull;</span> UDP packet drops in DTLS / QUIC handshakes</li>
                    <li><span className="capability-bullet">&bull;</span> TCP MSS configuration validation</li>
                  </ul>
                </div>

                <div className="capability-card">
                  <div className="capability-icon-box">
                    <Cpu size={22} />
                  </div>
                  <h3 className="capability-title">Embedded MCU Stack Limits</h3>
                  <p className="capability-desc">
                    Checks embedded firmware memory footprints against PQC operational stack RAM demands.
                  </p>
                  <ul className="capability-features-list">
                    <li><span className="capability-bullet">&bull;</span> ML-DSA requires 30-60 KB active RAM for signatures</li>
                    <li><span className="capability-bullet">&bull;</span> Flags stack overflow hazards on 32 KB chips</li>
                    <li><span className="capability-bullet">&bull;</span> Recommends lightweight SLH-DSA alternatives</li>
                  </ul>
                </div>
              </>
            )}
          </div>

        </div>
      </section>


      {/* ─── 7. BOTTOM CONVERSION BANNER ─── */}
      <section className="landing-section" style={{ paddingBottom: '7rem' }}>
        <div className="container">
          <div className="landing-cta-banner">
            <h2 className="cta-banner-title">Protect Your Infrastructure Before Quantum Day</h2>
            <p className="cta-banner-subtitle">
              Install QuantumLens in under 30 seconds and map your enterprise cryptographic attack surface.
            </p>
            <div className="landing-cta-group" style={{ marginBottom: 0 }}>
              <Link to="/dashboard" className="btn-beast-dark">
                <span>Launch Interactive Dashboard</span>
                <div className="btn-beast-arrow-circle">
                  <ArrowRight size={17} />
                </div>
              </Link>
              <Link to="/docs" className="btn-beast-white">
                <FileCode2 size={17} />
                <span>Read Full Documentation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
