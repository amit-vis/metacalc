import { Metadata } from "next";
import { ROUTES } from "@/lib/data";
import TMTBarClient from "./Tmtbarclient";

const route = ROUTES.find(r => r.id === "tmt")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://www.metacalc.in/${route.path}` },
};

const faqItems = [
{
            q: "How many 12mm TMT bars are in 1 ton?",
            a: "One 12mm TMT bar of 12m length weighs approximately 10.67 kg. So 1 metric ton (1000 kg) contains approximately 93 bars of 12m length.",
          },
          {
            q: "What is the D²/162 formula?",
            a: "D²/162 is a quick shortcut to calculate the weight per meter of any mild steel round bar (including TMT). Square the diameter in mm and divide by 162. For example, 16mm TMT: 16² / 162 = 1.58 kg per meter.",
          },
          {
            q: "Is Fe 500D heavier than Fe 415?",
            a: "No. All TMT grades have the same density (7850 kg/m³) and therefore the same weight for the same diameter. The grade only indicates tensile strength, not weight.",
          },
          {
            q: "What is the standard length of TMT bars in India?",
            a: "TMT rebars are supplied in standard lengths of 12 meters in India. Some suppliers also offer 6m cut lengths for smaller construction sites.",
          },
          {
            q: "How to calculate TMT bar weight for a slab or footing?",
            a: "Count the total number of bars needed, select the diameter, enter 12000mm as length (or your cut length), and enter the total number of pieces. The calculator will give you the total weight in kg.",
          },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqItems.map(item => ({
    "@type": "Question",
    "name": item.q,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": item.a,
    },
  })),
};

// ── 5. Calculator JSON-LD Schema ──
const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": route.metaTitle,
  "description": route.metaDesc,
  "url": `https://www.metacalc.in/${route.path}`,   // ⚠️ CONFIRM DOMAIN
  "applicationCategory": "UtilityApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "INR",
  },
};


export default function TMTBarPage() {
  return (
      <>
       <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorSchema) }}
        />
    <TMTBarClient route={route} /></>);
}