import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import PlateClient from './PlateClient';

const route = ROUTES.find(r => r.id === "plate")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

const faqItems = [
   { q: "What is the weight of 6mm MS plate per square meter?", a: "A 6mm thick Mild Steel plate weighs 47.10 kg per square meter. This is calculated as 1 × 1 × 0.006 × 7850 = 47.10 kg." },
        { q: "How to calculate circle plate weight?", a: "Use the formula π/4 × D² × T × Density. Switch to the 'Circle Plate' tab above, enter the diameter and thickness in mm, and the tool will calculate the weight instantly." },
        { q: "Does this tool account for the weight of chequered (checker) plates?", a: "This calculator is designed for plain flat plates. Chequered plates have a raised diamond pattern that adds approximately 5% to 8% to the total weight, depending on the thickness and design." },
        { q: "Can I calculate the weight of very thin metal sheets or foils?", a: "Yes, as long as you input the exact thickness in millimeters (e.g., 0.5 mm or 1.2 mm), the tool will accurately calculate the weight in kilograms or grams." },
        { q: "What is the formula for MS flange blank weight?", a: "Flanges are circular plates. Use the Circle Plate tab and enter the outer diameter and thickness. For ring-shaped flanges, calculate the outer disc weight minus the inner hole disc weight." },
        { q: "Why is my calculated weight slightly different from the supplier's weighbridge?", a: "The calculated weight is the 'theoretical weight' based on exact density. Real-world plates often have a positive thickness tolerance (rolling margin) which can make actual physical plates slightly heavier." }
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
    <PlateClient route={route} /></>);
}