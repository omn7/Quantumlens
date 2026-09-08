import { useState, useEffect } from 'react'
import CodeBlock from '../components/CodeBlock'
import { 
  BookOpen, Shield, Layers, Database, Clock, Brain, Globe, Cpu, Zap, 
  Activity, Code2, Server, ChevronRight, ChevronLeft, ArrowRight, ArrowLeft,
  Sparkles, CheckCircle2, FileCode, Check
} from 'lucide-react'
import './Docs.css'

const STEPS = [
  {
    id: 'overview',
    number: '01',
    title: 'Overview & Mission',
    shortTitle: 'Overview',
    description: 'Executive introduction & post-quantum migration engine',
    icon: Activity,
  },
  {
    id: 'architecture',
    number: '02',
    title: 'Pipeline Architecture',
    shortTitle: 'Architecture',
    description: 'Modular pythonic pipeline & multi-language support',
    icon: Layers,
  },
  {
    id: 'scanner',
    number: '03',
    title: 'Code Scanner Engine',
    shortTitle: 'Code Scanner',
    description: 'Static AST rules & dynamic binary inspection',
    icon: Code2,
  },
  {
    id: 'mosca',
    number: '04',
    title: "Mosca's Theorem Risk",
    shortTitle: "Mosca Theorem",
    description: 'Mathematical inequality X + Y > Z & Agility index',
    icon: Clock,
  },
  {
    id: 'blast-radius',
    number: '05',
    title: '5-Area Blast Radius',
    shortTitle: 'Blast Radius',
    description: 'Database, JWT, network, architecture & MCU audit',
    icon: Zap,
  },
  {
    id: 'cbom',
    number: '06',
    title: 'CycloneDX v1.6 CBOM',
    shortTitle: 'CycloneDX CBOM',
    description: 'OWASP standard cryptographic bill of materials',
    icon: Shield,
  },
  {
    id: 'ai-copilot',
    number: '07',
    title: 'Air-Gapped AI Co-Pilot',
    shortTitle: 'AI Co-Pilot',
    description: 'Ollama Qwen2.5-Coder integration & offline heuristics',
    icon: Brain,
  },
  {
    id: 'api',
    number: '08',
    title: 'REST API Reference',
    shortTitle: 'API Reference',
    description: 'FastAPI endpoints, parameters & JSON response schemas',
    icon: Server,
  },
]

