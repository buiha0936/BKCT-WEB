import { loadAllSiteContent } from "@/lib/content";
import AboutPageClient from "@/components/AboutPageClient";

export default function AboutIndexPage() {
  const siteContent = loadAllSiteContent();
  return (
    <AboutPageClient tab="company-profile" aboutArticles={siteContent.about} />
  );
}
