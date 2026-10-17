// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  TEMPLATE: Copy this pattern into EVERY page.tsx
//  This example is for pipe-weight-calculator/page.tsx
//  Repeat for: plate, bar, flatbar, angle, bolt, channel, beam,
//              tmt, squarebar, pipechart, density, is808
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import PipeClient from './PipeClient';  // ← Change this per page

// ── 1. Find route ──
const route = ROUTES.find(r => r.id === "pipe")!;  // ← Change ID per page

// ── 2. Metadata ──
export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates:{canonical: `https://www.metacalc.in/${route.path}`}
};

// ── 3. FAQ Items — MUST match the items in your Client component ──
const faqItems = [
        { q: "What is the weight of 2 inch MS pipe per meter?", a: "A 2-inch (50 NB, 60.3mm OD) MS pipe as per IS 1239 weighs 4.08 kg/m in Light (A) class, 5.03 kg/m in Medium (B) class and 6.19 kg/m in Heavy (C) class. A 6-meter Medium class length weighs about 30.2 kg. In ASME SCH 40 (3.91mm wall) the same size weighs 5.44 kg/m, and in SCH 80 (5.54mm) 7.48 kg/m." },
        { q: "What is the weight of 4 inch MS pipe per meter?", a: "A 4-inch (100 NB, 114.3mm OD) IS 1239 pipe weighs 9.75 kg/m (Light), 12.1 kg/m (Medium, 4.5mm wall) and 14.4 kg/m (Heavy, 5.4mm wall). In ASME SCH 40 (6.02mm wall) it weighs 16.07 kg/m, and in SCH 80 (8.56mm) 22.32 kg/m." },
        { q: "How do I calculate GI pipe weight?", a: "GI pipe has the same base dimensions as MS pipe. Calculate the weight using the MS formula, then add roughly 1–3% for the zinc coating. For example, a 2-inch Medium class MS pipe weighs 5.03 kg/m, so the GI version is about 5.1–5.2 kg/m. This calculator includes a GI material option for convenience." },
        { q: "What is the difference between NB and OD?", a: "NB (Nominal Bore) is a standard label (like '2 inch'), not an actual measurement. OD (Outer Diameter) is the real physical dimension. A 2-inch NB pipe has an OD of 60.3mm — not 2 inches (50.8mm). The NB designation is historical and does not correspond to any measured dimension of the pipe. Always use OD for weight calculation." },
        { q: "Does this calculator work for both seamless and welded pipes?", a: "Yes, the weight calculation formula applies to both seamless and ERW (welded) pipes of the same OD and wall thickness. Seamless pipes usually have a wider wall-thickness tolerance (ASTM A106 allows the wall to be up to 12.5% under nominal), so individual pieces can vary more — but for estimation purposes the theoretical weight is identical." },
        { q: "How to calculate rectangular / box pipe weight?", a: "For rectangular tubes, the formula is: Weight = [Width × Height − (Width − 2t)(Height − 2t)] × Length × Density. Switch to the 'Rectangular Tube' mode in this calculator, enter width, height, wall thickness, and length — the result is instant. For example, a 50×50×3mm MS square tube weighs about 4.43 kg/m with the sharp-corner formula, or about 4.25 kg/m allowing for the rounded corners of a real tube." },
        { q: "What is D²/162 formula and can I use it for pipes?", a: "D²/162 is a shortcut formula for solid round bars only — it gives the weight per meter of a solid MS rod. For hollow pipes, you must use the hollow cylinder formula: π/4 × (OD² − ID²) × L × ρ. Using D²/162 on a pipe will give an incorrect, much higher weight because it assumes the section is solid." },
        { q: "Why is the actual pipe weight different from the calculated weight?", a: "Mills work within permitted tolerances, so real pipes can weigh more or less than the chart value. IS 1239 allows a weight tolerance of −8% for Light class and −10% for Medium/Heavy class; ASTM/ASME pipe specs also carry a weight tolerance (roughly ±10% depending on the spec). Suppliers usually bill on actual weighbridge weight." },
        { q: "Which pipe class is used for plumbing and fire-fighting in India?", a: "Indian projects usually specify IS 1239 classes rather than ASME schedules. GI Medium (B) class is common for water supply, and Heavy (C) class is commonly specified for fire-fighting lines. Many new residential projects use CPVC/PPR instead of GI for internal plumbing. IS 1239 classes are not the same as SCH 40/80 — check the drawing or specification." },
        { q: "How to convert pipe weight from kg/m to kg/foot?", a: "Multiply the kg/m value by 0.3048 (since 1 foot = 0.3048 meters). For example, if a pipe weighs 5.44 kg/m, its weight per foot is 5.44 × 0.3048 = 1.66 kg/ft. This is useful when dealing with suppliers who quote in feet rather than meters." },
      ];

// ── 4. FAQ JSON-LD Schema ──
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

// ── 6. Page Component ──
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
      <PipeClient route={route} />   {/* ← Change this per page */}
    </>
  );
}