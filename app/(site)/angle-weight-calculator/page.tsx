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
          { 
            q: "What does '50x50x5' mean in an angle size?", 
            a: "It means the angle has two equal legs of 50mm width each and a uniform thickness of 5mm. In IS 808 notation, this is designated as ISA 50×50×5. The '×5' refers to thickness — angles are L-shaped, not three-dimensional boxes." 
          },
          { 
            q: "What is the weight of a 50×50×5 angle per metre?", 
            a: "ISA 50×50×5 has a nominal weight of about 3.8 kg/m as per IS 808. A 6 metre piece weighs about 22.8 kg and a 12 metre piece about 45.6 kg, so roughly 21 pieces of 12m length make one tonne." 
          },
          {
            q: "What is the weight of a 75×75×6 angle?",
            a: "ISA 75×75×6 weighs about 6.8 kg/m. A 6m piece weighs about 40.8 kg and a 12m piece about 81.6 kg. This size is commonly used for bracings and medium-span truss members."
          },
          { 
            q: "Are unequal angles supported in this calculator?", 
            a: "Yes. Switch to 'Unequal Angle' and pick a size such as 75×50×6 (5.6 kg/m). For a size that is not listed, you can approximate: (Leg1 + Leg2 − Thickness) × Thickness × 0.00785 kg/m (dimensions in mm) — this is usually 1–3% below the IS 808 value because it ignores the root radius." 
          },
          { 
            q: "Why use IS 808 standard weights instead of a volume formula?", 
            a: "Rolled angles have a curved inner root radius and rounded toes. A simple L-shaped formula treats the section as two rectangles meeting at a sharp corner, which usually comes out 1–3% lower than the IS 808 value. IS 808 values account for the actual rolled geometry." 
          },
          {
            q: "How do I convert angle weight from per metre to per foot?",
            a: "Multiply the kg/m value by 0.3048. For example, 50×50×5 angle weighs 3.8 kg/m × 0.3048 ≈ 1.16 kg/ft. Standard supply in India is in metres, but per-foot calculation is useful for export orders and certain international specifications."
          },
          {
            q: "Is the weight different for stainless steel angles?",
            a: "Yes, slightly. Mild steel has a density of 7,850 kg/m³ while SS 304 is 7,930 kg/m³ — about 1% higher. Note that stainless angles are usually made to different (often sharper-cornered) profiles than IS 808, so treat this as an estimate. IS 808 values are for carbon steel only. To estimate SS weight, multiply the IS 808 value by 7930/7850 = 1.0102."
          },
          {
            q: "How many pieces of 50×50×5 angle fit in one tonne?",
            a: "At 12m length: weight per piece = 3.8 × 12 = 45.6 kg, so about 21–22 pieces per tonne (21.9). At 6m length: 3.8 × 6 = 22.8 kg per piece, so about 43–44 pieces per tonne. This conversion is essential for procurement and transport planning."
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
  <AngleClient route={route} /></>);
}