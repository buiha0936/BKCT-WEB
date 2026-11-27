"use client";

import React, { useState, useEffect } from "react";
import Navbar, { type AboutTabId } from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import CoreTechAndSpectrum from "@/components/CoreTechAndSpectrum";
import NewsSection from "@/components/NewsSection";
import CompanyProfile from "@/components/CompanyProfile";
import Footer from "@/components/Footer";
import ArticleModal from "@/components/ArticleModal";
import type { ContentArticle, SiteContent } from "@/lib/content";

interface HomeClientProps {
  content: SiteContent;
}

export default function HomeClient({ content }: HomeClientProps) {
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const [activeProduct, setActiveProduct] = useState<number>(0);
  const [activeAboutTab, setActiveAboutTab] = useState<AboutTabId>("profile");
  const [openArticle, setOpenArticle] = useState<ContentArticle | null>(null);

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

        {/* Optional highlights loaded from content/home/ */}
        {content.home.length > 0 && (
          <section className="py-10 bg-[#F5F8FB] border-b border-slate-200">
            <div className="container-fluid grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.home.map((art) => (
                <div
                  key={art.id}
                  className="bg-white border border-slate-200 p-6 flex flex-col justify-between gap-3 hover:border-[#008DEB] transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="font-mono text-xs font-bold uppercase text-[#008DEB]">
                      {lang === "vi" ? art.tagVi : art.tagEn} · {art.date}
                    </div>
                    <h3 className="text-lg font-bold text-[#0A2540]">
                      {lang === "vi" ? art.titleVi : art.titleEn}
                    </h3>
                    <p className="text-sm text-[#333333]">
                      {lang === "vi" ? art.summaryVi : art.summaryEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenArticle(art)}
                    className="self-start font-mono text-xs font-bold uppercase text-[#008DEB] hover:text-[#0A2540]"
                  >
                    {lang === "vi" ? "Xem chi tiết →" : "Read more →"}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        <ProductGrid
          lang={lang}
          activeTab={activeProduct}
          setActiveTab={setActiveProduct}
          productArticles={content.products}
          onOpenArticle={setOpenArticle}
        />

        <NewsSection
          lang={lang}
          articles={content.news}
          onOpenArticle={setOpenArticle}
        />

        <CoreTechAndSpectrum lang={lang} />

        <CompanyProfile
          lang={lang}
          activeAboutTab={activeAboutTab}
          setActiveAboutTab={setActiveAboutTab}
          aboutArticles={content.about}
          onOpenArticle={setOpenArticle}
        />
      </main>

      <Footer
        lang={lang}
        onSelectProduct={setActiveProduct}
        onSelectAboutTab={setActiveAboutTab}
      />

      <ArticleModal
        article={openArticle}
        lang={lang}
        onClose={() => setOpenArticle(null)}
      />
    </div>
  );
}
