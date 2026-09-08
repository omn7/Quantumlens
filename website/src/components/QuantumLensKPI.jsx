import React, { useState } from 'react';
import { Info, ShieldAlert, Layers, BarChart2, ShieldCheck, Activity } from 'lucide-react';

export default function QuantumLensKPI() {
  const [activeTooltip, setActiveTooltip] = useState(null);

  // Data constants based on QuantumLens scan parameters
  const moscaData = {
    retentionX: 10,
    migrationY: 5,
    horizonZ: 8,
    totalScale: 20,
  };
  const sumXY = moscaData.retentionX + moscaData.migrationY;
  const exposureWindow = sumXY - moscaData.horizonZ;

  // Cryptographic posture stats
  const totalAssets = 42;
  const hndlExposed = 29;
  const quantumSafe = 13;
  const vulnerablePercentage = Math.round((hndlExposed / totalAssets) * 100);

  // Asset spectrum items
  const assetSpectrum = [
    { label: 'Asymmetric PKE', count: 14, status: '100% Broken', safe: false },
    { label: 'Digital Signatures', count: 15, status: '100% Broken', safe: false },
    { label: 'Symmetric Ciphers', count: 8, status: '100% Safe', safe: true },
    { label: 'Hashes & KDFs', count: 5, status: '100% Safe', safe: true },
  ];

  // 5-Area Blast Radius items
  const blastRadiusAreas = [
    { name: 'Database Schemas', count: '3 Columns', level: 'CRITICAL' },
    { name: 'Web Tokens & Cookies', count: '1 Service', level: 'WARNING' },
    { name: 'Network MTU / TLS', count: '0 Endpoints', level: 'CLEAN' },
    { name: 'Direct Cipher (KEM)', count: '4 Calls', level: 'CRITICAL' },
    { name: 'Edge & Hardware RAM', count: '0 Devices', level: 'CLEAN' },
  ];

  // SVG Ring calculation for Card 2
  const strokeWidth = 8;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const hndlDash = (hndlExposed / totalAssets) * circumference;
  const safeDash = (quantumSafe / totalAssets) * circumference;

  return (
    <div className="w-full bg-zinc-950 p-4 font-sans text-zinc-300 border border-zinc-800/80 rounded-xl shadow-2xl">
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span className="text-xs font-mono font-semibold tracking-wider uppercase text-zinc-400">
            QuantumLens Security Console // KPI Matrix
          </span>
        </div>
        <span className="text-[11px] font-mono text-zinc-500">
          Engine: v1.6.0 (PQC Active)
        </span>
      </div>

      {/* 2x2 High-Density Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* ─── CARD 1: Mosca Horizon Collision ─── */}
        <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-lg p-4 flex flex-col justify-between relative hover:border-zinc-700/80 transition-colors">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-zinc-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  Mosca Horizon Collision
                </h3>
              </div>
              
              {/* Tooltip trigger */}
              <div className="relative">
                <button
                  onMouseEnter={() => setActiveTooltip('mosca')}
                  onMouseLeave={() => setActiveTooltip(null)}
                  onClick={() => setActiveTooltip(activeTooltip === 'mosca' ? null : 'mosca')}
                  className="text-zinc-500 hover:text-zinc-300 transition-colors p-1"
                  aria-label="Mosca theorem info"
                >
                  <Info className="w-3.5 h-3.5" />
                </button>
                {activeTooltip === 'mosca' && (
                  <div className="absolute right-0 top-6 w-56 p-2 bg-zinc-900 border border-zinc-700 text-[11px] text-zinc-300 rounded shadow-xl z-20 pointer-events-none leading-tight">
                    Mosca Theorem: $X + Y &gt; Z$. Data retention ($X$) + Migration time ($Y$) vs CRQC arrival horizon ($Z$).
                  </div>
                )}
              </div>
            </div>

            {/* Top Metrics readout */}
            <div className="flex items-baseline justify-between mb-3">
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold font-mono text-white">{sumXY}y</span>
                <span className="text-[11px] text-zinc-500 font-mono">(X:{moscaData.retentionX}y + Y:{moscaData.migrationY}y)</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-[11px] text-zinc-400 uppercase font-mono">Horizon (Z):</span>
                <span className="text-sm font-bold font-mono text-white">{moscaData.horizonZ}y</span>
              </div>
            </div>

            {/* Single Horizontal Stacked Gauge Bar */}
            <div className="relative w-full h-7 bg-zinc-950 rounded border border-zinc-800/80 overflow-hidden mb-3">
              {/* Bar segments container */}
              <div className="w-full h-full flex relative">
                {/* Safe zone up to Z (8y / 20y = 40%) */}
                <div
                  style={{ width: `${(moscaData.horizonZ / moscaData.totalScale) * 100}%` }}
                  className="h-full bg-zinc-800/80 flex items-center justify-center border-r border-zinc-700/50"
                >
                  <span className="text-[9px] font-mono text-zinc-400 tracking-tighter">SAFE 8y</span>
                </div>

                {/* Overflow HNDL Exposure Zone (8y to 15y = 7y = 35%) */}
                <div
                  style={{ width: `${(exposureWindow / moscaData.totalScale) * 100}%` }}
                  className="h-full bg-rose-500/20 border-l border-rose-500/40 flex items-center justify-center relative overflow-hidden"
                >
                  {/* Subtle diagonal stripe pattern */}
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f43f5e_1px,transparent_1px)] [background-size:6px_6px]" />
                  <span className="text-[9px] font-mono text-rose-300 font-bold z-10 tracking-tighter">
                    EXPOSED 7y
                  </span>
                </div>

                {/* Remaining Buffer (15y to 20y = 25%) */}
                <div
                  style={{ width: `${((moscaData.totalScale - sumXY) / moscaData.totalScale) * 100}%` }}
                  className="h-full bg-zinc-950"
                />
              </div>

              {/* Vertical Tick Mark indicating Z (Quantum Horizon 8y) */}
              <div
                style={{ left: `${(moscaData.horizonZ / moscaData.totalScale) * 100}%` }}
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)] z-10"
              />
            </div>
          </div>

          {/* Minimal Pill Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-zinc-800/60">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
              ● 7y HNDL Exposure Window
            </span>
            <span className="text-[10px] font-mono text-zinc-500 uppercase">Action Required</span>
          </div>
        </div>

        {/* ─── CARD 2: Cryptographic Risk Posture ─── */}
        <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-lg p-4 flex flex-col justify-between hover:border-zinc-700/80 transition-colors">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-zinc-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  Cryptographic Posture
                </h3>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700/50">
                {totalAssets} Assets
              </span>
            </div>

            {/* Minimal SVG Donut Ring */}
            <div className="flex items-center justify-center my-1 relative">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background Track */}
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    className="stroke-zinc-800"
                    strokeWidth={strokeWidth}
                    fill="transparent"
                  />
                  {/* Critical HNDL Segment (Rose) */}
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    className="stroke-rose-400 transition-all duration-500"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${hndlDash} ${circumference}`}
                    strokeDashoffset="0"
                    strokeLinecap="round"
                    fill="transparent"
                  />
                  {/* Quantum Safe Segment (Emerald) */}
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    className="stroke-emerald-400 transition-all duration-500"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${safeDash} ${circumference}`}
                    strokeDashoffset={`-${hndlDash}`}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                {/* Center Readout */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-bold font-mono text-white leading-none">
                    {vulnerablePercentage}%
                  </span>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider mt-0.5">
                    Vulnerable
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Inline Legend */}
          <div className="flex items-center justify-center gap-4 pt-2 border-t border-zinc-800/60 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1 text-rose-400">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              29 HNDL Exposed
            </span>
            <span className="text-zinc-600">|</span>
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              13 Safe
            </span>
          </div>
        </div>

        {/* ─── CARD 3: Cryptographic Asset Spectrum ─── */}
        <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-lg p-4 flex flex-col justify-between hover:border-zinc-700/80 transition-colors">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <BarChart2 className="w-4 h-4 text-zinc-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  Cryptographic Asset Spectrum
                </h3>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">4 Categories</span>
            </div>

            {/* 4 Compact Horizontal Progress Strips */}
            <div className="space-y-2.5">
              {assetSpectrum.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-zinc-300">{item.label}</span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-zinc-400 text-[10px]">{item.count} found</span>
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded font-semibold uppercase tracking-tight ${
                          item.safe
                            ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                            : 'text-rose-400 bg-rose-500/10 border border-rose-500/20'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                  {/* Thin 4px progress line */}
                  <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.safe ? 'bg-emerald-400' : 'bg-rose-400'}`}
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 mt-2 border-t border-zinc-800/60 flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span>Scan Spec: CycloneDX 1.6</span>
            <span>Coverage: 100%</span>
          </div>
        </div>

        {/* ─── CARD 4: 5-Area Blast-Radius Matrix ─── */}
        <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-lg p-4 flex flex-col justify-between hover:border-zinc-700/80 transition-colors">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-zinc-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  5-Area Architectural Blast Radius
                </h3>
              </div>
              <span className="text-[10px] font-mono text-zinc-500">Non-Encryption Matrix</span>
            </div>

            {/* 5 Compact Horizontal Rows */}
            <div className="space-y-1.5">
              {blastRadiusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-1.5 rounded bg-zinc-950/60 border border-zinc-800/60 text-[11px]"
                >
                  <span className="font-medium text-zinc-300 truncate max-w-[140px] md:max-w-[160px]">
                    {area.name}
                  </span>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-zinc-400 text-[10px]">{area.count}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold uppercase tracking-wider border ${
                        area.level === 'CRITICAL'
                          ? 'text-rose-400 bg-rose-500/10 border-rose-500/30'
                          : area.level === 'WARNING'
                          ? 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                          : 'text-zinc-400 bg-zinc-800/40 border-zinc-700/50'
                      }`}
                    >
                      {area.level}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 mt-2 border-t border-zinc-800/60 flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span>2 Critical // 1 Warning</span>
            <span>2 Clean Dimensions</span>
          </div>
        </div>

      </div>
    </div>
  );
}
