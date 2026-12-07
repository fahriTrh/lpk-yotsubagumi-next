import type { Metadata } from "next";
import "./globals.css";
import LoadingScreen from "@/components/LoadingScreen";
import LanguageToggle from "@/components/LanguageToggle";

const SITE_NAME = "LPK Yotsu Bagumi Medan";
const SITE_DESC =
  "LPK Yotsu Bagumi Medan mempersiapkan tenaga kerja profesional ke Jepang melalui program Ginou Jisshuu (Magang) dan Tokutei Ginou.";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lpkyotsu-bagumi-medan.id";
const LOGO_PATH = "/assets/aistudio/2ec6bb7e-ef64-47d4-b583-ac227b47cd29_d3e02a75.webp";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESC,
  keywords: [
    "LPK Yotsu Bagumi Medan",
    "LPK Jepang Medan",
    "Ginou Jisshuu",
    "Tokutei Ginou",
    "magang Jepang",
    "pelatihan bahasa Jepang",
    "SSW Jepang",
  ],
  authors: [{ name: SITE_NAME }],
  robots: { index: true, follow: true, "max-image-preview": "large" },
  alternates: { canonical: "/" },
  icons: {
    icon: "/uploads/cms/brand/20261204011604-7pmr80fChAXe.webp",
    apple: "/uploads/cms/brand/20261204011604-7pmr80fChAXe.webp",
    shortcut: "/uploads/cms/brand/20261204011604-7pmr80fChAXe.webp",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "id_ID",
    title: SITE_NAME,
    description: SITE_DESC,
    url: SITE_URL,
    images: [{ url: LOGO_PATH, alt: `Logo ${SITE_NAME}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESC,
    images: [LOGO_PATH],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Noto+Sans+JP:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <LoadingScreen />
        <LanguageToggle />
      </body>
    </html>
  );
}
