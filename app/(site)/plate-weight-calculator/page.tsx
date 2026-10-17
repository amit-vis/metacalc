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
        { q: "What is the weight of 6mm MS plate per square meter?", a: "A 6mm thick Mild Steel plate weighs 47.10 kg per square meter (1 × 1 × 0.006 × 7850). A standard 1250×2500mm sheet (3.125 m²) at 6mm thickness weighs approximately 147.19 kg." },
        { q: "What is the weight of 10mm MS plate per square meter?", a: "A 10mm thick MS plate weighs 78.50 kg per square meter (1 × 1 × 0.010 × 7850). A standard 1250×2500mm (4×8 feet) plate in 10mm thickness weighs approximately 245.3 kg." },
        { q: "How to calculate circle plate weight?", a: "Use the formula π/4 × D² × T × Density. Switch to the 'Circle Plate' tab above, enter the diameter and thickness in mm, and the tool will calculate the weight instantly. A 300mm diameter × 10mm thick MS circle plate weighs approximately 5.55 kg." },
        { q: "How to calculate the weight of a ring-shaped flange?", a: "Calculate the outer disc weight and subtract the inner hole disc weight. Use the circle plate formula twice: once for the outer diameter and once for the inner diameter, then subtract. For example, a 300mm OD × 150mm ID × 20mm thick ring flange weighs approximately 8.32 kg in MS." },
        { q: "What is the weight of a 4×8 feet MS plate?", a: "Indian mills supply the metric 1250 × 2500mm size (3.125 m²) for '4×8'. In MS: 6mm = 147.19 kg, 10mm = 245.31 kg, 12mm = 294.38 kg, 16mm = 392.50 kg, 20mm = 490.63 kg. A true imperial 4×8 ft sheet (1219 × 2438mm, 2.972 m²) is about 5% lighter: 6mm ≈ 140.0 kg." },
        { q: "Does this tool account for the weight of chequered (checker) plates?", a: "This calculator is designed for plain flat plates. Chequered plates have a raised pattern that adds roughly 2–3 kg per m² to the plain plate weight (not a fixed percentage). Calculate the plain plate weight and add about 2–3 kg for every square metre of plate." },
        { q: "What is the difference between HR and CR sheet weight?", a: "For the same dimensions, HR (Hot Rolled) and CR (Cold Rolled) sheets weigh the same — both use the same steel density of 7850 kg/m³. The difference is in surface finish and thickness tolerance: CR sheets are smoother and have tighter tolerances, while HR sheets may have slight thickness variations." },
        { q: "Can I calculate the weight of very thin metal sheets or foils?", a: "Yes, as long as you input the exact thickness in millimeters (e.g., 0.5mm or 1.2mm), the tool will accurately calculate the weight. For very thin foils (0.05mm or less), the result will be in grams — this is useful for shim and gasket material estimation." },
        { q: "What is the weight of SS 304 plate per square meter?", a: "SS 304 has a density of 7930 kg/m³, slightly higher than MS (7850). A 6mm SS 304 plate weighs 47.58 kg/m² compared to 47.10 kg/m² for MS — about 1% heavier. For SS 316 (density 8000), the 6mm plate weighs 48.00 kg/m²." },
        { q: "How much does an aluminium plate weigh compared to MS?", a: "Aluminium 6061 has a density of 2700 kg/m³, which is roughly one-third of MS (7850 kg/m³). A 6mm aluminium plate weighs 16.20 kg/m² versus 47.10 kg/m² for MS. This weight saving makes aluminium ideal for aerospace, marine, and transport applications." },
        { q: "What is the formula for MS flange blank weight?", a: "Flanges are circular plates. Use the Circle Plate tab and enter the outer diameter and thickness. For ring-shaped flanges with a bore hole, calculate the outer disc weight minus the inner hole disc weight. The formula is: π/4 × (OD² − ID²) × Thickness × Density." },
        { q: "Why is my calculated weight slightly different from the supplier's weighbridge?", a: "The calculated weight is the 'theoretical weight' based on nominal dimensions and exact density. Real plates are rolled within thickness tolerances (IS 1852 for hot-rolled plates), so actual weight can be slightly above or below the theoretical value — and thicker-than-nominal plates are common in practice. Suppliers usually charge on weighbridge weight." },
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