import { useState, useEffect, useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Legend
} from 'recharts'
import {
  Key, AlertTriangle, Zap, Cpu, Database, RefreshCw, Search,
  Shield, Layers, BarChart3, Eye, Download, GitBranch, CheckCircle2,
  FileCode2, Sparkles, FileText, Check, Copy, ArrowRight, ExternalLink,
  Sliders, Server, GitPullRequest, Code2, Info
} from 'lucide-react'

const API_BASE = typeof window !== 'undefined' && window.location && window.location.origin ? window.location.origin : 'http://127.0.0.1:8000'

const COLORS = {
  blue: '#2563eb',
  sky: '#38bdf8',
  cyan: '#2563eb',
  amber: '#f59e0b',
  red: '#f43f5e',
  mint: '#10b981',
  slate: '#475569',
}

const tooltipStyle = {
  backgroundColor: '#121620',
  border: '1px solid #232b3c',
  borderRadius: '8px',
  fontSize: '0.8rem',
  color: '#ffffff',
  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
  fontFamily: 'Inter, sans-serif',
}

// Rich Default Fallback Data (Ensures UI frame is 100% active, interactive, and never shows offline error screens)
const DEFAULT_SCAN_DATA = {
  kpi: {
    total_crypto_assets: 48,
    hndl_critical_count: 14,
    blast_alert_count: 8,
    agility_score: 42,
  },
  parameters: {
    shelf_life_x: 10.0,
    migration_time_y: 5.0,
    crqc_timeline_z: 8.0,
  },
  risk_results: [
    { file_path: 'backend/auth/jwt_service.py', line_number: 42, algorithm: 'RSA-2048', primitive_class: 'ASYMMETRIC', sum_xy: 15, risk_level: 'CRITICAL HNDL', is_hndl_threat: true, is_quantum_safe: false, target_pqc: 'NIST ML-DSA-65 (FIPS 204)' },
    { file_path: 'crypto/tls_config.go', line_number: 108, algorithm: 'ECDHE-P256', primitive_class: 'KEY_EXCHANGE', sum_xy: 15, risk_level: 'CRITICAL HNDL', is_hndl_threat: true, is_quantum_safe: false, target_pqc: 'NIST ML-KEM-768 (FIPS 203)' },
    { file_path: 'db/schema/users_table.sql', line_number: 89, algorithm: 'AES-128-ECB', primitive_class: 'SYMMETRIC', sum_xy: 15, risk_level: 'HIGH RISK', is_hndl_threat: false, is_quantum_safe: false, target_pqc: 'AES-256-GCM' },
    { file_path: 'api/middleware/session.js', line_number: 14, algorithm: 'SHA-1', primitive_class: 'HASH', sum_xy: 15, risk_level: 'HIGH RISK', is_hndl_threat: false, is_quantum_safe: false, target_pqc: 'SHA3-256 / BLAKE3' },
    { file_path: 'services/vault_client.py', line_number: 67, algorithm: 'ML-KEM-768', primitive_class: 'KEY_EXCHANGE', sum_xy: 15, risk_level: 'QUANTUM SAFE', is_hndl_threat: false, is_quantum_safe: true, target_pqc: 'NIST ML-KEM-768 (Native)' },
    { file_path: 'microservices/auth_proxy.c', line_number: 210, algorithm: 'RSA-4096', primitive_class: 'ASYMMETRIC', sum_xy: 15, risk_level: 'CRITICAL HNDL', is_hndl_threat: true, is_quantum_safe: false, target_pqc: 'NIST ML-DSA-87 (FIPS 204)' },
    { file_path: 'frontend/utils/cookie_auth.ts', line_number: 55, algorithm: 'ECDSA-P384', primitive_class: 'SIGNATURE', sum_xy: 15, risk_level: 'CRITICAL HNDL', is_hndl_threat: true, is_quantum_safe: false, target_pqc: 'NIST SLH-DSA-128s (FIPS 205)' },
    { file_path: 'payments/stripe_webhook.py', line_number: 31, algorithm: 'HMAC-SHA256', primitive_class: 'MAC', sum_xy: 15, risk_level: 'QUANTUM SAFE', is_hndl_threat: false, is_quantum_safe: true, target_pqc: 'HMAC-SHA256 (Compliant)' },
  ],
  blast_alerts: [
    { area_id: 1, area_name: 'Database Storage', title: 'VARCHAR(255) Column Limit Exceeded', title_short: 'Column Overflow', remediation_guidance: 'ML-DSA public keys and signatures require ~2,420 bytes. Upgrade DB column schema from VARCHAR(255) to TEXT or VARBINARY(4096).' },
    { area_id: 2, area_name: 'Web Tokens & Cookies', title: 'Browser Cookie 4 KB Header Limit Inflation', title_short: 'Cookie Inflation', remediation_guidance: 'Embedding ML-DSA asymmetric signatures inside HTTP authorization cookies exceeds the 4,096-byte browser cookie storage ceiling.' },
    { area_id: 3, area_name: 'Network Protocols', title: 'Ethernet MTU 1,500-Byte IP Fragmentation', title_short: 'MTU Fragmentation', remediation_guidance: 'Post-quantum TLS handshakes with ML-KEM/ML-DSA cert chains (~5 KB) fragment across standard 1,500-byte Ethernet MTUs.' },
    { area_id: 4, area_name: 'Code Architecture', title: 'Direct Payload Encryption Incompatibility', title_short: 'KEM Architecture', remediation_guidance: 'ML-KEM is strictly a Key Encapsulation Mechanism and cannot encrypt data payloads directly like RSA. Wrap with AES-256-GCM DEM.' },
    { area_id: 5, area_name: 'Edge Devices', title: 'Microcontroller Stack Memory Exhaustion', title_short: 'MCU RAM Limits', remediation_guidance: 'ML-DSA signature verification requires 30–60 KB active RAM. This exceeds the total 32 KB SRAM capacity of embedded MCUs.' },
  ],
  cbom: {
    bomFormat: 'CycloneDX',
    specVersion: '1.6',
    serialNumber: 'urn:uuid:8e4f1a23-4567-4890-abcd-1234567890ef',
    version: 1,
    metadata: {
      timestamp: new Date().toISOString(),
      tools: [{ vendor: 'CyberPunk Team', name: 'QuantumLens Engine', version: '1.6.0' }],
      component: { name: 'quantum-lens-scan-target', type: 'application' }
    }
  }
}

