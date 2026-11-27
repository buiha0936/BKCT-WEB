import { notFound } from "next/navigation";
import { loadAllSiteContent } from "@/lib/content";
import AboutPageClient, { type AboutRouteTab } from "@/components/AboutPageClient";

const VALID_TABS: AboutRouteTab[] = [
  "company-profile",
  "factory",
  "certificate",
];

export function generateStaticParams() {
  return VALID_TABS.map((tab) => ({ tab }));
}

export default async function AboutTabPage({
  params,
}: {
  params: Promise<{ tab: string }>;
}) {
  const { tab } = await params;
  if (!VALID_TABS.includes(tab as AboutRouteTab)) {
    notFound();
  }

  const siteContent = loadAllSiteContent();
  return (
    <AboutPageClient
      tab={tab as AboutRouteTab}
      aboutArticles={siteContent.about}
    />
  );
}
