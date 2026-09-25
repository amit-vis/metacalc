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
            q: "What is the weight of 2 inch MS pipe per meter?",
            a: "A 2-inch SCH 40 MS pipe (OD 60.3mm, WT 3.91mm) weighs approximately 5.44 kg per meter. For a standard 6-meter length, the total weight is about 32.64 kg.",
          },
          {
            q: "What is the difference between NB and OD?",
            a: "NB (Nominal Bore) is a standard pipe size designation (like 2 inch), not the exact measurement. OD (Outer Diameter) is the actual physical outer diameter in mm. A 2-inch NB pipe has an actual OD of 60.3mm — they are NOT the same number.",
          },
          {
            q: "Which schedule is used for domestic plumbing in India?",
            a: "SCH 40 (or GI Medium class) is the standard for domestic water supply in India. For higher pressure applications like fire fighting lines, SCH 80 may be specified.",
          },
          {
            q: "Is this chart valid for GI pipes also?",
            a: "The OD and wall thickness are the same for MS and GI pipes. However, GI (Galvanized Iron) pipes have a zinc coating that adds approximately 2-5% to the bare MS weight. This chart shows theoretical MS weight.",
          },
          {
            q: "Why is actual pipe weight different from chart weight?",
            a: "Steel mills have a positive rolling tolerance of +5% to +10% as per IS 1239 and IS 3589 standards. This means the actual pipe may weigh slightly more than the theoretical chart weight.",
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