import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bkct.vn"),
  title: {
    default: "BKCT | Tinh hoa Vật lý - Trí tuệ Việt Nam",
    template: "%s | BKCT",
  },
  description:
    "Công ty Cổ phần BKCT — Nghiên cứu, thiết kế và chế tạo hệ thống chụp cắt lớp điện toán chùm tia hình nón (CBCT), Micro-CT, thiết bị chụp ảnh bức xạ, đầu dò bức xạ và thiết bị đo lường điều khiển bức xạ trong công nghiệp.",
  keywords: [
    "BKCT",
    "Công ty Cổ phần BKCT",
    "Tinh hoa Vật lý - Trí tuệ Việt Nam",
    "The Essence of Physics - Vietnamese Intellect",
    "Cone-Beam CT",
    "Micro-CT",
    "Tia X công nghiệp",
    "X-Ray Line Scan",
    "Đầu dò bức xạ",
    "RADGUARD P45",
    "MCA",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: "en_US",
    url: "https://www.bkct.vn",
    siteName: "Công ty Cổ phần BKCT",
    title: "BKCT | Tinh hoa Vật lý - Trí tuệ Việt Nam",
    description:
      "Công ty Cổ phần BKCT — Thiết bị chụp cắt lớp CT công nghiệp, hệ thống soi chiếu tia X, đầu dò bức xạ và thiết bị đo lường điều khiển bức xạ.",
    images: [
      {
        url: "/images/hero/industrial-xray-real.jpg",
        alt: "Công ty Cổ phần BKCT",
      },
    ],
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Công ty Cổ phần BKCT",
  alternateName: "BKCT Joint Stock Company",
  url: "https://www.bkct.vn",
  email: "info@bkct.vn",
  telephone: "+84963387126",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Số 7 ngách 255/3 Phố Vọng, Phường Tương Mai",
    addressLocality: "Hà Nội",
    addressCountry: "VN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-PTFZ8QW9";
  const measurementId =
    process.env.NEXT_PUBLIC_GA_ID && !process.env.NEXT_PUBLIC_GA_ID.startsWith("GTM-")
      ? process.env.NEXT_PUBLIC_GA_ID
      : "G-GWJ0XJ99EK";

  return (
    <html
      lang="vi"
      className={`${roboto.variable} h-full antialiased`}
    >
      <head>
        {gtmId ? (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());${measurementId ? ` gtag('config', '${measurementId}');` : ""}`,
              }}
            />
          </>
        ) : measurementId ? (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${measurementId}');`,
              }}
            />
          </>
        ) : null}
      </head>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-roboto)] bg-white text-[#333333] selection:bg-[#008DEB]/15 selection:text-[#0A2540]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <LangProvider>
          <Navbar />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
