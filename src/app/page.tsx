import ScriptRunner from "@/components/ScriptRunner";
import homeBodyHtml from "@/data/home_body.html";
import homeMainJs from "@/data/home_main.txt";
import { optimizeImages } from "@/lib/optimizeImages";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LPK Yotsu Bagumi Medan",
  description:
    "LPK Yotsu Bagumi Medan mempersiapkan tenaga kerja profesional ke Jepang melalui program Ginou Jisshuu (Magang) dan Tokutei Ginou.",
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const SITE_NAME = "LPK Yotsu Bagumi Medan";
const SITE_DESC =
  "LPK Yotsu Bagumi Medan mempersiapkan tenaga kerja profesional ke Jepang melalui program Ginou Jisshuu (Magang) dan Tokutei Ginou.";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lpkyotsu-bagumi-medan.id";
const LOGO_PATH = "/assets/aistudio/2ec6bb7e-ef64-47d4-b583-ac227b47cd29_d3e02a75.webp";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_NAME,
    alternateName: "四つ葉組メダン",
    url: SITE_URL,
    logo: `${SITE_URL}${LOGO_PATH}`,
    description: SITE_DESC,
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
    url: SITE_URL,
    inLanguage: "id-ID",
  },
];

export default function Home() {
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