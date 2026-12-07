import ScriptRunner from "@/components/ScriptRunner";
import direksiBodyHtml from "@/data/direksi_body_ja.html";
import direksiMainJs from "@/data/direksi_main.txt";
import { optimizeImages } from "@/lib/optimizeImages";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "理事と教師 · LPK Yotsu Bagumi Medan",
  description:
    "LPK Yotsu Bagumi Medanの理事および教師（センセイ）チーム。基礎から就職面接までを指導します。",
  alternates: { canonical: "/ja/direksi" },
  openGraph: { url: "/ja/direksi" },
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
      name: "理事と教師",
      item: `${SITE_URL}/ja/direksi`,
    },
  ],
};

export default function DireksiJa() {
  const html = optimizeImages(direksiBodyHtml);
  const script = direksiMainJs;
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