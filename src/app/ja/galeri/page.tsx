import ScriptRunner from "@/components/ScriptRunner";
import galeriBodyHtml from "@/data/galeri_body_ja.html";
import galeriMainJs from "@/data/galeri_main.txt";
import { optimizeImages } from "@/lib/optimizeImages";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "活動ギャラリー · LPK Yotsu Bagumi Medan",
  description:
    "LPK Yotsu Bagumi Medanの活動記録：日本での生活、LPKと書類手続き、学生の仲間との時間。",
  alternates: { canonical: "/ja/galeri" },
  openGraph: { url: "/ja/galeri" },
};

const SITE_NAME = "LPK Yotsu Bagumi Medan";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lpkyotsu-bagumi-medan.id";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/ja` },
    {
      "@type": "ListItem",
      position: 2,
      name: "活動ギャラリー",
      item: `${SITE_URL}/ja/galeri`,
    },
  ],
};

export default function GaleriJa() {
  const html = optimizeImages(galeriBodyHtml);
  const script = galeriMainJs;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen" dangerouslySetInnerHTML={{ __html: html }} />
      <ScriptRunner code={script} />
    </>
  );
}