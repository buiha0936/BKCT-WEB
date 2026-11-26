"use client";

import React, { useState, useEffect } from "react";
import Navbar, { type AboutTabId } from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import CoreTechAndSpectrum from "@/components/CoreTechAndSpectrum";
import NewsSection from "@/components/NewsSection";
import CompanyProfile from "@/components/CompanyProfile";
import Footer from "@/components/Footer";

export default function Home() {
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const [activeProduct, setActiveProduct] = useState<number>(0);
  const [activeAboutTab, setActiveAboutTab] = useState<AboutTabId>("profile");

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
      <Navbar
        lang={lang}
        setLang={handleSetLang}
        onSelectProduct={setActiveProduct}
        onSelectAboutTab={setActiveAboutTab}
      />

      <main className="flex-1 flex flex-col">
        <HeroSection lang={lang} />
        <ProductGrid
          lang={lang}
          activeTab={activeProduct}
          setActiveTab={setActiveProduct}
        />
        <NewsSection lang={lang} />
        <CoreTechAndSpectrum lang={lang} />
        <CompanyProfile
          lang={lang}
          activeAboutTab={activeAboutTab}
          setActiveAboutTab={setActiveAboutTab}
        />
      </main>

      <Footer
        lang={lang}
        onSelectProduct={setActiveProduct}
        onSelectAboutTab={setActiveAboutTab}
      />
    </div>
  );
}