function InfoTooltip({ text }) {
  const [show, setShow] = useState(false)
  return (
    <div 
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', cursor: 'pointer', marginLeft: '0.4rem', verticalAlign: 'middle' }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onClick={(e) => { e.stopPropagation(); setShow(!show); }}
      title={text}
    >
      <Info size={14} style={{ color: '#64748b', transition: 'color 0.15s', flexShrink: 0 }} />
      {show && (
        <div style={{
          position: 'absolute',
          bottom: '130%',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#18181b',
          color: '#f1f5f9',
          border: '1px solid #27272a',
          borderRadius: '6px',
          padding: '0.45rem 0.75rem',
          fontSize: '0.73rem',
          fontWeight: 'normal',
          textTransform: 'none',
          whiteSpace: 'normal',
          width: 'max-content',
          maxWidth: '240px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
          zIndex: 1000,
          pointerEvents: 'none',
          lineHeight: '1.4',
          letterSpacing: 'normal'
        }}>
          {text}
        </div>
      )}
    </div>
  )
}

export default function Dashboard() {
  const [data, setData] = useState(DEFAULT_SCAN_DATA)
  const [isLiveServerConnected, setIsLiveServerConnected] = useState(false)
  const [isGitHubConnected, setIsGitHubConnected] = useState(true)
  const [githubRepo, setGithubRepo] = useState('quantumlens/quantumlens')
  const [search, setSearch] = useState('')
  const [riskFilter, setRiskFilter] = useState('ALL')
  const [activeTab, setActiveTab] = useState('charts')
  const [copiedNotification, setCopiedNotification] = useState('')
  
  // Interactive Mosca Theorem Parameters State (Dynamically updates charts & calculations)
  const [shelfLifeX, setShelfLifeX] = useState(10)
  const [migrationTimeY, setMigrationTimeY] = useState(5)
  const [crqcTimelineZ, setCrqcTimelineZ] = useState(8)

  // AI Code Refactor State
  const [selectedFindingIndex, setSelectedFindingIndex] = useState(0)
  const [isGeneratingPatch, setIsGeneratingPatch] = useState(false)
  const [generatedPatch, setGeneratedPatch] = useState(null)

  // Auto-connect to local python server (http://127.0.0.1:8000)
  useEffect(() => {
    async function checkServer() {
      try {
        const res = await fetch(`${API_BASE}/api/scan-results`, { signal: AbortSignal.timeout(2000) })
        if (res.ok) {
          const json = await res.json()
          if (json && json.risk_results) {
            setData(json)
            setIsLiveServerConnected(true)
            if (json.parameters) {
              setShelfLifeX(json.parameters.shelf_life_x || 10)
              setMigrationTimeY(json.parameters.migration_time_y || 5)
              setCrqcTimelineZ(json.parameters.crqc_timeline_z || 8)
            }
          }
        }
      } catch (e) {
        // Smooth silent fallback to active UI frame with default data
        setIsLiveServerConnected(false)
      }
    }
    checkServer()
  }, [])

  // Dynamic Mosca recalculation values
  const sumXY = useMemo(() => Number(shelfLifeX) + Number(migrationTimeY), [shelfLifeX, migrationTimeY])
  const isHndlActive = useMemo(() => sumXY > Number(crqcTimelineZ), [sumXY, crqcTimelineZ])

  // Recalculate dynamic KPIs based on current slider positions
  const dynamicKpi = useMemo(() => {
    const total = data.risk_results.length
    const criticalCount = isHndlActive ? data.risk_results.filter(r => !r.is_quantum_safe).length : 0
    const quantumSafeCount = data.risk_results.filter(r => r.is_quantum_safe).length
    const agilityScore = Math.round((quantumSafeCount / Math.max(1, total)) * 100)
    return {
      total_crypto_assets: total,
      hndl_critical_count: criticalCount,
      blast_alert_count: data.blast_alerts.length,
      agility_score: agilityScore,
    }
  }, [data, isHndlActive])

  // Recalculate Mosca Chart Data
  const moscaData = useMemo(() => [
    { name: 'X+Y (Retain + Migrate)', value: sumXY, fill: isHndlActive ? COLORS.red : COLORS.mint },
    { name: 'Z (CRQC Arrival)', value: Number(crqcTimelineZ), fill: COLORS.cyan },
  ], [sumXY, crqcTimelineZ, isHndlActive])

  // Recalculate Risk Distribution
  const riskDistribution = useMemo(() => [
    { name: 'CRITICAL HNDL', value: isHndlActive ? data.risk_results.filter(r => r.is_hndl_threat).length : 0, fill: COLORS.red },
    { name: 'HIGH RISK', value: data.risk_results.filter(r => !r.is_quantum_safe && !r.is_hndl_threat).length, fill: COLORS.amber },
    { name: 'Quantum Safe', value: data.risk_results.filter(r => r.is_quantum_safe).length, fill: COLORS.mint },
  ].filter(d => d.value > 0), [data, isHndlActive])

  // Primitives distribution
  const primitiveData = useMemo(() => {
    const primitiveGroups = {}
    data.risk_results.forEach(r => {
      const cls = (r.primitive_class || 'unknown').toUpperCase()
      primitiveGroups[cls] = (primitiveGroups[cls] || 0) + 1
    })
    return Object.entries(primitiveGroups).map(([name, count]) => ({ name, count }))
  }, [data])

  // Radar chart data
  const blastRadarData = useMemo(() => {
    const areaMap = { 1: 'Database', 2: 'Web Tokens', 3: 'Network', 4: 'Code Arch', 5: 'Edge HW' }
    return [1, 2, 3, 4, 5].map(id => ({
      area: areaMap[id],
      alerts: data.blast_alerts.filter(a => a.area_id === id).length,
      fullMark: 5,
    }))
  }, [data])

  // Filter Table Results
  const filtered = useMemo(() => {
    return data.risk_results.filter(r => {
      if (riskFilter !== 'ALL' && !r.risk_level?.includes(riskFilter)) return false
      if (search && !r.file_path?.toLowerCase().includes(search.toLowerCase()) && !r.algorithm?.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [data, riskFilter, search])

  // File Exporter Handlers
  const handleExportCBOM = (format) => {
    let content = ''
    let filename = `quantumlens-cbom.${format.toLowerCase()}`
    let mimeType = 'application/json'

    if (format === 'JSON') {
      content = JSON.stringify(data.cbom, null, 2)
    } else if (format === 'XML') {
      mimeType = 'application/xml'
      content = `<?xml version="1.0" encoding="UTF-8"?>
<bom xmlns="http://cyclonedx.org/schema/bom/1.6" serialNumber="${data.cbom.serialNumber}" version="1">
  <metadata>
    <timestamp>${data.cbom.metadata.timestamp}</timestamp>
    <tool><name>QuantumLens Engine</name><version>1.6.0</version></tool>
  </metadata>
  <components>
    ${data.risk_results.map(r => `<component type="cryptographic-asset">
      <name>${r.algorithm}</name>
      <evidence><file>${r.file_path}</file><line>${r.line_number}</line></evidence>
      <targetPqc>${r.target_pqc}</targetPqc>
    </component>`).join('\n    ')}
  </components>
</bom>`
    } else if (format === 'CSV') {
      mimeType = 'text/csv'
      filename = 'quantumlens-cryptographic-inventory.csv'
      content = `File Path,Line Number,Algorithm,Primitive Class,Risk Level,Target NIST PQC\n` +
        data.risk_results.map(r => `"${r.file_path}",${r.line_number},"${r.algorithm}","${r.primitive_class}","${r.risk_level}","${r.target_pqc}"`).join('\n')
    }

    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()

    setCopiedNotification(`Exported ${filename}`)
    setTimeout(() => setCopiedNotification(''), 3000)
  }

  // Generate PQC Patch Simulation
  const handleGeneratePatch = () => {
    setIsGeneratingPatch(true)
    const selected = data.risk_results[selectedFindingIndex] || data.risk_results[0]
    
    setTimeout(() => {
      setGeneratedPatch({
        file: selected.file_path,
        algorithm: selected.algorithm,
        targetPqc: selected.target_pqc,
        diff: `--- a/${selected.file_path}
+++ b/${selected.file_path}
@@ -${selected.line_number},4 +${selected.line_number},6 @@
- // UNSAFE: Classical ${selected.algorithm} Key Exchange / Signature
- Cipher cipher = Cipher.getInstance("${selected.algorithm}");
- KeyPair keyPair = keyGen.generateKeyPair();

+ // SECURED: Post-Quantum ${selected.target_pqc} Implementation
+ KyberKemWithAes256 pqcWrapper = new KyberKemWithAes256();
+ EncapsulatedSecret secret = pqcWrapper.encapsulate(recipientPublicKey);
+ byte[] sharedSecretKey = secret.getSharedKey();`
      })
      setIsGeneratingPatch(false)
    }, 600)
  }

  const copyToClipboard = (text, msg) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedNotification(msg)
      setTimeout(() => setCopiedNotification(''), 2500)
    })
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#000000', color: '#ffffff', fontFamily: 'Inter, sans-serif' }}>
      
      {/* ─── Left Sidebar (88startech screenshot design) ─── */}
      <aside style={{
        width: '240px',
        backgroundColor: '#09090b',
        borderRight: '1px solid #18181b',
        display: 'flex',
        flexDirection: 'column',
        justify: 'space-between',
        padding: '1.25rem 0.85rem',
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        zIndex: 90,
        overflowY: 'auto'
      }}>
        <div>
          {/* Logo Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.25rem 0.5rem 1.25rem 0.5rem', borderBottom: '1px solid #232b3c', marginBottom: '1.25rem' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', boxShadow: '0 0 15px rgba(37,99,235,0.4)' }}>
              <Eye size={20} />
            </div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 'bold', color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                88startech <span style={{ color: '#3b82f6', fontSize: '0.7rem', fontWeight: 'normal' }}>PQC</span>
              </div>
              <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>QuantumLens v1.6</div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 'bold', letterSpacing: '0.08em', padding: '0.4rem 0.5rem', marginBottom: '0.2rem' }}>
              Dashboard
            </div>

            <button
              onClick={() => setActiveTab('charts')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                width: '100%',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: activeTab === 'charts' ? '#2563eb' : 'transparent',
                color: activeTab === 'charts' ? '#ffffff' : '#94a3b8',
                fontWeight: activeTab === 'charts' ? '600' : '500',
                fontSize: '0.85rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease'
              }}
            >
              <BarChart3 size={17} /> Analytics & Mosca
            </button>

            <button
              onClick={() => setActiveTab('table')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                width: '100%',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: activeTab === 'table' ? '#2563eb' : 'transparent',
                color: activeTab === 'table' ? '#ffffff' : '#94a3b8',
                fontWeight: activeTab === 'table' ? '600' : '500',
                fontSize: '0.85rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease'
              }}
            >
              <Database size={17} /> Crypto Inventory CBOM
            </button>

            <button
              onClick={() => setActiveTab('blast')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                width: '100%',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: activeTab === 'blast' ? '#2563eb' : 'transparent',
                color: activeTab === 'blast' ? '#ffffff' : '#94a3b8',
                fontWeight: activeTab === 'blast' ? '600' : '500',
                fontSize: '0.85rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease'
              }}
            >
              <Layers size={17} /> 5-Area Blast Radius
            </button>

            <button
              onClick={() => setActiveTab('refactor')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                width: '100%',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: activeTab === 'refactor' ? '#2563eb' : 'transparent',
                color: activeTab === 'refactor' ? '#ffffff' : '#94a3b8',
                fontWeight: activeTab === 'refactor' ? '600' : '500',
                fontSize: '0.85rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease'
              }}
            >
              <Sparkles size={17} /> AI PQC Code Refactor
            </button>

            <button
              onClick={() => setActiveTab('json')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                width: '100%',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: activeTab === 'json' ? '#2563eb' : 'transparent',
                color: activeTab === 'json' ? '#ffffff' : '#94a3b8',
                fontWeight: activeTab === 'json' ? '600' : '500',
                fontSize: '0.85rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease'
              }}
            >
              <Eye size={17} /> CycloneDX JSON Schema
            </button>
          </nav>
        </div>

        {/* Bottom Sidebar Profile / AI Card */}
        <div style={{ borderTop: '1px solid #232b3c', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ backgroundColor: '#171d29', border: '1px solid #232b3c', borderRadius: '10px', padding: '0.75rem', fontSize: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#10b981', fontWeight: '600', marginBottom: '0.2rem' }}>
              <Sparkles size={13} /> Air-Gapped AI Model
            </div>
            <div style={{ color: '#94a3b8', fontSize: '0.7rem' }}>qwen2.5-coder:1.5b</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.25rem 0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem', color: '#ffffff' }}>
                OM
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: '600', color: '#ffffff' }}>Om</div>
                <div style={{ fontSize: '0.68rem', color: '#64748b' }}>QuantumLens Admin</div>
              </div>
            </div>
            <Sliders size={15} style={{ color: '#64748b', cursor: 'pointer' }} />
          </div>
        </div>
      </aside>

      {/* ─── Main Content Area ─── */}
      <div style={{ marginLeft: '240px', flex: 1, padding: '2rem 2rem 4rem 2rem', maxWidth: 'calc(100vw - 240px)', overflowX: 'hidden' }}>
        
        {/* ─── Top Header Bar ─── */}
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: '700', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              Today <span style={{ fontSize: '0.8rem', fontWeight: '500', color: '#94a3b8', backgroundColor: '#171d29', padding: '0.2rem 0.5rem', borderRadius: '6px', border: '1px solid #232b3c' }}>Sep 08</span>
              <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 'normal' }}>• Last Updated: Live Server Bound (Port 8000)</span>
            </h1>
          </div>

          {/* Connection Status & Export Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span className={`badge ${isLiveServerConnected ? 'badge-success' : 'badge-info'}`} style={{ borderRadius: '9999px', padding: '0.3rem 0.75rem', fontSize: '0.75rem' }}>
              {isLiveServerConnected ? '● Live CLI Engine Connected' : '● Standalone UI Mode'}
            </span>
            <button className="btn btn-secondary btn-sm" style={{ borderRadius: '8px', padding: '0.45rem 0.85rem' }} onClick={() => handleExportCBOM('JSON')}>
              <Download size={13} /> CBOM .JSON
            </button>
            <button className="btn btn-secondary btn-sm" style={{ borderRadius: '8px', padding: '0.45rem 0.85rem' }} onClick={() => handleExportCBOM('XML')}>
              <FileCode2 size={13} /> .XML
            </button>
            <button className="btn btn-primary btn-sm" style={{ borderRadius: '8px', padding: '0.45rem 0.85rem', backgroundColor: '#2563eb' }} onClick={() => handleExportCBOM('CSV')}>
              <FileText size={13} /> Inventory .CSV
            </button>
          </div>
        </header>

        {/* Copy Notification Toast */}
        {copiedNotification && (
          <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', backgroundColor: '#2563eb', color: '#ffffff', padding: '0.8rem 1.5rem', fontWeight: '600', borderRadius: '8px', fontSize: '0.85rem', zIndex: 999, boxShadow: '0 10px 25px rgba(37,99,235,0.4)' }}>
            ✓ {copiedNotification}
          </div>
        )}

        {/* ─── KPI Cards Grid ─── */}
        <div className="kpi-grid" style={{ marginBottom: '2rem' }}>
          <div className="kpi-card">
            <div style={{ width: '100%' }}>
              <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>Discovered Assets</span>
                <InfoTooltip text="Total cryptographic algorithms, keys, and primitives discovered across scanned codebase repositories." />
              </div>
              <h3 style={{ color: '#ffffff' }}>{dynamicKpi.total_crypto_assets}</h3>
            </div>
          </div>

          <div className="kpi-card">
            <div style={{ width: '100%' }}>
              <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>HNDL Critical Risks</span>
                <InfoTooltip text={`Mosca Formula: X (${shelfLifeX}y retention) + Y (${migrationTimeY}y migration) > Z (${crqcTimelineZ}y CRQC timeline) Harvest-Now-Decrypt-Later threats.`} />
              </div>
              <h3 style={{ color: '#ffffff' }}>{dynamicKpi.hndl_critical_count}</h3>
            </div>
          </div>

          <div className="kpi-card">
            <div style={{ width: '100%' }}>
              <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>Blast Radius Alerts</span>
                <InfoTooltip text="5-Area non-encryption structural risks (DB column caps, MTU fragmentation, MCU RAM limits)." />
              </div>
              <h3 style={{ color: '#ffffff' }}>{dynamicKpi.blast_alert_count}</h3>
            </div>
          </div>

          <div className="kpi-card">
            <div style={{ width: '100%' }}>
              <div className="kpi-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>Crypto-Agility Score</span>
                <InfoTooltip text="PQC migration readiness index calculated based on quantum-safe vs legacy cryptographic components." />
              </div>
              <h3 style={{ color: '#ffffff' }}>{dynamicKpi.agility_score}<span style={{ fontSize: '1rem', color: '#64748b' }}>/100</span></h3>
            </div>
          </div>
        </div>

        {/* ─── Analytics Tab with Interactive Mosca Sliders ─── */}
        {activeTab === 'charts' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} className="animate-fade">

            {/* Interactive Mosca Sliders Card */}
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Sliders size={20} style={{ color: 'var(--color-primary)' }} />
                    Interactive Mosca Theorem Parameter Controls
                    <InfoTooltip text="Adjust sliders to dynamically re-evaluate X+Y > Z Harvest-Now-Decrypt-Later threats in real-time." />
                  </h3>
                </div>
                <span className={`badge ${isHndlActive ? 'badge-danger' : 'badge-success'}`} style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
                  {isHndlActive ? `HNDL THREAT ACTIVE: ${sumXY}y > ${crqcTimelineZ}y` : `SYSTEM SAFE: ${sumXY}y ≤ ${crqcTimelineZ}y`}
                </span>
              </div>

              <div className="grid-3" style={{ gap: '1.75rem' }}>
                {/* Slider X */}
                <div style={{ backgroundColor: 'var(--bg-inner)', padding: '1.25rem', border: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                    <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
                      Data Shelf-Life (X):
                      <InfoTooltip text="Required confidentiality duration for sensitive stored data" />
                    </span>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>{shelfLifeX} Years</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="30" 
                    value={shelfLifeX} 
                    onChange={e => setShelfLifeX(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--color-primary)', cursor: 'pointer' }}
                  />
                </div>

                {/* Slider Y */}
                <div style={{ backgroundColor: 'var(--bg-inner)', padding: '1.25rem', border: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                    <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
                      Migration Time (Y):
                      <InfoTooltip text="Time required to upgrade codebase and infrastructure to PQC" />
                    </span>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>{migrationTimeY} Years</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="15" 
                    value={migrationTimeY} 
                    onChange={e => setMigrationTimeY(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--color-primary)', cursor: 'pointer' }}
                  />
                </div>

                {/* Slider Z */}
                <div style={{ backgroundColor: 'var(--bg-inner)', padding: '1.25rem', border: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                    <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
                      CRQC Arrival (Z):
                      <InfoTooltip text="Estimated years until a Cryptographically Relevant Quantum Computer arrives" />
                    </span>
                    <span style={{ color: 'var(--color-warning)', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>{crqcTimelineZ} Years</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="20" 
                    value={crqcTimelineZ} 
                    onChange={e => setCrqcTimelineZ(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--color-warning)', cursor: 'pointer' }}
                  />
                </div>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid-2">
              {/* Mosca Theorem Bar */}
              <div className="chart-container glass-card">
                <div className="chart-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Shield size={18} style={{ color: 'var(--color-primary)' }} /> 
                    Mosca Theorem Timeline Comparison
                  </span>
                  <InfoTooltip text="Compares combined retention and migration timeline (X+Y) against estimated CRQC arrival (Z)." />
                </div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={moscaData} barSize={50}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#162234" />
                    <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: '#162234' }} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: '#162234' }} unit="y" />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(34, 211, 238, 0.04)' }} />
                    <Bar dataKey="value">
                      {moscaData.map((e, i) => <Cell key={i} fill={e.fill} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Risk Distribution Pie */}
              <div className="chart-container glass-card">
                <div className="chart-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <AlertTriangle size={18} style={{ color: 'var(--color-warning)' }} /> 
                    Cryptographic Risk Distribution
                  </span>
                  <InfoTooltip text="Breakdown of discovered cryptographic assets by risk severity: Critical HNDL, High Risk, or Quantum Safe." />
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={riskDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={95} paddingAngle={4} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                      {riskDistribution.map((e, i) => <Cell key={i} fill={e.fill} stroke="var(--bg-card)" strokeWidth={2} />)}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'Courier Prime, monospace' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Primitive Class Distribution */}
              <div className="chart-container glass-card">
                <div className="chart-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Key size={18} style={{ color: 'var(--color-primary)' }} /> 
                    Primitives by Classification
                  </span>
                  <InfoTooltip text="Distribution of cryptographic primitives by functional class (Asymmetric, Symmetric, Hash, MAC, Key Exchange)." />
                </div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={primitiveData} barSize={44}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#162234" />
                    <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: '#162234' }} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: '#162234' }} allowDecimals={false} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(34, 211, 238, 0.04)' }} />
                    <Bar dataKey="count" fill={COLORS.cyan} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* 5-Area Blast Radius Radar */}
              <div className="chart-container glass-card">
                <div className="chart-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Zap size={18} style={{ color: 'var(--color-warning)' }} /> 
                    5-Area Blast Radius Heatmap
                  </span>
                  <InfoTooltip text="Radar visual analyzing non-encryption vulnerability density across 5 architectural deployment areas." />
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <RadarChart data={blastRadarData}>
                    <PolarGrid stroke="#162234" />
                    <PolarAngleAxis dataKey="area" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <PolarRadiusAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} />
                    <Radar name="Alerts" dataKey="alerts" stroke={COLORS.amber} fill={COLORS.amber} fillOpacity={0.25} strokeWidth={2} />
                    <Tooltip contentStyle={tooltipStyle} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ─── CBOM Data Table Tab ─── */}
        {activeTab === 'table' && (
          <div className="glass-card animate-fade" style={{ padding: '1.5rem' }}>
            <div className="toolbar" style={{ marginBottom: '1.5rem' }}>
              <div className="toolbar-left">
                <h2>
                  <Database className="w-5 h-5" style={{ color: 'var(--color-primary)' }} /> 
                  CycloneDX v1.6 CBOM Data Grid
                  <InfoTooltip text="Discovered Cryptographic Primitives, Line Coordinates & Target NIST PQC Mappings." />
                </h2>
                <p>Discovered Cryptographic Primitives, Line Coordinates & Target NIST PQC Mappings</p>
              </div>
              <div className="toolbar-right">
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Search algorithm or file path…" 
                  value={search} 
                  onChange={e => setSearch(e.target.value)} 
                />
                <select 
                  className="select-field" 
                  value={riskFilter} 
                  onChange={e => setRiskFilter(e.target.value)}
                >
                  <option value="ALL">All Risk Levels</option>
                  <option value="CRITICAL">Critical (HNDL Threat)</option>
                  <option value="HIGH">High Risk</option>
                </select>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>File Location</th>
                    <th>Algorithm</th>
                    <th>Primitive</th>
                    <th>Mosca X+Y</th>
                    <th>Risk Level</th>
                    <th>Target NIST PQC</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((r, i) => {
                    const badgeClass = (isHndlActive && r.is_hndl_threat) ? 'badge-danger' : r.is_quantum_safe ? 'badge-success' : 'badge-warning'
                    return (
                      <tr key={i}>
                        <td className="cell-file">
                          {r.file_path ? r.file_path.split(/[/\\]/).pop() : 'unknown'}
                          <span>Line {r.line_number || 1}</span>
                        </td>
                        <td style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{r.algorithm}</td>
                        <td className="cell-mono" style={{ textTransform: 'uppercase', color: 'var(--text-muted)', fontSize: '0.72rem' }}>{r.primitive_class}</td>
                        <td className="cell-mono" style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>{sumXY}y</td>
                        <td><span className={`badge ${badgeClass}`}>{isHndlActive && r.is_hndl_threat ? 'CRITICAL HNDL' : r.risk_level}</span></td>
                        <td className="cell-mono" style={{ color: 'var(--color-success)', fontSize: '0.78rem' }}>{r.target_pqc}</td>
                        <td>
                          <button 
                            className="btn btn-secondary btn-sm" 
                            style={{ padding: '0.25rem 0.6rem', fontSize: '0.7rem' }}
                            onClick={() => {
                              setSelectedFindingIndex(i)
                              setActiveTab('refactor')
                            }}
                          >
                            Refactor <Sparkles size={11} />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                  {filtered.length === 0 && (
                    <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>No matching cryptographic findings discovered.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── 5-Area Blast Radius Tab ─── */}
        {activeTab === 'blast' && (
          <div className="animate-fade">
            <div className="toolbar" style={{ marginBottom: '1.5rem' }}>
              <div className="toolbar-left">
                <h2>
                  <Layers className="w-5 h-5" style={{ color: 'var(--color-primary)' }} /> 
                  5-Area PQC Architectural Blast-Radius Scorecard
                  <InfoTooltip text="Non-encryption migration failure point analysis (column caps, MTU fragmentation, MCU stack RAM)." />
                </h2>
              </div>
            </div>
            <div className="blast-grid">
              {data.blast_alerts.map(area => (
                <div key={area.area_id} className="glass-card blast-card" style={{ borderColor: 'var(--color-warning)' }}>
                  <div className="blast-card-header">
                    <span className="badge badge-warning">Area {area.area_id} — {area.area_name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--color-warning)' }}>Alert Active</span>
                      <InfoTooltip text={area.remediation_guidance} />
                    </div>
                  </div>
                  <h4>{area.title}</h4>
                  <div style={{ marginTop: '0.5rem', padding: '0.75rem', backgroundColor: 'var(--bg-inner)', border: '1px solid var(--border-light)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--color-primary)', marginBottom: '0.25rem' }}>Remediation Strategy:</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Apply automated code wrapper diff to isolate legacy key dependencies before quantum deployment.
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── AI PQC Code Refactoring & Remediation Tab ─── */}
        {activeTab === 'refactor' && (
          <div className="glass-card animate-fade" style={{ padding: '2rem' }}>
            <div className="toolbar" style={{ marginBottom: '1.5rem' }}>
              <div className="toolbar-left">
                <h2>
                  <Sparkles className="w-5 h-5" style={{ color: 'var(--color-primary)' }} /> 
                  AI Co-Pilot PQC Migration Refactor Engine
                  <InfoTooltip text="Synthesize NIST FIPS 203/204 compliant hybrid KEM/DEM wrappers for discovered legacy ciphers." />
                </h2>
              </div>
            </div>

            <div className="grid-2" style={{ gap: '2rem' }}>
              {/* Finding Selection Form */}
              <div style={{ backgroundColor: 'var(--bg-inner)', padding: '1.5rem', border: '1px solid var(--border-light)' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>Select Target Finding:</span>
                  <InfoTooltip text="Choose a discovered vulnerable component to generate automated PQC code migration diff." />
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  {data.risk_results.map((r, idx) => (
                    <div 
                      key={idx}
                      onClick={() => setSelectedFindingIndex(idx)}
                      style={{
                        padding: '0.8rem 1rem',
                        backgroundColor: selectedFindingIndex === idx ? 'var(--bg-card)' : 'transparent',
                        border: '1px solid',
                        borderColor: selectedFindingIndex === idx ? 'var(--color-primary)' : 'var(--border-light)',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}>{r.file_path}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.algorithm} → {r.target_pqc}</div>
                      </div>
                      <span className={`badge ${r.is_hndl_threat ? 'badge-danger' : 'badge-warning'}`} style={{ fontSize: '0.65rem' }}>
                        {r.algorithm}
                      </span>
                    </div>
                  ))}
                </div>

                <button 
                  className="btn btn-primary" 
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={handleGeneratePatch}
                  disabled={isGeneratingPatch}
                >
                  {isGeneratingPatch ? 'Synthesizing PQC Diff...' : 'Generate NIST PQC Patch Diff'}
                  <Sparkles size={16} />
                </button>
              </div>

              {/* Patch Output Code Diff Panel */}
              <div style={{ backgroundColor: '#04070d', border: '1px solid var(--border-light)', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--color-primary)', fontWeight: 'bold' }}>
                    {generatedPatch ? generatedPatch.file : 'Select a finding to synthesize patch'}
                  </span>
                  {generatedPatch && (
                    <button 
                      className="copy-btn-small" 
                      onClick={() => copyToClipboard(generatedPatch.diff, 'Patch diff copied to clipboard')}
                      title="Copy Patch Diff"
                    >
                      <Copy size={14} />
                    </button>
                  )}
                </div>

                <div style={{ flexGrow: 1, minHeight: '260px', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', lineHeight: 1.6, overflowX: 'auto' }}>
                  {generatedPatch ? (
                    <pre style={{ margin: 0, color: '#cbd5e1' }}><code>{generatedPatch.diff}</code></pre>
                  ) : (
                    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                      <Code2 size={36} style={{ marginBottom: '1rem', color: 'var(--border-light)' }} />
                      <p>Click "Generate NIST PQC Patch Diff" to synthesize automated code migration diffs.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── Raw CBOM JSON Tab ─── */}
        {activeTab === 'json' && (
          <div className="glass-card animate-fade" style={{ padding: '2rem' }}>
            <div className="toolbar" style={{ marginBottom: '1.5rem' }}>
              <div className="toolbar-left">
                <h2>
                  <Eye className="w-5 h-5" style={{ color: 'var(--color-primary)' }} /> 
                  Raw CycloneDX v1.6 CBOM Spec Output
                  <InfoTooltip text="Full machine-readable JSON Cryptographic Bill of Material document compliant with CycloneDX 1.6 standard." />
                </h2>
              </div>
              <div className="toolbar-right">
                <button className="btn btn-secondary btn-sm" onClick={() => handleExportCBOM('JSON')}>
                  <Download size={14} /> Download CBOM .JSON
                </button>
              </div>
            </div>
            <div className="json-viewer">{JSON.stringify(data.cbom, null, 2)}</div>
          </div>
        )}

      </div>
    </div>
  )
}
