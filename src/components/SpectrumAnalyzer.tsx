"use client";

import React, { useState, useMemo } from "react";

interface SpectrumAnalyzerProps {
  lang: "vi" | "en";
}

type IsotopeId = "cs137" | "co60" | "ba133" | "xray";

interface SpectrumPeak {
  energy: number; // keV
  channel: number;
  label: string;
  counts: number;
  fwhm: number;
}

export default function SpectrumAnalyzer({ lang }: SpectrumAnalyzerProps) {
  const [selectedIsotope, setSelectedIsotope] = useState<IsotopeId>("cs137");
  const [scaleMode, setScaleMode] = useState<"linear" | "log">("linear");
  const [hoveredPoint, setHoveredPoint] = useState<{ energy: number; channel: number; counts: number } | null>(null);

  // Generate scientific spectral curve for each isotope
  const spectrumData = useMemo(() => {
    const points: { channel: number; energy: number; counts: number }[] = [];
    const maxChannels = 200;
    const maxEnergy = selectedIsotope === "co60" ? 1600 : selectedIsotope === "xray" ? 140 : 1000;

    let peaks: SpectrumPeak[] = [];

    if (selectedIsotope === "cs137") {
      peaks = [
        { energy: 32.1, channel: 18, label: "Ba-137m X-ray", counts: 2800, fwhm: 4.2 },
        { energy: 184, channel: 45, label: "Backscatter", counts: 1950, fwhm: 28 },
        { energy: 478, channel: 104, label: "Compton Edge", counts: 2200, fwhm: 35 },
        { energy: 661.7, channel: 144, label: "Cs-137 Photopeak", counts: 8900, fwhm: 45.0 },
      ];
    } else if (selectedIsotope === "co60") {
      peaks = [
        { energy: 963, channel: 120, label: "Compton Edge", counts: 2100, fwhm: 40 },
        { energy: 1173.2, channel: 146, label: "Co-60 γ₁", counts: 6800, fwhm: 52 },
        { energy: 1332.5, channel: 166, label: "Co-60 γ₂", counts: 6200, fwhm: 56 },
      ];
    } else if (selectedIsotope === "ba133") {
      peaks = [
        { energy: 81.0, channel: 22, label: "81.0 keV", counts: 3600, fwhm: 8.5 },
        { energy: 302.9, channel: 72, label: "302.9 keV", counts: 4200, fwhm: 18.2 },
        { energy: 356.0, channel: 85, label: "356.0 keV (Main)", counts: 7800, fwhm: 21.0 },
        { energy: 383.8, channel: 92, label: "383.8 keV", counts: 3100, fwhm: 23.4 },
      ];
    } else {
      peaks = [
        { energy: 59.3, channel: 85, label: "W-Kα Line", counts: 9200, fwhm: 3.2 },
        { energy: 67.2, channel: 96, label: "W-Kβ Line", counts: 7100, fwhm: 3.5 },
      ];
    }

    // Build curve points with deterministic pseudo-noise
    for (let c = 0; c <= maxChannels; c++) {
      const energy = (c / maxChannels) * maxEnergy;
      const pseudoNoise = Math.sin(c * 17.23) * 15 + Math.cos(c * 31.7) * 10;
      let counts = Math.max(120, 450 * Math.exp(-energy / 300) + pseudoNoise + 25);

      peaks.forEach((p) => {
        const sigma = p.fwhm / 2.355;
        const gaussian = p.counts * Math.exp(-Math.pow(energy - p.energy, 2) / (2 * Math.pow(sigma, 2)));
        counts += gaussian;
      });

      if (selectedIsotope === "cs137" && energy < 478) {
        counts += 1200 * (1 - energy / 520);
      } else if (selectedIsotope === "co60" && energy < 1120) {
        counts += 1400 * (1 - energy / 1200);
      } else if (selectedIsotope === "xray") {
        if (energy > 15 && energy < 120) {
          counts += 4000 * (1 - energy / 120) * Math.sqrt(energy / 20);
        }
      }

      points.push({ channel: c * 80, energy: Math.round(energy * 10) / 10, counts: Math.round(counts) });
    }

    return { points, peaks, maxEnergy };
  }, [selectedIsotope]);

  const svgWidth = 600;
  const svgHeight = 220;
  const padding = { top: 20, right: 30, bottom: 35, left: 55 };
  const graphWidth = svgWidth - padding.left - padding.right;
  const graphHeight = svgHeight - padding.top - padding.bottom;

  const maxCount = useMemo(() => {
    return Math.max(...spectrumData.points.map((p) => p.counts)) * 1.1;
  }, [spectrumData]);

  const pathD = useMemo(() => {
    if (!spectrumData.points.length) return "";
    return spectrumData.points
      .map((p, idx) => {
        const x = padding.left + (idx / (spectrumData.points.length - 1)) * graphWidth;
        const normalizedY =
          scaleMode === "linear"
            ? p.counts / maxCount
            : Math.log10(Math.max(1, p.counts)) / Math.log10(maxCount);
        const y = padding.top + graphHeight - normalizedY * graphHeight;
        return `${idx === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ");
  }, [spectrumData, scaleMode, maxCount, graphWidth, graphHeight]);

  const activeReadout = hoveredPoint || {
    energy: selectedIsotope === "cs137" ? 661.7 : selectedIsotope === "co60" ? 1332.5 : 356.0,
    channel: selectedIsotope === "cs137" ? 11520 : selectedIsotope === "co60" ? 13280 : 5760,
    counts: selectedIsotope === "cs137" ? 8900 : selectedIsotope === "co60" ? 6200 : 7800,
  };

  return (
    <section id="spectrum" className="py-20 border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#090B10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
          <div className="space-y-1.5">
            <div className="font-mono text-xs text-[#0284C7] font-semibold tracking-wider uppercase">
              // QUANG PHỔ HẠT NHÂN &amp; ĐIỆN TỬ FPGA
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A2540] dark:text-slate-100 font-[family-name:var(--font-space-grotesk)]">
              {lang === "vi"
                ? "Biểu đồ Phổ Năng lượng Bức xạ (MCA 16,384 Channels)"
                : "Interactive Radiation Energy Spectrum Analyzer"}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md font-sans">
            {lang === "vi"
              ? "Bộ phân tích phổ đa kênh tích hợp thuật toán lọc xung số (DPP), đạt độ phân giải năng lượng < 6.8% FWHM."
              : "16K-channel Multi-Channel Analyzer powered by FPGA digital pulse processing with < 6.8% FWHM resolution."}
          </p>
        </div>

        {/* Analyzer Console Card - Bruker Scientific TopSpin Styling */}
        <div className="border border-slate-200 dark:border-white/10 rounded-sm bg-white dark:bg-[#111520] overflow-hidden shadow-xs">
          {/* Top Control Header */}
          <div className="p-3 sm:px-6 border-b border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] text-slate-500 mr-1 font-semibold">SOURCE:</span>
              <button
                type="button"
                onClick={() => setSelectedIsotope("cs137")}
                className={`btn-press px-2.5 py-1 rounded-xs border text-[11px] ${
                  selectedIsotope === "cs137"
                    ? "bg-[#0A2540] text-white border-[#0A2540] font-bold dark:bg-[#0284C7] dark:border-[#0284C7]"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900"
                }`}
              >
                Cs-137 (661.7 keV)
              </button>
              <button
                type="button"
                onClick={() => setSelectedIsotope("co60")}
                className={`btn-press px-2.5 py-1 rounded-xs border text-[11px] ${
                  selectedIsotope === "co60"
                    ? "bg-[#0A2540] text-white border-[#0A2540] font-bold dark:bg-[#0284C7] dark:border-[#0284C7]"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900"
                }`}
              >
                Co-60 (1173/1332 keV)
              </button>
              <button
                type="button"
                onClick={() => setSelectedIsotope("ba133")}
                className={`btn-press px-2.5 py-1 rounded-xs border text-[11px] ${
                  selectedIsotope === "ba133"
                    ? "bg-[#0A2540] text-white border-[#0A2540] font-bold dark:bg-[#0284C7] dark:border-[#0284C7]"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900"
                }`}
              >
                Ba-133 (Multi-Peak)
              </button>
              <button
                type="button"
                onClick={() => setSelectedIsotope("xray")}
                className={`btn-press px-2.5 py-1 rounded-xs border text-[11px] ${
                  selectedIsotope === "xray"
                    ? "bg-[#0A2540] text-white border-[#0A2540] font-bold dark:bg-[#0284C7] dark:border-[#0284C7]"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900"
                }`}
              >
                X-Ray 120 kVp (W)
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500">SCALE:</span>
              <button
                type="button"
                onClick={() => setScaleMode(scaleMode === "linear" ? "log" : "linear")}
                className="btn-press px-2.5 py-0.5 rounded-xs border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 text-[10px] text-slate-800 dark:text-slate-200 font-semibold"
              >
                {scaleMode === "linear" ? "LINEAR (Counts)" : "LOG10 (Counts)"}
              </button>
            </div>
          </div>

          {/* Interactive Spectrum Chart Viewport */}
          <div className="p-4 sm:p-6 bg-slate-950">
            <div className="relative w-full aspect-21/9 min-h-[260px] rounded-xs border border-white/10 overflow-hidden">
              <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none"></div>

              {/* Real-time Hover Inspect HUD Badge */}
              <div className="absolute top-3 left-4 z-20 font-mono text-xs bg-slate-900/95 border border-sky-500/30 px-3 py-1.5 rounded-xs flex flex-wrap items-center gap-4 text-slate-200 shadow-sm">
                <div>
                  <span className="text-slate-400 text-[10px]">ENERGY: </span>
                  <span className="text-sky-400 font-bold font-tabular">{activeReadout.energy.toFixed(1)} keV</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">CHANNEL: </span>
                  <span className="text-slate-100 font-tabular font-medium">{activeReadout.channel}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px]">COUNTS: </span>
                  <span className="text-amber-400 font-tabular font-bold">{activeReadout.counts.toLocaleString()}</span>
                </div>
                <div className="hidden sm:inline">
                  <span className="text-slate-400 text-[10px]">RESOLUTION: </span>
                  <span className="text-emerald-400 font-tabular font-bold">&lt; 6.8% FWHM</span>
                </div>
              </div>

              {/* Spectrum Chart SVG */}
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-full select-none"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const mouseX = e.clientX - rect.left;
                  const ratio = Math.max(0, Math.min(1, (mouseX - padding.left) / graphWidth));
                  const pointIndex = Math.floor(ratio * (spectrumData.points.length - 1));
                  if (spectrumData.points[pointIndex]) {
                    setHoveredPoint(spectrumData.points[pointIndex]);
                  }
                }}
                onMouseLeave={() => setHoveredPoint(null)}
              >
                {[0.25, 0.5, 0.75, 1.0].map((frac, idx) => {
                  const y = padding.top + graphHeight * (1 - frac);
                  return (
                    <g key={idx}>
                      <line
                        x1={padding.left}
                        y1={y}
                        x2={padding.left + graphWidth}
                        y2={y}
                        stroke="#1E293B"
                        strokeWidth="0.8"
                        strokeDasharray="2 2"
                      />
                      <text
                        x={padding.left - 6}
                        y={y + 3}
                        fill="#64748B"
                        fontSize="8"
                        fontFamily="monospace"
                        textAnchor="end"
                      >
                        {scaleMode === "linear"
                          ? Math.round(maxCount * frac)
                          : `10^${Math.round(Math.log10(maxCount) * frac)}`}
                      </text>
                    </g>
                  );
                })}

                <line
                  x1={padding.left}
                  y1={padding.top + graphHeight}
                  x2={padding.left + graphWidth}
                  y2={padding.top + graphHeight}
                  stroke="#334155"
                  strokeWidth="1"
                />

                {[0, 0.25, 0.5, 0.75, 1.0].map((frac, idx) => {
                  const x = padding.left + graphWidth * frac;
                  const energyVal = Math.round(spectrumData.maxEnergy * frac);
                  return (
                    <g key={`x-tick-${idx}`}>
                      <line
                        x1={x}
                        y1={padding.top + graphHeight}
                        x2={x}
                        y2={padding.top + graphHeight + 4}
                        stroke="#64748B"
                        strokeWidth="1"
                      />
                      <text
                        x={x}
                        y={padding.top + graphHeight + 14}
                        fill="#94A3B8"
                        fontSize="8"
                        fontFamily="monospace"
                        textAnchor="middle"
                      >
                        {energyVal} keV
                      </text>
                    </g>
                  );
                })}

                <defs>
                  <linearGradient id="spectrumGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.3" />
                    <stop offset="80%" stopColor="#0284C7" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#020617" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <path
                  d={`${pathD} L ${padding.left + graphWidth} ${padding.top + graphHeight} L ${padding.left} ${padding.top + graphHeight} Z`}
                  fill="url(#spectrumGradient)"
                />

                <path d={pathD} fill="none" stroke="#38BDF8" strokeWidth="1.4" />

                {spectrumData.peaks.map((p, idx) => {
                  const x = padding.left + (p.energy / spectrumData.maxEnergy) * graphWidth;
                  const normalizedY =
                    scaleMode === "linear"
                      ? p.counts / maxCount
                      : Math.log10(Math.max(1, p.counts)) / Math.log10(maxCount);
                  const y = padding.top + graphHeight - normalizedY * graphHeight;

                  return (
                    <g key={idx}>
                      <line x1={x} y1={y} x2={x} y2={y - 18} stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 1" />
                      <circle cx={x} cy={y} r="3" fill="#F59E0B" />
                      <text
                        x={x}
                        y={y - 22}
                        fill="#F59E0B"
                        fontSize="8"
                        fontFamily="monospace"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        {p.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Bottom Diagnostics Strip */}
          <div className="px-6 py-3 border-t border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-slate-900/60 flex flex-wrap items-center justify-between text-xs font-mono text-slate-500 gap-4">
            <div className="flex items-center gap-6">
              <span>DETECTOR: NaI(Tl) 2&quot;x2&quot; Scintillator</span>
              <span className="hidden sm:inline">HIGH VOLTAGE: +850 V</span>
              <span>SAMPLING: 100 MSPS / 14-bit ADC</span>
            </div>
            <div className="text-[#0284C7] font-semibold">
              BKCT NUCLEAR DIGITAL PULSE PROCESSOR (DPP)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
