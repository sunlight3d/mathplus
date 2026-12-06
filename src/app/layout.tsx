import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AosProvider from "@/components/AosProvider";
import MathRender from "@/components/MathRender";
import { getSettings } from "@/actions/settings";
import MainLayout from "@/components/MainLayout";

export const dynamic = 'force-dynamic';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://mathplus.com.vn'),
  title: {
    default: "MathPlus Academy – Trung tâm Bồi dưỡng & Luyện thi Toán Đống Đa, Hà Nội",
    template: "%s | MathPlus Academy",
  },
  description:
    "Trung tâm giáo dục MathPlus Academy (Lớp Toán Thầy Dũng) tại 101B Xã Đàn 2 & 65 Hồ Đắc Di, Đống Đa, Hà Nội. Bồi dưỡng Toán Tiểu học, THCS, THPT, luyện thi vào 10 & THPT Quốc gia. Hotline: 0832.645.999.",
  keywords: [
    "MathPlus Academy",
    "Lớp Toán Thầy Dũng",
    "trung tâm học toán Đống Đa",
    "học thêm toán Xã Đàn",
    "học thêm toán Hồ Đắc Di",
    "luyện thi toán vào 10 Hà Nội",
    "luyện thi toán THPT Quốc gia",
    "bồi dưỡng toán cấp 1 2 3 Hà Nội",
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "MathPlus Academy – Trung tâm Bồi dưỡng & Luyện thi Toán Đống Đa, Hà Nội",
    description:
      "Hệ thống bồi dưỡng và luyện thi Toán chất lượng cao tại 101B Xã Đàn 2 & 65 Hồ Đắc Di, Đống Đa, Hà Nội. Hotline: 0832.645.999 - 0977.961.189.",
    url: 'https://mathplus.com.vn',
    siteName: 'MathPlus Academy',
    locale: 'vi_VN',
    type: 'website',
    images: [
      {
        url: 'https://mathplus.com.vn/images/logo.jpg',
        width: 512,
        height: 512,
        alt: 'Trung tâm giáo dục MathPlus Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "MathPlus Academy – Trung tâm Bồi dưỡng & Luyện thi Toán Đống Đa, Hà Nội",
    description:
      "Bồi dưỡng và luyện thi Toán Tiểu học, THCS, THPT tại 101B Xã Đàn 2 & 65 Hồ Đắc Di, Đống Đa, Hà Nội.",
    images: ['https://mathplus.com.vn/images/logo.jpg'],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();
  const logoUrl = settings.find((s: any) => s.key === 'LOGO')?.value || '/images/logo.jpg';
  const fullLogoUrl = logoUrl.startsWith('http') ? logoUrl : `https://mathplus.com.vn${logoUrl}`;

  const openingHoursSpecification = [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "08:00",
      "closes": "21:00"
    }
  ];

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": "https://mathplus.com.vn/#organization",
        "name": "Trung tâm giáo dục MathPlus Academy",
        "alternateName": ["MathPlus Academy", "Lớp Toán Thầy Dũng", "MathPlus"],
        "url": "https://mathplus.com.vn",
        "logo": fullLogoUrl,
        "image": fullLogoUrl,
        "description": "Trung tâm bồi dưỡng và luyện thi môn Toán chất lượng cao cho học sinh Tiểu học, THCS, THPT tại Đống Đa, Hà Nội.",
        "email": "cskh@mathplus.vn",
        "telephone": "+84-832-645-999",
        "sameAs": [
          "https://www.facebook.com/profile.php?id=61578811139148",
          "https://zalo.me/0832645999"
        ],
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+84-832-645-999",
            "contactType": "customer service",
            "areaServed": "VN",
            "availableLanguage": ["Vietnamese"]
          },
          {
            "@type": "ContactPoint",
            "telephone": "+84-977-961-189",
            "contactType": "admissions",
            "areaServed": "VN",
            "availableLanguage": ["Vietnamese"]
          }
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "101B Xã Đàn 2, Phường Nam Đồng",
          "addressLocality": "Đống Đa",
          "addressRegion": "Hà Nội",
          "postalCode": "100000",
          "addressCountry": "VN"
        },
        "areaServed": [
          { "@type": "AdministrativeArea", "name": "Quận Đống Đa, Hà Nội" },
          { "@type": "City", "name": "Hà Nội" }
        ]
      },
      {
        "@type": ["LocalBusiness", "EducationalOrganization"],
        "@id": "https://mathplus.com.vn/#cs1-xa-dan",
        "name": "Trung tâm Toán MathPlus Academy – Cơ sở 1 (Xã Đàn)",
        "alternateName": "MathPlus Xã Đàn",
        "url": "https://mathplus.com.vn/lien-he",
        "image": fullLogoUrl,
        "telephone": "+84-832-645-999",
        "email": "cskh@mathplus.vn",
        "priceRange": "$$",
        "parentOrganization": { "@id": "https://mathplus.com.vn/#organization" },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "101B Xã Đàn 2, Phường Nam Đồng",
          "addressLocality": "Đống Đa",
          "addressRegion": "Hà Nội",
          "postalCode": "100000",
          "addressCountry": "VN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 21.0144,
          "longitude": 105.8310
        },
        "hasMap": "https://www.google.com/maps/search/?api=1&query=101B+X%C3%A3+%C4%90%C3%A0n+2,+%C4%90%E1%BB%91ng+%C4%90a,+H%C3%A0+N%E1%BB%99i",
        "openingHoursSpecification": openingHoursSpecification
      },
      {
        "@type": ["LocalBusiness", "EducationalOrganization"],
        "@id": "https://mathplus.com.vn/#cs2-ho-dac-di",
        "name": "Trung tâm Toán MathPlus Academy – Cơ sở 2 (Hồ Đắc Di)",
        "alternateName": "MathPlus Hồ Đắc Di",
        "url": "https://mathplus.com.vn/lien-he",
        "image": fullLogoUrl,
        "telephone": "+84-977-961-189",
        "email": "cskh@mathplus.vn",
        "priceRange": "$$",
        "parentOrganization": { "@id": "https://mathplus.com.vn/#organization" },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "65 Hồ Đắc Di, Phường Nam Đồng",
          "addressLocality": "Đống Đa",
          "addressRegion": "Hà Nội",
          "postalCode": "100000",
          "addressCountry": "VN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 21.01241,
          "longitude": 105.83008
        },
        "hasMap": "https://www.google.com/maps/search/?api=1&query=65+H%E1%BB%93+%C4%90%E1%BA%AFc+Di,+%C4%90%E1%BB%91ng+%C4%90a,+H%C3%A0+N%E1%BB%99i",
        "openingHoursSpecification": openingHoursSpecification
      },
      {
        "@type": "WebSite",
        "@id": "https://mathplus.com.vn/#website",
        "url": "https://mathplus.com.vn",
        "name": "Trung tâm giáo dục MathPlus Academy",
        "publisher": { "@id": "https://mathplus.com.vn/#organization" },
        "inLanguage": "vi-VN"
      }
    ]
  };

  return (
    <html lang="vi">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className={inter.className}>
        <AosProvider>
          <MainLayout logoUrl={logoUrl}>
            {children}
          </MainLayout>
          <MathRender />
        </AosProvider>
      </body>
    </html>
  );
}
