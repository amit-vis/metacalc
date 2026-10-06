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
          { 
            q: "Does the bolt length include the head?", 
            a: "No. For standard hex head bolts (IS 1363 / IS 1364 / ISO 4014), the length is measured from under the head to the tip of the threads. The head height is not included. For countersunk bolts, the length includes the head since it sits flush with the surface." 
          },
          { 
            q: "What is the weight of an M16 bolt?", 
            a: "An M16 × 50mm hex bolt weighs roughly 0.11 kg (about 114 grams). With a hex nut (~0.038 kg) and plain washer (~0.011 kg), the set weighs about 0.16 kg. An M16 × 100mm bolt weighs about 0.19 kg — not double, because the head weight does not change with length." 
          },
          { 
            q: "How do I calculate the weight of 1,000 bolts?", 
            a: "Enter the size, length and quantity (1000) in the calculator. For example, 1,000 M12 × 40mm bolts (~0.050 kg each) with nuts (~0.015 kg each) come to about 65 kg. Add a small margin, and check the supplier's weight table for billing." 
          },
          { 
            q: "Is there a weight difference between Grade 8.8 and Grade 10.9 bolts?", 
            a: "No. Grade 8.8 and Grade 10.9 refer to the tensile strength class, not the material density. Both grades are made from carbon steel or alloy steel with nearly identical density (~7,850 kg/m³). The difference is in heat treatment and mechanical properties, not weight." 
          },
          { 
            q: "Are washer weights included automatically?", 
            a: "Use the 'Include Washer' toggle. The tool calculates a plain washer to ISO 7089 (normal series) dimensions — e.g. M16 washer 17mm hole, 30mm OD, 3mm thick ≈ 11 g. Spring washers, heavy washers and structural (HSFG) washers weigh differently." 
          },
          { 
            q: "What material density is used for fasteners?", 
            a: "Standard metric bolts (Grade 8.8, 10.9, or 12.9) are made of high-tensile carbon steel or alloy steel with a density of approximately 7,840–7,850 kg/m³. Stainless steel bolts (A2-70, A4-80) have a slightly higher density of about 7,930–8,000 kg/m³ and weigh 1–2% more — select the material above." 
          },
          { 
            q: "How do I calculate U-bolt weight?", 
            a: "U-bolt weight depends on the rod diameter, bend radius (pipe size it clamps), and straight leg length. Use the formula: Total rod length × (diameter² × 0.006165) where diameter is in mm and length in metres. Total rod length = π × bend radius + 2 × leg length." 
          },
          { 
            q: "Can I use this for anchor bolts and foundation bolts?", 
            a: "Foundation bolts (J-bolts, L-bolts) have custom lengths and bend configurations. You can approximate the weight by calculating the total rod length (including the bent portion) and applying the round bar formula: D² / 162 × length in metres. For example, a 20mm diameter foundation bolt with 500mm total length weighs approximately 20² / 162 × 0.5 = 1.235 kg." 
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
    <BoltClient route={route} /></>);
}