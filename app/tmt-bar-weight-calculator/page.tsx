import { Metadata } from "next";
import { ROUTES } from "@/lib/data";
import TMTBarClient from "./Tmtbarclient";

const route = ROUTES.find(r => r.id === "tmt")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://www.metacalc.in/${route.path}` },
};

const faqItems = [
          {
            q: "How many 12mm TMT bars are in 1 ton?",
            a: "One 12mm TMT bar of 12m length weighs approximately 10.67 kg. So 1 metric ton (1000 kg) contains approximately 93 bars of 12m length. For 6m cut lengths (5.33 kg each), 1 ton contains about 187 pieces.",
          },
          {
            q: "How many 8mm TMT bars are in 1 ton?",
            a: "One 8mm TMT bar of 12m length weighs approximately 4.74 kg. So 1 ton (1000 kg) contains about 210 bars of 12m length. 8mm bars are primarily used for stirrups and rings in beams and columns.",
          },
          {
            q: "What is the D²/162 formula?",
            a: "D²/162 is a quick shortcut to calculate the weight per meter of any mild steel round bar (including TMT). Square the diameter in mm and divide by 162. For example, 16mm TMT: 16² / 162 = 256 / 162 = 1.58 kg per meter. The constant 162 comes from the full formula π/4 × D² × ρ rearranged for mm input.",
          },
          {
            q: "Is Fe 500D heavier than Fe 415?",
            a: "No. All TMT grades have the same density (7850 kg/m³) and therefore the same weight for the same diameter. A 12mm Fe 500D bar has the same nominal mass as a 12mm Fe 415 bar — 0.888 kg/m. The grade only indicates strength and ductility, not weight.",
          },
          {
            q: "What is the standard length of TMT bars in India?",
            a: "TMT rebars are supplied in standard lengths of 12 meters in India. Some suppliers also offer 6m cut lengths for smaller construction sites. Custom cut lengths can be ordered on bulk quantities from mills.",
          },
          {
            q: "Which TMT bar size is used for slab reinforcement?",
            a: "For residential slabs, 8mm to 12mm TMT bars are typically used as main reinforcement, spaced at 150–200mm center-to-center in both directions. 10mm is the most common choice for normal residential slabs. The exact size depends on the span, load, and structural design.",
          },
          {
            q: "Which TMT bar size is used for columns?",
            a: "Residential columns typically use 12mm to 16mm main bars (minimum 4 bars) with 8mm stirrups at 150–200mm spacing. For commercial and multi-story buildings, 16mm to 25mm bars are common with 8mm or 10mm rings. Always follow the structural engineer's design.",
          },
          {
            q: "How to calculate TMT bar weight for a slab or footing?",
            a: "Count the total number of bars needed in both directions, select the diameter, enter 12000mm (or your cut length) as length, and enter the total number of pieces. The calculator gives total weight in kg. Add 5–8% for lapping and wastage.",
          },
          {
            q: "What is the lapping length for TMT bars?",
            a: "Lap length depends on concrete grade, steel grade and whether the bar is in tension or compression (IS 456 cl. 26.2.5) — for common Fe 500 / M20–M25 work it usually works out to around 40–50 times the bar diameter, and many drawings simply specify 50d. For 12mm bars at 50d: 600mm lap; for 16mm: 800mm. Always follow the structural drawing, and add the laps when calculating steel quantity.",
          },
          {
            q: "How much steel is needed per square foot of construction?",
            a: "A common thumb rule in India is 3.5 to 5 kg of steel per square foot of built-up area for residential construction (including all elements — slab, beam, column, footing). For commercial buildings, it can go up to 5–7 kg/sq.ft. This is a rough estimate — always get a detailed structural design.",
          },
          {
            q: "What is the difference between TMT bar and plain round bar?",
            a: "TMT bars have ribs on the surface for better concrete bonding and are heat-treated for higher strength. Plain round bars are smooth and used for machining, fabrication, and non-concrete applications. Both weigh the same per meter for the same diameter. TMT bars are not meant for machining; welding should only be done where the designer allows it, using a suitable procedure, because heat can affect the bar's treated outer layer.",
          },
          {
            q: "Can I use this calculator for stainless steel rebar?",
            a: "This calculator is calibrated for mild steel TMT bars (density 7850 kg/m³). SS rebar has a slightly different density (7930–8000 kg/m³), so the weight would be about 1–2% higher. For SS rebar, use the Round Bar calculator and select the appropriate stainless steel grade.",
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


export default function TMTBarPage() {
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
    <TMTBarClient route={route} /></>);
}