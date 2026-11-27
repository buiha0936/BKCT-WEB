import { notFound } from "next/navigation";
import { PRODUCT_LINES, getProductBySlug } from "@/data/products";
import { loadAllSiteContent } from "@/lib/content";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCT_LINES.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const siteContent = loadAllSiteContent();
  const articles = siteContent.products[product.contentKey] || [];

  return <ProductDetailClient product={product} articles={articles} />;
}
