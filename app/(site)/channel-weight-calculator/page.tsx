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
          { 
            q: "What is the weight of ISMC 150 per metre?", 
            a: "ISMC 150 weighs 16.4 kg/m in the IS 808 nominal table (depth 150mm, flange 75mm, web 5.4mm, flange thickness 9.0mm). A 6m piece weighs 98.4 kg. The SAIL/JSPL mill section MC 150×75×5.7 weighs 16.8 kg/m — confirm which one your supplier is quoting." 
          },
          { 
            q: "What does ISMC stand for?", 
            a: "ISMC stands for Indian Standard Medium Weight Channel. It is the standard C-channel section defined in IS 808 and manufactured under IS 2062 material specification. The 'Medium' distinguishes it from ISLC (Light Channel) which has thinner flanges and web." 
          },
          {
            q: "What is the weight of ISMC 200?",
            a: "ISMC 200 weighs 22.1 kg/m in the IS 808 nominal table (6m piece: 132.6 kg). The mill MC 200×75×6.2 section weighs 22.3 kg/m. ISMC 200 keeps the same 75mm flange width as ISMC 150 — only the depth and web thickness increase."
          },
          { 
            q: "How is the total weight of an ISMC channel calculated?", 
            a: "Weight (kg) = IS 808 unit weight (kg/m) × Length (m). For example, 10 pieces of ISMC 200 at 6m each = 22.1 × 6 × 10 = 1,326 kg (1.33 tonnes). IS 808 standard weights are used instead of volume formulas because the rolled channel has root radii and tapered flanges that simple geometry cannot capture accurately." 
          },
          { 
            q: "Can I use this for imported or non-standard channels?", 
            a: "This calculator covers Indian ISMC nominal sizes and the SAIL/JSPL MC series only. International channels like UPN (European), MC (American AISC), or PFC (British) have different dimensions and weights. For custom folded sheet-metal channels (press-brake formed), use the Plate/Sheet calculator and calculate based on the total unfolded width, thickness, and length." 
          },
          {
            q: "Which ISMC size should I use for roof purlins?",
            a: "Purlin size depends on truss spacing (purlin span), roof slope, wind load, and sheeting type. General guidelines: ISMC 100–125 for 4–5m spans, ISMC 150 for 5–6m spans, and ISMC 175–200 for 6–7m spans. Coastal areas with high wind loads may require one size larger. These are preliminary estimates — detailed design should follow IS 800 and IS 875 (wind load code)."
          },
          {
            q: "How many ISMC 150 pieces fit in one tonne?",
            a: "At 6m length: each piece weighs 16.4 × 6 = 98.4 kg, so approximately 10 pieces per tonne (10 × 98.4 = 984 kg). At 12m length: each piece weighs 196.8 kg, so 5 pieces per tonne. Steel dealers typically sell by weight (per tonne), making this conversion essential for procurement."
          },
          {
            q: "Can a channel be used as a beam?",
            a: "Yes, but with limitations. A channel's shear centre lies outside the web on the open side, so vertical loads applied through the centroid cause the channel to twist unless laterally braced. As roof purlins, channels work well because the sheeting provides continuous bracing. For a free-standing beam without lateral support, an I-beam (ISMB) is the better choice since its shear centre coincides with the centroid."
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