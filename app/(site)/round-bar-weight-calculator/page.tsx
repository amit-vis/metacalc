import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import BarClient from './BarClient';

const route = ROUTES.find(r => r.id === "bar")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

const faqItems = [
  { q: "What is the D²/162 formula?", a: "D²/162 is a shortcut to calculate MS round bar weight per meter. Square the diameter in mm and divide by 162." },
        { q: "Can I use this calculator for reinforcement TMT bars?", a: "Absolutely. TMT rebars used in construction have a circular cross-section, so this round bar calculator works perfectly for them. Just select Mild Steel as the material." },
        { q: "What is the standard commercial length of a round bar in India?", a: "In India, standard commercial round bars and construction rebars are typically supplied in lengths of 6 meters or 12 meters (approx. 20 or 40 feet)." },
        { q: "How do you calculate the weight of a brass or copper rod?", a: "Simply select 'Brass' or 'Copper' from the material dropdown. The tool will automatically switch the density multiplier (e.g., 8500 kg/m³ for Brass) to give you the exact weight." }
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
    <BarClient route={route} /></>);
}