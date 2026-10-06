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
          { 
            q: "What is the difference between a flat bar and a plate?", 
            a: "The weight formula is identical — Width × Thickness × Length × Density. The difference is in the product form: flat bars are narrow (typically 20mm to 150mm wide) and supplied in long lengths (6m or 12m), while plates are wide sheets (1250mm, 1500mm, or 2000mm wide) supplied in standard sheet sizes or cut-to-size." 
          },
          { 
            q: "What is the weight of a 50×6 MS flat bar per metre?", 
            a: "A 50mm × 6mm MS flat bar weighs 2.355 kg/m. For a standard 6m piece, the weight is 14.13 kg. Calculated using: 50 × 6 × 0.00785 = 2.355 kg/m." 
          },
          { 
            q: "What does the 0.00785 constant mean in the MS flat bar formula?", 
            a: "The constant 0.00785 is the density of Mild Steel (7,850 kg/m³) divided by 1,000,000. It allows you to enter width and thickness in mm and length in metres directly: Weight (kg) = W (mm) × T (mm) × L (m) × 0.00785. This shortcut only works for MS — for other materials, use the respective density value." 
          },
          { 
            q: "Is there a rolling tolerance for MS flat bars?", 
            a: "Yes. Hot-rolled flats are made within the dimensional tolerances of IS 1852 (sizes per IS 1731), so the actual weight can be a few percent above or below the theoretical value. The calculator gives the theoretical weight — billing is usually on weighbridge weight." 
          },
          { 
            q: "How do I calculate the weight of a stainless steel flat bar?", 
            a: "Select 'Stainless Steel 304' or 'Stainless Steel 316' from the material dropdown. SS 304 has a density of 7,930 kg/m³ (about 1% heavier than MS), and SS 316 has a density of 8,000 kg/m³ (about 1.9% heavier). The calculator applies the correct density automatically." 
          },
          { 
            q: "What is the weight of a 100×10 MS flat bar per metre?", 
            a: "A 100mm × 10mm MS flat bar weighs 7.85 kg/m. A 6m piece weighs 47.1 kg and a 12m piece weighs 94.2 kg. This is one of the most commonly used sizes for structural gusset plates and stiffeners." 
          },
          { 
            q: "Can I use this calculator for copper or aluminium bus bars?", 
            a: "Yes. Select Copper (8,940 kg/m³) or Aluminium 6061 (2,700 kg/m³) from the material dropdown. The formula is the same — only the density changes. A 50×6 aluminium flat weighs about 0.81 kg/m compared to 2.355 kg/m for MS — about 65% lighter. (Busbars are usually EC-grade aluminium such as 6101/1350, with practically the same density.)" 
          },
          { 
            q: "How do I calculate the weight of a tapered flat bar?", 
            a: "For a flat bar that tapers from one width to another, use the average width: Average Width = (W1 + W2) / 2. Enter this average width and the constant thickness into the calculator. This gives a close approximation — exact weight requires integration along the length." 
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
    <FlatBarClient route={route} /></>);
}