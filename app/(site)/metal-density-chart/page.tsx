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
          { 
            q: "Why is density important for weight calculation?", 
            a: "Density is the mass per unit volume — it determines how heavy a given volume of material will be. A 1-metre steel pipe will weigh almost three times as much as an identical aluminium pipe because steel's density (7,850 kg/m³) is nearly three times that of aluminium (2,700 kg/m³). Without the correct density, weight calculations will be completely wrong." 
          },
          { 
            q: "What is the difference between kg/m³ and g/cm³?", 
            a: "They are different units for the same property. 1 g/cm³ = 1,000 kg/m³. For example, steel is 7.85 g/cm³ which equals 7,850 kg/m³. Engineering calculations typically use kg/m³, while material science references often use g/cm³." 
          },
          { 
            q: "Is the density of SS 304 and SS 316 the same?", 
            a: "No. SS 316 contains approximately 2–3% Molybdenum for improved corrosion resistance, making it slightly denser at 8,000 kg/m³ compared to SS 304 at 7,930 kg/m³. For the same dimensions, SS 316 will weigh about 0.9% more than SS 304." 
          },
          {
            q: "What is the density of Mild Steel in different units?",
            a: "Mild Steel (IS 2062) density: 7,850 kg/m³ = 7.85 g/cm³ = 490 lb/ft³ = 0.2836 lb/in³. The value 7,850 kg/m³ is the standard used across all IS code calculations and is the basis for the 0.00785 constant in MS weight shortcut formulas."
          },
          {
            q: "Does GI pipe have a different density than MS pipe?",
            a: "The base metal density is the same (7,850 kg/m³). The hot-dip zinc coating adds roughly 1–3% to the weight of IS 1239 GI pipes (a higher percentage on thin walls and sheets). The density listed here is for the base steel — actual GI pipe weight is slightly higher because of the coating."
          },
          {
            q: "Why is Cast Iron lighter than Mild Steel?",
            a: "Cast Iron has a density of 7,200 kg/m³ compared to 7,850 kg/m³ for MS. This is because cast iron contains 2–4% carbon in the form of graphite flakes (in grey cast iron) or spheroids (in ductile iron). These graphite inclusions have a lower density than the surrounding iron matrix, reducing the overall bulk density."
          },
          {
            q: "How do I calculate weight if my material is not listed?",
            a: "Use the closest matching material from the table, or look up the specific density from the material's datasheet. Then use any of our calculators — the weight formula is always Volume × Density. For example, Inconel 625 has a density of 8,440 kg/m³ — you could select Nickel 200 (8,890 kg/m³) as the closest option and manually adjust the result by multiplying by 8440/8890 = 0.949."
          },
          {
            q: "What is the 'Relative to MS' column?",
            a: "It shows the ratio of each material's density to Mild Steel (7,850 kg/m³). A value of 1.00 means the same weight as MS. Below 1.00 means lighter (e.g. Aluminium at 0.34× weighs 34% of MS). Above 1.00 means heavier (e.g. Copper at 1.14× weighs 14% more than MS). This ratio lets you quickly estimate how a part's weight changes when switching materials."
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