"use client";

import React, { useState } from "react";

interface XRayInspectorProps {
  lang: "vi" | "en";
}

type ViewMode = "optical" | "xray" | "ct_defect";

export default function XRayInspector({ lang }: XRayInspectorProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("ct_defect");
  const [sliceZ, setSliceZ] = useState<number>(2.15);
  const [showCrosshairs, setShowCrosshairs] = useState<boolean>(true);
  const [selectedDefect, setSelectedDefect] = useState<number>(1);

  const defects = [
    {
      id: 1,
      nameVi: "Lỗ rỗng bọt khí BGA (Voiding)",
      nameEn: "BGA Solder Voiding",
      coords: "X: 18.42 mm · Y: 14.12 mm · Z: 2.15 mm",
      severityVi: "Tỉ lệ rỗng 14.8% (Ngưỡng > 10.0%)",
      severityEn: "14.8% Void Ratio (> 10.0% Threshold)",
      status: "FAIL",
      badgeClass: "text-amber-700 bg-amber-50 border-amber-200",
    },
    {
      id: 2,
      nameVi: "Vết nứt vi mô (Micro-Crack)",
      nameEn: "Sub-surface Micro-Crack",
      coords: "X: 24.10 mm · Y: 32.80 mm · Z: 2.15 mm",
      severityVi: "Chiều dài 142 µm · Voxel 0.45 µm",
      severityEn: "Length 142 µm · Voxel 0.45 µm",
      status: "WARNING",
      badgeClass: "text-sky-700 bg-sky-50 border-sky-200",
    },
    {
      id: 3,
      nameVi: "Biến dạng dây nối vàng (Bonding Wire)",
      nameEn: "Gold Wire Deformation",
      coords: "X: 31.05 mm · Y: 18.65 mm · Z: 2.15 mm",
      severityVi: "Độ võng 38 µm lệch dung sai",
      severityEn: "38 µm sweep deviation",
      status: "ALERT",
      badgeClass: "text-rose-700 bg-rose-50 border-rose-200",
    },
  ];

  const activeDefect = defects[selectedDefect - 1] || defects[0];

  return (
    <div className="w-full border border-slate-200 bg-white overflow-hidden">
      {/* Instrument Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 py-3 border-b border-slate-200 bg-[#F5F8FB] text-sm font-mono">
        <span className="font-bold tracking-tight text-[#0A2540]">
          {lang === "vi" ? "MÔ PHỎNG LÁT CẮT MICRO-CT" : "MICRO-CT SLICE INSPECTOR"}
        </span>
        <span className="text-xs sm:text-sm text-[#5A6A7E] font-tabular">
          120 kVp · 180 µA · Voxel 0.45 µm
        </span>
      </div>

      {/* Radiographic Viewport */}
      <div className="relative aspect-4/3 w-full bg-[#0B1220] overflow-hidden flex items-center justify-center select-none">
        {showCrosshairs && (
          <div className="absolute inset-0 pointer-events-none z-20">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-sky-400/25"></div>
            <div className="absolute top-1/2 left-0 right-0 h-px bg-sky-400/25"></div>
            <div className="absolute top-3 left-3 text-xs font-mono text-slate-300 bg-[#0A2540]/85 px-2.5 py-1 border border-white/10">
              FOV 45.0 × 45.0 mm · 2048 px
            </div>
            <div className="absolute bottom-3 left-3 text-xs font-mono text-slate-300 bg-[#0A2540]/85 px-2.5 py-1 border border-white/10 font-tabular">
              Z: {sliceZ.toFixed(2)} mm
            </div>
          </div>
        )}

        {/* Mode 1: Optical Surface View */}
        {viewMode === "optical" && (
          <div className="relative w-full h-full flex items-center justify-center p-6">
            <svg className="w-full h-full max-w-[440px] max-h-[340px]" viewBox="0 0 400 320" fill="none">
              <rect x="20" y="20" width="360" height="280" rx="2" fill="#0F3D2E" stroke="#10B981" strokeWidth="1.2" />
              <path d="M40 40 H160 V120 H200 M40 60 H140 V140 H200 M360 40 H260 V120 H200 M360 280 H260 V200 H200 M40 280 H140 V200 H200" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
              <rect x="110" y="70" width="180" height="180" rx="2" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
              <rect x="150" y="110" width="100" height="100" fill="#0F172A" stroke="#008DEB" strokeWidth="1" />
              <text x="200" y="156" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="monospace" fontWeight="bold">
                BKCT-IC SAMPLE
              </text>
              <text x="200" y="174" textAnchor="middle" fill="#38BDF8" fontSize="8" fontFamily="monospace">
                HIGH DENSITY BGA
              </text>
              {Array.from({ length: 8 }).map((_, i) => (
                <React.Fragment key={i}>
                  <circle cx={130 + i * 20} cy={82} r="2.8" fill="#F59E0B" />
                  <circle cx={130 + i * 20} cy={238} r="2.8" fill="#F59E0B" />
                  <circle cx={122} cy={90 + i * 20} r="2.8" fill="#F59E0B" />
                  <circle cx={278} cy={90 + i * 20} r="2.8" fill="#F59E0B" />
                </React.Fragment>
              ))}
            </svg>
            <div className="absolute top-3 right-3 text-xs font-mono text-emerald-300 bg-[#0A2540]/85 px-2.5 py-1 border border-emerald-400/30">
              OPTICAL VIEW
            </div>
          </div>
        )}

        {/* Mode 2: X-Ray Transmission */}
        {viewMode === "xray" && (
          <div className="relative w-full h-full flex items-center justify-center p-6">
            <svg className="w-full h-full max-w-[440px] max-h-[340px]" viewBox="0 0 400 320" fill="none">
              <defs>
                <radialGradient id="xrayTrans" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
                  <stop offset="65%" stopColor="#0F172A" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#020617" stopOpacity="1" />
                </radialGradient>
              </defs>
              <rect x="20" y="20" width="360" height="280" fill="url(#xrayTrans)" stroke="#38BDF8" strokeWidth="0.8" strokeOpacity="0.35" />
              <rect x="80" y="50" width="240" height="220" fill="#1E293B" opacity="0.55" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 2" />
              <rect x="130" y="90" width="140" height="140" fill="#020617" stroke="#38BDF8" strokeWidth="1.2" />
              {Array.from({ length: 8 }).map((_, i) => (
                <path
                  key={`w-${i}`}
                  d={`M ${135 + i * 18} 95 Q ${140 + i * 18} 75 ${120 + i * 22} 55`}
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                  opacity="0.85"
                />
              ))}
              {Array.from({ length: 5 }).map((_, r) =>
                Array.from({ length: 5 }).map((_, c) => (
                  <circle
                    key={`b-${r}-${c}`}
                    cx={150 + c * 25}
                    cy={110 + r * 25}
                    r={c === 2 && r === 2 ? 8 : 6.5}
                    fill={c === 2 && r === 2 ? "#F59E0B" : "#E2E8F0"}
                    opacity={c === 2 && r === 2 ? 0.95 : 0.45}
                  />
                ))
              )}
            </svg>
            <div className="absolute bottom-3 right-3 bg-[#0A2540]/90 border border-sky-400/30 px-3 py-1.5 font-mono text-xs text-slate-200 font-tabular">
              I/I₀ = 0.418 · µ = 1.48 cm⁻¹
            </div>
            <div className="absolute top-3 right-3 text-xs font-mono text-sky-300 bg-[#0A2540]/85 px-2.5 py-1 border border-sky-400/30">
              X-RAY TRANSMISSION
            </div>
          </div>
        )}

        {/* Mode 3: 3D CT Cross-Section & AI Defect Map */}
        {viewMode === "ct_defect" && (
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <svg className="w-full h-full max-w-[460px] max-h-[340px]" viewBox="0 0 400 300" fill="none">
              <defs>
                <pattern id="ctGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#1E293B" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect x="25" y="25" width="350" height="250" fill="url(#ctGrid)" stroke="#38BDF8" strokeWidth="0.8" strokeOpacity="0.4" />
              <rect x="50" y="50" width="300" height="200" fill="#0F172A" stroke="#475569" strokeWidth="1" />
              <path d="M 70 80 H 330 V 130 H 70 Z M 70 170 H 330 V 220 H 70 Z" fill="#162238" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="2 2" />

              {/* Defect 1 */}
              <g className="cursor-pointer" onClick={() => setSelectedDefect(1)}>
                <rect
                  x="175"
                  y="125"
                  width="50"
                  height="45"
                  fill="rgba(245, 158, 11, 0.14)"
                  stroke="#F59E0B"
                  strokeWidth={selectedDefect === 1 ? "2" : "1.2"}
                />
                <circle cx="192" cy="142" r="4.5" fill="#EF4444" />
                <circle cx="206" cy="148" r="3.2" fill="#EF4444" />
                <text x="175" y="118" fill="#FBBF24" fontSize="9" fontFamily="monospace" fontWeight="bold">
                  VOID 14.8%
                </text>
              </g>

              {/* Defect 2 */}
              <g className="cursor-pointer" onClick={() => setSelectedDefect(2)}>
                <rect
                  x="260"
                  y="180"
                  width="60"
                  height="30"
                  fill="rgba(56, 189, 248, 0.14)"
                  stroke="#38BDF8"
                  strokeWidth={selectedDefect === 2 ? "2" : "1"}
                />
                <path d="M 270 195 L 285 192 L 295 198 L 310 194" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
                <text x="260" y="174" fill="#38BDF8" fontSize="8" fontFamily="monospace">
                  CRACK 142µm
                </text>
              </g>

              {/* Defect 3 */}
              <g className="cursor-pointer" onClick={() => setSelectedDefect(3)}>
                <rect
                  x="80"
                  y="85"
                  width="45"
                  height="35"
                  fill="rgba(244, 63, 94, 0.14)"
                  stroke="#FB7185"
                  strokeWidth={selectedDefect === 3 ? "2" : "1"}
                />
                <circle cx="102" cy="102" r="3.5" fill="#FB7185" />
                <text x="80" y="78" fill="#FDA4AF" fontSize="8" fontFamily="monospace">
                  WIRE SWEEP
                </text>
              </g>
            </svg>
            <div className="absolute top-3 right-3 text-xs font-mono text-amber-300 bg-[#0A2540]/85 px-2.5 py-1 border border-amber-400/30">
              {lang === "vi" ? "LÁT CẮT 3D CT VÀ BẢN ĐỒ KHUYẾT TẬT AI" : "3D CT SLICE AND AI DEFECT MAP"}
            </div>
          </div>
        )}
      </div>

      {/* Controls & Readout Footer */}
      <div className="p-5 bg-white space-y-4 border-t border-slate-200">
        {/* 3 Mode Pill Buttons */}
        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setViewMode("optical")}
            className={`btn-press py-2 px-3 rounded-full text-xs sm:text-sm font-medium border text-center ${
              viewMode === "optical"
                ? "bg-[#008DEB] text-white border-[#008DEB] font-semibold"
                : "bg-white border-slate-200 text-[#333333] hover:border-[#008DEB]"
            }`}
          >
            {lang === "vi" ? "1. Quang học" : "1. Optical"}
          </button>
          <button
            type="button"
            onClick={() => setViewMode("xray")}
            className={`btn-press py-2 px-3 rounded-full text-xs sm:text-sm font-medium border text-center ${
              viewMode === "xray"
                ? "bg-[#008DEB] text-white border-[#008DEB] font-semibold"
                : "bg-white border-slate-200 text-[#333333] hover:border-[#008DEB]"
            }`}
          >
            {lang === "vi" ? "2. Xuyên thấu X-Ray" : "2. X-Ray"}
          </button>
          <button
            type="button"
            onClick={() => setViewMode("ct_defect")}
            className={`btn-press py-2 px-3 rounded-full text-xs sm:text-sm font-medium border text-center ${
              viewMode === "ct_defect"
                ? "bg-[#0A2540] text-white border-[#0A2540] font-semibold"
                : "bg-white border-slate-200 text-[#333333] hover:border-[#0A2540]"
            }`}
          >
            {lang === "vi" ? "3. Lát cắt CT và AI" : "3. CT and AI"}
          </button>
        </div>

        {/* Z-Slice Depth Slider */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-3 flex-1">
            <span className="font-mono text-sm text-[#5A6A7E] whitespace-nowrap">
              Z-Slice: <strong className="text-[#0A2540] font-tabular">{sliceZ.toFixed(2)} mm</strong>
            </span>
            <input
              type="range"
              min="0.10"
              max="4.50"
              step="0.05"
              value={sliceZ}
              onChange={(e) => setSliceZ(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-[#008DEB]"
              aria-label="CT slice depth"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowCrosshairs(!showCrosshairs)}
            className="btn-press px-3.5 py-1.5 font-mono text-xs rounded-full border border-slate-200 bg-[#F5F8FB] text-[#5A6A7E] hover:text-[#0A2540]"
          >
            {showCrosshairs ? "Grid: ON" : "Grid: OFF"}
          </button>
        </div>

        {/* Selected Defect Readout */}
        {viewMode === "ct_defect" && (
          <div className="p-3.5 bg-[#F5F8FB] border border-slate-200 text-sm space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#0A2540]">
                {lang === "vi" ? activeDefect.nameVi : activeDefect.nameEn}
              </span>
              <span className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full border ${activeDefect.badgeClass}`}>
                {activeDefect.status}
              </span>
            </div>
            <div className="font-mono text-xs text-[#5A6A7E] flex flex-wrap gap-x-4 font-tabular">
              <span>{activeDefect.coords}</span>
              <span className="text-[#0A2540] font-medium">
                {lang === "vi" ? activeDefect.severityVi : activeDefect.severityEn}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
