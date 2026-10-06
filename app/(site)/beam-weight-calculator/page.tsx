import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import BeamClient from './BeamClient';

const route = ROUTES.find(r => r.id === "beam")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};
const faqItems = [
          { 
            q: "What is the weight of ISMB 200 per metre?", 
            a: "ISMB 200 weighs 25.4 kg/m as per IS 808. A 6m piece weighs 152.4 kg and a 12m piece weighs 304.8 kg. ISMB 200 has an overall depth of 200mm, flange width of 100mm, web thickness of 5.7mm, and flange thickness of 10.8mm." 
          },
          { 
            q: "What is the difference between ISMB and ISMC?", 
            a: "ISMB (I-beam) has a symmetric I-shaped cross-section with flanges on both sides of the web, while ISMC (channel) has a C-shaped cross-section with flanges on only one side. For the same depth, ISMB carries significantly more bending load than ISMC because the symmetric flanges provide equal resistance on both sides." 
          },
          {
            q: "What is the weight of ISMB 300 per 12m piece?",
            a: "ISMB 300 weighs 44.2 kg/m, so a 12m piece weighs 44.2 × 12 = 530.4 kg. Approximately 1.88 pieces fit per tonne, meaning each half-tonne roughly corresponds to one piece. ISMB 300 has a depth of 300mm and a flange width of 140mm."
          },
          { 
            q: "Why is the actual beam weight higher than the calculated weight?", 
            a: "Steel mills have a positive rolling tolerance as per IS 1852 — typically +2.5% to +5% above nominal IS 808 weight. Mills intentionally roll slightly heavier to ensure the section meets minimum dimension requirements after cooling and straightening. Most suppliers charge actual weighbridge weight, not theoretical weight." 
          },
          { 
            q: "What is the standard supply length of an ISMB beam?", 
            a: "ISMB beams are commercially supplied in 6m, 11m, and 12m standard lengths. The 12m length is most common for structural use. For spans above 12m, beams need splice connections (bolted or welded end plates). Some mills supply 13.5m or 14m on special order, with 10–15% price premium and 4–6 weeks lead time." 
          },
          {
            q: "What is the maximum span for an ISMB beam?",
            a: "Maximum span depends on loading and deflection limits. As a rough guide for residential/commercial floors: ISMB 200 for 4–5m, ISMB 250 for 5–6m, ISMB 300 for 6–8m, ISMB 400 for 8–10m, and ISMB 500–600 for 10–12m. Actual span depends on live load, beam spacing, and permissible deflection per IS 800 (L/300 for live load, L/240 for total load)."
          },
          {
            q: "How many ISMB 250 beams fit in one tonne?",
            a: "ISMB 250 weighs 37.3 × 12 = 447.6 kg per 12m piece. One tonne accommodates 2 pieces (895.2 kg) with about 105 kg remaining — a third piece will not fit. In 6m lengths, one tonne holds 4 pieces (4 × 223.8 = 895.2 kg). This calculation is critical for truck loading and transport planning."
          },
          {
            q: "How is the load-carrying capacity of an I-beam determined?",
            a: "Under IS 800 (Limit State Method), the bending capacity is M = σ × Zxx, where σ is the permissible bending stress (0.66 × fy for compact sections) and Zxx is the section modulus from IS 808. For ISMB 250 with E250 steel: M = 0.66 × 250 × 410.5 × 10³ = 67.7 kN·m. A full design check also includes shear capacity, deflection limits, and lateral-torsional buckling."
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
      <BeamClient route={route} />
      </>);
}