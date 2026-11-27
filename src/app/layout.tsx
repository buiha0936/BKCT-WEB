import type { Metadata } from "next";
import { Poppins, Roboto, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BKCT | Tinh hoa Vật lý - Trí tuệ Việt Nam",
  description:
    "Công ty Cổ phần Công nghệ BKCT — Nghiên cứu, thiết kế và chế tạo hệ thống chụp cắt lớp điện toán chùm tia hình nón (CBCT), Micro-CT, thiết bị chụp ảnh bức xạ, đầu dò bức xạ và thiết bị đo lường điều khiển bức xạ trong công nghiệp.",
  keywords: [
    "BKCT",
    "Tinh hoa Vật lý - Trí tuệ Việt Nam",
    "The Essence of Physics - Vietnamese Intellect",
    "Cone-Beam CT",
    "Micro-CT",
    "Tia X công nghiệp",
    "Đầu dò bức xạ",
    "MCA",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${poppins.variable} ${roboto.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-poppins)] bg-white text-[#333333] selection:bg-[#008DEB]/15 selection:text-[#0A2540]">
        <LangProvider>
          <Navbar />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