export default function Docs() {
  const [activeStepId, setActiveStepId] = useState('overview')

  // Handle URL hash changes if present
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash && STEPS.some(s => s.id === hash)) {
      setActiveStepId(hash)
    }
  }, [])

  const currentStepIndex = STEPS.findIndex(s => s.id === activeStepId)
  const currentStep = STEPS[currentStepIndex] || STEPS[0]
  const prevStep = currentStepIndex > 0 ? STEPS[currentStepIndex - 1] : null
  const nextStep = currentStepIndex < STEPS.length - 1 ? STEPS[currentStepIndex + 1] : null

  const handleStepSelect = (stepId) => {
    setActiveStepId(stepId)
    window.location.hash = stepId
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="docs-page-container" style={{ padding: '1rem 0 5rem', marginTop: '80px' }}>
      <div className="container">
        <div className="docs-layout">

          {/* ─── Sidebar: Expanded Width, Larger Step Font, Fit-Content Height ─── */}
          <aside className="docs-sidebar">
            <div className="docs-sidebar-header">
              <div className="docs-sidebar-title-row">
                <BookOpen size={18} style={{ color: 'var(--docs-accent)' }} />
                <span className="docs-sidebar-tag">Documentation</span>
              </div>
              <span className="docs-sidebar-step-count">{STEPS.length} Steps</span>
            </div>

            <nav className="docs-sidebar-steps">
              {STEPS.map((step, idx) => {
                const IconComponent = step.icon
                const isActive = step.id === activeStepId
                const isPast = idx < currentStepIndex
                return (
                  <button
                    key={step.id}
                    className={`docs-step-nav-btn ${isActive ? 'active' : ''} ${isPast ? 'completed' : ''}`}
                    onClick={() => handleStepSelect(step.id)}
                  >
                    <div className="docs-step-number-badge">
                      {isPast ? <Check size={13} strokeWidth={3} /> : step.number}
                    </div>
                    <div className="docs-step-text-wrapper">
                      <span className="docs-step-title">{step.title}</span>
                      <span className="docs-step-subtitle">{step.description}</span>
                    </div>
                    <ChevronRight size={16} className="docs-step-chevron" />
                  </button>
                )
              })}
            </nav>

            <div className="docs-sidebar-footer">
              <div className="docs-footer-status">
                <span className="docs-footer-dot" />
                <span>NIST PQC Ready &bull; v1.6</span>
              </div>
              <a href="/dashboard" className="docs-sidebar-cta">
                Launch Live Dashboard &rarr;
              </a>
            </div>
          </aside>

          {/* ─── Documentation Content: Step Content with Screen-Height Fallback & Prev/Next ─── */}
          <div className="docs-content">

            <div className="docs-content-body">
              {/* Header block (badges removed as requested) */}
              <div className="docs-hero">
                <div className="docs-step-indicator">
                  <span className="docs-indicator-pill">
                    Step {currentStep.number} of {STEPS.length}
                  </span>
                  <span className="docs-indicator-category">QuantumLens Technical Documentation</span>
                </div>
                <h1 className="docs-main-title">
                  {currentStep.title}
                </h1>
                <p className="docs-main-subtitle">
                  {currentStep.description}
                </p>
              </div>

              {/* ─── STEP 1: OVERVIEW ─── */}
              {activeStepId === 'overview' && (
                <div className="docs-step-section">
                  <h2>
                    <Activity size={22} style={{ color: 'var(--docs-accent)' }} />
                    Enterprise Cryptographic Discovery &amp; PQC Analysis
                  </h2>
                  <p>
                    <strong>QuantumLens</strong> is an enterprise-grade cryptographic discovery and post-quantum migration analysis engine.
                    It scans codebases across 10+ programming languages, identifies vulnerable classical cryptographic primitives, evaluates quantum risk
                    using Mosca's Theorem mathematical inequality, performs a 5-area architectural blast-radius audit, and generates OWASP CycloneDX v1.6
                    Cryptographic Bills of Material (CBOM).
                  </p>
                  <p>
                    Engineered for DevSecOps teams, enterprise security architects, and compliance auditors preparing for the mandatory NIST post-quantum
                    cryptography migration timeline (FIPS 203, FIPS 204, and FIPS 205).
                  </p>

                  <h3>Key Architectural Capabilities</h3>
                  <ul>
                    <li><strong>AST Static Discovery:</strong> Scans Java (JCA), Python (<code>cryptography</code>/<code>hashlib</code>), Go (<code>crypto/*</code>), C/C++ (OpenSSL/mbedTLS), and SQL.</li>
                    <li><strong>Binary Dynamic Audit:</strong> Symbol inspection across Linux ELF and Windows PE shared libraries (<code>pyelftools</code>/<code>pefile</code>).</li>
                    <li><strong>5-Area PQC Blast Radius:</strong> Flags database column caps, cookie weight limits, MTU packet drops, direct cipher wrappers, and MCU RAM constraints.</li>
                    <li><strong>Mosca's Theorem ($X + Y &gt; Z$):</strong> Identifies active Harvest-Now-Decrypt-Later (HNDL) windows and computes Crypto-Agility scores.</li>
                    <li><strong>OWASP CycloneDX v1.6:</strong> Automatically serializes valid CBOM documents capturing cryptographic assets.</li>
                    <li><strong>Air-Gapped AI Assistant:</strong> Seamlessly hooks into local Ollama models (or offline heuristic lookup tables) for automated code refactoring diffs.</li>
                  </ul>
                </div>
              )}

              {/* ─── STEP 2: ARCHITECTURE ─── */}
              {activeStepId === 'architecture' && (
                <div className="docs-step-section">
                  <h2>
                    <Layers size={22} style={{ color: 'var(--docs-accent)' }} />
                    Pipeline Architecture &amp; Execution Flow
                  </h2>
                  <p>QuantumLens is architected as a modular pythonic security pipeline composed of six core subsystems:</p>
                  <ul>
                    <li><strong>AST Pattern Matcher</strong> — Static code analysis engine powered by regex rules &amp; YAML definitions.</li>
                    <li><strong>Binary Symbol Analyzer</strong> — ELF/PE symbol parser via <code>pyelftools</code> and <code>pefile</code>.</li>
                    <li><strong>Mosca Theorem Engine</strong> — Real-time X+Y&gt;Z inequality calculator and Crypto-Agility scoring.</li>
                    <li><strong>5-Area Blast Radius Audit</strong> — Non-encryption architectural vulnerability calculator.</li>
                    <li><strong>CycloneDX CBOM Builder</strong> — OWASP CycloneDX v1.6 Cryptographic BOM document generator.</li>
                    <li><strong>AI Context Resolver</strong> — Ollama LLM integration for dynamic variable resolution and patch diff synthesis.</li>
                  </ul>

                  <h3>Supported Languages &amp; Formats</h3>
                  <p>
                    Python, Java, C, C++, JavaScript, TypeScript, Go, Rust, SQL schemas, YAML/INI configs, and embedded C headers.
                    Binary analysis supports Linux ELF binaries and Windows PE executables (<code>.exe</code> / <code>.dll</code>).
                  </p>

                  <CodeBlock 
                    language="text" 
                    filename="Execution Flowchart" 
                    code={`[Source Files / Binaries] ──► [AST Scanner + Binary Inspector]
                                      │
                                      ▼
                      [Air-Gapped AI Resolver (Ollama)]
                                      │
                                      ▼
                       [5-Area Blast-Radius Auditor]
                                      │
                                      ▼
                      [Mosca Risk Engine (X + Y > Z)]
                                      │
                    ┌─────────────────┴─────────────────┐
                    ▼                                   ▼
          [CycloneDX 1.6 CBOM]             [FastAPI Web Dashboard]`} 
                  />
                </div>
              )}

              {/* ─── STEP 3: CODE SCANNER ─── */}
              {activeStepId === 'scanner' && (
                <div className="docs-step-section">
                  <h2>
                    <Code2 size={22} style={{ color: 'var(--docs-accent)' }} />
                    Code Scanner Engine &amp; Rule Definitions
                  </h2>
                  <p>
                    The scanner executes two-phase analysis: <strong>AST pattern matching</strong> on source files and
                    <strong>binary symbol inspection</strong> on compiled binaries. Rules are defined in <code>scanner/rules/crypto_rules.yaml</code>.
                  </p>

                  <h3>Detection Capabilities</h3>
                  <ul>
                    <li><strong>Asymmetric Public-Key Algorithms:</strong> RSA (1024, 2048, 4096-bit), ECC (P-256, P-384, secp256k1), Diffie-Hellman key exchanges.</li>
                    <li><strong>Symmetric Ciphers:</strong> AES-128/256 (CBC, GCM, ECB modes), Triple-DES, Blowfish.</li>
                    <li><strong>Hash Functions:</strong> SHA-1, MD5, SHA-256, SHA-384, SHA-512 cryptographic hash functions.</li>
                    <li><strong>Token &amp; Web Security:</strong> JWT signature algorithms (RS256, ES256, HS256).</li>
                    <li><strong>Compiled Binary Symbols:</strong> OpenSSL, MbedTLS, BoringSSL binary symbols.</li>
                    <li><strong>Dynamic Variables:</strong> Unresolved cipher variable assignments resolved via AI co-pilot.</li>
                  </ul>

                  <h3>CLI Quick Scan</h3>
                  <CodeBlock 
                    language="bash" 
                    filename="Terminal Command" 
                    code={`# Scan current directory with terminal-only output
quantumlens scan . --no-server

# Scan a target subfolder and launch interactive dashboard
quantumlens scan ./src --port 8000`} 
                  />
                </div>
              )}

              {/* ─── STEP 4: MOSCA THEOREM ─── */}
              {activeStepId === 'mosca' && (
                <div className="docs-step-section">
                  <h2>
                    <Clock size={22} style={{ color: 'var(--docs-accent)' }} />
                    Mosca's Theorem Risk Engine ($X + Y &gt; Z$)
                  </h2>
                  <p>
                    Mosca's Theorem provides a mathematical framework for determining <strong>when</strong> an organization must
                    begin migrating to post-quantum cryptography to prevent Harvest-Now-Decrypt-Later (HNDL) attacks:
                  </p>

                  <CodeBlock 
                    language="text" 
                    filename="Mosca's Inequality Formula" 
                    code={`If X + Y > Z, then the system is under active HNDL (Harvest Now, Decrypt Later) threat.

Where:
  X = Data Shelf-Life    — Years data must remain confidential (e.g. medical, finance)
  Y = Migration Time     — Years required to complete PQC infrastructure migration
  Z = CRQC Arrival       — Estimated years until Cryptographically Relevant Quantum Computer

Example Calculation:
  X = 10 years (long-term patient health records)
  Y = 5 years  (enterprise infrastructure migration window)
  Z = 8 years  (estimated CRQC quantum computer arrival)
  
  X + Y = 15 > Z = 8  →  CRITICAL: Active HNDL Threat Detected`} 
                  />

                  <h3>Crypto-Agility Index (0–100)</h3>
                  <p>
                    The Crypto-Agility Score rates migration readiness based on the proportion of quantum-safe algorithms in active use,
                    the abstraction of cryptographic interfaces, and the absence of hardcoded key-size architectural dependencies.
                  </p>
                </div>
              )}

              {/* ─── STEP 5: BLAST RADIUS ─── */}
              {activeStepId === 'blast-radius' && (
                <div className="docs-step-section">
                  <h2>
                    <Zap size={22} style={{ color: 'var(--docs-accent)' }} />
                    5-Area Architectural Blast-Radius Audit
                  </h2>
                  <p>
                    PQC migration goes far beyond swapping an algorithm identifier. Larger public key sizes and signature payloads break fundamental infrastructure assumptions in five non-encryption areas:
                  </p>

                  <ol>
                    <li>
                      <strong>Area 1 — Database Storage (The Parking Spot Problem):</strong>
                      <p>VARCHAR(255) columns overflow on ML-DSA signatures (~2,420 bytes). MySQL and PostgreSQL B-tree indexes overflow on multi-KB keys, failing database migrations.</p>
                    </li>
                    <li>
                      <strong>Area 2 — Web Tokens &amp; Cookies (The Postal Weight Limit):</strong>
                      <p>Asymmetric JWT tokens signed with ML-DSA exceed 4 KB browser cookie limits. Remediation requires moving to server-side Redis UUID session stores.</p>
                    </li>
                    <li>
                      <strong>Area 3 — Network Connections (The Chopped-Up Mail Delivery):</strong>
                      <p>PQC handshakes (3,000–5,000+ bytes) exceed 1,500-byte Ethernet MTUs, causing UDP fragmentation packet loss. Solved via RFC 8879 certificate compression.</p>
                    </li>
                    <li>
                      <strong>Area 4 — Code Architecture (Envelopes vs. Secret Safes):</strong>
                      <p>ML-KEM is strictly a Key Encapsulation Mechanism and cannot directly encrypt raw payloads. Direct <code>Cipher.doFinal</code> calls must be wrapped in hybrid KEM/DEM wrappers.</p>
                    </li>
                    <li>
                      <strong>Area 5 — Edge Devices &amp; Hardware (Heavy Software on a Calculator):</strong>
                      <p>ML-DSA requires 30–60 KB active stack RAM, causing polynomial stack overflow on microcontrollers with &le; 64 KB RAM. Solved via LMS/XMSS stateful hash signatures.</p>
                    </li>
                  </ol>
                </div>
              )}

              {/* ─── STEP 6: CYCLONEDX CBOM ─── */}
              {activeStepId === 'cbom' && (
                <div className="docs-step-section">
                  <h2>
                    <Shield size={22} style={{ color: 'var(--docs-accent)' }} />
                    OWASP CycloneDX v1.6 Cryptographic Bill of Materials (CBOM)
                  </h2>
                  <p>
                    QuantumLens outputs standardized OWASP CycloneDX v1.6 Cryptographic Bills of Material (CBOM) — providing compliance auditors and security teams with complete visibility into cryptographic assets:
                  </p>

                  <ul>
                    <li>Catalog of all cryptographic assets, primitives, and cipher suites.</li>
                    <li>Classical and quantum security level classifications.</li>
                    <li>Target NIST post-quantum standard mappings (FIPS 203 ML-KEM, FIPS 204 ML-DSA, FIPS 205 SLH-DSA).</li>
                    <li>Exact code location evidence (file path, line number, code snippet).</li>
                    <li>Machine-readable JSON export format for enterprise vulnerability management pipelines.</li>
                  </ul>

                  <h3>Generate CBOM File via CLI</h3>
                  <CodeBlock 
                    language="bash" 
                    filename="CBOM Export Command" 
                    code={`# Export CycloneDX 1.6 CBOM schema to cbom.json
quantumlens scan . --no-server`} 
                  />
                </div>
              )}

              {/* ─── STEP 7: AI CO-PILOT ─── */}
              {activeStepId === 'ai-copilot' && (
                <div className="docs-step-section">
                  <h2>
                    <Brain size={22} style={{ color: 'var(--docs-accent)' }} />
                    Air-Gapped Local AI Co-Pilot (Ollama)
                  </h2>
                  <p>
                    QuantumLens integrates with local air-gapped <strong>Ollama LLMs</strong> (specifically <code>qwen2.5-coder:1.5b</code>) to resolve dynamic cipher variables and synthesize PQC migration code diffs with hybrid KEM/DEM constructions.
                  </p>

                  <h3>Offline Deterministic Heuristics Fallback</h3>
                  <p>
                    If Ollama is not installed or running, QuantumLens automatically activates a built-in deterministic heuristic engine, ensuring 100% functionality even in air-gapped or restricted offline environments.
                  </p>

                  <h3>Setting Up Ollama (Optional)</h3>
                  <CodeBlock 
                    language="bash" 
                    filename="Terminal Setup" 
                    code={`# 1. Install Ollama from https://ollama.com
# 2. Pull the coder model:
ollama run qwen2.5-coder:1.5b

# 3. QuantumLens automatically detects Ollama on http://localhost:11434`} 
                  />
                </div>
              )}

              {/* ─── STEP 8: REST API REFERENCE ─── */}
              {activeStepId === 'api' && (
                <div className="docs-step-section">
                  <h2>
                    <Server size={22} style={{ color: 'var(--docs-accent)' }} />
                    FastAPI REST API Reference
                  </h2>
                  <p>When the local dashboard server is running, the following REST API endpoints are available on <code>http://localhost:8000</code>:</p>

                  <div className="table-wrapper">
                    <table className="command-table">
                      <thead>
                        <tr>
                          <th>Method</th>
                          <th>Endpoint</th>
                          <th>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><code>GET</code></td>
                          <td><code>/api/scan-results</code></td>
                          <td>Returns findings, KPI metrics, 5-area blast alerts, and full CycloneDX 1.6 CBOM JSON</td>
                        </tr>
                        <tr>
                          <td><code>POST</code></td>
                          <td><code>/api/recalculate</code></td>
                          <td>Recalculates Mosca risk with new X, Y, Z slider parameter values dynamically</td>
                        </tr>
                        <tr>
                          <td><code>POST</code></td>
                          <td><code>/api/ai/refactor</code></td>
                          <td>Triggers AI co-pilot PQC code refactoring diff generation</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3>POST /api/recalculate — Request Body Schema</h3>
                  <CodeBlock 
                    language="json" 
                    filename="recalculate-request.json" 
                    code={`{
  "shelf_life_x": 12.0,
  "migration_time_y": 4.0,
  "crqc_timeline_z": 10.0
}`} 
                  />

                  <h3>cURL Test Command</h3>
                  <CodeBlock 
                    language="bash" 
                    filename="Test Request" 
                    code={`curl -X POST http://localhost:8000/api/recalculate \\
  -H "Content-Type: application/json" \\
  -d '{"shelf_life_x": 12.0, "migration_time_y": 4.0, "crqc_timeline_z": 10.0}'`} 
                  />
                </div>
              )}
            </div>

            {/* ─── Bottom Navigation: Previous & Next Controls ─── */}
            <div className="docs-step-pagination">
              {prevStep ? (
                <button 
                  className="docs-pagination-btn prev" 
                  onClick={() => handleStepSelect(prevStep.id)}
                >
                  <div className="pagination-icon-box">
                    <ArrowLeft size={16} />
                  </div>
                  <div className="pagination-text">
                    <span className="pagination-label">Previous Step</span>
                    <span className="pagination-title">{prevStep.number}. {prevStep.shortTitle}</span>
                  </div>
                </button>
              ) : (
                <div className="pagination-empty-slot" />
              )}

              {nextStep ? (
                <button 
                  className="docs-pagination-btn next" 
                  onClick={() => handleStepSelect(nextStep.id)}
                >
                  <div className="pagination-text" style={{ textAlign: 'right' }}>
                    <span className="pagination-label">Next Step</span>
                    <span className="pagination-title">{nextStep.number}. {nextStep.shortTitle}</span>
                  </div>
                  <div className="pagination-icon-box">
                    <ArrowRight size={16} />
                  </div>
                </button>
              ) : (
                <div className="pagination-empty-slot" />
              )}
            </div>

          </div>
        </div>
      </div>
    </main>
  )
}
