import fs from "fs";
import path from "path";
import ScriptRunner from "@/components/ScriptRunner";
import { optimizeImages } from "@/lib/optimizeImages";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeri Kegiatan · LPK Yotsu Bagumi Medan",
  description:
    "Dokumentasi kegiatan LPK Yotsu Bagumi Medan: kehidupan di Jepang, gedung LPK & pemberkasan, dan kebersamaan siswa.",
  alternates: { canonical: "/galeri" },
  openGraph: { url: "/galeri" },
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
      name: "Galeri Kegiatan",
      item: `${SITE_URL}/galeri`,
    },
  ],
};

export default function Galeri() {
  const html = optimizeImages(
    fs.readFileSync(path.join(process.cwd(), "src", "data", "galeri_body.html"), "utf8")
  );
  const script = fs.readFileSync(
    path.join(process.cwd(), "src", "data", "galeri_main.js"),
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