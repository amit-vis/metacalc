import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import BarClient from './BarClient';

const route = ROUTES.find(r => r.id === "bar")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

const faqItems = [
        { q: "What is the D²/162 formula?", a: "D²/162 is a shortcut to calculate MS round bar weight per meter. Square the diameter in mm and divide by 162. For example, a 16mm bar: 16² / 162 = 256 / 162 = 1.58 kg/m. This works only for mild steel (density 7850 kg/m³). For other materials, the divisor changes — about D²/160.5 for SS 304 and D²/472 for aluminium." },
        { q: "What is the weight of 12mm round bar per meter?", a: "A 12mm MS round bar weighs 0.888 kg per meter (12² / 162 = 0.888). For a standard 6-meter length, the total weight is about 5.33 kg. This is the same weight for both plain round bars and TMT rebar of the same diameter." },
        { q: "How many 12mm TMT bars are in 1 ton?", a: "A 12-meter length of 12mm TMT bar weighs approximately 10.66 kg. So 1 ton (1000 kg) contains about 94 pieces of 12mm × 12m TMT bars. For 6-meter lengths (5.33 kg each), 1 ton contains about 188 pieces." },
        { q: "Can I use this calculator for reinforcement TMT bars?", a: "Yes. TMT rebars have a circular cross-section with the same diameter, so this calculator gives accurate weight. IS 1786 nominal mass for TMT bars is itself based on D²/162.2, so the result matches the standard table. The actual bars are accepted within the IS 1786 mass tolerance." },
        { q: "What is the standard commercial length of a round bar in India?", a: "Standard lengths are 6 meters for sizes up to 25mm and 6 or 12 meters for larger sizes. TMT bars are typically 12 meters. Bright bars (cold-drawn) are available in 3m and 6m lengths. Custom lengths can be ordered from mills on bulk quantity." },
        { q: "How do you calculate the weight of a brass or copper rod?", a: "Use the same formula π/4 × D² × L × ρ, but with the correct density. Brass density is 8500 kg/m³ and copper is 8940 kg/m³. Simply select the material from the dropdown above. A 25mm copper rod weighs 4.388 kg/m compared to 3.853 kg/m for MS." },
        { q: "What is the difference between bright bar and black bar?", a: "Black bar (hot-rolled) has a rough, dark oxide surface and wider dimensional tolerances. Bright bar (cold-drawn) has a smooth, shiny surface with tight tolerances (h9 or h11). Both weigh the same for the same nominal diameter. Bright bars cost more and are used where surface finish and dimensional accuracy matter — shafts, pins, machined components." },
        { q: "How to convert round bar weight from kg/m to kg/foot?", a: "Multiply the kg/m value by 0.3048. For example, a 25mm MS bar weighs 3.853 kg/m, so per foot: 3.853 × 0.3048 = 1.174 kg/ft. This conversion is useful when dealing with suppliers who quote in imperial units." },
        { q: "Is EN8 round bar weight different from MS?", a: "No, EN8 carbon steel has the same density as mild steel (7850 kg/m³), so the weight per meter is identical for the same diameter. EN8 differs in carbon content (0.35–0.45% C vs 0.15–0.25% C for MS), which gives it higher hardness and strength — but not higher weight." },
        { q: "Can I calculate hexagonal bar weight with this tool?", a: "This calculator is for round (circular) bars. For hexagonal bars, the formula is different: Weight = 0.866 × S² × L × ρ / 1000000, where S is the flat-to-flat dimension in mm. A hex bar weighs about 10.3% more than a round bar whose diameter equals the hex across-flats dimension (0.866 ÷ 0.7854 ≈ 1.103), because the corners add material outside that circle." },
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
    <BarClient route={route} /></>);
}