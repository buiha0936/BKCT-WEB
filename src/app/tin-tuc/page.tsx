import { loadAllSiteContent } from "@/lib/content";
import { NewsListClient } from "@/components/NewsPageClient";

export default function NewsPage() {
  const siteContent = loadAllSiteContent();
  return <NewsListClient articles={siteContent.news} />;
}
