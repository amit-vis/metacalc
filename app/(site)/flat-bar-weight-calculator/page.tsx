import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import FlatBarClient from './FlatBarClient';

const route = ROUTES.find(r => r.id === "flatbar")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

const faqItems = [
{ q: "What is the difference between a flat bar and a plate?", a: "The mathematical formula is exactly the same! However, 'flat bars' (MS Patti) are typically narrow (e.g., 20mm to 150mm wide) and long, whereas plates are manufactured as large wide sheets." },
          { q: "How to calculate the weight of a 50x6 MS flat bar?", a: "Enter Width as 50mm and Thickness as 6mm. For a standard 1-meter length in Mild Steel, it will weigh exactly 2.355 kg." },
          { q: "Is there any standard rolling tolerance for MS flats?", a: "Yes, commercial MS flat bars can have a rolling margin (tolerance) of ±3% to 5%. This calculator provides the exact theoretical weight without taking rolling margin into account." }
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
    <FlatBarClient route={route} /></>);
}