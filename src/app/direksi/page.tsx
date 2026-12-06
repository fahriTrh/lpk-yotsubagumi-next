import ScriptRunner from "@/components/ScriptRunner";
import direksiBodyHtml from "@/data/direksi_body.html";
import direksiMainJs from "@/data/direksi_main.txt";
import { optimizeImages } from "@/lib/optimizeImages";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Direksi & Pengajar · LPK Yotsu Bagumi Medan",
  description:
    "Jajaran direksi dan tim pengajar (sensei) LPK Yotsu Bagumi Medan yang membimbing dari dasar hingga siap wawancara kerja di Jepang.",
  alternates: { canonical: "/direksi" },
  openGraph: { url: "/direksi" },
};

const SITE_NAME = "LPK Yotsu Bagumi Medan";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lpkyotsu-bagumi-medan.id";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Direksi & Pengajar",
      item: `${SITE_URL}/direksi`,
    },
  ],
};

export default function Direksi() {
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