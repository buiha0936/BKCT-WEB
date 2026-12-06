import type { Metadata } from "next";
import ProductsIndexClient from "@/components/ProductsIndexClient";

export const metadata: Metadata = {
  title: "Sản phẩm và Giải pháp Bức xạ",
  description:
    "Danh mục thiết bị chụp hình cắt lớp CT, thiết bị chụp ảnh bức xạ, đầu dò bức xạ, thiết bị đo lường điều khiển bức xạ và thiết bị đào tạo nghiên cứu của Công ty Cổ phần BKCT.",
  alternates: {
    canonical: "/san-pham",
  },
};

export default function ProductsPage() {
  return <ProductsIndexClient />;
}
