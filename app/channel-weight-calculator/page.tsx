import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import ChannelClient from './ChannelClient';

const route = ROUTES.find(r => r.id === "channel")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: {canonical: `https://www.metacalc.in/${route.path}`}
};

const faqItems = [
  { q: "What does ISMC stand for?", a: "ISMC stands for Indian Standard Medium Weight Channel. It is the most common C-channel profile used in Indian construction, structural support, and fabrication." },
          { q: "How is the total weight of an ISMC channel calculated?", a: "We use the standard sectional unit weight (kg per meter) defined by Indian Standards (IS 808) and multiply it by your inputted length." },
          { q: "Can I use this for imported or non-standard U-channels?", a: "This specific calculator is strictly for Indian Standard (ISMC) sizes. For custom folded sheet-metal channels, you should use the Plate/Sheet calculator and calculate based on the total unfolded width." }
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
    <ChannelClient route={route} /></>);
}