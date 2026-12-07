import ScriptRunner from "@/components/ScriptRunner";
import homeBodyHtml from "@/data/home_body_ja.html";
import homeMainJs from "@/data/home_main.txt";
import { optimizeImages } from "@/lib/optimizeImages";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LPK Yotsu Bagumi Medan",
  description:
    "LPK Yotsu Bagumi Medanは、Ginou Jisshuu（技能実習）とTokutei Ginou（特定技能）を通じて、日本で働くプロフェッショナル人材を育成します。",
  alternates: { canonical: "/ja" },
  openGraph: { url: "/ja" },
};

const SITE_NAME = "LPK Yotsu Bagumi Medan";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lpkyotsu-bagumi-medan.id";
const LOGO_PATH = "/assets/aistudio/2ec6bb7e-ef64-47d4-b583-ac227b47cd29_d3e02a75.webp";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_NAME,
    alternateName: "四つ葉組メダン",
    url: `${SITE_URL}/ja`,
    logo: `${SITE_URL}${LOGO_PATH}`,
    description:
      "LPK Yotsu Bagumi Medanは、Ginou Jisshuu（技能実習）とTokutei Ginou（特定技能）を通じて、日本で働くプロフェッショナル人材を育成します。",
    email: "Lpk.Yotsubagumi@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Jl. Tuntungan Gg. Ginting Ceria Dusun IV, Desa / Kelurahan Baru, Kec. Pancur Batu, Kab. Deli Serdang",
      addressLocality: "Pancur Batu, Deli Serdang",
      addressRegion: "Sumatera Utara",
      addressCountry: "ID",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/ja`,
    inLanguage: "ja-JP",
  },
];

export default function HomeJa() {
  const html = optimizeImages(homeBodyHtml);
  const script = homeMainJs;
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
