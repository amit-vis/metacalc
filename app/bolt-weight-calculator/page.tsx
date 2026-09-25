import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import BoltClient from './BoltClient';

const route = ROUTES.find(r => r.id === "bolt")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

const faqItems = [
  { q: "Does the bolt length include the head?", a: "For standard hex head bolts, the length is measured from *under the head* to the tip of the threads. Do not include the head height in your length input." },
          { q: "Are washer weights included automatically?", a: "You have a toggle option to include or exclude the washer and nut. If selected, the tool adds standard metric nut and washer weights to the final calculation." },
          { q: "What material density is used for fasteners?", a: "Standard metric bolts (like Grade 8.8 or 10.9) are made of high-tensile carbon steel, which has a density very close to standard mild steel (approximately 7840 to 7850 kg/m³)." }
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
    <BoltClient route={route} /></>);
}