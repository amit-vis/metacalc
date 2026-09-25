import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import CirclePlateClient from './Circleplateclient';

const route = ROUTES.find(r => r.id === "circleplate")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

// ── FAQ items — same as the client component ──
const faqItems = [
  { q: "How to calculate circle plate weight?", a: "Use the formula π/4 × D² × T × ρ. Enter the diameter and thickness in mm above, and select your material. The calculator does all the conversion automatically." },
  { q: "What is the weight of a 300mm circle plate in 10mm MS?", a: "A 300mm diameter, 10mm thick Mild Steel circle plate weighs approximately 5.55 kg." },
  { q: "How to calculate flange blank weight with a center hole?", a: "Calculate the outer disc weight minus the inner disc weight. Use this calculator twice — once for the outer diameter and once for the inner hole diameter — then subtract." },
  { q: "Is circle plate weight different for SS 304?", a: "Yes. SS 304 has a density of 7930 kg/m³ (vs 7850 for MS), so it will be about 1% heavier for the same dimensions. Select 'Stainless Steel 304' from the material dropdown." },
  { q: "Can I use this for round bar end faces?", a: "The formula is the same. A circle plate of diameter D and thickness T is mathematically identical to a very short round bar of the same diameter." },
];

// ── JSON-LD Structured Data ──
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

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": route.metaTitle,
  "description": route.metaDesc,
  "url": `https://www.metacalc.in/${route.path}`,
  "applicationCategory": "UtilityApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "INR",
  },
};

export default function Page() {
  return (
    <>
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* WebApplication Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorSchema) }}
      />
      <CirclePlateClient route={route} />
    </>
  );
}