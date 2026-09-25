import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import DensityClient from './DensityClient';

const route = ROUTES.find(r => r.id === "density")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

const faqItems = [
{ q: "Why is density important for weight calculation?", a: "Density is the mass per unit volume. Since every metal has a different atomic structure, a 1-meter steel pipe will weigh almost three times as much as an identically sized aluminium pipe." },
{ q: "What is the difference between kg/m³ and g/cm³?", a: "They are just different units of measurement. 1 g/cm³ is exactly equal to 1000 kg/m³. For example, steel is 7.85 g/cm³ which translates to 7850 kg/m³." },
{ q: "Is the density of SS 304 and SS 316 exactly the same?", a: "No, SS 316 contains added Molybdenum for better corrosion resistance, making it slightly denser (approx. 8000 kg/m³) compared to standard SS 304 (approx. 7930 kg/m³)." }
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
    <DensityClient route={route} /></>);
}