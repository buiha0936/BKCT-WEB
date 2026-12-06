import type { Metadata } from "next";
import { loadAllSiteContent } from "@/lib/content";
import { NewsListClient } from "@/components/NewsPageClient";

export const metadata: Metadata = {
  title: "Tin tức và Tài liệu Kỹ thuật",
  description:
    "Bài viết chuyên sâu về kỹ thuật chụp cắt lớp CT, quét tia X Line Scan, kiểm tra không phá hủy (NDT) và công nghệ đo lường bức xạ từ Công ty Cổ phần BKCT.",
  alternates: {
    canonical: "/tin-tuc",
  },
};

export default function NewsPage() {
  const siteContent = loadAllSiteContent();
  return <NewsListClient articles={siteContent.news} />;
}
