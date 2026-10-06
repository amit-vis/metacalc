import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import CirclePlateClient from './Circleplateclient';

const route = ROUTES.find(r => r.id === "circleplate")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

// ── FAQ items — same as the client component ──
const faqItems = [
          { q: "How to calculate circle plate weight?", a: "Use the formula π/4 × D² × T × ρ. Enter the diameter and thickness in mm above, and select your material. The calculator does all the unit conversion automatically. For MS, a shortcut is: (D in mm)² × Thickness (mm) × 0.00000617 = weight in kg." },
          { q: "What is the weight of a 300mm circle plate in 10mm MS?", a: "A 300mm diameter, 10mm thick Mild Steel circle plate weighs approximately 5.55 kg. In 12mm thickness, the same diameter plate weighs 6.66 kg, and in 20mm it weighs 11.10 kg." },
          { q: "How to calculate flange blank weight with a center hole?", a: "Calculate the outer disc weight and subtract the inner disc weight. The formula is: π/4 × (OD² − ID²) × Thickness × Density. Use this calculator twice — once for the outer diameter and once for the inner hole diameter — then subtract." },
          { q: "What is the weight of a 500mm circle plate in 20mm MS?", a: "A 500mm diameter, 20mm thick MS circle plate weighs approximately 30.83 kg. This is a common size for pressure vessel end caps and large flange blanks." },
          { q: "Is circle plate weight different for SS 304?", a: "Yes. SS 304 has a density of 7930 kg/m³ (vs 7850 for MS), so it will be about 1% heavier for the same dimensions. A 300mm × 10mm SS 304 circle plate weighs approximately 5.61 kg vs 5.55 kg for MS." },
          { q: "How is a circle plate cut from a rectangular sheet?", a: "Circle plates are cut from standard rectangular steel sheets using CNC flame cutting (for MS, 6mm+), plasma cutting (for thinner plates and SS), laser cutting (for precision work), or waterjet cutting (for heat-sensitive materials). The scrap percentage is approximately 21.5% (the corners cut away from a circle inscribed in a square)." },
          { q: "Can I use this for round bar end faces?", a: "Yes. The formula is mathematically identical. A circle plate of diameter D and thickness T is the same as a very short round bar of the same diameter. For thin discs (under 5mm), this calculator is more practical than the round bar calculator." },
          { q: "What is the material wastage when cutting circles from a sheet?", a: "When cutting a single circle from a square piece of equal side, the material wastage is approximately 21.5% (1 − π/4 = 0.2146). By nesting multiple circles on a larger sheet using optimized cutting patterns, wastage can be reduced to 10–15% depending on the arrangement." },
          { q: "How to calculate the weight of a dished end / pressure vessel head?", a: "A dished end (torispherical or ellipsoidal head) is pressed from a flat circular blank that is larger than the finished head OD — roughly 1.1 to 1.3 × OD depending on head type and straight face. For a quick estimate, enter that blank diameter and the plate thickness here (the forming process thins the knuckle slightly, but the mass of the blank is what you buy). For accurate figures, use the dished-end manufacturer's blank-size chart. Head shapes and thickness design follow ASME Section VIII / IS 2825." },
          { q: "What thickness of circle plate is commonly used for pipe end caps?", a: "For low-pressure applications (water, air), 3–6mm thick end caps are common for pipes up to 6 inches. For medium pressure, 8–12mm is typical. For high-pressure vessels and boiler applications, 16mm and above is specified. These are rough practice values — always follow the design code (IS 2825, ASME VIII) for pressure-rated applications." },
        ];

// ── JSON-LD Structured Data ──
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

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": route.metaTitle,
  "description": route.metaDesc,
  "url": `https://www.metacalc.in/${route.path}`,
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
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* WebApplication Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorSchema) }}
      />
      <CirclePlateClient route={route} />
    </>
  );
}