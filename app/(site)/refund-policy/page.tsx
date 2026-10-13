// app/sell/page.tsx
import type { Metadata } from "next";
import RefundPolicyPage from "./recharge";

const SITE_URL = "https://www.metacalc.in"; // ⚠️ CONFIRM your real domain
const PAGE_PATH = "sell";                    // this page's route (matches the buyer page's "/sell" link)



// FAQ schema is generated from the SAME FAQs shown on the page,
// so Google's rich result always matches the on-page content.
// const faqSchema = {
//   "@context": "https://schema.org",
//   "@type": "FAQPage",
//   mainEntity: FAQS.map((f) => ({
//     "@type": "Question",
//     name: f.q,
//     acceptedAnswer: { "@type": "Answer", text: f.a },
//   })),
// };

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        // dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <RefundPolicyPage />
    </>
  );
}