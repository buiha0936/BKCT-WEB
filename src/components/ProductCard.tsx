"use client";

import React from "react";
import Link from "next/link";
import type { ProductLine } from "@/data/products";

export function ProductSchematic({ slug }: { slug: string }) {
  if (slug === "thiet-bi-chup-hinh-cat-lop-ct") {
    return (
      <svg className="w-full h-full max-h-[165px]" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="45" width="52" height="50" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
        <text x="46" y="68" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">X-TUBE</text>
        <text x="46" y="80" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">&lt;1µm</text>
        <polygon points="72,70 160,35 160,105" fill="rgba(0, 141, 235, 0.08)" stroke="#008DEB" strokeWidth="0.8" strokeDasharray="3 2" />
        <polygon points="160,35 268,15 268,125 160,105" fill="rgba(0, 141, 235, 0.04)" stroke="#008DEB" strokeWidth="0.8" strokeDasharray="3 2" />
        <ellipse cx="160" cy="70" rx="14" ry="24" fill="#F5F8FB" stroke="#D97706" strokeWidth="1.4" />
        <circle cx="160" cy="70" r="4.5" fill="#D97706" />
        <text x="160" y="114" fill="#D97706" fontSize="8" fontFamily="monospace" textAnchor="middle">STAGE θ</text>
        <rect x="268" y="15" width="20" height="110" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
        <text x="278" y="135" fill="#5A6A7E" fontSize="8" fontFamily="monospace" textAnchor="middle">CMOS FPD</text>
        <path d="M 292 70 H 318" stroke="#008DEB" strokeWidth="1.4" />
        <rect x="318" y="54" width="32" height="32" fill="#F5F8FB" stroke="#0A2540" strokeWidth="1.2" />
        <text x="334" y="73" fill="#0A2540" fontSize="7.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">3D AI</text>
      </svg>
    );
  }
  if (slug === "thiet-bi-chup-anh-buc-xa") {
    return (
      <svg className="w-full h-full max-h-[165px]" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="75" width="320" height="10" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
        <circle cx="32" cy="80" r="3.5" fill="#5A6A7E" />
        <circle cx="328" cy="80" r="3.5" fill="#5A6A7E" />
        <rect x="65" y="55" width="32" height="20" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
        <rect x="160" y="55" width="32" height="20" fill="#FFFFFF" stroke="#008DEB" strokeWidth="1.4" />
        <circle cx="176" cy="65" r="2.5" fill="#D97706" />
        <rect x="156" y="16" width="40" height="24" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
        <text x="176" y="31" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle">FAN-BEAM</text>
        <polygon points="176,40 146,85 206,85" fill="rgba(0, 141, 235, 0.1)" stroke="#008DEB" strokeWidth="0.8" strokeDasharray="2 2" />
        <rect x="140" y="95" width="72" height="16" fill="#0A2540" stroke="#D97706" strokeWidth="1.2" />
        <text x="176" y="106" fill="#FBBF24" fontSize="7.5" fontFamily="monospace" textAnchor="middle">DUAL-ENERGY</text>
        <path d="M 270 46 V 72" stroke="#D97706" strokeWidth="1.6" strokeDasharray="3 2" />
        <rect x="255" y="24" width="32" height="20" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
        <text x="271" y="37" fill="#92400E" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">REJECT</text>
      </svg>
    );
  }
  if (slug === "dau-do-buc-xa") {
    return (
      <svg className="w-full h-full max-h-[165px]" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 15 70 Q 30 60 45 70 T 75 70" stroke="#D97706" strokeWidth="1.5" />
        <text x="45" y="55" fill="#D97706" fontSize="8" fontFamily="monospace" textAnchor="middle">γ / X-Ray</text>
        <rect x="75" y="45" width="54" height="50" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
        <text x="102" y="68" fill="#0A2540" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">NaI(Tl)</text>
        <text x="102" y="80" fill="#5A6A7E" fontSize="7" fontFamily="monospace" textAnchor="middle">Scintillator</text>
        <rect x="135" y="45" width="52" height="50" fill="#0A2540" stroke="#D97706" strokeWidth="1.2" />
        <text x="161" y="68" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">SiPM/PMT</text>
        <text x="161" y="80" fill="#FBBF24" fontSize="7" fontFamily="monospace" textAnchor="middle">Sensor</text>
        <path d="M 187 70 H 212" stroke="#5A6A7E" strokeWidth="1.2" />
        <rect x="212" y="48" width="46" height="44" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
        <text x="235" y="68" fill="#008DEB" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ADC</text>
        <text x="235" y="79" fill="#5A6A7E" fontSize="7" fontFamily="monospace" textAnchor="middle">100 MSPS</text>
        <path d="M 258 70 H 282" stroke="#008DEB" strokeWidth="1.2" />
        <rect x="282" y="42" width="64" height="56" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
        <text x="314" y="65" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">FPGA DPP</text>
        <text x="314" y="77" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">16,384 CH</text>
      </svg>
    );
  }
  if (slug === "thiet-bi-dao-tao-va-nghien-cuu") {
    return (
      <svg className="w-full h-full max-h-[165px]" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="28" y="30" width="90" height="80" fill="#F5F8FB" stroke="#0A2540" strokeWidth="1.4" />
        <text x="73" y="66" fill="#0A2540" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">SHIELDED</text>
        <text x="73" y="78" fill="#008DEB" fontSize="7.5" fontFamily="monospace" textAnchor="middle">CHAMBER</text>
        <path d="M 118 70 H 158" stroke="#008DEB" strokeWidth="1.5" strokeDasharray="3 2" />
        <rect x="158" y="42" width="76" height="56" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
        <text x="196" y="68" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">MODULAR</text>
        <text x="196" y="80" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">FPGA MCA</text>
        <path d="M 234 70 H 268" stroke="#008DEB" strokeWidth="1.5" />
        <rect x="268" y="42" width="66" height="56" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
        <text x="301" y="66" fill="#0A2540" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">OPEN DATA</text>
        <text x="301" y="78" fill="#D97706" fontSize="7" fontFamily="monospace" textAnchor="middle">CSV / RAW</text>
      </svg>
    );
  }
  return (
    <svg className="w-full h-full max-h-[165px]" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="30" width="60" height="36" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
      <text x="54" y="46" fill="#0A2540" fontSize="7.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">NODE 01</text>
      <text x="54" y="57" fill="#008DEB" fontSize="7" fontFamily="monospace" textAnchor="middle">0.12 µSv/h</text>
      <rect x="24" y="82" width="60" height="36" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
      <text x="54" y="98" fill="#0A2540" fontSize="7.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">NODE 02</text>
      <text x="54" y="109" fill="#008DEB" fontSize="7" fontFamily="monospace" textAnchor="middle">0.15 µSv/h</text>
      <path d="M 84 48 Q 112 52 142 70 M 84 100 Q 112 90 142 70" stroke="#008DEB" strokeWidth="1.2" strokeDasharray="3 2" />
      <rect x="142" y="45" width="68" height="50" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
      <text x="176" y="67" fill="#D97706" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">GATEWAY</text>
      <text x="176" y="79" fill="#5A6A7E" fontSize="7" fontFamily="monospace" textAnchor="middle">LoRaWAN / RS485</text>
      <path d="M 210 70 H 246" stroke="#5A6A7E" strokeWidth="1.2" />
      <rect x="246" y="36" width="96" height="68" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
      <text x="294" y="62" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">SCADA / PLC</text>
      <text x="294" y="76" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">24/7 CONTROL</text>
    </svg>
  );
}

export default function ProductCard({
  product,
  lang,
}: {
  product: ProductLine;
  lang: "vi" | "en";
}) {
  const title = lang === "vi" ? product.nameVi : product.nameEn;

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      className="group block transition-all duration-500 ease-out"
    >
      {/* 4:3 Image Box */}
      <div className="aspect-4/3 w-full bg-white rounded-t-[5px] overflow-hidden flex items-center justify-center p-3">
        {product.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={product.image}
            alt={title}
            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110">
            <ProductSchematic slug={product.slug} />
          </div>
        )}
      </div>

      {/* Bottom Title Box (#ededed -> #484848 on hover, 5px brand bottom accent) */}
      <div className="bg-[#ededed] group-hover:bg-[#484848] border-b-[5px] border-[#008DEB] rounded-b-[10px] px-3 py-5 min-h-[96px] flex items-center justify-center text-center transition-colors duration-300">
        <h3 className="text-[16px] font-normal leading-snug text-[#333333] group-hover:text-white transition-colors duration-300">
          {title}
        </h3>
      </div>
    </Link>
  );
}
