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

const faqItems = [
{ q: "What is the difference between IS 808:1989 and IS 808:2021?", a: "IS 808:2021 is the fourth revision. It updated some section properties and added a few new sections. For most practical sizes (ISMB, ISMC), the dimensions and weights remain the same. This table includes all standard sizes from both editions." },
        { q: "Which section should I use — ISMB or ISWB?", a: "ISMB is the default choice for most beam applications. ISWB has wider flanges, making it better for longer unbraced spans where lateral-torsional buckling is a concern. ISWB is also preferred when you need higher minor-axis resistance." },
        { q: "How do I calculate the weight of a steel section?", a: "Simply multiply the weight per metre (kg/m) from this table by the length of your cut piece in metres. For example, ISMB 250 at 6 metres = 37.3 × 6 = 223.8 kg." },
        { q: "What steel grade are IS 808 sections made of?", a: "IS 808 sections in India are typically manufactured from IS 2062 Grade E250 steel by producers like SAIL, JSW Steel, and Tata Steel. The IS 808 standard specifies dimensions and properties, not the material grade." },
        { q: "Why is there no ISMB 500 in some older references?", a: "Older IS 808:1989 tables sometimes stopped at ISMB 600. All sizes from ISMB 100 to ISMB 600 are standard. Some mills may not stock every size, but they are all defined in the standard." },
        { q: "What is the heaviest IS 808 section available?", a: "ISWB 600 at 133.7 kg/m is among the heaviest standard sections. ISMB 600 at 122.6 kg/m is the heaviest medium beam. For even heavier sections, custom built-up sections or imported wide-flange beams are used." },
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