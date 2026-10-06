import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import HollowSectionClient from './Hollowsectionclient';

const route = ROUTES.find(r => r.id === "hollowsection")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

const faqItems = [
          {
            q: "What is the difference between a hollow section and a pipe?",
            a: "Technically, CHS (Circular Hollow Section) and round pipe are the same shape. The difference is in the standard — pipes follow IS 1239/IS 3589 with NB (Nominal Bore) designation for fluid service, while structural CHS follows IS 1161 with OD × thickness designation. SHS and RHS (IS 4923) are purely structural sections.",
          },
          {
            q: "How to calculate box pipe weight?",
            a: "Box pipe (rectangular or square tube) weight = [Width × Height − (Width − 2×WT) × (Height − 2×WT)] × Length × Density. Select 'RHS' or 'SHS' above and enter your dimensions. For example, a 50×50×3mm MS box pipe weighs about 4.25 kg per meter with rounded corners (4.43 kg/m by the sharp-corner formula).",
          },
          {
            q: "What is 80×40×3mm tube weight per meter?",
            a: "An 80×40mm rectangular tube with 3mm wall thickness in Mild Steel weighs about 5.19 kg per meter allowing for rounded corners (5.37 kg/m by the sharp-corner formula). A standard 6m length weighs about 31.1 kg.",
          },
          {
            q: "What is 50×50×3mm square tube weight per meter?",
            a: "A 50×50mm square tube with 3mm wall thickness in Mild Steel weighs about 4.25 kg per meter (rounded corners; 4.43 kg/m by the sharp-corner formula). A 6-meter length weighs about 25.5 kg. This is one of the most commonly used sizes for gates and frames in India.",
          },
          {
            q: "Is SHS stronger than RHS?",
            a: "SHS (square) has equal strength in both axes, making it ideal for columns where load can come from any direction. RHS (rectangular) has different strength in each axis — stronger along the longer side — making it better for beams and lintels where load is primarily in one direction. Neither is universally 'stronger' — it depends on the application.",
          },
          {
            q: "What wall thickness is available in India for hollow sections?",
            a: "Commonly stocked cold-formed tubes in India range from about 1.2–1.6mm up to 6–8mm wall; heavier walls are available from select mills on order. Common thicknesses are 2mm, 2.5mm, 3mm, 4mm, and 5mm. For structural applications, minimum 3mm is recommended.",
          },
          {
            q: "Can I use this for GI (galvanized) hollow sections?",
            a: "Yes, select 'GI (Galvanized Iron)' from the material dropdown. The base weight calculation is the same. Actual GI hollow sections weigh a little more because of the zinc coating — a few percent, with thin walls seeing the larger percentage. GI hollow sections are commonly used for outdoor applications like fencing, greenhouse frames, and carports.",
          },
          {
            q: "What is the standard length of hollow sections in India?",
            a: "Standard supply length is 6 meters for most sizes. Longer lengths (for example 12m) are available from major mills on request. Custom lengths may be available on bulk orders from mills.",
          },
          {
            q: "How is hollow section weight different from solid bar weight?",
            a: "A hollow section is significantly lighter than a solid bar of the same outer dimension. For example, a 50×50×3mm SHS weighs 4.25 kg/m, while a 50mm solid square bar weighs 19.63 kg/m — the solid bar is about 4.5 times heavier. Hollow sections provide much better strength-to-weight ratio for structural applications.",
          },
          {
            q: "What is the difference between cold-formed and hot-formed hollow sections?",
            a: "Cold-formed sections are made by roll-forming steel strip and welding the seam (ERW); they have rounded corners and are the economical, widely stocked option. Hot-finished sections are formed at high temperature, have tighter corners and more uniform properties, and are used for heavier walls and demanding structural work — they are less commonly stocked in India.",
          },
          {
            q: "Which brands manufacture hollow sections in India?",
            a: "Well-known manufacturers include APL Apollo (one of the largest structural tube makers in India), Tata Steel (Tata Structura), Jindal, Surya Roshni and Hi-Tech Pipes. Availability of sizes varies by region — check with local stockists.",
          },
          {
            q: "Can I use hollow sections as structural columns?",
            a: "Yes, SHS and CHS are excellent for columns because they have equal strength in all directions and resist buckling effectively. IS 800:2007 (general construction in steel) covers the design of hollow section members. For load-bearing columns, use minimum 3mm wall thickness and consult a structural engineer for sizing.",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorSchema) }}
      />
      <HollowSectionClient route={route} />
    </>
  );
}