"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import ProductGrid from "@/components/ProductGrid";

export default function ProductsIndexClient() {
  const { lang } = useLang();

  return (
    <main className="flex-1 pt-24 bg-white">
      <div className="container-fluid pt-6">
        <nav className="font-mono text-xs sm:text-sm text-[#5A6A7E] flex items-center gap-2">
          <Link href="/" className="hover:text-[#008DEB]">Home</Link>
          <span>/</span>
          <span className="text-[#0A2540] font-semibold">
            {lang === "vi" ? "Sản phẩm" : "Products"}
          </span>
        </nav>
      </div>
      <ProductGrid lang={lang} />
    </main>
  );
}
