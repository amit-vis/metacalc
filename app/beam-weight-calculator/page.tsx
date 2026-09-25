import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import BeamClient from './BeamClient';

const route = ROUTES.find(r => r.id === "beam")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};
const faqItems = [
  { q: "What is the difference between ISMB and ISMC?", a: "ISMB (Indian Standard Medium Weight Beam) has an 'I' shaped cross-section, while ISMC is a 'C' shaped channel. Beams are generally heavier and are designed to take higher vertical structural loads." },
{ q: "Why is my actual beam weight higher than the calculated weight?", a: "Steel mills have a positive rolling tolerance (usually +2% to +5%). The calculated weight is theoretical, but mills often roll beams slightly thicker to ensure they pass safety and load tests." },
{ q: "What is the standard length of an ISMB beam?", a: "Structural beams are usually supplied in standard commercial lengths of 6 meters, 11 meters, or 12 meters to fit on commercial transport trailers." }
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

export default function Page() {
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
      <BeamClient route={route} />
      </>);
}