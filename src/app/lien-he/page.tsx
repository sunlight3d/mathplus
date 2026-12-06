import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Liên hệ & Bản đồ cơ sở Đống Đa, Hà Nội",
  description:
    "Địa chỉ, số điện thoại và bản đồ Google Maps Trung tâm Toán MathPlus Academy: Cơ sở 1 tại 101B Xã Đàn 2 và Cơ sở 2 tại 65 Hồ Đắc Di, Đống Đa, Hà Nội. Hotline: 0832.645.999 - 0977.961.189.",
  alternates: {
    canonical: "/lien-he",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
