import { Metadata } from "next";
import { ROUTES } from "@/lib/data";
import SquareBarClient from "./Squarebarclient";

const route = ROUTES.find(r => r.id === "squarebar")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://www.metacalc.in/${route.path}` },
};

const faqItems = [
          {
            q: "How to calculate square bar weight per meter?",
            a: "Multiply side × side × 0.00785 (for mild steel). For example, a 25mm square bar: 25 × 25 × 0.00785 = 4.906 kg per meter. For a 6-meter piece, multiply by 6: 4.906 × 6 = 29.44 kg.",
          },
          {
            q: "What is the weight of 12mm square bar per meter?",
            a: "A 12mm MS square bar weighs 1.130 kg per meter (12 × 12 × 0.00785 = 1.130). For a standard 6-meter length, the total weight is approximately 6.78 kg. This size is commonly used for window grills, gate inserts, and decorative ironwork.",
          },
          {
            q: "What is the difference between a square bar and a square tube?",
            a: "A square bar is a solid cross-section, while a square tube (SHS — Square Hollow Section) is hollow with a wall thickness. A 50mm solid square bar weighs 19.63 kg/m, while a 50×50×3mm square tube weighs only about 4.25 kg/m. Use the Hollow Section calculator for tubes.",
          },
          {
            q: "Is a square bar heavier than a round bar of the same size?",
            a: "Yes. A square bar with side 'S' is 27.3% heavier than a round bar with diameter 'S', because the square has more cross-sectional area than the inscribed circle (ratio = 4/π = 1.273). A 25mm square bar weighs 4.91 kg/m vs 3.85 kg/m for a 25mm round bar.",
          },
          {
            q: "What are common square bar sizes available in India?",
            a: "Standard MS square bars in India range from 8mm to 100mm side, supplied in 5.5 to 6-meter commercial lengths. The most commonly stocked sizes are 10mm, 12mm, 16mm, 20mm, and 25mm. Sizes above 50mm are typically available on order from mills or large stockyards.",
          },
          {
            q: "How to calculate SS 304 square bar weight?",
            a: "Use the same formula but with SS 304 density (7930 kg/m³): Side² × 0.00793 = kg/m. A 25mm SS 304 square bar weighs 4.956 kg/m, which is about 1% heavier than MS. Select SS 304 from the material dropdown above for automatic calculation.",
          },
          {
            q: "What is the formula for square bar weight in kg per foot?",
            a: "Calculate weight per meter first (Side² × 0.00785 for MS), then multiply by 0.3048 to convert to kg/foot. For example, a 20mm square bar: 3.140 kg/m × 0.3048 = 0.957 kg/foot.",
          },
          {
            q: "Can I use square bar for structural columns?",
            a: "Solid square bars are rarely used as structural columns because they are much heavier than hollow sections for the same load capacity. A square hollow tube (SHS) provides better structural efficiency. Solid square bars are better suited for machine components, keys, pins, and decorative work where a solid cross-section is required.",
          },
          {
            q: "What is a bright square bar?",
            a: "A bright square bar is a cold-drawn square bar with a smooth, polished surface finish and tight dimensional tolerances (typically h9 or h11). It costs more than hot-rolled (black) square bar but is preferred for machining, precision keys, and visible applications where surface quality matters. The weight is the same as hot-rolled bar of the same nominal size.",
          },
          {
            q: "How many square bars of 12mm come in 1 ton?",
            a: "A 12mm × 6m MS square bar weighs approximately 6.78 kg. So 1 ton (1000 kg) contains about 147 pieces. For 12-meter lengths (13.56 kg each), 1 ton contains about 73 pieces.",
          },
        ]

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

export default function SquareBarPage() {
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
    <SquareBarClient route={route} /></>);
}