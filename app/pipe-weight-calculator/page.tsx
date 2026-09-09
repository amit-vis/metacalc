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
};

// ── 3. FAQ Items — MUST match the items in your Client component ──
const faqItems = [
  { q: "What is the weight of 2 inch MS pipe per meter?", a: "A 2-inch (60.3mm OD) Mild Steel pipe weighs approximately 5.44 kg per meter." },
  { q: "Does this calculator work for both seamless and welded pipes?", a: "Yes, the weight calculation formula applies to both seamless and ERW (welded) pipes." },
  // ... add all your FAQ items here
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
  "url": `https://metacalc.in/${route.path}`,   // ⚠️ CONFIRM DOMAIN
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