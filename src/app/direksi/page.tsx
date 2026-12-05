import fs from "fs";
import path from "path";
import ScriptRunner from "@/components/ScriptRunner";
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
  const html = optimizeImages(
    fs.readFileSync(path.join(process.cwd(), "src", "data", "direksi_body.html"), "utf8")
  );
  const script = fs.readFileSync(
    path.join(process.cwd(), "src", "data", "direksi_main.js"),
    "utf8"
  );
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