import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadAllSiteContent } from "@/lib/content";
import AboutPageClient, { type AboutRouteTab } from "@/components/AboutPageClient";

const VALID_TABS: AboutRouteTab[] = [
  "company-profile",
  "factory",
  "certificate",
];

const TAB_META: Record<AboutRouteTab, { title: string; description: string }> = {
  "company-profile": {
    title: "Hồ sơ Năng lực Công ty Cổ phần BKCT",
    description:
      "Giới thiệu Công ty Cổ phần BKCT — định hướng nghiên cứu, thiết kế và chế tạo thiết bị chụp cắt lớp CT, tia X công nghiệp và đo lường bức xạ.",
  },
  factory: {
    title: "Năng lực Chế tạo và Phòng Thí nghiệm",
    description:
      "Năng lực thiết kế, tích hợp phần cứng và phần mềm tái tạo ảnh bức xạ của Công ty Cổ phần BKCT.",
  },
  certificate: {
    title: "Chứng chỉ và Tiêu chuẩn Kỹ thuật",
    description:
      "Tiêu chuẩn kỹ thuật, an toàn bức xạ và chứng nhận chất lượng thiết bị của Công ty Cổ phần BKCT.",
  },
};

export function generateStaticParams() {
  return VALID_TABS.map((tab) => ({ tab }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tab: string }>;
}): Promise<Metadata> {
  const { tab } = await params;
  if (!VALID_TABS.includes(tab as AboutRouteTab)) return {};
  const meta = TAB_META[tab as AboutRouteTab];
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/ve-bkct/${tab}`,
    },
  };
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
