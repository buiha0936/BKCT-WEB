import type { MetadataRoute } from "next";
import { PRODUCT_LINES } from "@/data/products";
import { loadAllSiteContent } from "@/lib/content";

const BASE_URL = "https://www.bkct.vn";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteContent = loadAllSiteContent();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/san-pham`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/tin-tuc`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/ve-bkct/company-profile`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/ve-bkct/factory`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/ve-bkct/certificate`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/lien-he`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = PRODUCT_LINES.map((product) => ({
    url: `${BASE_URL}/san-pham/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const newsRoutes: MetadataRoute.Sitemap = siteContent.news.map((article) => ({
    url: `${BASE_URL}/tin-tuc/${article.slug}`,
    lastModified: article.date || undefined,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes, ...newsRoutes];
}
