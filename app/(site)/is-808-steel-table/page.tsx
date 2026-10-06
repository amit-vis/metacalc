import { Metadata } from "next";
import IS808Client from "./IS808Client";
import { ROUTES } from "@/lib/data";

const route = ROUTES.find(r => r.id === "is808") || {
  id: "is808",
  path: "is-808-steel-table",
  label: "IS 808 Steel Table",
  icon: "📋",
  h1: "IS 808 Steel Section Table — Searchable",
  subtitle: "Search 100+ standard structural steel sections — ISMB beams, ISMC channels, ISA angles, ISLB, ISWB, ISHB — with full dimensions and section properties from IS 808.",
  metaTitle: "IS 808 Steel Table — ISMB, ISMC, ISA Weight & Properties | MetaCalc",
  metaDesc: "Searchable IS 808 steel section table with weight per metre, dimensions, moment of inertia (Ixx), section modulus (Zxx) for all ISMB, ISLB, ISWB, ISHB, ISMC, ISLC, and ISA sections. Free engineering reference.",
  faq: [],
};

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://www.metacalc.in/${route.path}` },
  openGraph: {
    title: route.metaTitle,
    description: route.metaDesc,
    url: `https://www.metacalc.in/${route.path}`,
    type: "website",
  },
};

const faqItems =[
          { 
            q: "What is the weight of ISMB 200 per metre?", 
            a: "ISMB 200 weighs 25.4 kg/m as per IS 808. A 12m piece weighs 304.8 kg. ISMB 200 has a depth of 200mm, flange width of 100mm, and is the most commonly used beam size in building construction." 
          },
          {
            q: "What is the difference between ISMB and ISLB?",
            a: "Both are I-beams, but ISMB (Medium Beam) has wider, thicker flanges than ISLB (Light Beam) at the same depth. ISMB 200 weighs 25.4 kg/m while ISLB 200 weighs 19.8 kg/m — about 22% lighter. ISLB is used when loads are moderate and weight savings are needed. ISMB offers higher bending capacity and is more commonly stocked."
          },
          {
            q: "What is the difference between IS 808 and IS 2062?",
            a: "IS 808 defines section dimensions and properties — depth, flange width, Ixx, weight per metre, etc. IS 2062 defines the material grade — yield strength, tensile strength, and chemical composition. When ordering structural steel, you choose the section from IS 808 (e.g. ISMB 300) and specify the material grade from IS 2062 (e.g. E250 or E350)."
          },
          {
            q: "What is the weight of ISMC 150 per metre?",
            a: "ISMC 150 weighs 16.4 kg/m as per IS 808. It has a depth of 150mm, flange width of 75mm, web thickness of 5.4mm, and flange thickness of 9.0mm. ISMC 150 is the most popular channel size for roof purlins in industrial sheds."
          },
          {
            q: "Which beam size is most commonly used in building construction?",
            a: "ISMB 200, ISMB 250, and ISMB 300 are the most common beam sizes for floor beams. ISMC 125 to ISMC 200 are standard for purlins. ISHB 200 to ISHB 300 are common column sections. ISA angles from 50×50 to 100×100 are used for truss members. Selection always depends on load calculations — these are general industry patterns."
          },
          {
            q: "What is moment of inertia (Ixx) and why does it matter?",
            a: "Moment of inertia (Ixx) measures a section's resistance to bending deflection, expressed in cm⁴. Higher Ixx means less deflection under the same load. IS 800:2007 Table 6 sets deflection limits by member type (for example span/300 under live load for typical floor beams). The deflection formula δ = WL³/(48EI) shows that doubling Ixx halves the deflection — making it the key parameter for serviceability checks."
          },
          {
            q: "How many ISMB 200 beams fit in one tonne?",
            a: "ISMB 200 weighs 25.4 × 12 = 304.8 kg per 12m piece, so one tonne is about 3.3 pieces — i.e. 3 full pieces (914.4 kg) per tonne. Mills commonly supply around 12m lengths; stockists cut 6m and custom lengths."
          },
          {
            q: "What is radius of gyration (rxx, ryy)?",
            a: "Radius of gyration r = √(I/A) — it is used in column design for buckling checks. The slenderness ratio λ = Effective Length / r determines the design compressive stress from IS 800:2007 Table 9 (buckling classes a–d). For I-sections used as columns, the minor-axis ryy is usually the governing value because the section is more slender about that axis. Lower ryy means the column will buckle at a lower load unless bracing is provided."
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

export default function IS808Page() {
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
    <main className="min-h-screen p-4 pb-20" style={{ background: "#0a0f1a", maxWidth: 900, margin: "0 auto" }}>
      <IS808Client route={route} />
    </main>
    </>
  );
}