import type { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Liên hệ và Tư vấn Kỹ thuật",
  description:
    "Liên hệ Công ty Cổ phần BKCT qua email info@bkct.vn hoặc Zalo/WhatsApp 0963 387 126 để gửi mẫu thử nghiệm và tư vấn hệ thống X-ray, CT, đo lường bức xạ.",
  alternates: {
    canonical: "/lien-he",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
