import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import AngleClient from './AngleClient';

const route = ROUTES.find(r => r.id === "angle")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

const faqItems = [
  { q: "What does '50x50x5' mean in an angle size?", a: "It means the structural angle has two equal legs of 50mm width each, and the uniform thickness of the metal is 5mm." },
{ q: "Are unequal angles supported in this calculator?", a: "Currently, this tool provides standard IS 808 Equal Angles (where both legs are of the same width). For unequal angles, you can manually calculate the weight using the Flat Bar tool by breaking the angle into two flat sections." },
{ q: "Why use IS 808 standard weights instead of a volume formula?", a: "Standard rolled angles have curved inner roots and rounded toes. A simple volume formula wouldn't account for these curves, so using the standard IS 808 unit weight per meter gives 100% accurate structural estimates." }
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
  <AngleClient route={route} /></>);
}