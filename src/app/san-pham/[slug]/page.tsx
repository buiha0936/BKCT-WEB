import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCT_LINES, getProductBySlug } from "@/data/products";
import { loadAllSiteContent } from "@/lib/content";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCT_LINES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const heroImage = product.image || product.images?.[0];

  return {
    title: product.nameVi,
    description: product.summaryVi,
    alternates: {
      canonical: `/san-pham/${product.slug}`,
    },
    openGraph: {
      type: "website",
      url: `https://www.bkct.vn/san-pham/${product.slug}`,
      title: `${product.nameVi} | BKCT`,
      description: product.summaryVi,
      images: heroImage ? [{ url: heroImage, alt: product.nameVi }] : undefined,
    },
  };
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
