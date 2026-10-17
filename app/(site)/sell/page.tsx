// app/sell/page.tsx
import type { Metadata } from "next";
import SellOnPage from "./sellon";
import {FAQS, PLATFORM_NAME} from "./service"

const SITE_URL = "https://www.metacalc.in"; // ⚠️ CONFIRM your real domain
const PAGE_PATH = "sell";                    // this page's route (matches the buyer page's "/sell" link)

export const metadata: Metadata = {
  title: `Sell on ${PLATFORM_NAME} — Verified Buyer Leads for Sellers`,
  description: `Register as a seller on ${PLATFORM_NAME} and get genuine, human-verified buyer leads on your dashboard. First 3 leads free, then a flat ₹250 per lead during testing. No commission, no hidden charges.`,
  alternates: { canonical: `${SITE_URL}/${PAGE_PATH}` },
  openGraph: {
    title: `Sell on ${PLATFORM_NAME} — Verified Buyer Leads`,
    description: "Verified buyer leads delivered to your dashboard. First 3 free, no commission, no hidden charges.",
    url: `${SITE_URL}/${PAGE_PATH}`,
    type: "website",
  },
};

// FAQ schema is generated from the SAME FAQs shown on the page,
// so Google's rich result always matches the on-page content.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SellOnPage />
    </>
  );
}