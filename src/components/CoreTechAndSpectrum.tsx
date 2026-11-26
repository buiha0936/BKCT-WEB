"use client";

import React, { useState, useMemo } from "react";

interface CoreTechAndSpectrumProps {
  lang: "vi" | "en";
}

type IsotopeId = "cs137" | "co60" | "ba133" | "xray";

interface SpectrumPeak {
  energy: number;
  channel: number;
  label: string;
  counts: number;
  fwhm: number;
}

export default function CoreTechAndSpectrum({ lang }: CoreTechAndSpectrumProps) {
  const [selectedIsotope, setSelectedIsotope] = useState<IsotopeId>("cs137");
  const [scaleMode, setScaleMode] = useState<"linear" | "log">("linear");
  const [hoveredPoint, setHoveredPoint] = useState<{
    energy: number;
    channel: number;
    counts: number;
  } | null>(null);

  const pillars = [
    {
      num: "01",
      titleVi: "Mô phỏng tương tác Photon – Vật chất",
      titleEn: "Photon–Matter Interaction Modeling",
      descVi: "Tối ưu hóa hình học nguồn phát, bộ chuẩn trực và che chắn bức xạ bằng mô phỏng vật lý hạt nhân.",
      descEn: "Optimizing tube geometry, collimation, and radiation shielding via nuclear physics simulation.",
    },
    {
      num: "02",
      titleVi: "Điện tử Hạt nhân FPGA & MCA 16K",
      titleEn: "High-Speed FPGA Nuclear Electronics",
      descVi: "Thiết kế mạch thu nhận xung số hóa tốc độ cao, lọc hình thang thời gian thực và phân tích phổ 16,384 kênh.",
      descEn: "Custom fast-digitizer circuitry with real-time trapezoidal shaping and 16,384-channel MCA.",
    },
    {
      num: "03",
      titleVi: "Tái tạo 3D & Học sâu Vật lý",
      titleEn: "3D Reconstruction & Physics-Informed AI",
      descVi: "Kết hợp thuật toán tái tạo CT chùm tia nón với mạng nơ-ron vật lý để giảm liều chiếu và khử nhiễu kim loại.",
      descEn: "Combining cone-beam CT algorithms with physics-informed neural networks to cut dose and artifacts.",
    },
    {
      num: "04",
      titleVi: "Cơ điện tử Chính xác & An toàn Bức xạ",
      titleEn: "Precision Mechatronics & Safety Mesh",
      descVi: "Hệ thống bàn xoay đa trục độ lệch tâm dưới micromet và mạng giám sát suất liều LoRaWAN 24/7.",
      descEn: "Sub-micron rotary stages integrated with 24/7 wireless LoRaWAN radiation dose monitoring.",
    },
  ];

  const spectrumData = useMemo(() => {
    const points: { channel: number; energy: number; counts: number }[] = [];
    const maxChannels = 200;
    const maxEnergy =
      selectedIsotope === "co60" ? 1600 : selectedIsotope === "xray" ? 140 : 1000;

    let peaks: SpectrumPeak[] = [];

    if (selectedIsotope === "cs137") {
      peaks = [
        { energy: 32.1, channel: 18, label: "Ba-137m X-ray", counts: 2800, fwhm: 4.2 },
        { energy: 184, channel: 45, label: "Backscatter", counts: 1950, fwhm: 28 },
        { energy: 478, channel: 104, label: "Compton Edge", counts: 2200, fwhm: 35 },
        { energy: 661.7, channel: 144, label: "661.7 keV", counts: 8900, fwhm: 45.0 },
      ];
    } else if (selectedIsotope === "co60") {
      peaks = [
        { energy: 963, channel: 120, label: "Compton Edge", counts: 2100, fwhm: 40 },
        { energy: 1173.2, channel: 146, label: "1173.2 keV", counts: 6800, fwhm: 52 },
        { energy: 1332.5, channel: 166, label: "1332.5 keV", counts: 6200, fwhm: 56 },
      ];
    } else if (selectedIsotope === "ba133") {
      peaks = [
        { energy: 81.0, channel: 22, label: "81 keV", counts: 3600, fwhm: 8.5 },
        { energy: 302.9, channel: 72, label: "303 keV", counts: 4200, fwhm: 18.2 },
        { energy: 356.0, channel: 85, label: "356 keV", counts: 7800, fwhm: 21.0 },
        { energy: 383.8, channel: 92, label: "384 keV", counts: 3100, fwhm: 23.4 },
      ];
    } else {
      peaks = [
        { energy: 59.3, channel: 85, label: "W-Kα (59.3)", counts: 9200, fwhm: 3.2 },
        { energy: 67.2, channel: 96, label: "W-Kβ (67.2)", counts: 7100, fwhm: 3.5 },
      ];
    }

    for (let c = 0; c <= maxChannels; c++) {
      const energy = (c / maxChannels) * maxEnergy;
      const pseudoNoise = Math.sin(c * 17.23) * 15 + Math.cos(c * 31.7) * 10;
      let counts = Math.max(120, 450 * Math.exp(-energy / 300) + pseudoNoise + 25);

      peaks.forEach((p) => {
        const sigma = p.fwhm / 2.355;
        counts += p.counts * Math.exp(-Math.pow(energy - p.energy, 2) / (2 * Math.pow(sigma, 2)));
      });

      if (selectedIsotope === "cs137" && energy < 478) {
        counts += 1200 * (1 - energy / 520);
      } else if (selectedIsotope === "co60" && energy < 1120) {
        counts += 1400 * (1 - energy / 1200);
      } else if (selectedIsotope === "xray" && energy > 15 && energy < 120) {
        counts += 4000 * (1 - energy / 120) * Math.sqrt(energy / 20);
      }

      points.push({
        channel: c * 80,
        energy: Math.round(energy * 10) / 10,
        counts: Math.round(counts),
      });
    }

    return { points, peaks, maxEnergy };
  }, [selectedIsotope]);

  const svgWidth = 560;
  const svgHeight = 230;
  const padding = { top: 24, right: 24, bottom: 32, left: 50 };
  const graphWidth = svgWidth - padding.left - padding.right;
  const graphHeight = svgHeight - padding.top - padding.bottom;

  const maxCount = useMemo(
    () => Math.max(...spectrumData.points.map((p) => p.counts)) * 1.12,
    [spectrumData]
  );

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
    energy:
      selectedIsotope === "cs137"
        ? 661.7
        : selectedIsotope === "co60"
          ? 1332.5
          : selectedIsotope === "ba133"
            ? 356.0
            : 59.3,
    channel:
      selectedIsotope === "cs137"
        ? 11520
        : selectedIsotope === "co60"
          ? 13280
          : selectedIsotope === "ba133"
            ? 6800
            : 6800,
    counts:
      selectedIsotope === "cs137"
        ? 8900
        : selectedIsotope === "co60"
          ? 6200
          : selectedIsotope === "ba133"
            ? 7800
            : 9200,
  };

  return (
    <section id="core-tech" className="py-20 bg-[#F5F8FB] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 space-y-2">
          <div className="font-mono text-xs font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
            {lang === "vi" ? "Công nghệ Lõi & Quang phổ" : "Core Technology & Spectroscopy"}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.2]">
            {lang === "vi"
              ? "Tự chủ Chuỗi Vật lý Bức xạ & Phân tích Phổ MCA"
              : "Radiation Physics Sovereignty & MCA Spectroscopy"}
          </h2>
        </div>

        {/* Compact 2-Column Layout: Pillars Left (5 cols), Interactive Spectrum Right (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 4 Engineering Pillars */}
          <div className="lg:col-span-5 bg-white border border-slate-200 divide-y divide-slate-200">
            {pillars.map((item) => (
              <div key={item.num} className="p-5 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#008DEB]">{item.num}</span>
                  <h3 className="text-sm font-bold text-[#0A2540]">
                    {lang === "vi" ? item.titleVi : item.titleEn}
                  </h3>
                </div>
                <p className="text-xs text-[#5A6A7E] leading-relaxed pl-6">
                  {lang === "vi" ? item.descVi : item.descEn}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column: Interactive Gamma/X-Ray Energy Spectrum Analyzer */}
          <div className="lg:col-span-7 border border-slate-200 bg-white overflow-hidden">
            {/* Controls Top Bar */}
            <div className="p-3.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setSelectedIsotope("cs137")}
                  className={`btn-press px-3 py-1 rounded-full border text-[11px] ${
                    selectedIsotope === "cs137"
                      ? "bg-[#0A2540] text-white border-[#0A2540] font-semibold"
                      : "bg-white border-slate-200 text-[#333333] hover:border-[#008DEB]"
                  }`}
                >
                  Cs-137
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIsotope("co60")}
                  className={`btn-press px-3 py-1 rounded-full border text-[11px] ${
                    selectedIsotope === "co60"
                      ? "bg-[#0A2540] text-white border-[#0A2540] font-semibold"
                      : "bg-white border-slate-200 text-[#333333] hover:border-[#008DEB]"
                  }`}
                >
                  Co-60
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIsotope("ba133")}
                  className={`btn-press px-3 py-1 rounded-full border text-[11px] ${
                    selectedIsotope === "ba133"
                      ? "bg-[#0A2540] text-white border-[#0A2540] font-semibold"
                      : "bg-white border-slate-200 text-[#333333] hover:border-[#008DEB]"
                  }`}
                >
                  Ba-133
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIsotope("xray")}
                  className={`btn-press px-3 py-1 rounded-full border text-[11px] ${
                    selectedIsotope === "xray"
                      ? "bg-[#0A2540] text-white border-[#0A2540] font-semibold"
                      : "bg-white border-slate-200 text-[#333333] hover:border-[#008DEB]"
                  }`}
                >
                  X-Ray 120 kVp
                </button>
              </div>

              <button
                type="button"
                onClick={() => setScaleMode(scaleMode === "linear" ? "log" : "linear")}
                className="btn-press px-3 py-1 rounded-full border border-slate-200 bg-[#F5F8FB] text-[10px] text-[#0A2540] font-semibold"
              >
                {scaleMode === "linear" ? "Scale: LINEAR" : "Scale: LOG10"}
              </button>
            </div>

            {/* Clean Light-Instrument Graph Viewport */}
            <div className="p-4 bg-[#0B1220]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10 font-mono text-[11px] text-slate-300 font-tabular">
                <div className="flex items-center gap-4">
                  <span>
                    E: <strong className="text-sky-400">{activeReadout.energy.toFixed(1)} keV</strong>
                  </span>
                  <span>
                    CH: <strong className="text-white">{activeReadout.channel}</strong>
                  </span>
                  <span>
                    Counts: <strong className="text-amber-400">{activeReadout.counts.toLocaleString("en-US")}</strong>
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">MCA 16,384 CHANNELS</span>
              </div>

              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto select-none"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const mouseX = e.clientX - rect.left;
                  const ratio = Math.max(0, Math.min(1, (mouseX - padding.left) / graphWidth));
                  const idx = Math.floor(ratio * (spectrumData.points.length - 1));
                  if (spectrumData.points[idx]) {
                    setHoveredPoint(spectrumData.points[idx]);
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
                    <g key={`xt-${idx}`}>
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
                  <linearGradient id="bkctSpecGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#008DEB" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <path
                  d={`${pathD} L ${padding.left + graphWidth} ${padding.top + graphHeight} L ${padding.left} ${padding.top + graphHeight} Z`}
                  fill="url(#bkctSpecGrad)"
                />
                <path d={pathD} fill="none" stroke="#38BDF8" strokeWidth="1.4" />

                {spectrumData.peaks.map((p, idx) => {
                  const x = padding.left + (p.energy / spectrumData.maxEnergy) * graphWidth;
                  const normalizedY =
                    scaleMode === "linear"
                      ? p.counts / maxCount
                      : Math.log10(Math.max(1, p.counts)) / Math.log10(maxCount);
                  const y = padding.top + graphHeight - normalizedY * graphHeight;
                  const isRightPeak = selectedIsotope === "xray" && idx === 1;
                  const labelOffset = isRightPeak ? 28 : 16;

                  return (
                    <g key={idx}>
                      <line x1={x} y1={y} x2={x} y2={y - (labelOffset - 4)} stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 1" />
                      <circle cx={x} cy={y} r="2.8" fill="#F59E0B" />
                      <text
                        x={x}
                        y={y - labelOffset}
                        fill="#FBBF24"
                        fontSize="8"
                        fontFamily="monospace"
                        fontWeight="bold"
                        textAnchor={selectedIsotope === "xray" ? (idx === 0 ? "end" : "start") : "middle"}
                      >
                        {p.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-[#5A6A7E]">
              <span>NaI(Tl) + FPGA Digital Pulse Processing</span>
              <span className="text-[#008DEB] font-semibold">100 MSPS / 14-bit ADC</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
