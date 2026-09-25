import { Metadata } from "next";
import { ROUTES } from "@/lib/data";
import SquareBarClient from "./Squarebarclient";

const route = ROUTES.find(r => r.id === "squarebar")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://www.metacalc.in/${route.path}` },
};

const faqItems = [
{
            q: "How to calculate square bar weight per meter?",
            a: "Multiply side × side × 0.00785 (for mild steel). For example, a 25mm square bar: 25 × 25 × 0.00785 = 4.906 kg per meter.",
          },
          {
            q: "What is the difference between a square bar and a square tube?",
            a: "A square bar is a solid cross-section, while a square tube (SHS — Square Hollow Section) is hollow with a wall thickness. Use the Pipe/Tube calculator for hollow sections.",
          },
          {
            q: "Is a square bar heavier than a round bar of the same size?",
            a: "Yes. A square bar with side 'S' is 27.3% heavier than a round bar with diameter 'S', because the square has more cross-sectional area than the inscribed circle.",
          },
          {
            q: "What are common square bar sizes available in India?",
            a: "Standard MS square bars in India are available in sizes from 8mm to 100mm side, in commercial lengths of 5.5m to 6m. Common sizes include 10mm, 12mm, 16mm, 20mm, 25mm, and 32mm.",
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

export default function SquareBarPage() {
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
    <SquareBarClient route={route} /></>);
}