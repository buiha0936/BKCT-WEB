import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadAllSiteContent } from "@/lib/content";
import { NewsArticleClient } from "@/components/NewsPageClient";

export function generateStaticParams() {
  const siteContent = loadAllSiteContent();
  return siteContent.news.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const siteContent = loadAllSiteContent();
  const article = siteContent.news.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: article.titleVi,
    description: article.summaryVi,
    alternates: {
      canonical: `/tin-tuc/${article.slug}`,
    },
    openGraph: {
      type: "article",
      url: `https://www.bkct.vn/tin-tuc/${article.slug}`,
      title: `${article.titleVi} | BKCT`,
      description: article.summaryVi,
      publishedTime: article.date,
      authors: [article.author],
      images: article.image ? [{ url: article.image, alt: article.titleVi }] : undefined,
    },
  };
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

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.titleVi,
    alternativeHeadline: article.titleEn,
    description: article.summaryVi,
    datePublished: article.date,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Công ty Cổ phần BKCT",
      url: "https://www.bkct.vn",
    },
    mainEntityOfPage: `https://www.bkct.vn/tin-tuc/${article.slug}`,
    image: article.image ? [`https://www.bkct.vn${article.image}`] : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <NewsArticleClient article={article} />
    </>
  );
}
