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
  { q: "What is the difference between a hollow section and a pipe?", a: "Technically, CHS (Circular Hollow Section) and round pipe are the same shape. The difference is in the standard — pipes follow IS 1239/IS 3589 with NB designation, while CHS follows IS 4923 with OD-based designation. RHS and SHS are exclusively hollow section standards." },
  { q: "How to calculate box pipe weight?", a: "Box pipe weight = [Width × Height − (Width − 2×WT) × (Height − 2×WT)] × Length × Density. Select 'RHS' or 'SHS' above and enter your dimensions." },
  { q: "What is 80×40×3mm tube weight per meter?", a: "An 80×40mm rectangular tube with 3mm wall thickness in Mild Steel weighs approximately 5.29 kg per meter. For a standard 6m length, total weight is about 31.74 kg." },
  { q: "Is SHS stronger than RHS?", a: "SHS (square) has equal strength in both axes, making it ideal for columns. RHS (rectangular) has different strength in each axis — stronger along the longer side — making it better for beams and lintels." },
  { q: "What wall thickness is available in India for hollow sections?", a: "Standard wall thicknesses in India range from 1.6mm to 8mm for cold-formed sections and up to 16mm for hot-formed sections. Common thicknesses are 2mm, 2.5mm, 3mm, 4mm, and 5mm." },
  { q: "Can I use this for GI (galvanized) hollow sections?", a: "Yes, select 'GI (Galvanized Iron)' from the material dropdown. The base weight calculation is the same, but actual GI sections may weigh 2-5% more due to the zinc coating." },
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