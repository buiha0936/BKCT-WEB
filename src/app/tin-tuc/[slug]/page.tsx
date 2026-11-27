import { notFound } from "next/navigation";
import { loadAllSiteContent } from "@/lib/content";
import { NewsArticleClient } from "@/components/NewsPageClient";

export function generateStaticParams() {
  const siteContent = loadAllSiteContent();
  return siteContent.news.map((a) => ({ slug: a.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const siteContent = loadAllSiteContent();
  const article = siteContent.news.find((a) => a.slug === slug);
  if (!article) notFound();

  return <NewsArticleClient article={article} />;
}
