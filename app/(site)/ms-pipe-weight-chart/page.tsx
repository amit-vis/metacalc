import { Metadata } from "next";
import { ROUTES } from "@/lib/data";
import PipeChartClient from "./Pipechartclient";

const route = ROUTES.find(r => r.id === "pipechart")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://www.metacalc.in/${route.path}` },
};
const faqItems = [
          {
            q: "What is the weight of 2-inch MS pipe per meter?",
            a: "As per IS 1239, a 2-inch (50 NB, OD 60.3mm) MS pipe weighs 4.08 kg/m (Light, 2.9mm), 5.03 kg/m (Medium, 3.6mm) and 6.19 kg/m (Heavy, 4.5mm). In ASME SCH 40 (3.91mm) it weighs 5.44 kg/m and in SCH 80 (5.54mm) 7.48 kg/m.",
          },
          {
            q: "What is the difference between NB and OD?",
            a: "NB (Nominal Bore) is a standard label (like '2 inch'), not an actual measurement. OD (Outer Diameter) is the real physical dimension. A 2-inch NB pipe has an OD of 60.3mm — not 2 inches (50.8mm). The NB designation is historical and does not correspond to any measured dimension of the pipe.",
          },
          {
            q: "What is the weight of a 4-inch MS pipe per metre?",
            a: "As per IS 1239, a 4-inch (100 NB, OD 114.3mm) pipe weighs 9.75 kg/m (Light), 12.1 kg/m (Medium) and 14.4 kg/m (Heavy). In ASME SCH 40 (6.02mm) it weighs 16.07 kg/m, and in SCH 80 (8.56mm) 22.32 kg/m.",
          },
          {
            q: "Which pipe class is used for plumbing and fire-fighting in India?",
            a: "Indian specifications normally use IS 1239 classes, not ASME schedules. GI Medium (B) class is common for water supply, and Heavy (C) class is commonly specified for fire-fighting lines. IS 1239 Medium is not the same as SCH 40 (50 NB: 3.6mm vs 3.91mm). Many new homes use CPVC/PPR for internal plumbing.",
          },
          {
            q: "Is this chart valid for GI pipes?",
            a: "Yes — GI pipe uses the same IS 1239 OD and wall thickness as MS pipe. The hot-dip zinc coating adds roughly 1–3% to the bare MS weight (more for thin walls). This chart shows bare MS weight, so add about 1–3% for GI.",
          },
          {
            q: "What is the difference between ERW and seamless pipe weight?",
            a: "For the same size and wall thickness, the theoretical weight is identical. Seamless pipes have a wider wall-thickness tolerance (ASTM A106 allows up to 12.5% under nominal), so individual pieces vary more. For estimation, this chart applies to both types.",
          },
          {
            q: "Why is the actual pipe weight different from the chart?",
            a: "Real pipes are made within tolerances, so they can weigh more or less than the chart. IS 1239 allows −8% (Light) and −10% (Medium/Heavy) on weight; ASTM/ASME specs also carry a weight tolerance (roughly ±10% depending on the spec). Suppliers usually bill on actual weighbridge weight.",
          },
          {
            q: "What does SCH 40 and SCH 80 mean?",
            a: "Schedule is a wall thickness designation from ASME/ANSI B36.10. The number relates to the pressure rating: Schedule ≈ 1000 × (Design Pressure / Allowable Stress). SCH 40 is standard weight, SCH 80 is extra strong. For the same OD, higher schedule means thicker wall, smaller bore, heavier weight, and higher pressure capacity.",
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

export default function PipeChartPage() {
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
    <PipeChartClient route={route} /></>);
}