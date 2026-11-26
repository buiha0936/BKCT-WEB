"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import CoreTechAndSpectrum from "@/components/CoreTechAndSpectrum";
import ApplicationsSection from "@/components/ApplicationsSection";
import CompanyProfile from "@/components/CompanyProfile";
import Footer from "@/components/Footer";

export default function Home() {
  const [lang, setLang] = useState<"vi" | "en">("vi");

  useEffect(() => {
    const savedLang = localStorage.getItem("bkct_lang") as "vi" | "en" | null;
    if (savedLang === "vi" || savedLang === "en") {
      setLang(savedLang);
    }
  }, []);

  const handleSetLang = (newLang: "vi" | "en") => {
    setLang(newLang);
    localStorage.setItem("bkct_lang", newLang);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#333333]">
      <Navbar lang={lang} setLang={handleSetLang} />

      <main className="flex-1 flex flex-col">
        <HeroSection lang={lang} />
        <ProductGrid lang={lang} />
        <CoreTechAndSpectrum lang={lang} />
        <ApplicationsSection lang={lang} />
        <CompanyProfile lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
